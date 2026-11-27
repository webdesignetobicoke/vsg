// Shared, branded HTML layout for every email the site sends (table-based + inline styles so it works in Gmail/Outlook/Apple Mail).
// Design: dark outer frame, sharp-cornered white "ticket" card, orange accents, no rounded corners.

export const esc = (v: unknown) =>
  String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string));

const NAVY = '#071C40';
const NAVY_DARK = '#051119';
const ORANGE = '#E84A27';
// Same fonts as the website: Barlow (body) and Barlow Condensed (headings). Email apps that block web fonts fall back.
const FONT = "'Barlow',-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif";
const HEAD = "'Barlow Condensed','Arial Narrow','Helvetica Neue',Arial,sans-serif";

const SITE = 'https://www.villanisportsgroup.com';
const LOGO_BG = '#001e47'; // matches the logo image background

export type Detail = [label: string, value: unknown];

export function sectionLabel(text: string) {
  return `<div style="font-family:${HEAD};margin:26px 0 0;font-size:15px;font-weight:800;letter-spacing:.2em;text-transform:uppercase;color:${NAVY};border-bottom:3px solid ${ORANGE};padding-bottom:8px;">${esc(text)}</div>`;
}

export function detailsTable(rows: Detail[]) {
  const visible = rows.filter(([, v]) => v !== undefined && v !== null && String(v).trim() !== '');
  const body = visible
    .map(
      ([k, v], i) =>
        `<tr>
          <td style="font-family:${HEAD};padding:13px 12px 13px 0;width:36%;font-size:14px;letter-spacing:.14em;text-transform:uppercase;color:${ORANGE};font-weight:800;vertical-align:top;${i < visible.length - 1 ? 'border-bottom:1px solid #e3e6ec;' : ''}">${esc(k)}</td>
          <td style="padding:13px 0;font-size:16px;color:${NAVY};font-weight:700;vertical-align:top;${i < visible.length - 1 ? 'border-bottom:1px solid #e3e6ec;' : ''}">${esc(v)}</td>
        </tr>`
    )
    .join('');
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin:0 0 8px;">${body}</table>`;
}

export function button(label: string, href: string) {
  return `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:26px 0 8px;"><tr><td style="background:${ORANGE};border-radius:0;">
    <a href="${esc(href)}" style="display:inline-block;padding:15px 30px;font-family:${HEAD};font-size:16px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#ffffff;text-decoration:none;border-radius:0;">${esc(label)} &rarr;</a>
  </td></tr></table>`;
}

export function paragraph(html: string) {
  return `<p style="margin:0 0 14px;font-size:16px;line-height:1.65;color:#3b4252;">${html}</p>`;
}

