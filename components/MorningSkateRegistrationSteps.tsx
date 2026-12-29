'use client';

import { useEffect, useRef, useState } from 'react';
import { blockTime, morningSkatePrograms, priceWithHst, formatDay, formatShort, type MorningSkateBlock } from '@/content/morningSkate';
import MorningSkatePayment from '@/components/MorningSkatePayment';
import { track } from '@/lib/analytics';

// Step-by-step (carousel style) version of the Morning Skate registration form.
// One question group per slide, a progress bar, Back / Next buttons, and a review slide before payment.

const initial = {
  programId: '',
  blockId: '',
  playerName: '',
  birthDate: '',
  team: '',
  position: '',
  guardianName: '',
  email: '',
  phone: '',
  emergencyName: '',
  emergencyPhone: '',
  medical: '',
  waiver: false,
};

const inputCls =
  'w-full bg-white/5 border border-white/20 focus:border-orange focus:ring-1 focus:ring-orange outline-none px-4 py-3 text-white placeholder-white/30';

const STEPS = ['Age group', 'Dates', 'Player', 'Parent', 'Safety', 'Review'];

export default function MorningSkateRegistrationSteps({ fontClassName, blocks }: { fontClassName: string; blocks: MorningSkateBlock[] }) {
  const [form, setForm] = useState(initial);
  const [step, setStep] = useState(0);
  const [stage, setStage] = useState<'form' | 'payment'>('form');
  const [height, setHeight] = useState<number | undefined>();
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);

  const program = morningSkatePrograms.find((p) => p.id === form.programId);
  const programBlocks = blocks.filter((b) => b.program === form.programId);
  const block = blocks.find((b) => b.id === form.blockId);

  const set = (key: keyof typeof initial) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.type === 'checkbox' ? (e.target as HTMLInputElement).checked : e.target.value }));

  // keep the carousel exactly as tall as the slide being shown
  useEffect(() => {
    const el = slideRefs.current[step];
    if (el) setHeight(el.scrollHeight);
  }, [step, form.programId, form.blockId, programBlocks.length, stage]);

  // funnel: which step of the registration form is on screen
  useEffect(() => {
    if (stage === 'form') track('morning_skate_step', { step_number: step + 1, step_name: STEPS[step] });
  }, [step, stage]);

  function chooseProgram(id: string) {
    const p = morningSkatePrograms.find((x) => x.id === id);
    if (p) {
      track('select_item', {
        item_list_name: 'Morning Skate',
        items: [{ item_id: p.id, item_name: `Morning Skate Hockey ${p.ageGroup}`, price: p.priceCad, quantity: 1 }],
      });
    }
    const open = blocks.filter((b) => b.program === id && !b.full && !b.closed);
    setForm((f) => ({ ...f, programId: id, blockId: open.length === 1 ? open[0].id : '' }));
  }

  // validates only the fields on the slide being shown
  function currentSlideValid() {
    const el = slideRefs.current[step];
    if (!el) return true;
    const fields = Array.from(el.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('input, select, textarea'));
    for (const f of fields) if (!f.reportValidity()) return false;
    return true;
  }

  function go(to: number) {
    setStep(to);
    document.getElementById('register-steps')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function next(e?: React.FormEvent) {
    e?.preventDefault();
    if (!currentSlideValid()) return;
    if (step < STEPS.length - 1) go(step + 1);
    else {
      if (program) {
        track('begin_checkout', {
          currency: 'CAD',
          value: priceWithHst(program.priceCad).total,
          items: [{ item_id: program.id, item_name: `Morning Skate Hockey ${program.ageGroup}`, item_variant: block?.label, price: program.priceCad, quantity: 1 }],
        });
      }
      setStage('payment');
    }
  }

  const label = (text: string, required = true) => (
    <span className={`${fontClassName} block uppercase tracking-[0.15em] text-white/70 text-sm mb-1`}>
      {text}
      {required && <span className="text-orange"> *</span>}
    </span>
  );

  const title = (t: string, hint?: string) => (
    <div className="mb-6">
      <h3 className={`${fontClassName} font-bold uppercase tracking-wide text-2xl`}>{t}</h3>
      {hint && <p className="text-white/60 text-sm mt-1">{hint}</p>}
    </div>
  );

  if (stage === 'payment') {
    return (
      <div id="register-steps" className="bg-navy-dark border border-orange/30 shadow-2xl p-6 sm:p-10">
        <MorningSkatePayment fontClassName={fontClassName} details={form} blockLabel={block?.label} onBack={() => setStage('form')} />
      </div>
    );
  }

  const slides = [
    // 0 – age group
    <div key="0">
      {title('Which age group?')}
      <div className="grid sm:grid-cols-2 gap-4">
        {morningSkatePrograms.map((p) => (
          <label key={p.id} className="block cursor-pointer">
            <input type="radio" name="s-program" className="peer sr-only" required checked={form.programId === p.id} onChange={() => chooseProgram(p.id)} />
            <div className="h-full border border-white/20 bg-white/[0.03] p-5 transition peer-checked:border-orange peer-checked:bg-orange/10 peer-focus-visible:ring-2 peer-focus-visible:ring-orange hover:border-white/50">
              <div className="flex items-baseline justify-between gap-3">
                <span className={`${fontClassName} font-bold text-3xl`}>{p.ageGroup}</span>
                <span className="text-orange font-bold text-xl">${p.priceCad.toFixed(2)} <span className="text-xs font-normal text-white/60">+ HST</span></span>
              </div>
              <div className="text-white/70 text-sm mt-2 leading-relaxed">
                {p.sessions} sessions · {p.trainingDays.split(' / ').map((d) => d.slice(0, 3)).join(' / ')}
                <br />
                {p.sessionTime}
              </div>
            </div>
          </label>
        ))}
      </div>
    </div>,

    // 1 – dates
    <div key="1">
      {title('Pick your dates', program ? program.ageGroup : undefined)}
      {programBlocks.length === 0 ? (
        <p className="border border-white/20 p-5 text-white/70 text-sm">No blocks are open for this age group right now.</p>
      ) : (
        <div className="space-y-4">
          {programBlocks.map((b, bi) => (
            <label key={b.id} className={`block ${b.full ? 'opacity-50 cursor-not-allowed' : b.closed ? 'cursor-not-allowed' : 'cursor-pointer'}`}>
              <input
                type="radio"
                name="s-block"
                className="peer sr-only"
                required
                disabled={b.full || b.closed}
                checked={form.blockId === b.id}
                onChange={() => setForm((f) => ({ ...f, blockId: b.id }))}
              />
              <div
                className={`border ${b.closed ? 'bg-sky-950/60 border-dashed border-sky-300/30' : 'bg-white/[0.03] border-white/20 hover:border-white/50'} p-5 transition peer-checked:border-orange peer-checked:bg-orange/10 peer-focus-visible:ring-2 peer-focus-visible:ring-orange`}
              >
                <div className={`${fontClassName} uppercase tracking-[0.25em] text-white/60 text-xs mb-1`}>Block {bi + 1}</div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className={`${fontClassName} font-bold text-2xl`}>
                    {formatShort(b.start)} – {formatShort(b.end)}, {b.end.slice(0, 4)}
                  </span>
                  <span
                    className={`${fontClassName} uppercase tracking-[0.15em] text-sm ${
                      b.closed ? 'bg-sky-400/15 text-sky-300 border border-sky-300/40 px-3 py-1' : b.full ? 'text-white/60' : 'text-orange'
                    }`}
                  >
                    {b.full ? 'Full' : b.closed ? 'Registration opens soon' : `Starts ${formatDay(b.start)}`}
                  </span>
                </div>
                {program && (
                  <div className="text-white/80 text-sm mt-1">
                    <span className="text-orange font-semibold">{blockTime(b, program.sessionTime)}</span> · 60 minutes per session
                  </div>
                )}
                <div className="flex flex-wrap gap-2 mt-3">
                  {b.sessionDates.map((d, i) => (
                    <span key={d} className="text-xs border border-white/20 px-2 py-1 text-white/80">
                      <span className="text-white/50">{i + 1}.</span> {formatDay(d)}
                    </span>
                  ))}
                </div>
              </div>
            </label>
          ))}
        </div>
      )}
    </div>,

    // 2 – player
    <div key="2">
      {title('About the player')}
      <div className="grid sm:grid-cols-2 gap-5">
        <label className="sm:col-span-2">
          {label('Player full name')}
          <input className={inputCls} required value={form.playerName} onChange={set('playerName')} autoComplete="off" />
        </label>
        <label>
          {label('Date of birth')}
          <input type="date" className={inputCls} required value={form.birthDate} onChange={set('birthDate')} />
        </label>
        <label>
          {label('Position', false)}
          <select className={inputCls} value={form.position} onChange={set('position')}>
            <option value="" className="text-navy">Select…</option>
            <option className="text-navy">Forward</option>
            <option className="text-navy">Defence</option>
            <option className="text-navy">Goalie</option>
          </select>
        </label>
        <label className="sm:col-span-2">
          {label('Current team / association', false)}
          <input className={inputCls} value={form.team} onChange={set('team')} />
        </label>
      </div>
    </div>,

    // 3 – parent
    <div key="3">
      {title('Parent / guardian', 'Your receipt is emailed here.')}
      <div className="grid sm:grid-cols-2 gap-5">
        <label className="sm:col-span-2">
          {label('Full name')}
          <input className={inputCls} required value={form.guardianName} onChange={set('guardianName')} autoComplete="name" />
        </label>
        <label>
          {label('Email')}
          <input type="email" className={inputCls} required value={form.email} onChange={set('email')} autoComplete="email" />
        </label>
        <label>
          {label('Phone')}
          <input type="tel" className={inputCls} required value={form.phone} onChange={set('phone')} autoComplete="tel" />
        </label>
      </div>
    </div>,

    // 4 – safety
    <div key="4">
      {title('Safety information')}
      <div className="grid sm:grid-cols-2 gap-5">
        <label>
          {label('Emergency contact name')}
          <input className={inputCls} required value={form.emergencyName} onChange={set('emergencyName')} />
        </label>
        <label>
          {label('Emergency contact phone')}
          <input type="tel" className={inputCls} required value={form.emergencyPhone} onChange={set('emergencyPhone')} />
        </label>
        <label className="sm:col-span-2">
          {label('Medical conditions / allergies', false)}
          <textarea rows={3} className={inputCls} value={form.medical} onChange={set('medical')} placeholder="Anything our coaches should know" />
        </label>
      </div>
    </div>,

    // 5 – review
    <div key="5">
      {title('Review & confirm')}
      <div className="border border-white/10 bg-white/[0.03] divide-y divide-white/10 text-sm">
        {[
          ['Age group', program ? `${program.ageGroup} · ${program.sessions} sessions` : '—'],
          ['Dates', block ? block.label : '—'],
          ['Time', program ? blockTime(block, program.sessionTime) : '—'],
          ['Player', form.playerName || '—'],
          ['Parent / guardian', `${form.guardianName || '—'} · ${form.email || ''}`],
        ].map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4 px-5 py-3">
            <span className="text-white/60">{k}</span>
            <span className="text-right">{v}</span>
          </div>
        ))}
        <div className="flex items-center justify-between px-5 py-4">
          <span className={`${fontClassName} uppercase tracking-[0.2em] text-white/70 text-sm`}>Total</span>
          <span className={`${fontClassName} font-bold text-2xl`}>
            {program ? (
              <>
                <span className="text-orange">${priceWithHst(program.priceCad).total.toFixed(2)}</span> <span className="text-base">CAD incl. 13% HST</span>
              </>
            ) : (
              '—'
            )}
          </span>
        </div>
      </div>
      <div className="mt-8">
        <h4 className={`${fontClassName} font-bold uppercase tracking-wide text-lg mb-2`}>Waiver &amp; release of liability</h4>
        <div
          tabIndex={0}
          role="region"
          aria-label="Waiver and release of liability"
          className="max-h-56 overflow-y-auto border border-white/15 bg-black/30 p-4 text-xs text-white/70 leading-relaxed space-y-3 focus:outline-none focus:border-orange"
        >
          <p>
            <strong className="text-white/90">1. Assumption of risk.</strong> I understand that ice hockey and off-ice training involve inherent risks,
            including falls, collisions, contact with equipment and other participants, and serious injury. I voluntarily allow my child
            (the &quot;Participant&quot;) to take part in the Morning Skate Hockey program (the &quot;Program&quot;) and accept these risks.
          </p>
          <p>
            <strong className="text-white/90">2. Release of liability.</strong> To the fullest extent permitted by law, I release and agree not to
            hold Villani Sports Group, its coaches, staff, volunteers, and the arena or facility operator liable for any injury, loss or damage
            arising from the Participant&apos;s participation, except where caused by gross negligence.
          </p>
          <p>
            <strong className="text-white/90">3. Equipment and conduct.</strong> The Participant will wear full, properly fitted protective equipment
            approved for hockey and will follow the instructions of coaches and facility rules. The Program may remove a Participant whose behaviour
            is unsafe, without refund.
          </p>
          <p>
            <strong className="text-white/90">4. Medical information and emergencies.</strong> The medical and emergency details I provided are accurate.
            I authorize the Program to arrange emergency medical treatment if I cannot be reached, and I accept responsibility for any resulting costs.
          </p>
          <p>
            <strong className="text-white/90">5. Photos and video.</strong> I agree that photos or video taken during the Program may be used by Villani
            Sports Group for training and promotional purposes, unless I notify the Program in writing.
          </p>
          <p>
            <strong className="text-white/90">6. Refunds and schedule changes.</strong> Fees are per block. Sessions cancelled by the Program will be
            rescheduled or credited. Missed sessions are not refundable.
          </p>
          <p>
            <strong className="text-white/90">7. Agreement.</strong> I am the parent or legal guardian of the Participant, I have read and understood this
            waiver, and I am signing it voluntarily.
          </p>
        </div>
      </div>
      <label className="flex items-start gap-3 text-sm text-white/75 leading-relaxed mt-4">
        <input type="checkbox" required checked={form.waiver} onChange={set('waiver')} className="mt-1 accent-orange w-4 h-4" />
        <span>I am the parent/legal guardian of this player and I have read and agree to the waiver and release of liability above.</span>
      </label>
    </div>,
  ];

  const last = step === STEPS.length - 1;

  return (
    <div id="register-steps" className="bg-navy-dark border border-orange/30 shadow-2xl p-6 sm:p-10 scroll-mt-24">
      {/* progress */}
      <div className="mb-8">
        <div className={`${fontClassName} flex justify-between uppercase tracking-[0.15em] text-sm mb-3`}>
          <span className="text-white">
            Step {step + 1} <span className="text-white/50">of {STEPS.length}</span>
          </span>
          <span className="text-orange">{STEPS[step]}</span>
        </div>
        <div className="h-1.5 bg-white/10" role="progressbar" aria-valuemin={1} aria-valuemax={STEPS.length} aria-valuenow={step + 1}>
          <div className="h-full bg-orange transition-all duration-500" style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} />
        </div>
        <ol className="hidden sm:flex justify-between mt-3">
          {STEPS.map((s, i) => (
            <li key={s}>
              <button
                type="button"
                disabled={i > step}
                onClick={() => i < step && go(i)}
                className={`${fontClassName} text-xs uppercase tracking-wider ${i === step ? 'text-orange' : i < step ? 'text-white/80 underline' : 'text-white/30'}`}
              >
                {s}
              </button>
            </li>
          ))}
        </ol>
      </div>

      {/* carousel */}
      <form onSubmit={next} noValidate>
        <div className="overflow-hidden transition-[height] duration-500" style={{ height }}>
          <div className="flex items-start transition-transform duration-500 ease-in-out" style={{ transform: `translateX(-${step * 100}%)` }}>
            {slides.map((slide, i) => (
              <div
                key={i}
                ref={(el) => {
                  slideRefs.current[i] = el;
                }}
                className="w-full flex-shrink-0 px-1"
                aria-hidden={i !== step}
                {...(i !== step ? ({ inert: '' } as object) : {})}
              >
                {slide}
              </div>
            ))}
          </div>
        </div>

        <div className="flex gap-3 mt-8">
          {step > 0 && (
            <button type="button" onClick={() => go(step - 1)} className="border border-white/30 hover:border-white px-6 py-4 text-sm uppercase tracking-wider">
              Back
            </button>
          )}
          <button type="submit" className="btn-primary flex-1 py-4 text-sm">
            {last ? 'Continue to Payment' : 'Next'}
          </button>
        </div>
        <p className="text-white/40 text-xs text-center mt-4">Payments are processed securely by Stripe.</p>
      </form>
    </div>
  );
}
