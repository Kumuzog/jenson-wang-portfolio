import { profile } from '../data/profile.js'

export default function Hero() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section className="hero" id="home">
      <video
        className="hero__video"
        autoPlay
        muted
        loop
        playsInline
        poster="/media/hero-poster.jpg"
      >
        <source src="https://jenson-media.oss-cn-hangzhou.aliyuncs.com/video/hero-scenery.mp4" type="video/mp4" />
      </video>
      <div className="hero__overlay" />
      <div className="hero__grain" />

      <div className="hero__content">
        <p className="hero__eyebrow">作曲 · 编曲 · 网易音乐人</p>
        <h1 className="hero__title">Jenson Wang</h1>
        <div className="hero__rule">
          <span />
        </div>
        <p className="hero__tagline">{profile.heroTagline}</p>
        <div className="hero__actions">
          <button className="btn btn--solid" onClick={() => scrollTo('works')}>
            欣赏作品
          </button>
          <button className="btn btn--ghost" onClick={() => scrollTo('contact')}>
            联系我
          </button>
        </div>
      </div>

      <div className="hero__scroll">
        <span>向下滚动</span>
        <i />
      </div>
    </section>
  )
}
