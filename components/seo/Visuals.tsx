// Visual blocks for SEO articles and pages: stat tiles, bar charts, tables, step diagrams, callouts and templates.
// Server-rendered, no client JavaScript and no extra dependencies.
import type { Visual, VideoSlot } from '@/lib/seo';

const figureBase = 'my-10 bg-white border border-gray-100 shadow-sm';

function StatGrid({ v }: { v: Extract<Visual, { type: 'stats' }> }) {
  return (
    <figure className={`${figureBase} p-6`}>
      {v.title && <h3 className="font-display font-bold text-xl text-navy uppercase tracking-tight mb-4">{v.title}</h3>}
      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {v.stats.map((s) => (
          <div key={s.label} className="border-l-4 border-orange bg-slate-custom px-5 py-4">
            <dd className="font-display font-black text-3xl md:text-4xl text-navy leading-none">{s.value}</dd>
            <dt className="text-gray-600 text-sm uppercase tracking-wider mt-2">{s.label}</dt>
          </div>
        ))}
      </dl>
      {v.source && <figcaption className="text-gray-500 text-sm mt-4">Source: {v.source}</figcaption>}
    </figure>
  );
}

// Horizontal single-series bar chart. One colour (navy), value labels at the bar end, table view below.
function BarChart({ v }: { v: Extract<Visual, { type: 'bar' }> }) {
  const max = Math.max(...v.data.map((d) => d.value));
  return (
    <figure className={`${figureBase} p-6`}>
      <h3 className="font-display font-bold text-xl text-navy uppercase tracking-tight">{v.title}</h3>
      {v.caption && <p className="text-gray-500 text-sm mt-1">{v.caption}</p>}
      <ul className="mt-6 space-y-4" aria-hidden="true">
        {v.data.map((d) => (
          <li key={d.label} className="group" title={`${d.label}: ${d.display}`}>
            <div className="text-gray-700 text-sm font-semibold mb-1">{d.label}</div>
            <div className="flex items-center gap-3">
              <div className="flex-1 h-7 bg-slate-custom">
                <div
                  className="h-full bg-navy rounded-r group-hover:bg-orange transition-colors"
                  style={{ width: `${Math.max((d.value / max) * 100, 2)}%` }}
                />
              </div>
              <span className="w-28 shrink-0 text-navy font-display font-bold text-lg tabular-nums">{d.display}</span>
            </div>
          </li>
        ))}
      </ul>
      <details className="mt-5 text-sm">
        <summary className="cursor-pointer text-orange font-semibold">View as table</summary>
        <table className="mt-3 w-full text-left">
          <caption className="sr-only">{v.title}</caption>
          <tbody>
            {v.data.map((d) => (
              <tr key={d.label} className="border-b border-gray-100">
                <th scope="row" className="py-2 pr-4 font-normal text-gray-700">{d.label}</th>
                <td className="py-2 text-navy font-semibold">{d.display}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
      {/* screen readers get the same data as a list */}
      <ul className="sr-only">
        {v.data.map((d) => (
          <li key={d.label}>{`${d.label}: ${d.display}`}</li>
        ))}
      </ul>
      {v.source && <figcaption className="text-gray-500 text-sm mt-4">Source: {v.source}</figcaption>}
    </figure>
  );
}

function DataTable({ v }: { v: Extract<Visual, { type: 'table' }> }) {
  return (
    <figure className={`${figureBase} overflow-hidden`}>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm md:text-base">
          <caption className="text-left px-6 pt-6 pb-4 font-display font-bold text-xl text-navy uppercase tracking-tight">{v.title}</caption>
          <thead>
            <tr className="bg-navy text-white">
              {v.columns.map((c) => (
                <th key={c} scope="col" className="px-4 py-3 font-display font-bold uppercase tracking-wide text-sm">{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {v.rows.map((r, i) => (
              <tr key={r[0]} className={i % 2 ? 'bg-slate-custom' : 'bg-white'}>
                {r.map((cell, j) =>
                  j === 0 ? (
                    <th key={j} scope="row" className="px-4 py-3 font-semibold text-navy align-top">{cell}</th>
                  ) : (
                    <td key={j} className="px-4 py-3 text-gray-700 align-top">{cell}</td>
                  )
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {v.note && <figcaption className="text-gray-500 text-sm px-6 py-4">{v.note}</figcaption>}
    </figure>
  );
}

function Steps({ v }: { v: Extract<Visual, { type: 'steps' }> }) {
  return (
    <figure className={`${figureBase} p-6`}>
      <h3 className="font-display font-bold text-xl text-navy uppercase tracking-tight mb-6">{v.title}</h3>
      <ol className="relative border-l-2 border-orange/40 ml-4 space-y-6">
        {v.steps.map((s, i) => (
          <li key={s.title} className="pl-8 relative">
            <span className="absolute -left-[17px] top-0 w-8 h-8 bg-orange text-white font-display font-black flex items-center justify-center" aria-hidden="true">
              {i + 1}
            </span>
            <div className="font-display font-bold text-lg text-navy">{s.title}</div>
            <p className="text-gray-700 leading-relaxed">{s.text}</p>
          </li>
        ))}
      </ol>
    </figure>
  );
}

function Callout({ v }: { v: Extract<Visual, { type: 'callout' }> }) {
  return (
    <aside className="my-10 bg-navy text-white p-6 border-l-4 border-orange">
      <div className="font-display font-bold text-xl uppercase tracking-tight mb-2">{v.title}</div>
      <p className="text-white/80 leading-relaxed">{v.text}</p>
    </aside>
  );
}

function Template({ v }: { v: Extract<Visual, { type: 'template' }> }) {
  return (
    <figure className={`${figureBase} p-6`}>
      <h3 className="font-display font-bold text-xl text-navy uppercase tracking-tight mb-4">{v.title}</h3>
      <div className="bg-slate-custom border border-dashed border-navy/30 p-5 font-mono text-sm text-gray-800 whitespace-pre-wrap leading-relaxed">
        {v.lines.join('\n\n')}
      </div>
      <p className="text-gray-500 text-sm mt-3">Select the text above to copy it, then replace everything in [square brackets].</p>
    </figure>
  );
}

export function VisualBlock({ v }: { v: Visual }) {
  switch (v.type) {
    case 'stats':
      return <StatGrid v={v} />;
    case 'bar':
      return <BarChart v={v} />;
    case 'table':
      return <DataTable v={v} />;
    case 'steps':
      return <Steps v={v} />;
    case 'callout':
      return <Callout v={v} />;
    case 'template':
      return <Template v={v} />;
  }
}

// YouTube embed with a fixed 16:9 box (no layout shift). Renders nothing until a video ID is set.
export function VideoEmbed({ video }: { video?: VideoSlot }) {
  if (!video?.youtubeId) return null;
  return (
    <figure className="my-10">
      <div className="relative w-full aspect-video bg-navy">
        <iframe
          className="absolute inset-0 w-full h-full"
          src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}`}
          title={video.title}
          loading="lazy"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
      <figcaption className="text-gray-500 text-sm mt-2">{video.title}</figcaption>
    </figure>
  );
}

