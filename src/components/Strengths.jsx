import { strengths } from '../data/profile.js'
import Reveal from './Reveal.jsx'

export default function Strengths() {
  return (
    <section className="strengths section" id="strengths">
      <div className="container">
        <Reveal className="section-head">
          <span className="section-head__no">03</span>
          <h2 className="section-head__title">
            创作领域 <em>Craft</em>
          </h2>
          <span className="section-head__rule" />
        </Reveal>

        <div className="strengths__grid">
          {strengths.map((s, i) => (
            <Reveal key={s.no} className="strength-card" delay={(i % 3) * 80}>
              <span className="strength-card__no">{s.no}</span>
              <h3 className="strength-card__title">{s.title}</h3>
              <p className="strength-card__en">{s.en}</p>
              <p className="strength-card__desc">{s.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
