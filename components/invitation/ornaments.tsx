import type { ComponentProps, CSSProperties } from 'react'
import { cn } from '@/lib/utils'

type SvgProps = ComponentProps<'svg'>

const d = (seconds: number) => ({ '--d': `${seconds}s` }) as CSSProperties

/**
 * Engraved corner flourish, drawn for the top-left corner of the invitation frame.
 * Rotate it for the other three corners.
 */
export function CornerFlourish({ className, ...props }: SvgProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={cn('pointer-events-none', className)}
      {...props}
    >
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path d="M120 12H46" strokeWidth="1.6" />
        <path d="M12 46V120" strokeWidth="1.6" />
        <path d="M46 12C34 12 24 14 18 20C13 26 12 34 12 46" strokeWidth="1.6" />
        <path d="M50 20C40 20 32 22 27 27C22 32 20 40 20 50" strokeWidth="0.9" opacity="0.85" />
        <path d="M29 24C38 26 43 32 42 39C41 44 36 46 32 43.5C29 41.5 29.5 37 33 36" strokeWidth="1.2" />
        <path
          d="M24 24C32 30 38 36 44 46C34 42 28 36 24 24Z"
          fill="currentColor"
          fillOpacity="0.32"
          strokeWidth="0.9"
        />
        <path d="M58 8.6L61.4 12L58 15.4L54.6 12Z" fill="currentColor" stroke="none" />
        <path d="M8.6 58L12 61.4L15.4 58L12 54.6Z" fill="currentColor" stroke="none" />
        <circle cx="70" cy="12" r="1.3" fill="currentColor" stroke="none" />
        <circle cx="12" cy="70" r="1.3" fill="currentColor" stroke="none" />
        <circle cx="82" cy="12" r="0.9" fill="currentColor" stroke="none" opacity="0.7" />
        <circle cx="12" cy="82" r="0.9" fill="currentColor" stroke="none" opacity="0.7" />
      </g>
    </svg>
  )
}

/** Double-line champagne-gold invitation frame with drawn borders and four corner flourishes. */
export function OrnamentalFrame({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn('pointer-events-none absolute inset-0 z-[1]', className)}>
      <div className="absolute inset-[6px] sm:inset-[9px] md:inset-[11px]">
        <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none">
          <rect
            x="0.1"
            y="0.1"
            width="99.8"
            height="99.8"
            pathLength={1}
            vectorEffect="non-scaling-stroke"
            stroke="var(--color-gold)"
            strokeWidth="1.6"
            className="frame-line"
          />
        </svg>
      </div>
      <div className="absolute inset-[13px] sm:inset-[17px] md:inset-[19px]">
        <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none">
          <rect
            x="0.1"
            y="0.1"
            width="99.8"
            height="99.8"
            pathLength={1}
            vectorEffect="non-scaling-stroke"
            stroke="var(--color-gold-soft)"
            strokeWidth="1"
            className="frame-line frame-line-inner"
          />
        </svg>
      </div>

      <CornerFlourish className="frame-corner absolute left-0 top-0 w-[3.75rem] text-gold sm:w-[5.5rem] md:w-[6.25rem]" />
      <CornerFlourish
        className="frame-corner absolute right-0 top-0 w-[3.75rem] rotate-90 text-gold sm:w-[5.5rem] md:w-[6.25rem]"
        style={{ animationDelay: '1.2s' }}
      />
      <CornerFlourish
        className="frame-corner absolute bottom-0 right-0 w-[3.75rem] rotate-180 text-gold sm:w-[5.5rem] md:w-[6.25rem]"
        style={{ animationDelay: '1.35s' }}
      />
      <CornerFlourish
        className="frame-corner absolute bottom-0 left-0 w-[3.75rem] -rotate-90 text-gold sm:w-[5.5rem] md:w-[6.25rem]"
        style={{ animationDelay: '1.5s' }}
      />

      <span className="absolute left-1/2 top-[4px] hidden h-1.5 w-1.5 -translate-x-1/2 rotate-45 bg-gold shadow-[0_0_0_2px_#fffaf2] sm:block sm:top-[7px] md:top-[9px]" />
      <span className="absolute bottom-[4px] left-1/2 hidden h-1.5 w-1.5 -translate-x-1/2 rotate-45 bg-gold shadow-[0_0_0_2px_#fffaf2] sm:block sm:bottom-[7px] md:bottom-[9px]" />
      <span className="absolute left-[4px] top-1/2 hidden h-1.5 w-1.5 -translate-y-1/2 rotate-45 bg-gold shadow-[0_0_0_2px_#fffaf2] sm:block sm:left-[7px] md:left-[9px]" />
      <span className="absolute right-[4px] top-1/2 hidden h-1.5 w-1.5 -translate-y-1/2 rotate-45 bg-gold shadow-[0_0_0_2px_#fffaf2] sm:block sm:right-[7px] md:right-[9px]" />
    </div>
  )
}

