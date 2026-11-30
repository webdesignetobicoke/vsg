// Creates (once) a PAID Stripe invoice for a Morning Skate payment, so the parent gets an invoice PDF.
// Uses the Stripe REST API directly (same as the rest of the site, no SDK). The invoice is marked paid_out_of_band
// because the card was already charged through the PaymentIntent, so the customer is never charged twice.

const API = 'https://api.stripe.com/v1';

type Params = Record<string, string | number | undefined | Record<string, string>>;

async function stripe<T = any>(key: string, method: 'GET' | 'POST', path: string, params: Params = {}, idempotencyKey?: string): Promise<T> {
  const body = new URLSearchParams();
  const query = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v === undefined || v === '') continue;
    const target = method === 'GET' ? query : body;
    if (typeof v === 'object') for (const [mk, mv] of Object.entries(v)) target.set(`${k}[${mk}]`, mv);
    else target.set(k, String(v));
  }
  const res = await fetch(`${API}${path}${method === 'GET' && query.toString() ? `?${query}` : ''}`, {
    method,
    headers: {
      Authorization: `Bearer ${key}`,
      ...(method === 'POST' ? { 'Content-Type': 'application/x-www-form-urlencoded' } : {}),
      ...(idempotencyKey ? { 'Idempotency-Key': idempotencyKey } : {}),
    },
    body: method === 'POST' ? body : undefined,
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json?.error?.message ?? `Stripe ${res.status}`);
  return json;
}

// Finds (or creates once) the 13% HST tax rate used on invoices.
async function hstRate(key: string): Promise<string | undefined> {
  const list = await stripe(key, 'GET', '/tax_rates', { active: 'true', limit: 100 });
  const found = list.data?.find((r: any) => r.display_name === 'HST' && Number(r.percentage) === 13 && !r.inclusive);
  if (found) return found.id;
  const created = await stripe(key, 'POST', '/tax_rates', {
    display_name: 'HST', percentage: '13', inclusive: 'false', country: 'CA', jurisdiction: 'ON',
  }, 'tax-rate-hst-13');
  return created.id;
}

export type InvoiceInfo = { number?: string; pdf?: string; url?: string };

// `pi` is the PaymentIntent from the webhook event. Never throws: returns null if anything fails (caller still sends the email).
export async function ensurePaidInvoice(key: string, pi: any): Promise<InvoiceInfo | null> {
  try {
    // re-fetch so retries see an invoice_id saved by an earlier attempt
    const fresh = await stripe(key, 'GET', `/payment_intents/${pi.id}`);
    const m = fresh.metadata ?? {};
    let id: string | undefined = m.invoice_id;

    if (!id) {
      const email = m.guardian_email || fresh.receipt_email || pi.receipt_email;
      const found = email ? await stripe(key, 'GET', '/customers', { email, limit: 1 }) : { data: [] };
      const customer =
        found.data?.[0] ??
        (await stripe(key, 'POST', '/customers', { email, name: m.guardian_name, phone: m.phone }, `customer-${pi.id}`));

      const created = await stripe(
        key, 'POST', '/invoices',
        {
          customer: customer.id,
          collection_method: 'send_invoice', // lets Stripe email it
          days_until_due: 1,
          auto_advance: 'false',
          description: `Player: ${m.player_name ?? ''}`,
          metadata: { payment_intent: pi.id },
        },
        `invoice-${pi.id}`
      );
      id = created.id as string;
      let invoice = await stripe(key, 'GET', `/invoices/${id}`);
      if (invoice.status === 'draft') {
        // the item is the pre-tax price; Stripe adds the HST line so the invoice total equals what was charged
        const subtotal = Number(m.subtotal_cents);
        const taxRate = subtotal && subtotal !== fresh.amount ? await hstRate(key) : undefined;
        await stripe(
          key, 'POST', '/invoiceitems',
          {
            customer: customer.id,
            invoice: id,
            amount: taxRate ? subtotal : fresh.amount,
            ...(taxRate ? { 'tax_rates[0]': taxRate } : {}),
            currency: fresh.currency,
            description: fresh.description ?? 'Morning Skate Hockey',
          },
          `invoice-item-${pi.id}`
        );
        invoice = await stripe(key, 'POST', `/invoices/${id}/finalize`, { auto_advance: 'false' });
      }
      if (invoice.status === 'open') {
        await stripe(key, 'POST', `/invoices/${id}/pay`, { paid_out_of_band: 'true' });
      }
      await stripe(key, 'POST', `/payment_intents/${pi.id}`, { metadata: { invoice_id: id } });
    }

    const invoice = await stripe(key, 'GET', `/invoices/${id}`);
    return { number: invoice.number ?? undefined, pdf: invoice.invoice_pdf ?? undefined, url: invoice.hosted_invoice_url ?? undefined };
  } catch (err) {
    console.error('Morning Skate webhook: invoice creation failed', err);
    return null;
  }
}

// Asks Stripe to email the invoice to the customer. Returns true if Stripe accepted it.
export async function sendStripeInvoiceEmail(key: string, pi: any): Promise<boolean> {
  try {
    const fresh = await stripe(key, 'GET', `/payment_intents/${pi.id}`);
    const id: string | undefined = fresh.metadata?.invoice_id;
    if (!id) return false;
    await stripe(key, 'POST', `/invoices/${id}/send`, {}, `invoice-send-${pi.id}`);
    return true;
  } catch (err) {
    console.error('Morning Skate webhook: Stripe invoice email failed', err);
    return false;
  }
}
