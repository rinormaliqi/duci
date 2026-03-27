import { useRef, useState } from 'react'
import { gallery } from '../data/content'
import s from './Gallery.module.css'

export default function Gallery({ entered }) {
  const stripRef = useRef(null)
  const drag = useRef({ down: false, x: 0, scroll: 0 })

  const onDown  = (e) => { drag.current = { down: true, x: e.pageX, scroll: stripRef.current.scrollLeft } }
  const onMove  = (e) => {
    if (!drag.current.down) return
    stripRef.current.scrollLeft = drag.current.scroll - (e.pageX - drag.current.x) * 1.15
  }
  const onUp    = () => { drag.current.down = false }

  return (
    <section id="gallery" className={s.scene}>

      {/* Header row */}
      <div className={`${s.header} ${entered ? s.entered : ''}`}>
        <div className={s.headerLeft}>
          <p className={s.label}>Portfolio</p>
          <h2 className={s.title}>Selected<br /><em>cases</em></h2>
        </div>
        <p className={s.headerNote}>
          A curated set of outcomes, shared with patient consent.<br />
          Each case is a conversation, not a transformation.
        </p>
      </div>

      {/* Full-width drag strip */}
      <div
        ref={stripRef}
        className={`${s.strip} ${entered ? s.entered : ''} ${drag.current.down ? s.grabbing : ''}`}
        data-scroll
        onMouseDown={onDown}
        onMouseMove={onMove}
        onMouseUp={onUp}
        onMouseLeave={onUp}
      >
        {gallery.map((item, i) => (
          <Card key={item.id} item={item} index={i} entered={entered} />
        ))}
      </div>

      {/* Drag hint */}
      <div className={`${s.hint} ${entered ? s.entered : ''}`}>
        <span />
        <p>Drag to explore</p>
        <span />
      </div>

    </section>
  )
}

function Card({ item, index, entered }) {
  const [hov, setHov] = useState(false)
  return (
    <div
      className={s.card}
      style={{ '--ci': index }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      data-cursor="hover"
    >
      {/* Image */}
      <div className={s.cardImg} style={{ background: item.g }}>
        {/* Replace with: <img src={item.src} alt={item.label} draggable={false} /> */}
        <div className={`${s.cardOverlay} ${hov ? s.hov : ''}`} />
        {/* Corner marks */}
        <div className={`${s.cTL} ${hov ? s.show : ''}`} />
        <div className={`${s.cTLv} ${hov ? s.show : ''}`} />
        <div className={`${s.cBR} ${hov ? s.show : ''}`} />
        <div className={`${s.cBRv} ${hov ? s.show : ''}`} />
      </div>
      {/* Caption */}
      <div className={`${s.caption} ${hov ? s.hov : ''}`}>
        <span className={s.captionCat}>{item.cat}</span>
        <span className={s.captionLabel}>{item.label}</span>
      </div>
    </div>
  )
}