/** Ornamental divider with a central cross, leaf sprigs and fine rules. */
export function DividerCross({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 360 64"
      fill="none"
      aria-hidden="true"
      className={cn('pointer-events-none', className)}
    >
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 27H142" pathLength={1} strokeWidth="1.1" className="draw-stroke" style={d(0.15)} />
        <path d="M218 27H342" pathLength={1} strokeWidth="1.1" className="draw-stroke" style={d(0.15)} />

        <path
          d="M144 27C130 23 120 16 114 7C126 11 137 17 144 27Z"
          fill="currentColor"
          fillOpacity="0.4"
          strokeWidth="0.7"
          className="pop-in"
          style={d(0.55)}
        />
        <path
          d="M144 27C130 31 120 38 114 47C126 43 137 37 144 27Z"
          fill="currentColor"
          fillOpacity="0.4"
          strokeWidth="0.7"
          className="pop-in"
          style={d(0.55)}
        />
        <path
          d="M216 27C230 23 240 16 246 7C234 11 223 17 216 27Z"
          fill="currentColor"
          fillOpacity="0.4"
          strokeWidth="0.7"
          className="pop-in"
          style={d(0.55)}
        />
        <path
          d="M216 27C230 31 240 38 246 47C234 43 223 37 216 27Z"
          fill="currentColor"
          fillOpacity="0.4"
          strokeWidth="0.7"
          className="pop-in"
          style={d(0.55)}
        />

        <path d="M150 23.6L153.4 27L150 30.4L146.6 27Z" fill="currentColor" stroke="none" className="pop-in" style={d(0.45)} />
        <path d="M210 23.6L213.4 27L210 30.4L206.6 27Z" fill="currentColor" stroke="none" className="pop-in" style={d(0.45)} />
        <circle cx="18" cy="27" r="1.7" fill="currentColor" stroke="none" className="pop-in" style={d(0.3)} />
        <circle cx="342" cy="27" r="1.7" fill="currentColor" stroke="none" className="pop-in" style={d(0.3)} />

        <g className="pop-in" style={d(0.2)}>
          <path d="M180 12V54" strokeWidth="1.9" />
          <path d="M167 27H193" strokeWidth="1.9" />
          <circle cx="180" cy="9.6" r="2.3" fill="currentColor" stroke="none" />
          <circle cx="180" cy="56.4" r="2.3" fill="currentColor" stroke="none" />
          <circle cx="164.6" cy="27" r="2.3" fill="currentColor" stroke="none" />
          <circle cx="195.4" cy="27" r="2.3" fill="currentColor" stroke="none" />
          <path d="M180 22.6L184.4 27L180 31.4L175.6 27Z" fill="currentColor" stroke="none" />
        </g>

        <g className="pop-in" style={d(0.35)} strokeWidth="0.9" opacity="0.75">
          <path d="M169.5 17.5L163.5 11.5" />
          <path d="M190.5 17.5L196.5 11.5" />
          <path d="M169.5 36.5L163.5 42.5" />
          <path d="M190.5 36.5L196.5 42.5" />
        </g>
      </g>
    </svg>
  )
}

/** Slim flourish divider with a quatrefoil jewel at its centre. */
export function DividerFlourish({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 40"
      fill="none"
      aria-hidden="true"
      className={cn('pointer-events-none', className)}
    >
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 20H136" pathLength={1} strokeWidth="1.1" className="draw-stroke" style={d(0.1)} />
        <path d="M184 20H306" pathLength={1} strokeWidth="1.1" className="draw-stroke" style={d(0.1)} />
        <circle cx="14" cy="20" r="1.7" fill="currentColor" stroke="none" className="pop-in" style={d(0.3)} />
        <circle cx="306" cy="20" r="1.7" fill="currentColor" stroke="none" className="pop-in" style={d(0.3)} />
        <path d="M138 16.6L141.4 20L138 23.4L134.6 20Z" fill="currentColor" stroke="none" className="pop-in" style={d(0.35)} />
        <path d="M182 16.6L185.4 20L182 23.4L178.6 20Z" fill="currentColor" stroke="none" className="pop-in" style={d(0.35)} />

        <path
          d="M134 20C122 16 112 10 106 2C117 6 127 12 134 20Z"
          fill="currentColor"
          fillOpacity="0.4"
          strokeWidth="0.7"
          className="pop-in"
          style={d(0.45)}
        />
        <path
          d="M134 20C122 24 112 30 106 38C117 34 127 28 134 20Z"
          fill="currentColor"
          fillOpacity="0.4"
          strokeWidth="0.7"
          className="pop-in"
          style={d(0.45)}
        />
        <path
          d="M186 20C198 16 208 10 214 2C203 6 193 12 186 20Z"
          fill="currentColor"
          fillOpacity="0.4"
          strokeWidth="0.7"
          className="pop-in"
          style={d(0.45)}
        />
        <path
          d="M186 20C198 24 208 30 214 38C203 34 193 28 186 20Z"
          fill="currentColor"
          fillOpacity="0.4"
          strokeWidth="0.7"
          className="pop-in"
          style={d(0.45)}
        />

        <g className="pop-in" style={d(0.2)}>
          <path d="M160 8C166 13 166 17 160 20C154 17 154 13 160 8Z" strokeWidth="1.1" />
          <path d="M160 32C166 27 166 23 160 20C154 23 154 27 160 32Z" strokeWidth="1.1" />
          <path d="M148 20C153 14 157 14 160 20C157 26 153 26 148 20Z" strokeWidth="1.1" />
          <path d="M172 20C167 14 163 14 160 20C163 26 167 26 172 20Z" strokeWidth="1.1" />
          <circle cx="160" cy="20" r="2.3" fill="currentColor" stroke="none" />
        </g>
      </g>
    </svg>
  )
}

