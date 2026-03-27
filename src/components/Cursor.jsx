import { useEffect, useRef, useState } from 'react'

export default function Cursor() {
  const dot  = useRef(null)
  const ring = useRef(null)
  const [hov, setHov] = useState(false)
  let mx = -200, my = -200, rx = -200, ry = -200

  useEffect(() => {
    const onMove = (e) => {
      mx = e.clientX; my = e.clientY
      if (dot.current) dot.current.style.transform = `translate(${mx}px,${my}px) translate(-50%,-50%)`
    }
    const anim = () => {
      rx += (mx - rx) * 0.11; ry += (my - ry) * 0.11
      if (ring.current) ring.current.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`
      requestAnimationFrame(anim)
    }
    window.addEventListener('mousemove', onMove)
    const id = requestAnimationFrame(anim)

    const bind = () => {
      document.querySelectorAll('a,button,[data-cursor]').forEach(el => {
        el.addEventListener('mouseenter', () => setHov(true))
        el.addEventListener('mouseleave', () => setHov(false))
      })
    }
    bind()
    const mo = new MutationObserver(bind)
    mo.observe(document.body, { childList: true, subtree: true })

    return () => { window.removeEventListener('mousemove', onMove); mo.disconnect() }
  }, [])

  const dotStyle = {
    position: 'fixed', top: 0, left: 0, pointerEvents: 'none', zIndex: 9999,
    width: hov ? 14 : 8, height: hov ? 14 : 8,
    borderRadius: '50%',
    background: hov ? 'var(--terra-2)' : 'var(--terra)',
    willChange: 'transform',
    transition: 'width 0.25s var(--ease), height 0.25s var(--ease), background 0.25s ease',
  }
  const ringStyle = {
    position: 'fixed', top: 0, left: 0, pointerEvents: 'none', zIndex: 9998,
    width: hov ? 52 : 34, height: hov ? 52 : 34,
    borderRadius: '50%',
    border: `1px solid ${hov ? 'rgba(196,105,74,0.25)' : 'rgba(196,105,74,0.4)'}`,
    willChange: 'transform',
    transition: 'width 0.3s var(--ease), height 0.3s var(--ease), border-color 0.3s ease',
  }

  return (
    <>
      <div ref={dot}  style={dotStyle}  />
      <div ref={ring} style={ringStyle} />
    </>
  )
}
