// Morning Skate Hockey page – fonts below are loaded for this route only
import type { Metadata } from 'next';
import Image from 'next/image';
import { Kanit, Rajdhani, Red_Hat_Display } from 'next/font/google';
import { notFound } from 'next/navigation';
import { MORNING_SKATE_LIVE, morningSkatePrograms, sharedFacts, location } from '@/content/morningSkate';
import { readBlocks } from '@/lib/skateStore';
import MorningSkateRegistrationSteps from '@/components/MorningSkateRegistrationSteps';

const kanit = Kanit({ subsets: ['latin'], weight: ['800', '900'], style: 'italic', display: 'swap' });
const rajdhani = Rajdhani({ subsets: ['latin'], weight: ['500', '600', '700'], display: 'swap' });
const redHat = Red_Hat_Display({ subsets: ['latin'], weight: ['400', '500', '600'], display: 'swap' });

// metallic gradient + shadow headline text, like the program PDF
const gradientText = (colors: string): React.CSSProperties => ({
  backgroundImage: `linear-gradient(180deg, ${colors})`,
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.65))',
});
const orangeText = gradientText('#FF9A2E 0%, #F2601F 50%, #C9360F 100%');
const silverText = gradientText('#FFFFFF 0%, #E6E7EA 45%, #9EA1A9 100%');

export const metadata: Metadata = {
  title: 'Morning Skate Hockey | Villani Sports Group',
  description:
    'Morning Skate is an early-morning, high-tempo hockey development program for competitive U10–U13 minor hockey players at Canlan Etobicoke.',
};

