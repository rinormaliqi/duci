import { useScene, SCENES } from './SceneRouter'
import { surgeon } from '../data/content'
import s from './Footer.module.css'

export default function Footer() {
  const { goTo } = useScene()
  return (
    <footer className={s.footer}>
      <div className={s.inner}>
        <div className={s.brand}>
          <p className={s.brandName}>
            {surgeon.name.first[0]}. <span>{surgeon.name.last}</span>
          </p>
          <p className={s.brandSub}>{surgeon.title}</p>
        </div>

        <nav className={s.nav}>
          {SCENES.map((sc, i) => (
            <button key={sc.id} onClick={() => goTo(i)} className={s.navLink} data-cursor="hover">
              {sc.label}
            </button>
          ))}
        </nav>

        <div className={s.right}>
          <a href={`mailto:${surgeon.email}`} className={s.email} data-cursor="hover">
            {surgeon.email}
          </a>
          <p className={s.loc}>{surgeon.location}</p>
        </div>
      </div>

      <div className={s.bottom}>
        <p className={s.copy}>© {new Date().getFullYear()} Shkelzen Duci. All rights reserved.</p>
        <p className={s.tag}><em>{surgeon.tagline}</em></p>
      </div>
    </footer>
  )
}
