import { useScene } from './components/SceneRouter'
import { TransitionEngine } from './components/TransitionEngine'
import { SceneRouter }       from './components/SceneRouter'
import Cursor      from './components/Cursor'
import Navbar      from './components/Navbar'
import Hero        from './components/Hero'
import About       from './components/About'
import Philosophy  from './components/Philosophy'
import Work        from './components/Work'
import Gallery     from './components/Gallery'
import Contact     from './components/Contact'
import Footer      from './components/Footer'

function Site() {
  const { current } = useScene()
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About      entered={current === 1} />
        <Philosophy entered={current === 2} />
        <Work       entered={current === 3} />
        <Gallery    entered={current === 4} />
        <Contact    entered={current === 5} />
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <TransitionEngine>
      <SceneRouter>
        <Cursor />
        <Site />
      </SceneRouter>
    </TransitionEngine>
  )
}
