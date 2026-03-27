import { createContext, useContext, useRef, useState, useCallback, useEffect } from 'react'
import { useTransition } from './TransitionEngine'

const Ctx = createContext(null)
export const useScene = () => useContext(Ctx)

export const SCENES = [
  { id: 'hero',       label: 'Home'      },
  { id: 'about',      label: 'About'     },
  { id: 'philosophy', label: 'Approach'  },
  { id: 'work',       label: 'Work'      },
  { id: 'gallery',    label: 'Gallery'   },
  { id: 'contact',    label: 'Contact'   },
]

export function SceneRouter({ children }) {
  const [current, setCurrent] = useState(0)
  const { cut } = useTransition()
  const lock      = useRef(false)
  const touchY    = useRef(0)

  const goTo = useCallback((idx, dir) => {
    if (lock.current) return
    if (idx < 0 || idx >= SCENES.length || idx === current) return
    lock.current = true
    const direction = dir ?? (idx > current ? 'down' : 'up')
    cut(() => {
      document.getElementById(SCENES[idx].id)?.scrollIntoView({ behavior: 'instant' })
      setCurrent(idx)
    }, direction)
    setTimeout(() => { lock.current = false }, IN + HOLD + OUT + 50)
  }, [current, cut])

  const goNext = useCallback(() => goTo(current + 1, 'down'), [current, goTo])
  const goPrev = useCallback(() => goTo(current - 1, 'up'),   [current, goTo])

  // Wheel — immediate, gated by lock
  useEffect(() => {
    const fn = (e) => {
      if (e.target.closest('[data-scroll]')) return
      e.preventDefault()
      if (lock.current || Math.abs(e.deltaY) < 15) return
      e.deltaY > 0 ? goNext() : goPrev()
    }
    window.addEventListener('wheel', fn, { passive: false })
    return () => window.removeEventListener('wheel', fn)
  }, [goNext, goPrev])

  // Keys
  useEffect(() => {
    const fn = (e) => {
      if (e.key === 'ArrowDown' || e.key === 'PageDown') { e.preventDefault(); goNext() }
      if (e.key === 'ArrowUp'   || e.key === 'PageUp')   { e.preventDefault(); goPrev() }
    }
    window.addEventListener('keydown', fn)
    return () => window.removeEventListener('keydown', fn)
  }, [goNext, goPrev])

  // Touch
  useEffect(() => {
    const ts = (e) => { touchY.current = e.touches[0].clientY }
    const te = (e) => {
      const dy = touchY.current - e.changedTouches[0].clientY
      if (dy >  50) goNext()
      if (dy < -50) goPrev()
    }
    window.addEventListener('touchstart', ts, { passive: true })
    window.addEventListener('touchend',   te, { passive: true })
    return () => { window.removeEventListener('touchstart', ts); window.removeEventListener('touchend', te) }
  }, [goNext, goPrev])

  // Keep current synced
  useEffect(() => {
    const obs = SCENES.map((s, i) => {
      const el = document.getElementById(s.id)
      if (!el) return null
      const o = new IntersectionObserver(([e]) => {
        if (e.isIntersecting && e.intersectionRatio > 0.5) setCurrent(i)
      }, { threshold: 0.5 })
      o.observe(el)
      return o
    })
    return () => obs.forEach(o => o?.disconnect())
  }, [])

  return (
    <Ctx.Provider value={{ current, goTo, goNext, goPrev, scenes: SCENES }}>
      {children}
      <DotNav />
      <ProgressBar />
    </Ctx.Provider>
  )
}

// Timings mirror TransitionEngine (exported for goTo unlock)
const IN = 380, HOLD = 50, OUT = 440

function DotNav() {
  const { current, goTo, scenes } = useScene()
  return (
    <nav style={{
      position: 'fixed', right: 24, top: '50%', transform: 'translateY(-50%)',
      zIndex: 500, display: 'flex', flexDirection: 'column', gap: 14,
    }}>
      {scenes.map((s, i) => (
        <button
          key={s.id}
          onClick={() => goTo(i)}
          data-cursor="hover"
          title={s.label}
          style={{
            position: 'relative',
            width: 8, height: 8,
            borderRadius: '50%',
            background: i === current ? 'var(--terra)' : 'transparent',
            border: `1px solid ${i === current ? 'var(--terra)' : 'rgba(30,23,18,0.25)'}`,
            cursor: 'none',
            transition: 'background 0.3s ease, border-color 0.3s ease, transform 0.3s ease',
            transform: i === current ? 'scale(1.4)' : 'scale(1)',
            padding: 0,
          }}
        />
      ))}
    </nav>
  )
}

function ProgressBar() {
  const { current, scenes } = useScene()
  const pct = (current / (scenes.length - 1)) * 100
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, height: 2, background: 'var(--muted-3)', zIndex: 500 }}>
      <div style={{
        height: '100%', width: `${pct}%`,
        background: 'var(--terra)',
        transition: 'width 0.55s var(--ease)',
      }} />
    </div>
  )
}
