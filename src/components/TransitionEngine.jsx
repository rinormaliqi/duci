import { createContext, useContext, useRef, useState, useCallback } from 'react'

const Ctx = createContext(null)
export const useTransition = () => useContext(Ctx)

const IN = 380, HOLD = 50, OUT = 440, TOTAL = IN + HOLD + OUT

export function TransitionEngine({ children }) {
  const [phase, setPhase] = useState('idle')
  const [dir, setDir]     = useState('down')
  const lock = useRef(false)

  const cut = useCallback((onMid, direction = 'down') => {
    if (lock.current) return
    lock.current = true
    setDir(direction)
    setPhase('wipe-in')
    setTimeout(() => { setPhase('hold'); onMid?.() }, IN)
    setTimeout(() => setPhase('wipe-out'), IN + HOLD)
    setTimeout(() => { setPhase('idle'); lock.current = false }, TOTAL)
  }, [])

  return (
    <Ctx.Provider value={{ cut, isTransitioning: phase !== 'idle' }}>
      {children}
      {phase !== 'idle' && <WipeOverlay phase={phase} dir={dir} />}
    </Ctx.Provider>
  )
}

function WipeOverlay({ phase, dir }) {
  const down = dir === 'down'
  const covering = phase === 'wipe-in' || phase === 'hold'

  const panelTransform =
    phase === 'wipe-in'  ? 'translateY(0)' :
    phase === 'hold'     ? 'translateY(0)' :
    down                 ? 'translateY(-100%)' : 'translateY(100%)'

  const panelTransition =
    phase === 'wipe-in'  ? `transform ${IN}ms cubic-bezier(0.76,0,0.24,1)` :
    phase === 'hold'     ? 'none' :
    `transform ${OUT}ms cubic-bezier(0.16,1,0.3,1)`

  return (
    <div style={{ position:'fixed', inset:0, zIndex:8000, pointerEvents: covering ? 'all' : 'none', overflow:'hidden' }}>
      <div style={{
        position: 'absolute', inset: 0,
        background: 'var(--linen)',
        transform: panelTransform,
        transition: panelTransition,
      }} />
      {/* Terracotta edge line */}
      {phase !== 'hold' && (
        <div style={{
          position: 'absolute', left: 0, right: 0, height: '2px',
          background: 'linear-gradient(to right, transparent, var(--terra), transparent)',
          opacity: 0.5,
          [phase === 'wipe-in' ? (down ? 'top' : 'bottom') : (down ? 'bottom' : 'top')]: 0,
        }} />
      )}
    </div>
  )
}
