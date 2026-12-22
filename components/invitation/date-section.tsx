import { CalendarPlus } from 'lucide-react'
import { invitation } from '@/lib/invitation'
import { CornerFlourish } from './ornaments'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

const WEEKS: (number | null)[][] = [
  [null, null, null, null, null, 1, 2],
  [3, 4, 5, 6, 7, 8, 9],
  [10, 11, 12, 13, 14, 15, 16],
  [17, 18, 19, 20, 21, 22, 23],
  [24, 25, 26, 27, 28, 29, 30],
  [31, null, null, null, null, null, null],
]

const FEAST_DAY = 17

export function DateSection() {
  return (
    <section
      id="date"
      aria-labelledby="date-heading"
      className="relative isolate overflow-hidden px-4 py-24 sm:px-6 sm:py-28 lg:py-36"
    >
      <div aria-hidden="true" className="atmos-date pointer-events-none absolute inset-0 -z-10" />

      <div className="mx-auto max-w-5xl">
        <SectionHeading id="date-heading" eyebrow="Save the Date" title="The Celebration Day" />

        <Reveal delay={120} className="relative mx-auto mt-12 max-w-4xl sm:mt-14">
          <div className="relative bg-ivory/90 shadow-[0_40px_80px_-40px_rgba(126,87,102,0.45),0_12px_30px_-18px_rgba(169,139,158,0.4)] backdrop-blur-[2px]">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-[7px] border border-gold/75 sm:inset-[10px]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-[14px] border border-gold-soft/60 sm:inset-[18px]"
            />

            <CornerFlourish className="pointer-events-none absolute left-1 top-1 w-12 text-gold/90 sm:w-[4.25rem]" />
            <CornerFlourish className="pointer-events-none absolute right-1 top-1 w-12 rotate-90 text-gold/90 sm:w-[4.25rem]" />
            <CornerFlourish className="pointer-events-none absolute bottom-1 right-1 w-12 rotate-180 text-gold/90 sm:w-[4.25rem]" />
            <CornerFlourish className="pointer-events-none absolute bottom-1 left-1 w-12 -rotate-90 text-gold/90 sm:w-[4.25rem]" />

            <div className="relative grid gap-12 px-6 py-12 sm:px-12 sm:py-16 md:grid-cols-[minmax(0,0.9fr)_1px_minmax(0,1fr)] md:items-center md:gap-14 lg:px-16">
              {/* Month calendar */}
              <div>
                <div className="text-center">
                  <p className="gold-ink font-script text-[2.9rem] leading-none">
                    {invitation.date.month}
                  </p>
                  <p className="eyebrow mt-2">{invitation.date.year}</p>
                </div>

                <div className="mx-auto mt-5 max-w-[19rem] border-t border-gold/40 pt-4">
                  <table className="w-full table-fixed border-collapse">
                    <caption className="sr-only">
                      Calendar for May 2026. Sunday the seventeenth, the day of the First Holy
                      Communion, is highlighted.
                    </caption>
                    <thead>
                      <tr>
                        {WEEKDAYS.map((weekday) => (
                          <th
                            key={weekday}
                            scope="col"
                            className="pb-3 font-serif text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-mauve-text sm:text-[0.66rem]"
                          >
                            {weekday}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {WEEKS.map((week, weekIndex) => (
                        <tr key={weekIndex}>
                          {week.map((day, dayIndex) => (
                            <td key={dayIndex} className="py-[0.16rem] text-center align-middle">
                              {day === null ? (
                                <span aria-hidden="true" className="inline-block h-8 w-8" />
                              ) : day === FEAST_DAY ? (
                                <span className="relative mx-auto inline-flex h-9 w-9 items-center justify-center rounded-full bg-blush font-serif text-[1.05rem] font-bold text-rose-wine shadow-[0_0_0_1px_var(--color-gold),0_0_0_4px_rgba(255,248,238,0.95),0_0_0_5px_rgba(214,183,122,0.9),0_6px_12px_-4px_rgba(152,104,121,0.6)] sm:h-10 sm:w-10 sm:text-[1.15rem]">
                                  {day}
                                  <span className="sr-only"> — First Holy Communion</span>
                                </span>
                              ) : (
                                <span className="inline-flex h-8 w-8 items-center justify-center font-serif text-[0.86rem] font-medium text-ink/80 sm:h-9 sm:w-9 sm:text-[0.95rem]">
                                  {day}
                                </span>
                              )}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <p className="mt-4 text-center font-serif text-[0.68rem] uppercase tracking-[0.26em] text-mauve-text">
                  The Lord’s Day
                </p>
              </div>

              <div
                aria-hidden="true"
                className="hidden h-full min-h-[16rem] w-px bg-gradient-to-b from-transparent via-gold/60 to-transparent md:block"
              />

              {/* Date & time details */}
              <div className="text-center md:text-left">
                <p className="font-serif text-[0.78rem] font-semibold uppercase tracking-[0.38em] text-rose-deep sm:text-[0.86rem]">
                  {invitation.date.dayName}
                </p>

                <div className="mt-3 flex items-end justify-center gap-4 md:justify-start">
                  <span className="gold-ink font-serif text-[5.4rem] font-semibold leading-[0.8] sm:text-[6.4rem]">
                    {invitation.date.dayNumber}
                  </span>
                  <span className="flex flex-col pb-1 text-left font-serif uppercase leading-tight">
                    <span className="text-[1.35rem] font-semibold tracking-[0.22em] text-ink sm:text-[1.55rem]">
                      {invitation.date.month}
                    </span>
                    <span className="mt-1 text-[0.72rem] tracking-[0.3em] text-gold-text sm:text-[0.8rem]">
                      {invitation.date.year}
                    </span>
                  </span>
                </div>

                <p className="mt-4 font-serif text-[1.15rem] italic text-ink sm:text-[1.35rem]">
                  {invitation.date.timeWords}
                </p>
                <p className="mt-1 font-serif text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-mauve-text sm:text-[0.8rem]">
                  {invitation.date.timeLabel}
                </p>

                <div
                  aria-hidden="true"
                  className="mx-auto mt-5 flex items-center justify-center gap-3 md:mx-0 md:justify-start"
                >
                  <span className="h-px w-10 bg-gold/70" />
                  <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
                  <span className="h-px w-10 bg-gold/70" />
                </div>

                <p className="mt-5 text-pretty font-body text-[0.92rem] leading-relaxed text-ink/85">
                  A luncheon will follow at noon in {invitation.reception.name}. Please arrive a
                  little early to be seated.
                </p>

                <div className="mt-6 flex justify-center md:justify-start">
                  <a
                    href="/isabella-first-communion.ics"
                    download="Isabella-Grace-First-Holy-Communion.ics"
                    className="btn-invitation"
                  >
                    <CalendarPlus aria-hidden="true" className="h-[1.05rem] w-[1.05rem]" />
                    Add to Calendar
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
