'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { autoDates, formatDay, morningSkatePrograms, type StoredBlock } from '@/content/morningSkate';

const input = 'w-full border border-gray-300 px-3 py-2.5 text-base text-navy bg-white focus:outline-none focus:border-orange';
const label = 'block text-xs font-bold uppercase tracking-wider text-navy mb-1';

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

  return (
    <main className="min-h-screen bg-gray-100 pt-32 pb-24">
      <div className="max-w-3xl mx-auto px-4">
        <h1 className="font-display font-black text-3xl text-navy uppercase mb-1">Morning Skate dates</h1>
        <p className="text-gray-600 mb-6">
          Add, change or remove the date blocks people can register for. Registration never locks – a block stays open after it
          starts and disappears from the form once its last session has passed.
        </p>

        <div className="bg-white border border-gray-200 p-4 mb-6 flex gap-3 items-end">
          <div className="flex-1">
            <label className={label} htmlFor="pw">Admin password</label>
            <input id="pw" ref={passwordRef} type="password" className={input} autoComplete="current-password" />
          </div>
          <button onClick={load} className="bg-navy text-white font-bold uppercase text-sm px-5 py-3">Unlock</button>
        </div>

        {message && <p role="status" className="border border-orange bg-orange/10 text-navy p-3 mb-6 text-sm">{message}</p>}

        {blocks && (
          <div className="space-y-6">
            {blocks.length === 0 && <p className="text-gray-600">No blocks yet. Add one below.</p>}
            {blocks.map((b) => {
              const program = morningSkatePrograms.find((p) => p.id === b.program);
              const r = ranges[b.id] ?? { start: '', end: '' };
              return (
                <section key={b.id} className="bg-white border border-gray-200 p-5 space-y-4">
                  <div className="grid sm:grid-cols-[1fr_auto] gap-4 items-end">
                    <div>
                      <label className={label}>Age group</label>
                      <select className={input} value={b.program} onChange={(e) => update(b.id, { program: e.target.value })}>
                        {morningSkatePrograms.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.ageGroup} – {p.sessions} sessions ({p.trainingDays})
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="pb-1 space-y-2">
                      <label className="flex items-center gap-2 text-sm text-navy">
                        <input type="checkbox" className="w-4 h-4 accent-orange" checked={!!b.closed} onChange={(e) => update(b.id, { closed: e.target.checked })} />
                        Not open yet (shows &quot;Registration opens soon&quot;)
                      </label>
                      <label className="flex items-center gap-2 text-sm text-navy">
                        <input type="checkbox" className="w-4 h-4 accent-orange" checked={!!b.full} onChange={(e) => update(b.id, { full: e.target.checked })} />
                        Mark as full
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className={label}>
                      Session dates ({b.sessionDates.length}
                      {program && b.sessionDates.length !== program.sessions ? ` – this program normally has ${program.sessions}` : ''})
                    </label>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {b.sessionDates.length === 0 && <span className="text-gray-400 text-sm">No dates yet</span>}
                      {b.sessionDates.map((d) => (
                        <span key={d} className="inline-flex items-center gap-2 bg-gray-100 border border-gray-300 px-3 py-1.5 text-sm text-navy">
                          {formatDay(d)}, {d.slice(0, 4)}
                          <button
                            type="button"
                            aria-label={`Remove ${d}`}
                            className="text-gray-500 hover:text-red-600 font-bold"
                            onClick={() => update(b.id, { sessionDates: b.sessionDates.filter((x) => x !== d) })}
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <input type="date" className={input} value={newDate[b.id] ?? ''} onChange={(e) => setNewDate((n) => ({ ...n, [b.id]: e.target.value }))} />
                      <button type="button" onClick={() => addDate(b)} className="border border-navy text-navy font-bold uppercase text-sm px-4 whitespace-nowrap">
                        Add date
                      </button>
                    </div>
                  </div>

                  <details className="border border-gray-200 p-3 text-sm text-navy">
                    <summary className="cursor-pointer font-semibold">Quick fill from a date range</summary>
                    <p className="text-gray-600 mt-2 mb-3">
                      Fills in every {program?.trainingDays} between two dates (replaces the dates above).
                    </p>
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

                  <div className="flex gap-5">
                    <button type="button" onClick={() => duplicate(b)} className="text-navy text-sm underline">
                      Duplicate +2 weeks
                    </button>
                    <button type="button" onClick={() => removeBlock(b)} className="text-red-600 text-sm underline">
                      Delete this block
                    </button>
                  </div>
                </section>
              );
            })}

            <div className="flex flex-wrap gap-3 items-center sticky bottom-4 bg-gray-100/90 backdrop-blur py-3">
              <button type="button" onClick={addBlock} className="border border-navy text-navy font-bold uppercase text-sm px-5 py-3 bg-white">
                + Add a block
              </button>
              <button type="button" onClick={save} disabled={!dirty} className="btn-primary px-8 py-3 text-sm disabled:opacity-50">
                Save changes
              </button>
              {dirty && <span className="text-sm text-gray-600">Unsaved changes</span>}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
