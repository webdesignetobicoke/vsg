'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { autoDates, blockTime, buildBlock, formatDay, formatShort, morningSkatePrograms, type StoredBlock } from '@/content/morningSkate';

const input = 'w-full border border-slate-300 px-3 py-2.5 text-base text-navy bg-white focus:outline-none focus:border-orange focus:ring-2 focus:ring-orange/20';
const label = 'block text-[11px] font-bold uppercase tracking-[0.15em] text-slate-500 mb-1.5';

// "6:15 AM – 7:15 AM"  <->  two <input type="time"> values ("06:15", "07:15")
const TIME_RE = /(\d{1,2}):(\d{2})\s*(AM|PM)\s*[–-]\s*(\d{1,2}):(\d{2})\s*(AM|PM)/i;
const to24 = (h: string, m: string, ap: string) => {
  let hh = Number(h) % 12;
  if (ap.toUpperCase() === 'PM') hh += 12;
  return `${String(hh).padStart(2, '0')}:${m}`;
};
const to12 = (t: string) => {
  const [h, m] = t.split(':').map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h >= 12 ? 'PM' : 'AM'}`;
};
function splitTime(text: string): { start: string; end: string } {
  const m = TIME_RE.exec(text);
  return m ? { start: to24(m[1], m[2], m[3]), end: to24(m[4], m[5], m[6]) } : { start: '', end: '' };
}

type Status = 'open' | 'soon' | 'full';
const statusOf = (b: StoredBlock): Status => (b.closed ? 'soon' : b.full ? 'full' : 'open');
const STATUS: Record<Status, { text: string; dot: string; bar: string; pill: string }> = {
  open: { text: 'Open', dot: 'bg-emerald-500', bar: 'bg-emerald-500', pill: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  soon: { text: 'Not open yet', dot: 'bg-amber-500', bar: 'bg-amber-500', pill: 'bg-amber-50 text-amber-700 border-amber-200' },
  full: { text: 'Full', dot: 'bg-red-500', bar: 'bg-red-500', pill: 'bg-red-50 text-red-700 border-red-200' },
};

export default function MorningSkateAdminPage() {
  const passwordRef = useRef<HTMLInputElement>(null);
  const [blocks, setBlocks] = useState<StoredBlock[] | null>(null);
  const [message, setMessage] = useState('');
  const [dirty, setDirty] = useState(false);
  // range used by the "fill dates" helper, per block id
  const [ranges, setRanges] = useState<Record<string, { start: string; end: string }>>({});
  const [newDate, setNewDate] = useState<Record<string, string>>({});

  const headers = useCallback(() => ({ 'x-admin-password': (passwordRef.current?.value ?? '').trim() }), []);

  const load = useCallback(async () => {
    setMessage('');
    const res = await fetch('/api/morning-skate/blocks', { headers: headers(), cache: 'no-store' });
    if (res.status === 401) return setMessage('Enter the admin password, then press "Unlock".');
    if (!res.ok) return setMessage('Could not load blocks.');
    setBlocks(await res.json());
    setDirty(false);
    try {
      sessionStorage.setItem('vsg-admin-pw', passwordRef.current?.value.trim() ?? '');
    } catch {}
  }, [headers]);

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem('vsg-admin-pw');
      if (saved && passwordRef.current) {
        passwordRef.current.value = saved;
        load();
      }
    } catch {}
  }, [load]);

  const update = (id: string, patch: Partial<StoredBlock>) => {
    setBlocks((bs) => (bs ?? []).map((b) => (b.id === id ? { ...b, ...patch } : b)));
    setDirty(true);
  };

  function addBlock() {
    const id = `block-${Date.now().toString(36)}`;
    setBlocks((bs) => [...(bs ?? []), { id, program: morningSkatePrograms[0].id, sessionDates: [] }]);
    setDirty(true);
  }

  function removeBlock(b: StoredBlock) {
    if (!window.confirm('Delete this block? It will disappear from the registration form.')) return;
    setBlocks((bs) => (bs ?? []).filter((x) => x.id !== b.id));
    setDirty(true);
  }

  // copies a block and moves every date forward two weeks – handy for the next block in a series
  function duplicate(b: StoredBlock) {
    const shift = (iso: string) => {
      const d = new Date(`${iso}T12:00:00Z`);
      d.setUTCDate(d.getUTCDate() + 14);
      return d.toISOString().slice(0, 10);
    };
    const id = `block-${Date.now().toString(36)}`;
    setBlocks((bs) => [...(bs ?? []), { id, program: b.program, sessionDates: b.sessionDates.map(shift) }]);
    setDirty(true);
    setMessage('Block duplicated two weeks later – check the dates, then save.');
  }

  function addDate(b: StoredBlock) {
    const d = newDate[b.id];
    if (!d || b.sessionDates.includes(d)) return;
    update(b.id, { sessionDates: [...b.sessionDates, d].sort() });
    setNewDate((n) => ({ ...n, [b.id]: '' }));
  }

  function fill(b: StoredBlock) {
    const r = ranges[b.id];
    if (!r?.start || !r?.end) return setMessage('Pick a start and end date first.');
    const dates = autoDates(b.program, r.start, r.end);
    if (!dates.length) return setMessage('No training days fall between those dates.');
    update(b.id, { sessionDates: dates });
    setMessage('');
  }

  async function save() {
    setMessage('');
    const res = await fetch('/api/morning-skate/blocks', {
      method: 'PUT',
      headers: { ...headers(), 'Content-Type': 'application/json' },
      body: JSON.stringify(blocks),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) return setMessage(res.status === 401 ? 'Wrong admin password.' : data.error || 'Could not save.');
    setDirty(false);
    setMessage('Saved. The registration form is updated.');
  }

  const counts = { open: 0, soon: 0, full: 0 } as Record<Status, number>;
  (blocks ?? []).forEach((b) => counts[statusOf(b)]++);

  return (
    <main className="min-h-screen bg-slate-100 pb-28">
      {/* header band */}
      <div className="bg-gradient-to-br from-navy-dark via-navy to-navy-dark border-b-4 border-orange pt-48 pb-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h1 className="font-display font-black text-4xl sm:text-5xl text-white uppercase leading-none">
            Morning Skate <span className="text-orange">dates</span>
          </h1>
          <p className="text-white/70 mt-3 max-w-2xl">
            Add, change or remove the blocks people can register for. Registration never locks &ndash; a block stays open after it starts
            and leaves the form once its last session has passed.
          </p>

          {/* unlock */}
          <div className="mt-6 flex flex-col sm:flex-row gap-3 sm:items-end max-w-xl">
            <div className="flex-1">
              <label className="block text-[11px] font-bold uppercase tracking-[0.15em] text-white/60 mb-1.5" htmlFor="pw">Admin password</label>
              <input id="pw" ref={passwordRef} type="password" className={input} autoComplete="current-password" onKeyDown={(e) => e.key === 'Enter' && load()} />
            </div>
            <button onClick={load} className="bg-orange hover:bg-orange-dark text-white font-bold uppercase tracking-wider text-sm px-6 py-3 transition">
              {blocks ? 'Reload' : 'Unlock'}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 -mt-0 pt-8">
        {message && (
          <p role="status" className="border-l-4 border-orange bg-white shadow-sm text-navy p-4 mb-6 text-sm">{message}</p>
        )}

        {!blocks && !message && <p className="text-slate-500">Enter the password and press Unlock to edit the blocks.</p>}

        {blocks && (
          <>
            {/* summary */}
            <div className="grid grid-cols-3 gap-3 mb-8">
              {(['open', 'soon', 'full'] as Status[]).map((k) => (
                <div key={k} className="bg-white border border-slate-200 p-4 flex items-center gap-3 shadow-sm">
                  <span className={`h-3 w-3 rounded-full ${STATUS[k].dot}`} />
                  <div>
                    <div className="font-display font-black text-2xl text-navy leading-none">{counts[k]}</div>
                    <div className="text-xs uppercase tracking-wider text-slate-500 mt-1">{STATUS[k].text}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              {blocks.length === 0 && <p className="text-slate-500">No blocks yet. Add one below.</p>}
              {blocks.map((b) => {
                const program = morningSkatePrograms.find((p) => p.id === b.program);
                const r = ranges[b.id] ?? { start: '', end: '' };
                const st = statusOf(b);
                const built = buildBlock(b);
                return (
                  <section key={b.id} className="bg-white border border-slate-200 shadow-sm overflow-hidden flex flex-col">
                    <div className={`h-1.5 ${STATUS[st].bar}`} />
                    <div className="p-5 space-y-5 flex-1">
                      {/* title row */}
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="font-display font-black text-3xl text-navy leading-none">{program?.ageGroup ?? 'Choose age group'}</div>
                          <div className="text-sm text-slate-500 mt-1.5">
                            {b.sessionDates.length ? `${formatShort(built.start)} – ${formatShort(built.end)}, ${built.end.slice(0, 4)}` : 'No dates yet'}
                          </div>
                        </div>
                        <span className={`inline-flex items-center gap-2 border px-3 py-1 text-xs font-bold uppercase tracking-wider ${STATUS[st].pill}`}>
                          <span className={`h-2 w-2 rounded-full ${STATUS[st].dot}`} />
                          {STATUS[st].text}
                        </span>
                      </div>

                      {/* age group + status */}
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className={label}>Age group</label>
                          <select className={input} value={b.program} onChange={(e) => update(b.id, { program: e.target.value })}>
                            {morningSkatePrograms.map((p) => (
                              <option key={p.id} value={p.id}>
                                {p.ageGroup} &ndash; {p.sessions} sessions
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className={label}>Registration</label>
                          <div className="grid grid-cols-3 border border-slate-300 text-xs font-bold uppercase tracking-wider">
                            {(['open', 'soon', 'full'] as Status[]).map((k) => (
                              <button
                                key={k}
                                type="button"
                                onClick={() => update(b.id, { closed: k === 'soon' || undefined, full: k === 'full' || undefined })}
                                className={`py-3 transition ${st === k ? 'bg-navy text-white' : 'bg-white text-slate-600 hover:bg-slate-50'} ${k !== 'open' ? 'border-l border-slate-300' : ''}`}
                              >
                                {k === 'soon' ? 'Soon' : STATUS[k].text}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* dates */}
                      <div>
                        <label className={label}>
                          Session dates ({b.sessionDates.length}
                          {program && b.sessionDates.length !== program.sessions ? ` – normally ${program.sessions}` : ''})
                        </label>
                        <div className="flex flex-wrap gap-2 mb-3 min-h-[2.25rem]">
                          {b.sessionDates.length === 0 && <span className="text-slate-400 text-sm self-center">No dates yet</span>}
                          {b.sessionDates.map((d) => (
                            <span key={d} className="inline-flex items-center gap-2 bg-navy/5 border border-navy/15 pl-3 pr-1.5 py-1.5 text-sm font-semibold text-navy">
                              {formatDay(d)}
                              <button
                                type="button"
                                aria-label={`Remove ${d}`}
                                className="h-5 w-5 grid place-items-center text-slate-500 hover:bg-red-600 hover:text-white transition"
                                onClick={() => update(b.id, { sessionDates: b.sessionDates.filter((x) => x !== d) })}
                              >
                                &times;
                              </button>
                            </span>
                          ))}
                        </div>
                        <div className="flex gap-2">
                          <input type="date" className={input} value={newDate[b.id] ?? ''} onChange={(e) => setNewDate((n) => ({ ...n, [b.id]: e.target.value }))} />
                          <button type="button" onClick={() => addDate(b)} className="bg-orange hover:bg-orange-dark text-white font-bold uppercase text-sm px-5 whitespace-nowrap transition">
                            + Add
                          </button>
                        </div>
                      </div>

                      {/* session time */}
                      {(() => {
                        const usual = program?.sessionTime ?? '';
                        const t = splitTime(blockTime(b, usual));
                        const set = (start: string, end: string) =>
                          update(b.id, { sessionTime: start && end ? `${to12(start)} – ${to12(end)}` : undefined });
                        return (
                          <div>
                            <label className={label}>Session time</label>
                            <div className="flex flex-wrap items-center gap-2">
                              <input type="time" aria-label="Start time" className={`${input} !w-auto`} value={t.start} onChange={(e) => set(e.target.value, t.end || e.target.value)} />
                              <span className="text-slate-400">to</span>
                              <input type="time" aria-label="End time" className={`${input} !w-auto`} value={t.end} onChange={(e) => set(t.start || e.target.value, e.target.value)} />
                              {b.sessionTime && (
                                <button type="button" onClick={() => update(b.id, { sessionTime: undefined })} className="text-sm text-navy underline">
                                  Use usual time
                                </button>
                              )}
                            </div>
                            <p className="text-xs text-slate-500 mt-1.5">
                              {b.sessionTime ? 'Custom time for this block.' : `Usual time for ${program?.ageGroup ?? 'this program'}: ${usual}.`}
                            </p>
                          </div>
                        );
                      })()}

                      <details className="bg-slate-50 border border-slate-200 p-3 text-sm text-navy">
                        <summary className="cursor-pointer font-semibold">Quick fill from a date range</summary>
                        <p className="text-slate-500 mt-2 mb-3">Fills in every {program?.trainingDays} between two dates (replaces the dates above).</p>
                        <div className="flex flex-wrap gap-2 items-end">
                          <div>
                            <label className={label}>First day</label>
                            <input type="date" className={input} value={r.start} onChange={(e) => setRanges((x) => ({ ...x, [b.id]: { ...r, start: e.target.value } }))} />
                          </div>
                          <div>
                            <label className={label}>Last day</label>
                            <input type="date" className={input} value={r.end} onChange={(e) => setRanges((x) => ({ ...x, [b.id]: { ...r, end: e.target.value } }))} />
                          </div>
                          <button type="button" onClick={() => fill(b)} className="bg-navy text-white font-bold uppercase text-sm px-4 py-3">
                            Fill dates
                          </button>
                        </div>
                      </details>
                    </div>

                    <div className="flex border-t border-slate-200 text-sm font-semibold">
                      <button type="button" onClick={() => duplicate(b)} className="flex-1 py-3 text-navy hover:bg-slate-50 transition">
                        Duplicate +2 weeks
                      </button>
                      <button type="button" onClick={() => removeBlock(b)} className="flex-1 py-3 text-red-600 hover:bg-red-50 border-l border-slate-200 transition">
                        Delete
                      </button>
                    </div>
                  </section>
                );
              })}

              {/* big add card at the end of the list */}
              <button
                type="button"
                onClick={addBlock}
                className="min-h-[12rem] border-2 border-dashed border-slate-300 hover:border-orange hover:bg-white text-slate-500 hover:text-orange flex flex-col items-center justify-center gap-2 transition"
              >
                <span className="font-display font-black text-5xl leading-none">+</span>
                <span className="font-bold uppercase tracking-wider text-sm">Add another block</span>
              </button>
            </div>

            {/* sticky action bar */}
            <div className="fixed bottom-0 inset-x-0 z-30 bg-navy-dark border-t-2 border-orange">
              <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap gap-3 items-center">
                <button type="button" onClick={addBlock} className="border border-white/30 text-white hover:bg-white/10 font-bold uppercase text-sm px-5 py-3 transition">
                  + Add a block
                </button>
                <div className="flex-1 text-sm text-white/70">{dirty ? 'You have unsaved changes' : 'All changes saved'}</div>
                <button type="button" onClick={save} disabled={!dirty} className="bg-orange hover:bg-orange-dark text-white font-bold uppercase tracking-wider text-sm px-8 py-3 transition disabled:opacity-40 disabled:cursor-not-allowed">
                  Save changes
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
