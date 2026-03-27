import { useEffect, useRef, useState } from 'react'
import { useScene } from './SceneRouter'
import { surgeon } from '../data/content'
import s from './Hero.module.css'

export default function Hero() {
  const { goNext } = useScene()
  const [ready, setReady] = useState(false)

  useEffect(() => { const t = setTimeout(() => setReady(true), 80); return () => clearTimeout(t) }, [])

  // Subtle parallax on mouse
  const imgRef = useRef(null)
  useEffect(() => {
    const fn = (e) => {
      if (!imgRef.current) return
      const x = (e.clientX / window.innerWidth  - 0.5) * 14
      const y = (e.clientY / window.innerHeight - 0.5) * 8
      imgRef.current.style.transform = `translate(${x}px,${y}px) scale(1.05)`
    }
    window.addEventListener('mousemove', fn)
    return () => window.removeEventListener('mousemove', fn)
  }, [])

  return (
    <section id="hero" className={s.hero}>
      {/* Full-bleed image bg */}
      <div className={s.imgWrap}>
        <div ref={imgRef} className={s.img} />
        <div className={s.imgVignette} />
      </div>

      {/* Content — bottom-left anchored like a doc film title card */}
      <div className={`${s.content} ${ready ? s.ready : ''}`}>
        <p className={s.eyebrow}>{surgeon.title} · {surgeon.location}</p>

        <h1 className={s.name}>
          {surgeon.name.first}<br />
          <em>{surgeon.name.last}</em>
        </h1>

        <p className={s.tagline}>{surgeon.tagline}</p>

        <button className={s.cta} onClick={goNext} data-cursor="hover">
          <span>Begin</span>
          <svg width="20" height="8" viewBox="0 0 20 8" fill="none">
            <path d="M0 4h18M14 1l4 3-4 3" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>

      {/* Scene label top-right */}
      <div className={`${s.sceneTag} ${ready ? s.ready : ''}`}>
        <span>00 / 05</span>
        <span className={s.sceneTagLine} />
        <span>Home</span>
      </div>

      {/* Scroll nudge */}
      <div className={`${s.nudge} ${ready ? s.ready : ''}`}>
        <div className={s.nudgeLine} />
      </div>
    </section>
  )
}
