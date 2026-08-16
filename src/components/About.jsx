import { profile } from '../data/profile.js'
import Reveal from './Reveal.jsx'

export default function About() {
  return (
    <section className="about section" id="about">
      <div className="container">
        <Reveal className="section-head">
          <span className="section-head__no">01</span>
          <h2 className="section-head__title">
            关于我 <em>About</em>
          </h2>
          <span className="section-head__rule" />
        </Reveal>

        <div className="about__grid">
          <Reveal className="about__portrait">
            <div className="portrait">
              <div className="portrait__frame">
                <img src="/media/portrait.jpg" alt="Jenson Wang" />
              </div>
            </div>
          </Reveal>

          <div className="about__body">
            <Reveal>
              <h3 className="about__name">{profile.name}</h3>
              <p className="about__role">{profile.enRoles}</p>
            </Reveal>

            <Reveal delay={80}>
              <div className="about__intro">
                {profile.intro.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={140}>
              <div className="about__contact">
                <div className="about__contact-item">
                  <span className="about__contact-label">网易云音乐</span>
                  <a href={profile.netease} target="_blank" rel="noreferrer">
                    分享歌手 Jenson Wang
                  </a>
                </div>
                <div className="about__contact-item">
                  <span className="about__contact-label">B站</span>
                  <a href={profile.bilibili} target="_blank" rel="noreferrer">
                    Jenson Wang
                  </a>
                </div>
                <div className="about__contact-item">
                  <span className="about__contact-label">所在地</span>
                  <span>{profile.location}</span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <div className="about__stats">
                {profile.stats.map((s) => (
                  <div className="stat" key={s.label}>
                    <strong>{s.value}</strong>
                    <span>{s.label}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
