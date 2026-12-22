'use client'

import { useEffect, useRef } from 'react'

/**
 * Fixed pastel atmosphere behind the invitation: soft blush, lavender and peach light
 * with a low-opacity damask pattern that drifts gently during scrolling.
 */
export function AmbientBackdrop() {
  const damaskRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const layer = damaskRef.current
    if (!layer) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const tile = 320
    let frame = 0

    const update = () => {
      frame = 0
      const offset = -((window.scrollY * 0.08) % tile)
      layer.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)`
    }

    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(update)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ivory"
    >
      <div className="ambient-base" />
      <div ref={damaskRef} className="ambient-damask" />
    </div>
  )
}
