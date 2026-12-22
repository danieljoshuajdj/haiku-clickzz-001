import { Church, Gift, UtensilsCrossed } from 'lucide-react'
import { invitation } from '@/lib/invitation'
import { cn } from '@/lib/utils'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const DETAILS = [
  {
    icon: Church,
    title: 'The Ceremony',
    headline: 'Ten O’Clock in the Morning',
    body: `${invitation.church.name} Church · Savannah, Georgia`,
  },
  {
    icon: UtensilsCrossed,
    title: 'The Luncheon',
    headline: invitation.reception.time,
    body: `${invitation.reception.name} · ${invitation.reception.addressLines[0]}, Savannah`,
  },
  {
    icon: Gift,
    title: 'A Blessing to Share',
    headline: 'Your presence is our greatest gift',
    body: 'Should you wish to honour Isabella, a blessing box for the parish altar flowers will wait at the church entrance.',
  },
]

export function ReceptionSection() {
  return (
    <section
      id="reception"
      aria-labelledby="reception-heading"
      className="relative isolate overflow-hidden px-4 py-24 sm:px-6 sm:py-28 lg:py-36"
    >
      <div aria-hidden="true" className="atmos-reception pointer-events-none absolute inset-0 -z-10" />

      <img
        src="/images/lily-branch.png"
        alt=""
        aria-hidden="true"
        loading="lazy"
        width={615}
        height={891}
        className="pointer-events-none absolute -left-12 top-8 w-24 -rotate-12 opacity-80 sm:left-2 sm:w-32 lg:left-[5%] lg:w-40"
      />
      <img
        src="/images/lavender-sprig.png"
        alt=""
        aria-hidden="true"
        loading="lazy"
        width={688}
        height={979}
        className="pointer-events-none absolute -right-12 top-10 w-[5.5rem] rotate-12 opacity-75 sm:right-2 sm:w-32 lg:right-[5%] lg:w-40"
      />

      <div className="relative mx-auto max-w-5xl">
        <SectionHeading
          id="reception-heading"
          eyebrow="After the Mass"
          title="A Joyful Luncheon"
        />

        <Reveal delay={120} className="relative mx-auto mt-14 sm:mt-16">
          <div className="relative border border-gold/60 bg-ivory/80 px-5 pb-12 pt-14 shadow-[0_36px_70px_-40px_rgba(126,87,102,0.5)] backdrop-blur-[3px] sm:px-10 sm:pb-14 sm:pt-16 lg:px-12">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-[7px] border border-gold-soft/45 sm:inset-[10px]"
            />
            <img
              src="/images/ribbon-bow.png"
              alt=""
              aria-hidden="true"
              loading="lazy"
              width={678}
              height={875}
              className="pointer-events-none absolute -top-12 left-1/2 w-20 -translate-x-1/2 drop-shadow-[0_8px_12px_rgba(126,87,102,0.32)] sm:-top-14 sm:w-24"
            />

            <div className="relative grid gap-0 md:grid-cols-3">
              {DETAILS.map((detail, index) => {
                const Icon = detail.icon
                return (
                  <Reveal
                    key={detail.title}
                    delay={index * 110}
                    className={cn(
                      'px-1 text-center md:px-7',
                      index > 0 && 'mt-10 border-t border-gold/40 pt-10 md:mt-0 md:border-l md:border-t-0 md:pt-0',
                    )}
                  >
                    <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full border border-gold/70 bg-ivory text-gold-text shadow-[0_8px_16px_-10px_rgba(168,137,85,0.7)]">
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 font-serif text-[0.84rem] font-semibold uppercase tracking-[0.28em] text-rose-wine">
                      {detail.title}
                    </h3>
                    <p className="mt-2 text-balance font-serif text-[1.22rem] italic leading-snug text-ink">
                      {detail.headline}
                    </p>
                    <p className="mx-auto mt-2 max-w-[17rem] text-pretty font-body text-[0.88rem] leading-relaxed text-ink/80">
                      {detail.body}
                    </p>
                  </Reveal>
                )
              })}
            </div>

            <div className="relative mt-10 flex flex-col items-center gap-2 border-t border-gold/40 pt-7 text-center">
              <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-gold" />
              <p className="font-serif text-[0.86rem] italic leading-relaxed text-ink/85 sm:text-[0.95rem]">
                {invitation.rsvpNote}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
