import { MapPin, Navigation } from 'lucide-react'
import { invitation, mapsUrl } from '@/lib/invitation'
import { DividerFlourish } from './ornaments'
import { Reveal } from './reveal'

export function VenueSection() {
  return (
    <section
      id="venue"
      aria-labelledby="venue-heading"
      className="relative isolate overflow-hidden px-5 py-24 sm:px-6 sm:py-28 lg:py-36"
    >
      <div aria-hidden="true" className="atmos-venue pointer-events-none absolute inset-0 -z-10" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className="flex justify-center">
          <figure className="relative w-[78%] max-w-[22rem] sm:w-[58%] lg:w-full">
            <div
              aria-hidden="true"
              className="absolute inset-x-6 bottom-2 top-10 -z-10 rounded-t-full bg-[radial-gradient(65%_60%_at_50%_45%,rgba(233,213,168,0.55),rgba(255,248,238,0)_72%)]"
            />
            <img
              src="/images/church.png"
              width={626}
              height={1002}
              loading="lazy"
              alt="Champagne-gold engraving of a traditional Catholic church with a central spire crowned by a cross, a rose window and arched doors."
              className="h-auto w-full drop-shadow-[0_18px_24px_rgba(168,137,85,0.25)]"
            />
            <figcaption className="sr-only">
              {invitation.church.name} Church, Savannah, Georgia
            </figcaption>
          </figure>
        </Reveal>

        <div className="text-center lg:text-left">
          <Reveal>
            <p className="eyebrow">The Church</p>
          </Reveal>
          <Reveal delay={90}>
            <h2
              id="venue-heading"
              className="mt-3 text-balance font-script text-[clamp(2.7rem,6vw,4.2rem)] leading-[1.08] text-ink"
            >
              {invitation.church.name}
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-2 font-serif text-[0.76rem] font-semibold uppercase tracking-[0.28em] text-rose-deep sm:text-[0.86rem]">
              {invitation.church.kind}
            </p>
          </Reveal>
          <Reveal delay={180} className="draw-live mx-auto mt-4 flex justify-center lg:mx-0 lg:justify-start">
            <DividerFlourish className="w-[min(80%,15rem)] text-gold" />
          </Reveal>

          <Reveal delay={230}>
            <div className="mt-6 flex items-start justify-center gap-3 lg:justify-start">
              <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/70 bg-ivory text-gold-text shadow-[0_6px_12px_-6px_rgba(168,137,85,0.6)]">
                <MapPin aria-hidden="true" className="h-[1.05rem] w-[1.05rem]" />
              </span>
              <address className="font-serif text-[1.05rem] not-italic leading-[1.65] text-ink sm:text-[1.15rem]">
                {invitation.church.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </div>
          </Reveal>

          <Reveal delay={280}>
            <p className="mx-auto mt-6 max-w-[32rem] text-pretty font-body text-[0.95rem] leading-[1.85] text-ink/85 lg:mx-0">
              The Holy Sacrifice of the Mass will be offered at ten o’clock in the morning, followed
              by a procession of the First Communicants. The church opens at half past nine; the
              garden door on Rosewood Lane has level access for wheelchairs and prams.
            </p>
          </Reveal>

          <Reveal delay={330}>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-invitation"
              >
                <Navigation aria-hidden="true" className="h-[1.05rem] w-[1.05rem]" />
                Open in Maps
                <span className="sr-only">(opens in a new tab)</span>
              </a>
              <a
                href="#reception"
                className="rounded-full px-4 py-2 font-serif text-[0.72rem] font-semibold uppercase tracking-[0.26em] text-rose-wine underline decoration-gold/60 decoration-1 underline-offset-[6px] transition-colors hover:decoration-gold-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mauve-text"
              >
                View the Luncheon
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
