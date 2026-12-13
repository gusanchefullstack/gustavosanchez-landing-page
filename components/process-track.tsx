'use client'

import { useLayoutEffect, useRef, type ReactNode } from 'react'

/**
 * The process diagram's list. Measures every card's content and sets
 * --process-node-height to the tallest, so all cards share one height;
 * re-measures whenever a card resizes (viewport, font loading, theme).
 */
export function ProcessTrack({ className, children }: { className: string; children: ReactNode }) {
  const track = useRef<HTMLOListElement>(null)
  useLayoutEffect(() => {
    const list = track.current
    if (!list) return
    const content = Array.from(list.querySelectorAll<HTMLElement>('[data-process-content]'))
    // Measure the un-stretched content so the shared height can grow or shrink.
    const syncHeights = () => {
      const tallest = Math.max(...content.map(node => node.getBoundingClientRect().height))
      list.style.setProperty('--process-node-height', `${Math.ceil(tallest) + 2}px`)
    }
    syncHeights()
    const observer = new ResizeObserver(syncHeights)
    content.forEach(node => observer.observe(node))
    return () => observer.disconnect()
  }, [])
  return <ol ref={track} role="list" className={className}>{children}</ol>
}
