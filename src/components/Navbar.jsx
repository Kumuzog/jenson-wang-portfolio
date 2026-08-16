import { useEffect, useState } from 'react'
import { nav } from '../data/profile.js'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <header className={`nav ${scrolled ? 'nav--solid' : ''}`}>
      <button className="nav__brand" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        <span className="nav__brand-en">JENSON WANG</span>
        <span className="nav__brand-zh">作曲 · 编曲</span>
      </button>

      <nav className="nav__links">
        {nav.map((n) => (
          <button key={n.id} className="nav__link" onClick={() => scrollTo(n.id)}>
            <span>{n.label}</span>
            <em>{n.en}</em>
          </button>
        ))}
      </nav>

      <button className="nav__cta" onClick={() => scrollTo('contact')}>
        联系我
      </button>
    </header>
  )
}
