import { philosophy } from '../data/content'
import s from './Philosophy.module.css'

export default function Philosophy({ entered }) {
  return (
    <section id="philosophy" className={s.scene}>

      {/* Big background image area — full left half */}
      <div className={`${s.imgHalf} ${entered ? s.entered : ''}`}>
        <div className={s.imgFill} />
        <div className={s.imgOverlay} />
        <blockquote className={s.bgQuote}>
          "{philosophy.quote}"
        </blockquote>
      </div>

      {/* Right half — pillars */}
      <div className={`${s.textHalf} ${entered ? s.entered : ''}`}>
        <p className={s.label}>Approach</p>
        <h2 className={s.title}>The way<br /><em>he works</em></h2>
        <p className={s.intro}>
          Dr. Duci's practice is built on three principles that guide every consultation, every incision, every outcome.
        </p>
        <div className={s.pillars}>
          {philosophy.pillars.map((p, i) => (
            <div key={p.title} className={s.pillar} style={{ '--d': `${0.3 + i * 0.14}s` }}>
              <div className={s.pillarNum}>0{i + 1}</div>
              <div className={s.pillarContent}>
                <h3 className={s.pillarTitle}>{p.title}</h3>
                <p className={s.pillarBody}>{p.body}</p>
              </div>
            </div>
          ))}
        </div>
        <div className={s.attrib}>— Dr. Shkelzen Duci</div>
      </div>

    </section>
  )
}
