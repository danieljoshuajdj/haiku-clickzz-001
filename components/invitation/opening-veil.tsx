'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import { CircularEmblem } from './ornaments'

/**
 * Introductory frosted-vellum cover that lifts on its own after a moment.
 * It can be skipped by tapping anywhere or pressing the button, and is
 * removed immediately for visitors who prefer reduced motion.
 */
export function OpeningVeil() {
  const [stage, setStage] = useState<'shown' | 'leaving' | 'gone'>('shown')

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setStage('gone')
      return
    }
    const timer = window.setTimeout(() => {
      setStage((current) => (current === 'shown' ? 'leaving' : current))
    }, 1600)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (stage !== 'leaving') return
    const timer = window.setTimeout(() => setStage('gone'), 650)
    return () => window.clearTimeout(timer)
  }, [stage])

  if (stage === 'gone') return null

  const dismiss = () => setStage((current) => (current === 'shown' ? 'leaving' : current))

  return (
    <div
      role="presentation"
      onClick={dismiss}
      className={cn(
        'fixed inset-0 z-[90] flex flex-col items-center justify-center px-6 text-center transition-opacity duration-700 ease-out',
        stage === 'leaving' && 'pointer-events-none opacity-0',
      )}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(165deg,rgba(255,248,238,0.92)_0%,rgba(246,227,230,0.85)_46%,rgba(235,198,205,0.84)_100%)] backdrop-blur-xl"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[url('/patterns/damask.svg')] bg-[length:300px_300px] opacity-25"
      />

      <div className="relative flex flex-col items-center">
        <div className="relative">
          <CircularEmblem label="IG" className="h-32 w-32 text-[1.05rem] sm:h-36 sm:w-36 sm:text-[1.2rem]" />
          <img
            src="/images/ribbon-bow.png"
            alt=""
            aria-hidden="true"
            width={678}
            height={875}
            className="absolute -bottom-8 left-1/2 w-24 -translate-x-1/2 drop-shadow-[0_10px_14px_rgba(126,87,102,0.35)]"
          />
        </div>

        <p className="eyebrow mt-14 text-ink/80">{'Sacred Royalty'}</p>
        <p className="mt-2 text-balance font-script text-[2.6rem] leading-none text-rose-deep sm:text-[3.2rem]">
          You Are Invited
        </p>
        <p className="mt-3 font-serif text-[0.68rem] font-semibold uppercase tracking-[0.32em] text-mauve-text sm:text-[0.76rem]">
          First Holy Communion of Isabella Grace
        </p>

        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation()
            dismiss()
          }}
          className="btn-invitation mt-9"
        >
          Enter the Invitation
        </button>
        <p className="mt-3 font-serif text-[0.62rem] uppercase tracking-[0.3em] text-mauve-text/80">
          Tap anywhere to open
        </p>
      </div>
    </div>
  )
}
