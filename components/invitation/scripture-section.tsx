import { invitation } from '@/lib/invitation'
import { CrossOrnament, DividerFlourish } from './ornaments'
import { Reveal } from './reveal'

export function ScriptureSection() {
  return (
    <section
      id="scripture"
      aria-labelledby="scripture-heading"
      className="relative isolate overflow-hidden px-6 py-24 sm:py-28 lg:py-36"
    >
      <div aria-hidden="true" className="atmos-scripture pointer-events-none absolute inset-0 -z-10" />

      <img
        src="/images/lavender-sprig.png"
        alt=""
        aria-hidden="true"
        loading="lazy"
        width={688}
        height={979}
        className="pointer-events-none absolute -left-10 bottom-2 hidden w-36 opacity-80 sm:block lg:-left-4 lg:w-44"
      />
      <img
        src="/images/lavender-sprig.png"
        alt=""
        aria-hidden="true"
        loading="lazy"
        width={688}
        height={979}
        className="pointer-events-none absolute -right-10 bottom-2 hidden w-36 -scale-x-100 opacity-80 sm:block lg:-right-4 lg:w-44"
      />

      <div className="relative mx-auto max-w-3xl text-center">
        <Reveal className="flex justify-center">
          <h2 id="scripture-heading" className="eyebrow">
            Holy Scripture
          </h2>
        </Reveal>

        <Reveal delay={80} className="mt-6 flex justify-center">
          <CrossOrnament className="h-16 w-16 text-gold sm:h-20 sm:w-20" />
        </Reveal>

        <Reveal delay={160}>
          <blockquote className="relative mt-12 sm:mt-14">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 select-none font-script text-[5.5rem] leading-none text-gold-light sm:-top-11 sm:text-[7rem]"
            >
              &ldquo;
            </span>
            <p className="relative mx-auto max-w-[36rem] text-balance font-serif text-[clamp(1.55rem,3.6vw,2.5rem)] font-medium italic leading-[1.45] text-ink">
              {invitation.scripture.text}
            </p>
            <footer className="mt-6 font-serif text-[0.72rem] font-semibold uppercase tracking-[0.4em] text-gold-text sm:text-[0.82rem]">
              <span
                aria-hidden="true"
                className="mr-3 inline-block h-1.5 w-1.5 rotate-45 bg-gold align-middle"
              />
              {invitation.scripture.reference}
              <span
                aria-hidden="true"
                className="ml-3 inline-block h-1.5 w-1.5 rotate-45 bg-gold align-middle"
              />
            </footer>
          </blockquote>
        </Reveal>

        <Reveal delay={240} className="mx-auto mt-8 flex justify-center">
          <DividerFlourish className="w-[min(80%,16rem)] text-gold" />
        </Reveal>

        <Reveal delay={300}>
          <p className="mx-auto mt-6 max-w-md text-pretty font-body text-[0.95rem] leading-relaxed text-ink/80">
            {invitation.scripture.note}
          </p>
        </Reveal>
      </div>
    </section>
  )
}
