import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Announcements from './components/Announcements.jsx'
import Preview from './components/Preview.jsx'
import Projects from './components/Projects.jsx'
import Strengths from './components/Strengths.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Announcements />
        <Preview />
        <Projects />
        <Strengths />
      </main>
      <Footer />
    </>
  )
}
