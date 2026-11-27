// Morning Skate Hockey page – fonts below are loaded for this route only
import type { Metadata } from 'next';
import Image from 'next/image';
import { Kanit, Rajdhani, Red_Hat_Display } from 'next/font/google';
import { notFound } from 'next/navigation';
import { MORNING_SKATE_LIVE, morningSkatePrograms, sharedFacts, location } from '@/content/morningSkate';
import { readBlocks } from '@/lib/skateStore';
import MorningSkateRegistration from '@/components/MorningSkateRegistration';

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
                Each block delivers the complete six-pillar experience. Rotating drill packages keep training fresh for returning
                players while allowing new players to join any block.
              </p>
            </div>
            <a href="#register" className="btn-primary px-8 py-4 text-sm mt-8">
              Register Now
            </a>
          </div>
        </div>
      </section>

      {/* TRAINING METHODOLOGY – one block per age group */}
      {morningSkatePrograms.map((program, pi) => {
        const rows = Math.ceil(program.pillars.length / 2);
        return (
          <section key={program.id} id={program.id} className={`py-24 scroll-mt-20 ${pi % 2 === 0 ? 'bg-navy' : 'bg-navy-dark'}`}>
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <p className={`${rajdhani.className} uppercase tracking-[0.3em] text-orange text-sm mb-3`}>
                Training Methodology | {program.ageGroup}
              </p>
              <h2 className={`${kanit.className} uppercase leading-[0.95] text-4xl md:text-6xl`}>
                <span className="block" style={silverText}>{program.sessionsWord} sessions.</span>
                <span className="block" style={orangeText}>{program.sessionsWord} development pillars.</span>
              </h2>
              <p className={`${rajdhani.className} uppercase tracking-[0.3em] text-white/80 mt-4 ${program.intro ? 'mb-6' : 'mb-12'}`}>
                Purposeful training. Game-speed execution.
              </p>
              {program.intro && <p className="text-white/75 text-base leading-relaxed max-w-3xl mb-12">{program.intro}</p>}

              <div className={`grid md:grid-flow-col md:grid-cols-2 border-t border-white/10 ${rows === 2 ? 'md:grid-rows-2' : 'md:grid-rows-3'}`}>
                {program.pillars.map((pillar, idx) => (
                  <div
                    key={pillar.title}
                    className={`flex items-center gap-5 sm:gap-6 py-6 border-b border-white/10 ${
                      idx >= rows ? 'md:border-l md:pl-10' : 'md:pr-10'
                    }`}
                  >
                    <div className={`${kanit.className} text-5xl sm:text-6xl leading-none w-[4.5rem] sm:w-24 flex-shrink-0`} style={orangeText}>
                      {String(idx + 1).padStart(2, '0')}
                    </div>
                    <div className="border-l border-white/20 pl-5 sm:pl-6">
                      <h3 className={`${rajdhani.className} font-bold uppercase tracking-wide text-lg leading-tight`}>{pillar.title}</h3>
                      <p className="text-white/70 text-sm leading-relaxed mt-1">{pillar.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <p className={`${kanit.className} uppercase text-xl md:text-2xl mt-10`}>
                One consistent curriculum. Fresh drills and challenges every block.
              </p>
              <p className="text-white/60 text-sm mt-2 max-w-3xl">
                Each block delivers the complete {program.sessionsWord.toLowerCase()}-pillar experience. Rotating drill packages keep
                training fresh for returning players while allowing new players to join any block.
              </p>
            </div>
          </section>
        );
      })}

      {/* PROGRAM OVERVIEW */}
      <section className="py-24 bg-navy">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className={`${kanit.className} uppercase leading-[0.95] text-4xl md:text-6xl`}>
            <span className="block" style={silverText}>Built for players</span>
            <span className="block" style={orangeText}>who want more.</span>
          </h2>
          <p className={`${rajdhani.className} uppercase tracking-[0.3em] text-white/80 mt-4 mb-6`}>
            A focused, high-intensity development experience.
          </p>
          <p className="text-white/75 text-base leading-relaxed max-w-3xl mb-10">
            Morning Skate delivers small-group, high-tempo hockey training designed to maximize repetitions, maintain intensity and
            challenge players through purposeful, game-speed development.
          </p>

          <div className="grid lg:grid-cols-2 gap-8">
            {morningSkatePrograms.map((program) => (
              <article key={program.id} className="relative bg-navy-dark border border-white/10 overflow-hidden flex flex-col">
                <div className="h-1.5 bg-gradient-to-r from-orange via-[#F2601F] to-transparent" />

                {/* header: age group + price */}
                <div className="flex items-end justify-between gap-4 px-6 sm:px-8 pt-7 pb-6">
                  <div>
                    <div className={`${rajdhani.className} uppercase tracking-[0.3em] text-white/60 text-xs`}>Age group</div>
                    <h3 className={`${kanit.className} uppercase leading-none text-5xl sm:text-6xl`} style={orangeText}>
                      {program.ageGroup}
                    </h3>
                  </div>
                  <div className="text-right">
                    <div className={`${kanit.className} leading-none text-4xl sm:text-5xl`}>${program.priceCad.toFixed(2)}</div>
                    <div className={`${rajdhani.className} uppercase tracking-[0.2em] text-white/60 text-xs mt-1`}>per block</div>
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

          <p className="text-white/60 text-sm mt-6 max-w-3xl">
            Every block provides a complete development experience through a consistent curriculum and rotating drills designed to
            challenge both new and returning players.
          </p>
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

          <MorningSkateRegistration fontClassName={rajdhani.className} blocks={blocks} />
        </div>
      </section>
    </div>
  );
}
