import { useEffect, useRef } from 'react'

const EMOJIS = ['🍃', '🍂', '🌿', '🍁', '🌱']

export function CursorLeaves() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let lastTime = 0

    const onMove = (e: MouseEvent) => {
      const now = Date.now()
      if (now - lastTime < 70) return
      lastTime = now

      const el = document.createElement('span')
      el.textContent = EMOJIS[Math.floor(Math.random() * EMOJIS.length)]
      el.style.cssText = `
        position: fixed;
        left: ${e.clientX + (Math.random() - 0.5) * 16}px;
        top: ${e.clientY + (Math.random() - 0.5) * 16}px;
        font-size: ${0.7 + Math.random() * 0.7}rem;
        pointer-events: none;
        z-index: 9998;
        filter: saturate(0.7) brightness(0.8);
        user-select: none;
      `
      container.appendChild(el)

      const dx = (Math.random() - 0.5) * 60
      const dy = 30 + Math.random() * 50
      const rot = (Math.random() - 0.5) * 270

      el.animate(
        [
          { transform: `translate(0, 0) rotate(0deg) scale(1)`, opacity: 0.85 },
          { transform: `translate(${dx}px, ${dy}px) rotate(${rot}deg) scale(0.2)`, opacity: 0 },
        ],
        { duration: 700 + Math.random() * 600, easing: 'ease-out', fill: 'forwards' }
      ).onfinish = () => el.remove()
    }

    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <div
      ref={containerRef}
      style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 9998 }}
    />
  )
}