export function emailLayout(opts: { preheader: string; badge?: string; title: string; intro?: string; bodyHtml: string; footerNote?: string; morningSkate?: boolean }) {
  const { preheader, badge, title, intro, bodyHtml, footerNote, morningSkate } = opts;
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><link href="https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600;700&family=Barlow+Condensed:wght@600;700;800;900&display=swap" rel="stylesheet"><style>@import url('https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600;700&family=Barlow+Condensed:wght@600;700;800;900&display=swap');</style><title>${esc(title)}</title></head>
<body style="margin:0;padding:0;background:${NAVY_DARK};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:${NAVY_DARK};">${esc(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${NAVY_DARK};"><tr><td align="center" style="padding:32px 12px;">
  <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;font-family:${FONT};">
    <tr><td align="center" style="background:${LOGO_BG};padding:22px 20px 18px;">
      <table role="presentation" cellpadding="0" cellspacing="0" align="center"><tr>
        <td valign="middle" style="padding:0 ${morningSkate ? '22px' : '0'} 0 0;"><img src="${SITE}/email/vsg-logo.png" width="120" alt="Villani Sports Group" style="display:block;border:0;"></td>
        ${morningSkate ? `<td valign="middle" width="2" style="width:2px;background:${ORANGE};font-size:0;line-height:0;">&nbsp;</td>
        <td valign="middle" style="padding:0 0 0 22px;"><img src="${SITE}/email/morning-skate-logo.png" width="110" alt="Morning Skate Hockey" style="display:block;border:0;"></td>` : ''}
      </tr></table>
      <div style="margin-top:16px;padding-top:14px;border-top:1px solid #1f3a66;font-size:12px;line-height:1.8;letter-spacing:.04em;color:#b8c4d9;text-align:center;">
        <a href="mailto:michael@villanisportsgroup.com" style="color:#ffffff;text-decoration:none;">michael@villanisportsgroup.com</a> &nbsp;<span style="color:${ORANGE};">&bull;</span>&nbsp; <a href="https://www.villanisportsgroup.com" style="color:#ffffff;text-decoration:none;">villanisportsgroup.com</a>
      </div>
    </td></tr>
    <tr><td style="height:8px;background:${ORANGE};font-size:0;line-height:0;">&nbsp;</td></tr>
    <tr><td style="background:#ffffff;padding:36px 36px 8px;">
      ${badge ? `<span style="font-family:${HEAD};display:inline-block;background:${NAVY};color:#ffffff;font-size:13px;font-weight:800;letter-spacing:.2em;text-transform:uppercase;padding:7px 12px;">${esc(badge)}</span>` : ''}
      <h1 style="font-family:${HEAD};margin:${badge ? '18px' : '0'} 0 0;font-size:46px;line-height:1.02;font-weight:800;color:${NAVY};letter-spacing:-.02em;text-transform:uppercase;">${esc(title)}</h1>
      ${intro ? `<p style="margin:12px 0 0;font-size:16px;line-height:1.5;color:#6b7280;">${esc(intro)}</p>` : ''}
    </td></tr>
    <tr><td style="background:#ffffff;padding:8px 36px 36px;">
      ${bodyHtml}
    </td></tr>
    <tr><td style="padding:24px 4px 0;font-size:12px;line-height:1.7;color:#8fa0bd;">
      ${footerNote ? `${footerNote}<br>` : ''}
      Villani Sports Group<br>
      <a href="https://www.villanisportsgroup.com" style="color:#ffffff;">villanisportsgroup.com</a> &middot; <a href="mailto:michael@villanisportsgroup.com" style="color:#ffffff;">michael@villanisportsgroup.com</a>
    </td></tr>
  </table>
</td></tr></table>
</body></html>`;
}

// ---------- the actual emails ----------

export function registrationToMichael(d: {
  ageGroup?: string; block?: string; amount: string; player?: string; birth?: string; position?: string; team?: string;
  guardian?: string; email?: string; phone?: string; emergencyName?: string; emergencyPhone?: string; medical?: string;
  waiver?: string; paymentId: string;
}) {
  const bodyHtml =
    paragraph(`<strong>${esc(d.player)}</strong> just registered and paid for Morning Skate Hockey.`) +
    sectionLabel('Program') +
    detailsTable([['Age group', d.ageGroup], ['Block', d.block], ['Amount paid', d.amount]]) +
    sectionLabel('Player') +
    detailsTable([['Name', d.player], ['Date of birth', d.birth], ['Position', d.position], ['Team / association', d.team]]) +
    sectionLabel('Parent / guardian') +
    detailsTable([
      ['Name', d.guardian], ['Email', d.email], ['Phone', d.phone],
      ['Emergency contact', [d.emergencyName, d.emergencyPhone].filter(Boolean).join(' – ')],
      ['Medical / allergies', d.medical || 'None listed'], ['Waiver accepted', d.waiver],
    ]) +
    (d.email ? button('Reply to parent', `mailto:${d.email}`) : '') +
    `<p style="margin:18px 0 0;font-size:12px;color:#9ca3af;">Stripe payment: ${esc(d.paymentId)}</p>`;
  return emailLayout({
    preheader: `${d.player ?? 'A player'} registered for ${d.ageGroup ?? 'Morning Skate'} – ${d.block ?? ''}`,
    badge: 'New registration · Paid',
    morningSkate: true,
    title: `${d.player ?? 'New player'} is registered`,
    intro: `${d.ageGroup ?? ''} · ${d.block ?? ''}`,
    bodyHtml,
  });
}

export function registrationToParent(d: {
  guardian?: string; player?: string; ageGroup?: string; block?: string; dates?: string[]; time?: string;
  locationName: string; locationAddress: string; amount: string; paymentId: string;
  invoice?: { number?: string; pdf?: string; url?: string } | null;
}) {
  const bodyHtml =
    paragraph(`Hi ${esc(d.guardian) || 'there'},`) +
    paragraph(`Thank you! We&rsquo;ve received your payment and <strong>${esc(d.player)}</strong> is registered. Here are the details for your records.`) +
    detailsTable([
      ['Player', d.player], ['Age group', d.ageGroup], ['Block', d.block],
      ['Session dates', d.dates?.join(' · ')], ['Time', d.time],
      ['Location', `${d.locationName}, ${d.locationAddress}`],
    ]) +
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${NAVY};margin:22px 0 24px;border-left:8px solid ${ORANGE};"><tr>
      <td style="padding:20px 22px;font-size:11px;letter-spacing:.2em;text-transform:uppercase;color:#b8c4d9;font-weight:800;">Amount paid<br><span style="font-family:${HEAD};font-size:40px;letter-spacing:0;color:#ffffff;font-weight:800;">${esc(d.amount)}</span></td>
      <td align="right" style="padding:20px 22px;font-size:11px;color:#8fa0bd;">Reference<br>${esc(d.paymentId)}</td>
    </tr></table>` +
    (d.invoice && (d.invoice.pdf || d.invoice.url)
      ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:2px solid ${NAVY};margin:0 0 18px;"><tr><td style="padding:16px 20px;">
          <span style="font-size:11px;letter-spacing:.2em;text-transform:uppercase;color:${ORANGE};font-weight:800;">Invoice</span>
          ${d.invoice.number ? `<span style="font-family:${HEAD};font-size:24px;font-weight:800;color:${NAVY};">&nbsp;${esc(d.invoice.number)}</span>` : ''}
          <span style="display:inline-block;margin-left:8px;background:#16a34a;color:#fff;font-size:11px;font-weight:800;letter-spacing:.16em;padding:4px 10px;vertical-align:middle;">PAID</span>
          <table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:12px;"><tr>
            ${d.invoice.pdf ? `<td style="background:${ORANGE};"><a href="${esc(d.invoice.pdf)}" style="display:inline-block;font-family:${HEAD};padding:13px 22px;font-size:15px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#ffffff;text-decoration:none;">Download invoice (PDF)</a></td>` : ''}
            ${d.invoice.pdf && d.invoice.url ? '<td width="10"></td>' : ''}
            ${d.invoice.url ? `<td style="background:${NAVY};"><a href="${esc(d.invoice.url)}" style="display:inline-block;font-family:${HEAD};padding:13px 22px;font-size:15px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#ffffff;text-decoration:none;">View invoice</a></td>` : ''}
          </tr></table>
        </td></tr></table>`
      : '') +
    paragraph(`Stripe may also email you its own payment receipt. If anything above looks wrong, just reply to this email.`) +
    paragraph(`See you on the ice,<br><strong>Villani Sports Group</strong>`);
  return emailLayout({
    preheader: `${d.player ?? 'Your player'} is registered for Morning Skate Hockey`,
    badge: 'Registration confirmed',
    morningSkate: true,
    title: `You're registered!`,
    intro: 'Morning Skate Hockey · Canlan Etobicoke',
    bodyHtml,
  });
}

export function contactToMichael(d: { name?: string; organization?: string; email?: string; phone?: string; role?: string; type?: string; message?: string }) {
  const bodyHtml =
    detailsTable([['Name', d.name], ['Organization', d.organization], ['Email', d.email], ['Phone', d.phone || 'Not provided'], ['Role', d.role || 'Not provided'], ['Inquiry type', d.type]]) +
    sectionLabel('Message') +
     `<div style="margin:14px 0 0;padding:16px 18px;background:#f8f9fb;border-left:4px solid ${ORANGE};font-size:15px;line-height:1.6;color:#374151;white-space:pre-wrap;">${esc(d.message) || 'No message provided'}</div>` +
    (d.email ? button(`Reply to ${d.name?.split(' ')[0] ?? 'sender'}`, `mailto:${d.email}`) : '');
  return emailLayout({
    preheader: `New inquiry from ${d.name ?? ''} (${d.organization ?? ''})`,
    badge: 'New inquiry',
    title: `${d.name ?? 'Someone'} got in touch`,
    intro: d.organization,
    bodyHtml,
  });
}

export function contactToSender(d: { name?: string }) {
  const bodyHtml =
    paragraph(`Hi ${esc(d.name) || 'there'},`) +
    paragraph(`Thanks for reaching out. We&rsquo;ve received your inquiry and passed it straight to Michael Villani.`) +
    paragraph(`He&rsquo;ll personally follow up within <strong>1–2 business days</strong> to schedule your introductory discussion.`) +
    paragraph(`Best regards,<br><strong>Villani Sports Group Team</strong>`);
  return emailLayout({
    preheader: 'We received your inquiry – Michael will follow up within 1–2 business days.',
    badge: 'Message received',
    title: 'Thank you for contacting us',
    bodyHtml,
  });
}
