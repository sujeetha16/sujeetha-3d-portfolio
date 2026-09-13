import { MotionConfig } from 'framer-motion'
import Preloader from './components/layout/Preloader'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import SceneRoot from './components/three/SceneRoot'
import CursorGlow from './components/ui/CursorGlow'
import ScrollProgress from './components/ui/ScrollProgress'

import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Projects from './components/sections/Projects'
import Process from './components/sections/Process'
import TechConstellation from './components/sections/TechConstellation'
import Journey from './components/sections/Journey'
import Achievements from './components/sections/Achievements'
import BeyondCode from './components/sections/BeyondCode'
import Philosophy from './components/sections/Philosophy'
import ResumeSection from './components/sections/ResumeSection'
import GithubSection from './components/sections/GithubSection'
import Contact from './components/sections/Contact'

/**
 * App composition:
 * - fixed 3D backdrop (z-0) + film grain + cursor glow
 * - content sections layered above (z-10)
 * - global reduced-motion handling via MotionConfig
 */
export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Preloader />
      <ScrollProgress />
      <CursorGlow />
      <SceneRoot />
      <div className="noise" aria-hidden="true" />

      <a href="#home" className="skip-link">
        Skip to content
      </a>

      <Navbar />

      <main className="relative z-10">
        <Hero />
        <About />
        <Projects />
        <Process />
        <TechConstellation />
        <Journey />
        <Achievements />
        <BeyondCode />
        <Philosophy />
        <ResumeSection />
        <GithubSection />
        <Contact />
      </main>

      <Footer />
    </MotionConfig>
  )
}