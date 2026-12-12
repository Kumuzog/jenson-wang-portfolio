import { announcements } from '../data/announcements.js'
import Reveal from './Reveal.jsx'

export default function Announcements() {
  return (
    <section className="notice section" id="notice">
      <div className="container">
        <Reveal className="section-head">
          <span className="section-head__no">02</span>
          <h2 className="section-head__title">
            公告 <em>Notice</em>
          </h2>
          <span className="section-head__rule" />
        </Reveal>

        {announcements.length === 0 ? (
          <Reveal className="notice__empty">暂无公告</Reveal>
        ) : (
          <div className="notice__list">
            {announcements.map((item, i) => (
              <Reveal key={item.id} className="notice-item" delay={Math.min(i, 3) * 70}>
                <div className="notice-item__aside">
                  <time className="notice-item__date">{item.date}</time>
                  {item.tag && <span className="notice-item__tag">{item.tag}</span>}
                </div>
                <div className="notice-item__body">
                  <h3 className="notice-item__title">
                    {item.title}
                    {i === 0 && <span className="notice-item__new">NEW</span>}
                  </h3>
                  <p className="notice-item__text">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