/** Devotional cross ornament with rays and a scroll base, used above section headings. */
export function CrossOrnament({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      className={cn('pointer-events-none', className)}
    >
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <g className="pop-in" style={d(0.15)} strokeWidth="0.9" opacity="0.8">
          <path d="M63 22L71 16" />
          <path d="M37 22L29 16" />
          <path d="M63 42L71 48" />
          <path d="M37 42L29 48" />
        </g>
        <circle cx="76" cy="32" r="1.2" fill="currentColor" stroke="none" className="pop-in" style={d(0.3)} />
        <circle cx="24" cy="32" r="1.2" fill="currentColor" stroke="none" className="pop-in" style={d(0.3)} />

        <g strokeWidth="1.2" className="pop-in" style={d(0.1)}>
          <path d="M34 74C40 82 45 84 50 84C55 84 60 82 66 74" />
          <path d="M34 74C26 74 21 70 23 65C25 60 31 61 31 65" />
          <path d="M66 74C74 74 79 70 77 65C75 60 69 61 69 65" />
          <path d="M50 84V90" />
          <circle cx="50" cy="91.5" r="1.5" fill="currentColor" stroke="none" />
        </g>

        <g className="pop-in" style={d(0.05)}>
          <path d="M50 14V76" strokeWidth="2" />
          <path d="M35 34H65" strokeWidth="2" />
          <circle cx="50" cy="11.6" r="2.4" fill="currentColor" stroke="none" />
          <circle cx="50" cy="78.4" r="2.4" fill="currentColor" stroke="none" />
          <circle cx="32.6" cy="34" r="2.4" fill="currentColor" stroke="none" />
          <circle cx="67.4" cy="34" r="2.4" fill="currentColor" stroke="none" />
          <path d="M50 28.4L55.6 34L50 39.6L44.4 34Z" fill="currentColor" stroke="none" />
        </g>
      </g>
    </svg>
  )
}

/** Circular champagne-gold religious emblem with a calligraphy monogram. */
export function CircularEmblem({
  label = 'IG',
  className,
}: {
  label?: string
  className?: string
}) {
  return (
    <span
      aria-hidden="true"
      className={cn('relative inline-flex items-center justify-center rounded-full', className)}
    >
      <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full" fill="none">
        <circle cx="60" cy="60" r="56.5" stroke="var(--color-gold)" strokeWidth="1.4" />
        <circle cx="60" cy="60" r="50.5" stroke="var(--color-gold-soft)" strokeWidth="0.8" />
        <circle
          cx="60"
          cy="60"
          r="45.5"
          stroke="var(--color-gold)"
          strokeWidth="1"
          strokeDasharray="0.5 5.6"
          strokeLinecap="round"
          opacity="0.7"
        />
        <path d="M60 1.8V10.5M55.6 5.6H64.4" stroke="var(--color-gold)" strokeWidth="1.5" strokeLinecap="round" />
        <path
          d="M60 112C54 108 50 106 46 104C52 104 57 106 60 109C63 106 68 104 74 104C70 106 66 108 60 112Z"
          fill="var(--color-gold)"
          opacity="0.8"
        />
        <circle cx="60" cy="33" r="1.4" fill="var(--color-gold)" />
        <circle cx="60" cy="87" r="1.4" fill="var(--color-gold)" />
      </svg>
      <span className="gold-ink relative z-10 font-script leading-none tracking-tight">{label}</span>
    </span>
  )
}

/** Ivory pearl embellishment. */
export function Pearl({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cn('pearl block', className)} />
}
