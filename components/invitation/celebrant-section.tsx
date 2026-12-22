import { invitation } from '@/lib/invitation'
import { DividerFlourish, Pearl } from './ornaments'
import { Reveal } from './reveal'

export function CelebrantSection() {
  return (
    <section
      id="isabella"
      aria-labelledby="isabella-heading"
      className="relative isolate overflow-hidden px-5 py-24 sm:px-6 sm:py-28 lg:py-36"
    >
      <div aria-hidden="true" className="atmos-isabella pointer-events-none absolute inset-0 -z-10" />

      <img
        src="/images/lily-branch.png"
        alt=""
        aria-hidden="true"
        loading="lazy"
        width={615}
        height={891}
        className="pointer-events-none absolute -left-12 top-12 hidden w-32 -rotate-12 opacity-70 lg:block xl:left-[2%] xl:w-40"
      />
      <img
        src="/images/lavender-sprig.png"
        alt=""
        aria-hidden="true"
        loading="lazy"
        width={688}
        height={979}
        className="pointer-events-none absolute -right-10 bottom-2 hidden w-36 opacity-70 lg:block xl:right-[2%] xl:w-44"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1fr)] lg:gap-20">
        <Reveal className="flex justify-center">
          <figure className="relative w-[76%] max-w-[21.5rem] sm:w-[62%] lg:w-full">
            <div
              aria-hidden="true"
              className="absolute -inset-8 -z-10 rounded-t-full bg-[radial-gradient(60%_55%_at_50%_38%,rgba(233,213,168,0.5),rgba(255,248,238,0)_72%)]"
            />

            <div className="relative rounded-t-[13rem] rounded-b-[0.9rem] border border-gold/80 bg-ivory/95 p-2 shadow-[0_34px_70px_-34px_rgba(126,87,102,0.55),0_10px_24px_-16px_rgba(169,139,158,0.5)] sm:p-2.5">
              <div className="relative overflow-hidden rounded-t-[12.1rem] rounded-b-[0.55rem] border border-gold-soft/70">
                <img
                  src="/images/jesus-communion.png"
                  width={864}
                  height={1152}
                  loading="lazy"
                  alt="Devotional painting of Jesus in a dusty-rose robe gently offering the Eucharistic host to a young girl wearing an ivory First Communion dress and veil, surrounded by lilies and soft pastel clouds."
                  className="aspect-[3/4] w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 shadow-[inset_0_0_44px_rgba(169,139,158,0.3)]"
                />
              </div>
            </div>

            <img
              src="/images/ribbon-bow.png"
              alt=""
              aria-hidden="true"
              loading="lazy"
              width={678}
              height={875}
              className="pointer-events-none absolute -bottom-8 left-1/2 w-24 -translate-x-1/2 drop-shadow-[0_8px_12px_rgba(126,87,102,0.35)] sm:-bottom-10 sm:w-28"
            />
            <img
              src="/images/lily-branch.png"
              alt=""
              aria-hidden="true"
              loading="lazy"
              width={615}
              height={891}
              className="pointer-events-none absolute -right-5 -top-4 w-20 rotate-12 drop-shadow-[0_6px_10px_rgba(169,139,158,0.25)] sm:-right-8 sm:w-24"
            />
            <Pearl className="absolute -left-2 top-10 h-2.5 w-2.5" />
            <Pearl className="absolute left-2 top-20 h-1.5 w-1.5" />
          </figure>
        </Reveal>

        <div className="text-center lg:text-left">
          <Reveal>
            <p className="eyebrow">The Communicant</p>
          </Reveal>
          <Reveal delay={90}>
            <h2
              id="isabella-heading"
              className="gold-ink mt-2 font-script text-[clamp(2.9rem,6.6vw,4.6rem)] leading-[1.1]"
            >
              {invitation.child.name}
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-2 text-balance font-serif text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-rose-deep sm:text-[0.88rem] sm:tracking-[0.26em]">
              Daughter of {invitation.child.parents}
            </p>
          </Reveal>
          <Reveal delay={190} className="draw-live mt-4 flex justify-center lg:justify-start">
            <DividerFlourish className="w-[min(80%,15rem)] text-gold" />
          </Reveal>

          <Reveal delay={240}>
            <p className="mx-auto mt-6 max-w-[33rem] text-pretty font-body text-[0.98rem] leading-[1.85] text-ink/90 lg:mx-0">
              With a heart full of joy, I will receive Jesus for the very first time on this blessed
              morning. I ask for your prayers as I begin this beautiful journey of faith, and I would
              be so happy to have you beside me as we celebrate God’s great love.
            </p>
          </Reveal>
          <Reveal delay={300}>
            <p className="mx-auto mt-5 max-w-[33rem] text-pretty font-body text-[0.98rem] leading-[1.85] text-ink/90 lg:mx-0">
              My white dress was chosen with care, my candle is ready to carry the light of Christ,
              and my heart is full of thanksgiving for the day I am welcomed to the table of the
              Lord.
            </p>
          </Reveal>
          <Reveal delay={360}>
            <p className="mt-7 font-script text-[2.4rem] leading-none text-rose-deep sm:text-[2.8rem]">
              {invitation.child.signature}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