export default async function MorningSkatePage({ searchParams }: { searchParams: { registered?: string; cancelled?: string } }) {
  if (!MORNING_SKATE_LIVE) notFound();
  const blocks = await readBlocks();

  return (
    <div className={`${redHat.className} bg-navy-dark text-white`}>
      {/* HERO */}
      <section className="relative pt-52 md:pt-64 pb-24 overflow-hidden bg-gradient-to-br from-navy-dark via-navy to-navy-dark">
        <div className="absolute top-0 left-0 right-0 h-1 bg-orange" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[320px_1fr] gap-12 items-center">
          <Image
            src="/morning-skate-logo.png"
            alt="Morning Skate Hockey – powered by Villani Sports Group"
            width={1171}
            height={1149}
            priority
            className="w-64 lg:w-full mx-auto"
          />
          <div>
            <h1 className={`${kanit.className} uppercase leading-[0.95] text-5xl md:text-7xl`}>
              <span
                className="block"
                style={orangeText}
              >
                We skate,
              </span>
              <span
                className="block"
                style={silverText}
              >
                while they sleep.
              </span>
            </h1>
            <p className={`${rajdhani.className} uppercase tracking-[0.3em] text-white/80 text-lg mt-5 mb-6`}>
              High-Tempo Hockey Development
            </p>
            <div className="space-y-4 text-white/80 text-lg leading-relaxed max-w-2xl">
              <p>
                Morning Skate is an early-morning hockey development program designed for competitive minor hockey players
                committed to elevating their game.
              </p>
              <p>
                Every Morning Skate block follows a high-tempo structured curriculum delivered over two weeks. Through continuous flow drills,
                purposeful repetitions and game-like situations, players develop the skills, hockey IQ and decision-making required
                to execute at speed.
              </p>
            </div>
            <div className="mt-8 max-w-2xl">
              <p className={`${kanit.className} uppercase text-xl md:text-2xl`}>
                One consistent curriculum. Fresh drills and challenges every block.
              </p>
              <p className="text-white/60 text-sm mt-2">
                Each block delivers the complete training experience. Rotating drill packages keep training fresh for returning
                players while allowing new players to join any block.
              </p>
            </div>
            <a href="#register" className="btn-primary px-8 py-4 text-sm mt-8">
              Register Now
            </a>
          </div>
        </div>
      </section>

      {/* U10/U11 TRAINING METHODOLOGY – light section with four cards */}
      {(() => {
        const program = morningSkatePrograms[0];
        return (
          <section className="relative py-24 bg-white text-navy">
            <div className="absolute top-0 left-0 right-0 h-1 bg-orange" />
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mb-5">
                <span
                  className={`${kanit.className} inline-flex items-center bg-orange text-white uppercase tracking-wider text-xl sm:text-3xl pl-8 pr-8 py-3`}
                  style={{ clipPath: 'polygon(14px 0, 100% 0, calc(100% - 14px) 100%, 0 100%)' }}
                >
                  {program.ageGroup}
                </span>
              </div>
              <h2 className={`${kanit.className} uppercase leading-[0.95] text-4xl md:text-6xl text-navy`}>
                {program.sessionsWord} sessions.
                <span className="block text-orange">{program.sessionsWord} development pillars.</span>
              </h2>
              <p className={`${rajdhani.className} uppercase tracking-[0.3em] text-navy/70 mt-4`}>
                Purposeful training. Game-speed execution.
              </p>
              <div className="flex items-stretch mt-8 mb-10">
                <div
                  className={`${rajdhani.className} flex items-center bg-navy text-white uppercase tracking-[0.22em] text-xs sm:text-sm font-bold pl-5 pr-7 py-2.5`}
                  style={{ clipPath: 'polygon(0 0, 100% 0, calc(100% - 14px) 100%, 0 100%)' }}
                >
                  Training Methodology
                </div>
                <div className="ml-4 flex-1 self-center flex flex-col gap-1">
                  <div className="h-0.5 bg-orange/60" />
                  <div className="h-px bg-navy/15" />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {program.pillars.map((pillar, idx) => (
                  <div key={pillar.title} className="relative bg-slate-50 border border-navy/10 border-t-4 border-t-orange p-6 pt-8 shadow-sm">
                    <div className={`${kanit.className} absolute top-2 right-4 text-7xl leading-none text-navy/[0.07]`}>
                      {String(idx + 1).padStart(2, '0')}
                    </div>
                    <div className={`${kanit.className} text-orange text-3xl leading-none mb-3`}>{String(idx + 1).padStart(2, '0')}</div>
                    <h3 className={`${rajdhani.className} font-bold uppercase tracking-wide text-lg leading-tight mb-2`}>{pillar.title}</h3>
                    <p className="text-navy/70 text-sm leading-relaxed">{pillar.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        );
      })()}

      {/* U12/U13 TRAINING METHODOLOGY – navy section with six cards */}
      {(() => {
        const program = morningSkatePrograms[1];
        const n = (i: number) => String(i + 1).padStart(2, '0');
        const sub = 'Purposeful training. Game-speed execution.';
        const wrap = 'max-w-6xl mx-auto px-4 sm:px-6 lg:px-8';
        return (
          <>
            {/* six cards (3 x 2) */}
            <section className="relative py-24 bg-navy text-white">
              <div className="absolute top-0 left-0 right-0 h-1 bg-orange" />
              <div className={wrap}>
                <div className="mb-5">
                  <span
                    className={`${kanit.className} inline-flex items-center bg-orange text-white uppercase tracking-wider text-xl sm:text-3xl pl-8 pr-8 py-3`}
                    style={{ clipPath: 'polygon(14px 0, 100% 0, calc(100% - 14px) 100%, 0 100%)' }}
                  >
                    {program.ageGroup}
                  </span>
                </div>
                <h2 className={`${kanit.className} uppercase leading-[0.95] text-4xl md:text-6xl text-white`}>
                  {program.sessionsWord} sessions.
                  <span className="block text-orange">{program.sessionsWord} development pillars.</span>
                </h2>
                <p className={`${rajdhani.className} uppercase tracking-[0.3em] text-white/80 mt-4`}>{sub}</p>
                <div className="flex items-stretch mt-8 mb-10">
                  <div
                    className={`${rajdhani.className} flex items-center bg-white text-navy uppercase tracking-[0.22em] text-xs sm:text-sm font-bold pl-5 pr-7 py-2.5`}
                    style={{ clipPath: 'polygon(0 0, 100% 0, calc(100% - 14px) 100%, 0 100%)' }}
                  >
                    Training Methodology
                  </div>
                  <div className="ml-4 flex-1 self-center flex flex-col gap-1">
                    <div className="h-0.5 bg-orange/70" />
                    <div className="h-px bg-white/20" />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {program.pillars.map((p, i) => (
                    <div key={p.title} className="relative bg-white border border-navy/10 border-t-4 border-t-orange p-6 pt-8 shadow-md">
                      <div className={`${kanit.className} absolute top-2 right-4 text-7xl leading-none text-navy/[0.07]`}>{n(i)}</div>
                      <div className={`${kanit.className} text-orange text-3xl leading-none mb-3`}>{n(i)}</div>
                      <h3 className={`${rajdhani.className} font-bold uppercase tracking-wide text-lg leading-tight mb-2 text-navy`}>{p.title}</h3>
                      <p className="text-navy/70 text-sm leading-relaxed">{p.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </>
        );
      })()}

      {/* PROGRAM OVERVIEW */}
      <section className="relative py-24 bg-navy-dark overflow-hidden">
        <div className="absolute -right-48 -top-48 w-[40rem] h-[40rem] rounded-full bg-orange/10 blur-3xl" aria-hidden="true" />
        <div className="absolute top-0 left-0 right-0 h-px bg-white/10" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className={`${kanit.className} uppercase leading-[0.95] text-4xl md:text-6xl`}>
            <span className="block" style={silverText}>Built for players</span>
            <span className="block" style={orangeText}>who want more.</span>
          </h2>
          <p className={`${rajdhani.className} uppercase tracking-[0.3em] text-white/80 mt-4 mb-10`}>
            A focused, high-intensity development experience.
          </p>

          <div className="grid lg:grid-cols-2 gap-8">
            {morningSkatePrograms.map((program) => (
              <article key={program.id} className="relative bg-navy-dark border border-white/10 overflow-hidden flex flex-col">
                <div className="h-1.5 bg-gradient-to-r from-orange via-[#F2601F] to-transparent" />

                {/* header: age group + price */}
                <div className="flex items-end justify-between gap-4 px-6 sm:px-8 pt-7 pb-6">
                  <div>
                    <h3 className={`${kanit.className} uppercase leading-none text-5xl sm:text-6xl`} style={orangeText}>
                      {program.ageGroup}
                    </h3>
                    <div className={`${rajdhani.className} uppercase tracking-[0.3em] text-white/60 text-xs mt-2`}>Age group</div>
                  </div>
                  <div className="text-right">
                    <div className={`${kanit.className} leading-none text-4xl sm:text-5xl`}>${program.priceCad.toFixed(2)}</div>
                    <div className={`${rajdhani.className} uppercase tracking-[0.2em] text-white/60 text-xs mt-1`}>per block + HST</div>
                  </div>
                </div>

                {/* headline stats */}
                <div className="grid grid-cols-3 border-y border-white/10 bg-white/[0.03] text-center">
                  {[
                    { big: String(program.sessions), small: 'on-ice sessions' },
                    { big: program.trainingDays.split(' / ').map((d) => d.slice(0, 3)).join(' · '), small: 'training days' },
                    { big: program.sessionTime.replace(/ AM/g, '').replace(' – ', '–') + ' AM', small: 'session time' },
                  ].map((s, i) => (
                    <div key={s.small} className={`px-2 py-5 ${i > 0 ? 'border-l border-white/10' : ''}`}>
                      <div className={`${rajdhani.className} font-bold text-xl sm:text-2xl leading-tight`}>{s.big}</div>
                      <div className={`${rajdhani.className} uppercase tracking-[0.15em] text-white/60 text-[11px] sm:text-xs mt-1`}>
                        {s.small}
                      </div>
                    </div>
                  ))}
                </div>

                {/* details list */}
                <dl className="px-6 sm:px-8 py-4 flex-1">
                  {sharedFacts.map((fact) => (
                    <div key={fact.label} className="flex justify-between gap-4 py-3 border-b border-white/10 last:border-b-0">
                      <dt className={`${rajdhani.className} uppercase tracking-[0.15em] text-white/60 text-sm`}>{fact.label}</dt>
                      <dd className={`${rajdhani.className} font-semibold text-lg text-right`}>{fact.value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="px-6 sm:px-8 pb-8">
                  <p className={`${kanit.className} uppercase text-sm sm:text-base mb-5`}>
                    {program.sessionsWord} sessions. {program.sessionsWord} development pillars.{' '}
                    <span className="text-orange">One complete training experience.</span>
                  </p>
                  <a href="#register" className="btn-primary w-full py-4 text-sm text-center">
                    Register for {program.ageGroup}
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="relative border border-white/10 bg-white/[0.03] px-6 py-4 mt-10 max-w-md">
            <span className="absolute left-0 top-4 bottom-4 w-1 bg-orange" aria-hidden="true" />
            <div className={`${rajdhani.className} uppercase tracking-[0.2em] text-white/70 text-sm`}>Location</div>
            <div className={`${rajdhani.className} font-bold text-xl`}>{location.name}</div>
            <div className="text-white/70 text-sm mt-0.5">{location.address}</div>
          </div>
        </div>
      </section>

      {/* REGISTRATION */}
      <section id="register" className="relative py-24 rink-bg scroll-mt-20">
        <div className="absolute top-0 left-0 right-0 h-1 bg-orange" />
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className={`${kanit.className} uppercase leading-[0.95] text-4xl md:text-5xl mb-4`}>Reserve a spot</h2>
          <p className="text-white/70 mb-8">
            Choose your age group, complete the form below, then pay securely online. 12–15 skaters per group.
          </p>

          {searchParams.cancelled && (
            <div className="border border-white/20 bg-white/5 p-6 mb-8" role="status">
              <p className="text-white/80 text-sm">Payment was cancelled. Your spot is not reserved until payment is complete.</p>
            </div>
          )}

          <MorningSkateRegistrationSteps fontClassName={rajdhani.className} blocks={blocks} />
        </div>
      </section>
    </div>
  );
}
