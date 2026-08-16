import { profile } from '../data/profile.js'
import Reveal from './Reveal.jsx'

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer__grain" />
      <div className="footer__watermark">WCB</div>
      <div className="footer__inner">
        <Reveal>
          <p className="footer__eyebrow">CONTACT · 联系</p>
          <h2 className="footer__title">让我们一同创作</h2>
          <p className="footer__en">Let us create together.</p>
          <div className="footer__rule">
            <span />
          </div>
          <p className="footer__line">如果你有一段旋律尚未落地，或是一个故事需要声音，欢迎在网易云音乐与我交流。</p>
          <div className="footer__actions">
            <a className="btn btn--solid footer__cta" href={profile.netease} target="_blank" rel="noreferrer">
              前往网易云音乐
            </a>
            <a className="btn btn--ghost footer__cta" href={profile.bilibili} target="_blank" rel="noreferrer">
              前往B站
            </a>
          </div>
        </Reveal>

        <div className="footer__meta">
          <a href={profile.netease} target="_blank" rel="noreferrer">
            网易云音乐
          </a>
          <span>·</span>
          <a href={profile.bilibili} target="_blank" rel="noreferrer">
            B站
          </a>
          <span>·</span>
          <span>{profile.location}</span>
        </div>

        <p className="footer__copyright">
          © 2025 Jenson Wang · 主要创作浪漫主义作品
        </p>
      </div>
    </footer>
  )
}
