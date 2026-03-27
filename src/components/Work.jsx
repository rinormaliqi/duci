import { useState } from 'react'
import { specialties } from '../data/content'
import s from './Work.module.css'

export default function Work({ entered }) {
  const [active, setActive] = useState(null)

  return (
    <section id="work" className={s.scene}>
      <div className={s.inner}>

        <div className={`${s.header} ${entered ? s.entered : ''}`}>
          <p className={s.label}>Specialties</p>
          <h2 className={s.title}>Areas of<br /><em>practice</em></h2>
        </div>

        <div className={`${s.list} ${entered ? s.entered : ''}`}>
          {specialties.map((sp, i) => (
            <div
              key={sp.id}
              className={`${s.row} ${active === i ? s.active : ''}`}
              style={{ '--d': `${0.1 + i * 0.06}s` }}
              onClick={() => setActive(active === i ? null : i)}
              data-cursor="hover"
            >
              <div className={s.rowHead}>
                <span className={s.rowNum}>{sp.number}</span>
                <h3 className={s.rowName}>{sp.name}</h3>
                <p className={s.rowDesc}>{sp.desc}</p>
                <div className={s.rowChevron}>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M3 5l4 4 4-4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
              <div className={s.rowExpanded}>
                <p className={s.rowHeadline}>{sp.headline}</p>
                <div className={s.procedures}>
                  {sp.procedures.map(p => (
                    <span key={p} className={s.proc}>{p}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
