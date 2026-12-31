'use client'
import { useEffect, useRef, useState } from 'react'

/**
 * CustomCursor — replaces the default cursor with a small circle that follows
 * the mouse. Grows + changes color when hovering interactive elements (links,
 * buttons, inputs). Only activates on devices with a fine pointer (desktop).
 * Also renders a ripple effect at every click point.
 */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [clicking, setClicking] = useState(false)

  useEffect(() => {
    // Only enable on devices with a precise pointer (desktops with a mouse).
    const mq = window.matchMedia('(pointer: fine)')
    if (!mq.matches) return
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setEnabled(true)
    document.body.classList.add('gt-custom-cursor')

    let rafId = 0
    let mouseX = 0, mouseY = 0
    let ringX = 0, ringY = 0

    function onMove(e: MouseEvent) {
      mouseX = e.clientX
      mouseY = e.clientY
      // Position the dot instantly.
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mouseX}px, ${mouseY}px)`
      }
      // Check if hovering an interactive element.
      const el = e.target as HTMLElement
      const interactive = el.closest('button, a, input, textarea, select, label, [role="button"], [data-cursor="pointer"]')
      setHovering(!!interactive)
    }

    function onDown() { setClicking(true) }
    function onUp() { setClicking(false) }

    // Smooth-follow the ring with rAF.
    function tick() {
      ringX += (mouseX - ringX) * 0.18
      ringY += (mouseY - ringY) * 0.18
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringX}px, ${ringY}px)`
      }
      rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mousedown', onDown, { passive: true })
    window.addEventListener('mouseup', onUp, { passive: true })

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      document.body.classList.remove('gt-custom-cursor')
    }
  }, [])

  // Click ripple effect — spawns a ripple at the click point.
  function spawnRipple(e: MouseEvent) {
    if (!enabled) return
    const ripple = document.createElement('div')
    ripple.className = 'gt-ripple'
    ripple.style.left = e.clientX + 'px'
    ripple.style.top = e.clientY + 'px'
    document.body.appendChild(ripple)
    setTimeout(() => ripple.remove(), 600)
  }

  useEffect(() => {
    if (!enabled) return
    window.addEventListener('click', spawnRipple, { passive: true })
    return () => window.removeEventListener('click', spawnRipple)
  }, [enabled])

  if (!enabled) return null

  return (
    <>
      {/* The small dot — follows the mouse instantly */}
      <div
        ref={dotRef}
        className="gt-cursor-dot"
        style={{
          width: clicking ? '6px' : '7px',
          height: clicking ? '6px' : '7px',
          background: hovering ? 'var(--primary)' : 'var(--foreground)',
        }}
        aria-hidden
      />
      {/* The ring — follows with slight lag, grows on hover */}
      <div
        ref={ringRef}
        className="gt-cursor-ring"
        style={{
          width: hovering ? '40px' : clicking ? '16px' : '28px',
          height: hovering ? '40px' : clicking ? '16px' : '28px',
          borderColor: hovering ? 'var(--primary)' : 'var(--muted-foreground)',
          background: hovering ? 'color-mix(in oklch, var(--primary) 8%, transparent)' : 'transparent',
        }}
        aria-hidden
      />
    </>
  )
}
