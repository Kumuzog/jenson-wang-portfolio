import { useState } from 'react'
import Reveal from './Reveal.jsx'

const VIDEO_URL = 'https://www.bilibili.com/video/BV1XRC3zjEVt/'
const EMBED_URL =
  'https://player.bilibili.com/player.html?bvid=BV1XRC3zjEVt&page=1&high_quality=1&danmaku=0&autoplay=1'

export default function Preview() {
  const [playing, setPlaying] = useState(false)

  return (
    <section className="preview section" id="preview">
      <div className="container">
        <Reveal className="section-head">
          <span className="section-head__no">03</span>
          <h2 className="section-head__title">
            新曲预告 <em>Preview</em>
          </h2>
          <span className="section-head__rule" />
        </Reveal>

        <Reveal className="preview__frame">
          <div className="preview__video">
            {playing ? (
              <iframe
                src={EMBED_URL}
                title="新曲预告 · 在凌晨的杭州，一个人等待日出"
                allowFullScreen
                scrolling="no"
                frameBorder="0"
                allow="autoplay; fullscreen; picture-in-picture"
              />
            ) : (
              <button
                type="button"
                className="preview__poster"
                onClick={() => setPlaying(true)}
                aria-label="播放新曲预告视频"
              >
                <img
                  src="/media/preview/dawn.jpg"
                  alt="新曲预告封面：日出与手写曲谱"
                  decoding="async"
                />
                <span className="preview__poster-shade" />
                <span className="preview__play" aria-hidden="true">
                  <span className="preview__play-tri" />
                </span>
                <span className="preview__poster-hint">播放预告 · 00:53</span>
              </button>
            )}
          </div>
        </Reveal>

        <Reveal className="preview__meta" delay={100}>
          <div className="preview__meta-text">
            <p className="preview__eyebrow">NEW WORK · 试听片段</p>
            <h3 className="preview__title">在凌晨的杭州，一个人等待日出</h3>
            <p className="preview__desc">
              为我的新作品做一个聊胜于无的宣发，预计 2027 年 2 月至 3 月截稿。
            </p>
          </div>
          <a className="btn btn--ghost preview__cta" href={VIDEO_URL} target="_blank" rel="noreferrer">
            在 B 站观看
          </a>
        </Reveal>
      </div>
    </section>
  )
}
