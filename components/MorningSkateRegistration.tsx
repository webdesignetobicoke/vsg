'use client';

import { useState } from 'react';
import { morningSkatePrograms, formatDay, formatShort, type MorningSkateBlock } from '@/content/morningSkate';
import MorningSkatePayment from '@/components/MorningSkatePayment';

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

export default function MorningSkateRegistration({ fontClassName, blocks }: { fontClassName: string; blocks: MorningSkateBlock[] }) {
  const [form, setForm] = useState(initial);
  const [step, setStep] = useState<'details' | 'payment'>('details');

  const program = morningSkatePrograms.find((p) => p.id === form.programId);
  const programBlocks = blocks.filter((b) => b.program === form.programId);
  const block = blocks.find((b) => b.id === form.blockId);

  const set = (key: keyof typeof initial) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.type === 'checkbox' ? (e.target as HTMLInputElement).checked : e.target.value }));

  function chooseProgram(id: string) {
    const open = blocks.filter((b) => b.program === id && !b.full && !b.closed);
    // if there is only one open block, pick it for them
    setForm((f) => ({ ...f, programId: id, blockId: open.length === 1 ? open[0].id : '' }));
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStep('payment');
    document.getElementById('register')?.scrollIntoView();
  }

  const label = (text: string, required = true) => (
    <span className={`${fontClassName} block uppercase tracking-[0.15em] text-white/70 text-sm mb-1`}>
      {text}
      {required && <span className="text-orange"> *</span>}
    </span>
  );

  const heading = (n: number, title: string, hint?: string) => (
    <div className="flex items-start gap-4 mb-5">
      <span className={`${fontClassName} w-9 h-9 flex-shrink-0 flex items-center justify-center font-bold bg-orange text-white`}>{n}</span>
      <div>
        <h3 className={`${fontClassName} font-bold uppercase tracking-wide text-xl leading-9`}>{title}</h3>
        {hint && <p className="text-white/60 text-sm -mt-1">{hint}</p>}
      </div>
    </div>
  );

  const steps = (
    <ol className={`${fontClassName} flex gap-6 uppercase tracking-[0.15em] text-sm mb-8`}>
      {['Registration', 'Payment'].map((t, i) => {
        const active = (step === 'details') === (i === 0);
        return (
          <li key={t} className={`flex items-center gap-2 ${active ? 'text-white' : 'text-white/40'}`}>
            <span className={`w-7 h-7 flex items-center justify-center font-bold ${active ? 'bg-orange text-white' : 'border border-white/30'}`}>
              {i + 1}
            </span>
            {t}
          </li>
        );
      })}
    </ol>
  );

  if (step === 'payment') {
    return (
      <div className="bg-navy-dark border border-orange/30 shadow-2xl p-6 sm:p-10">
        {steps}
        <MorningSkatePayment fontClassName={fontClassName} details={form} blockLabel={block?.label} onBack={() => setStep('details')} />
      </div>
    );
  }

  return (
    <div className="bg-navy-dark border border-orange/30 shadow-2xl p-6 sm:p-10">
      {steps}
      <form onSubmit={onSubmit} className="space-y-12">
        {/* 1 – AGE GROUP */}
        <section>
          {heading(1, 'Choose an age group')}
          <div className="grid sm:grid-cols-2 gap-4">
            {morningSkatePrograms.map((p) => (
              <label key={p.id} className="block cursor-pointer">
                <input
                  type="radio"
                  name="program"
                  className="peer sr-only"
                  required
                  checked={form.programId === p.id}
                  onChange={() => chooseProgram(p.id)}
                />
                <div className="h-full border border-white/20 bg-white/[0.03] p-5 transition peer-checked:border-orange peer-checked:bg-orange/10 peer-focus-visible:ring-2 peer-focus-visible:ring-orange hover:border-white/50">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className={`${fontClassName} font-bold text-3xl`}>{p.ageGroup}</span>
                    <span className="text-orange font-bold text-xl">${p.priceCad.toFixed(2)}</span>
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
        </section>

        {/* 2 – DATES */}
        <section>
          {heading(2, 'Choose your dates', 'Each block is a two-week run of on-ice sessions.')}
          {!program ? (
            <p className="border border-dashed border-white/20 p-5 text-white/50 text-sm">Pick an age group above to see available dates.</p>
          ) : programBlocks.length === 0 ? (
            <p className="border border-white/20 p-5 text-white/70 text-sm">
              No blocks are open for {program.ageGroup} right now. Check back soon or contact us.
            </p>
          ) : (
            <div className="space-y-4">
              {programBlocks.map((b, bi) => (
                <label key={b.id} className={`block ${b.full ? 'opacity-50 cursor-not-allowed' : b.closed ? 'cursor-not-allowed' : 'cursor-pointer'}`}>
                  <input
                    type="radio"
                    name="block"
                    className="peer sr-only"
                    required
                    disabled={b.full || b.closed}
                    checked={form.blockId === b.id}
                    onChange={() => setForm((f) => ({ ...f, blockId: b.id }))}
                  />
                  <div className={`border ${b.closed ? 'bg-sky-950/60' : 'bg-white/[0.03]'} p-5 transition peer-checked:border-orange peer-checked:bg-orange/10 peer-focus-visible:ring-2 peer-focus-visible:ring-orange ${b.closed ? 'border-dashed border-sky-300/30' : 'border-white/20 hover:border-white/50'}`}>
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
                    <div className="text-white/80 text-sm mt-1">
                      <span className="text-orange font-semibold">{program.sessionTime}</span> · 60 minutes per session
                    </div>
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
        </section>

        {/* 3 – PLAYER */}
        <section>
          {heading(3, 'Player information')}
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
        </section>

        {/* 4 – PARENT */}
        <section>
          {heading(4, 'Parent / guardian', 'We email your receipt here.')}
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
        </section>

        {/* 5 – SAFETY */}
        <section>
          {heading(5, 'Safety information')}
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
        </section>

        {/* SUMMARY + WAIVER */}
        <section className="space-y-6">
          <div className="border border-white/10 bg-white/[0.03]">
            <div className={`${fontClassName} uppercase tracking-[0.2em] text-white/70 text-sm px-5 py-3 border-b border-white/10`}>
              Your registration
            </div>
            <dl className="px-5 py-4 space-y-2 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-white/60">Age group</dt>
                <dd>{program ? `${program.ageGroup} · ${program.sessions} sessions` : '—'}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-white/60">Dates</dt>
                <dd className="text-right">{block ? block.label : '—'}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-white/60">Time</dt>
                <dd>{program ? program.sessionTime : '—'}</dd>
              </div>
            </dl>
            <div className="flex items-center justify-between px-5 py-4 border-t border-white/10">
              <span className={`${fontClassName} uppercase tracking-[0.2em] text-white/70 text-sm`}>Total</span>
              <span className={`${fontClassName} font-bold text-2xl`}>
                {program ? (
                  <>
                    <span className="text-orange">${program.priceCad.toFixed(2)}</span> <span className="text-base">CAD</span>
                  </>
                ) : (
                  <span className="text-base text-white/50">Select an age group</span>
                )}
              </span>
            </div>
          </div>

          <label className="flex items-start gap-3 text-sm text-white/75 leading-relaxed">
            <input type="checkbox" required checked={form.waiver} onChange={set('waiver')} className="mt-1 accent-orange w-4 h-4" />
            <span>
              I am the parent/legal guardian of this player and agree to the program terms, waiver and release of liability.
            </span>
          </label>

          <button type="submit" className="btn-primary w-full py-4 text-sm">
            Continue to Payment
          </button>
          <p className="text-white/40 text-xs text-center">Payments are processed securely by Stripe.</p>
        </section>
      </form>
    </div>
  );
}
