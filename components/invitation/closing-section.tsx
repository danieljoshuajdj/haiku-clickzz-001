import { ArrowUp } from 'lucide-react'
import { invitation } from '@/lib/invitation'
import { CircularEmblem, CrossOrnament } from './ornaments'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

export function ClosingSection() {
  return (
    <section
      id="closing"
      aria-labelledby="closing-heading"
      className="relative isolate overflow-hidden px-5 pb-10 pt-24 sm:px-6 sm:pb-12 sm:pt-28 lg:pt-36"
    >
      <div aria-hidden="true" className="atmos-closing pointer-events-none absolute inset-0 -z-10" />

      <div className="relative mx-auto max-w-3xl text-center">
        <Reveal className="draw-live flex justify-center">
          <CrossOrnament className="h-16 w-16 text-gold sm:h-20 sm:w-20" />
        </Reveal>

        <SectionHeading
          id="closing-heading"
          eyebrow="With All Our Love"
          title="A Thankful Heart"
          className="mt-5"
        />

        <Reveal delay={160}>
          <p className="mx-auto mt-7 max-w-2xl text-pretty font-body text-[0.98rem] leading-[1.9] text-ink/90">
            On this most sacred day of Isabella’s First Holy Communion, our family is filled with
            gratitude for the gift of faith, for the priests and teachers who have guided her, and
            for the love of family and friends who gather with us.
          </p>
        </Reveal>
        <Reveal delay={220}>
          <p className="mx-auto mt-4 max-w-2xl text-pretty font-body text-[0.98rem] leading-[1.9] text-ink/90">
            May the peace of Christ, truly present in the Eucharist, remain in your hearts always.
            Thank you for sharing in our joy.
          </p>
        </Reveal>

        <Reveal delay={280}>
          <div aria-hidden="true" className="mx-auto mt-8 flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-gold/70" />
            <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
            <span className="h-px w-12 bg-gold/70" />
          </div>
          <p className="gold-ink mt-6 font-script text-[clamp(2.6rem,7vw,3.6rem)] leading-none">
            {invitation.child.family}
          </p>
          <p className="mt-2 font-serif text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-mauve-text sm:text-[0.76rem] sm:tracking-[0.3em]">
            {invitation.child.household}
          </p>
        </Reveal>

        <Reveal delay={340}>
          <p className="mx-auto mt-8 max-w-lg text-balance font-serif text-[1.08rem] italic leading-relaxed text-ink/85">
            {invitation.closing.verse}{' '}
            <span className="whitespace-nowrap not-italic tracking-[0.18em] text-gold-text">
              — {invitation.closing.verseReference}
            </span>
          </p>
        </Reveal>
      </div>

      {/* Floral footer border */}
      <div
        aria-hidden="true"
        className="relative mx-auto mt-12 flex max-w-6xl items-end justify-between sm:mt-14 sm:px-[3%]"
      >
        <img
          src="/images/floral-corner-left.png"
          alt=""
          aria-hidden="true"
          loading="lazy"
          width={820}
          height={1075}
          className="pointer-events-none w-36 sm:w-48 lg:w-64"
        />
        <img
          src="/images/floral-corner-right.png"
          alt=""
          aria-hidden="true"
          loading="lazy"
          width={801}
          height={1096}
          className="pointer-events-none w-40 sm:w-52 lg:w-72"
        />
      </div>

      <footer className="relative mx-auto mt-6 flex max-w-2xl flex-col items-center px-4 pb-6 text-center sm:mt-8">
        <CircularEmblem
          label="IHS"
          className="h-20 w-20 text-[0.72rem] sm:h-24 sm:w-24 sm:text-[0.86rem]"
        />
        <p className="mt-5 font-script text-[2rem] leading-none text-rose-deep">Soli Deo Gloria</p>
        <p className="mt-3 font-serif text-[0.6rem] font-semibold uppercase tracking-[0.26em] text-mauve-text sm:text-[0.64rem] sm:tracking-[0.3em]">
          {invitation.theme} · {invitation.edition}
        </p>
        <p className="mt-1.5 text-balance font-serif text-[0.6rem] uppercase tracking-[0.2em] text-mauve-text/90 sm:text-[0.64rem] sm:tracking-[0.24em]">
          First Holy Communion of {invitation.child.name} · {invitation.date.dayNumber}{' '}
          {invitation.date.month} {invitation.date.year}
        </p>

        <a
          href="#invitation"
          className="mt-7 inline-flex items-center gap-2 rounded-full border border-gold/60 bg-ivory/70 px-5 py-2.5 font-serif text-[0.66rem] font-semibold uppercase tracking-[0.28em] text-rose-wine transition-colors hover:border-gold-deep hover:bg-ivory focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mauve-text"
        >
          <ArrowUp aria-hidden="true" className="h-3.5 w-3.5" />
          Back to the Invitation
        </a>
      </footer>
    </section>
  )
}
