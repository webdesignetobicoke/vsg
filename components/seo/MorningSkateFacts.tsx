// Live Morning Skate details, read from content/morningSkate.ts so they always match /morning-skate.
import Link from 'next/link';
import { morningSkatePrograms, sharedFacts, location } from '@/content/morningSkate';

export default function MorningSkateFacts() {
  return (
    <aside className="bg-navy text-white p-8 shadow-lg border-t-4 border-orange" aria-labelledby="program-at-a-glance">
      <h2 id="program-at-a-glance" className="font-display font-black text-2xl uppercase tracking-tight mb-6">
        Morning Skate at a Glance
      </h2>
      <dl className="divide-y divide-white/10">
        {morningSkatePrograms.map((p) => (
          <div key={p.id} className="py-4">
            <dt className="text-orange font-display font-bold uppercase tracking-wider text-lg">{p.ageGroup}</dt>
            <dd className="text-white/80 text-base leading-relaxed">
              {p.sessions} sessions · {p.trainingDays} · {p.sessionTime}
              <br />${p.priceCad.toFixed(2)} per block + HST
            </dd>
          </div>
        ))}
        {sharedFacts.map((f) => (
          <div key={f.label} className="flex justify-between gap-4 py-3">
            <dt className="text-white/60 uppercase tracking-wider text-sm">{f.label}</dt>
            <dd className="font-semibold text-right">{f.value}</dd>
          </div>
        ))}
        <div className="py-4">
          <dt className="text-white/60 uppercase tracking-wider text-sm">Location</dt>
          <dd className="font-semibold">{location.name}</dd>
          <dd className="text-white/70 text-sm">{location.address}</dd>
        </div>
      </dl>
      <Link href="/morning-skate#register" className="btn-primary w-full text-center mt-6">
        See Dates &amp; Register
      </Link>
    </aside>
  );
}
