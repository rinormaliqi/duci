import { useRef, useEffect } from 'react'
import { surgeon, timeline } from '../data/content'
import s from './About.module.css'

export default function About({ entered }) {
  return (
    <section id="about" className={s.scene}>
      <div className={s.layout}>

        {/* Left: large portrait image area */}
        <div className={`${s.imgCol} ${entered ? s.entered : ''}`}>
          <div className={s.portrait}>
            {/* Replace with <img src="/images/portrait.jpg" alt="Dr. Duci" /> */}
            <div className={s.portraitPlaceholder} />
            <div className={s.portraitCaption}>
              Dr. Shkelzen Duci · Pristina, Kosovo
            </div>
          </div>
          {/* Stats beside the portrait */}
          <div className={s.stats}>
            {surgeon.stats.map((st, i) => (
              <Stat key={st.label} stat={st} delay={0.35 + i * 0.1} entered={entered} />
            ))}
          </div>
        </div>

        {/* Right: bio text + timeline */}
        <div className={`${s.textCol} ${entered ? s.entered : ''}`} style={{ '--d': '0.15s' }}>
          <p className={s.label}>The Surgeon</p>
          <h2 className={s.title}>A practice built<br />on <em>listening</em></h2>
          <div className={s.bio}>
            {surgeon.bio.map((p, i) => (
              <p key={i} className={s.bioPara}>{p}</p>
            ))}
          </div>

          <div className={s.timeline}>
            {timeline.slice(0, 5).map((item, i) => (
              <div key={item.year} className={s.tItem} style={{ '--d': `${0.4 + i * 0.06}s` }}>
                <span className={s.tYear}>{item.year}</span>
                <div className={s.tDot} />
                <div className={s.tBody}>
                  <strong>{item.title}</strong>
                  <span>{item.body}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}

function Stat({ stat, delay, entered }) {
  const ref = useRef(null)
  const fired = useRef(false)
  useEffect(() => {
    if (!entered || fired.current || !ref.current) return
    if (isNaN(parseInt(stat.value))) return
    fired.current = true
    const target = parseInt(stat.value), dur = 1400
    let start = null
    const step = (ts) => {
      if (!start) start = ts
      const p = Math.min((ts - start) / dur, 1)
      ref.current.textContent = Math.floor((1 - Math.pow(1 - p, 3)) * target)
      if (p < 1) requestAnimationFrame(step)
      else ref.current.textContent = stat.value
    }
    setTimeout(() => requestAnimationFrame(step), delay * 1000)
  }, [entered])

  return (
    <div className={s.stat}>
      <div className={s.statNum}><span ref={ref}>{stat.value}</span>{stat.suffix}</div>
      <div className={s.statLabel}>{stat.label}</div>
    </div>
  )
}
