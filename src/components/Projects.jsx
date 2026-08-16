import { useState } from 'react'
import { featuredWorks, archiveWorks } from '../data/works.js'
import Reveal from './Reveal.jsx'
import ProjectModal from './ProjectModal.jsx'

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX']

export default function Projects() {
  const [selected, setSelected] = useState(null)

  return (
    <section className="works section" id="works">
      <div className="container">
        <Reveal className="section-head">
          <span className="section-head__no">02</span>
          <h2 className="section-head__title">
            精选作品 <em>Selected Works</em>
          </h2>
          <span className="section-head__rule" />
        </Reveal>

        <div className="works__grid">
          {featuredWorks.map((work, i) => (
            <Reveal
              key={work.id}
              className="project-card"
              delay={(i % 2) * 90}
            >
              <article onClick={() => setSelected(work)}>
                <div className="project-card__media">
                  <img src={work.cover} alt={work.title} loading="lazy" />
                  <div className="project-card__shade" />
                  <span className="project-card__no">{ROMAN[i]}</span>
                  <span className="project-card__open">欣赏作品</span>
                </div>
                <div className="project-card__body">
                  <div className="project-card__top">
                    <span className="project-card__category">{work.category}</span>
                    <span className="project-card__hint">→</span>
                  </div>
                  <h3 className="project-card__title">{work.title}</h3>
                  <p className="project-card__subtitle">{work.subtitle}</p>
                  <p className="project-card__desc">{work.description}</p>
                  {work.credits && (
                    <p className="project-card__credits">鸣谢 · {work.credits}</p>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="works__archive-head">
          <h3>
            更多作品 <em>Archive</em>
          </h3>
          <span className="works__archive-rule" />
        </Reveal>

        <div className="works__archive">
          {archiveWorks.map((work) => (
            <Reveal key={work.id} className="mini-card">
              <article onClick={() => setSelected(work)}>
                <div className="mini-card__media">
                  <img src={work.cover} alt={work.title} loading="lazy" />
                </div>
                <div className="mini-card__body">
                  <span className="mini-card__category">{work.category}</span>
                  <h4 className="mini-card__title">{work.title}</h4>
                  <p className="mini-card__subtitle">{work.subtitle}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {selected && <ProjectModal work={selected} onClose={() => setSelected(null)} />}
    </section>
  )
}
