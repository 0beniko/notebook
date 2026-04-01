import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Projects } from './components/Projects'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

/** 单页作品集布局（与 tech_design 结构一致） */
function App() {
  return (
    <div className="min-h-dvh bg-[#0a0a0a] text-[#ffffff] antialiased">
      <Header />
      <main>
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
