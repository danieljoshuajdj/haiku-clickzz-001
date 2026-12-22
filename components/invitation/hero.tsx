import type { CSSProperties } from 'react'
import { invitation } from '@/lib/invitation'
import { CrossOrnament, DividerCross, OrnamentalFrame, Pearl } from './ornaments'

const rise = (seconds: number) => ({ '--d': `${seconds}s` }) as CSSProperties

export function Hero() {
  return (
    <section
      id="invitation"
      aria-labelledby="invitation-title"
      className="relative isolate px-3 pb-16 pt-4 sm:px-6 sm:pb-24 sm:pt-8 lg:pb-28 lg:pt-12"
    >
      <div aria-hidden="true" className="hero-atmosphere pointer-events-none absolute inset-0 -z-10" />

      <div className="relative mx-auto w-full max-w-[44rem]">
        <article className="invitation-paper relative z-10 mx-auto w-full px-5 pb-40 pt-4 sm:px-9 sm:pb-32 sm:pt-5 md:px-12 md:pb-36 md:pt-6">
          <OrnamentalFrame />

          {/* Illustration tableau: cross & dove — central cross ornament — Eucharistic chalice */}
          <div className="relative z-10 flex items-start justify-between gap-0">
            <img
              src="/images/cross-dove.png"
              alt=""
              aria-hidden="true"
              width={579}
              height={766}
              fetchPriority="high"
              className="float-soft -ml-2 -mt-1 h-[9.5rem] w-auto sm:-ml-4 sm:-mt-3 sm:h-[13rem] md:h-[15.25rem]"
            />
            <div className="draw-live flex flex-1 flex-col items-center gap-2 pt-8 sm:gap-2.5 sm:pt-11 md:pt-14">
              <CrossOrnament className="h-14 w-14 text-gold sm:h-[4.25rem] sm:w-[4.25rem] md:h-[4.75rem] md:w-[4.75rem]" />
              <span className="h-1.5 w-1.5 rotate-45 bg-gold/85" />
              <Pearl className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
            </div>
            <img
              src="/images/chalice.png"
              alt=""
              aria-hidden="true"
              width={712}
              height={910}
              fetchPriority="high"
              className="-mr-2 -mt-0.5 h-[10.5rem] w-auto sm:-mr-4 sm:-mt-2 sm:h-[14.25rem] md:h-[16.75rem]"
            />
          </div>

          {/* Invitation heading */}
          <header className="relative z-10 mx-auto -mt-2 max-w-[29rem] text-center sm:-mt-4">
            <p
              className="eyebrow rise text-[0.64rem] tracking-[0.26em] sm:text-[0.8rem] sm:tracking-[0.34em]"
              style={rise(0.35)}
            >
              {invitation.eyebrow}
            </p>

            <h1 id="invitation-title" className="mt-2.5">
              <span
                className="rise block font-script text-[clamp(1.95rem,5.4vw,2.85rem)] leading-[1.18] text-rose-deep"
                style={rise(0.55)}
              >
                {invitation.celebration}
              </span>
              <span
                className="rise mt-1 block font-serif text-[1.05rem] italic leading-none text-mauve-text sm:text-[1.2rem]"
                style={rise(0.72)}
              >
                of
              </span>
              <span
                className="gold-ink rise mt-1 block font-script text-[clamp(2.9rem,12.6vw,5.8rem)] leading-[1.12]"
                style={rise(0.85)}
              >
                {invitation.child.name}
              </span>
            </h1>

            <p
              className="rise mt-2 text-balance font-serif text-[0.92rem] italic text-ink/85 sm:text-[1.02rem]"
              style={rise(1.0)}
            >
              Daughter of {invitation.child.parents}
            </p>

            <div className="draw-live mx-auto mt-3 flex justify-center sm:mt-4">
              <DividerCross className="w-[min(88%,18rem)] text-gold" />
            </div>

            <div className="mt-4 font-serif text-ink sm:mt-5">
              <p
                className="rise text-[0.68rem] font-semibold uppercase leading-relaxed tracking-[0.3em] sm:text-[0.82rem]"
                style={rise(1.15)}
              >
                {invitation.date.ordinalLine}
              </p>
              <p
                className="rise mt-1.5 text-[0.64rem] uppercase tracking-[0.28em] text-mauve-text sm:text-[0.76rem]"
                style={rise(1.25)}
              >
                {invitation.date.yearWords}
              </p>
              <p
                className="rise mt-3 font-serif text-[1.08rem] italic leading-snug text-rose-deep sm:text-[1.3rem]"
                style={rise(1.36)}
              >
                {invitation.date.timeWords}
              </p>
            </div>

            <div
              aria-hidden="true"
              className="rise mx-auto mt-4 flex items-center justify-center gap-3 text-gold"
              style={rise(1.46)}
            >
              <span className="h-px w-9 bg-gold/70" />
              <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
              <span className="h-px w-9 bg-gold/70" />
            </div>

            <p
              className="rise mt-4 text-balance font-serif text-[0.78rem] font-semibold uppercase tracking-[0.22em] text-ink sm:text-[0.95rem]"
              style={rise(1.54)}
            >
              {invitation.church.name} Church
            </p>
            <p
              className="rise mt-1 font-serif text-[0.66rem] uppercase tracking-[0.3em] text-mauve-text sm:text-[0.78rem]"
              style={rise(1.62)}
            >
              Savannah, Georgia
            </p>
          </header>

          {/* Floral arrangements overlapping the lower corners of the frame */}
          <img
            src="/images/floral-corner-left.png"
            alt=""
            aria-hidden="true"
            width={820}
            height={1075}
            className="pointer-events-none absolute -bottom-7 -left-3 z-[2] w-[10.75rem] drop-shadow-[0_10px_18px_rgba(169,139,158,0.28)] sm:-bottom-10 sm:-left-7 sm:w-[15.5rem] md:-bottom-12 md:-left-9 md:w-[18.75rem]"
          />
          <img
            src="/images/floral-corner-right.png"
            alt=""
            aria-hidden="true"
            width={801}
            height={1096}
            className="pointer-events-none absolute -bottom-7 -right-3 z-[2] w-[11.5rem] drop-shadow-[0_10px_18px_rgba(169,139,158,0.28)] sm:-bottom-10 sm:-right-7 sm:w-[16.5rem] md:-bottom-12 md:-right-9 md:w-[19.75rem]"
          />
        </article>

        <div className="relative z-10 mt-12 flex justify-center sm:mt-14">
          <a
            href="#scripture"
            className="scroll-cue inline-flex flex-col items-center gap-2 rounded-full px-5 py-2 font-serif text-[0.68rem] font-semibold uppercase tracking-[0.32em] text-rose-wine"
          >
            <span className="indent-[0.32em]">Enter the Celebration</span>
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 text-gold" fill="none">
              <path
                d="M5 9l7 7 7-7"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
