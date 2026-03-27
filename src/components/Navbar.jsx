import { useEffect, useState } from 'react'
import { useScene, SCENES } from './SceneRouter'
import { surgeon } from '../data/content'
import s from './Navbar.module.css'

export default function Navbar() {
  const { current, goTo } = useScene()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <nav className={`${s.nav} ${scrolled ? s.scrolled : ''}`}>
      <button className={s.logo} onClick={() => { setOpen(false); goTo(0) }} data-cursor="hover">
        {surgeon.name.first[0]}. <span>{surgeon.name.last}</span>
      </button>

      <ul className={`${s.links} ${open ? s.open : ''}`}>
        {SCENES.map((sc, i) => (
          <li key={sc.id}>
            <button
              className={`${s.link} ${current === i ? s.active : ''}`}
              onClick={() => { setOpen(false); goTo(i) }}
              data-cursor="hover"
            >
              {sc.label}
            </button>
          </li>
        ))}
      </ul>

      <button className={`${s.burger} ${open ? s.open : ''}`} onClick={() => setOpen(v => !v)} data-cursor="hover">
        <span /><span /><span />
      </button>
    </nav>
  )
}
