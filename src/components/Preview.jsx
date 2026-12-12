import { useState } from 'react'
import Reveal from './Reveal.jsx'

const VIDEO_URL = 'https://www.bilibili.com/video/BV1XRC3zjEVt/'
const EMBED_URL =
  'https://player.bilibili.com/player.html?bvid=BV1XRC3zjEVt&page=1&high_quality=1&danmaku=0&autoplay=1'

// 80×45 的封面缩略图（约 1KB），用作加载中的占位，避免出现纯黑块
const TINY_COVER =
  'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDABQODxIPDRQSERIXFhQYHzMhHxwcHz8tLyUzSkFOTUlBSEZSXHZkUldvWEZIZoxob3p9hIWET2ORm4+AmnaBhL//2wBDARYXFx8bHzwhITx/VEhUf39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f3//wAARCAAtAFADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDnwtOC0rA7eOtOCP2Ip3JEXBOAQT6U5dpOARn0pRE2BzzTliYKMH5gOvWi4wC/SnBc0wRMDlV5x/d/PtUghYKfLABPHTFFwsJspClOMLRjKgH6UhhZBkd+OD0ouFhNtJtoKnbzIMZ7tinxr8o53Dsc5ouBEyblx0pyxAHIqL7TEDgyL+dTRyqwyrAj2NRcqxIsfvUgi+tNVx61Ksg9alzKUAEPuaeIPc0qyrVmBkY4I/Ws5VbGkaVyt5HuaaYcdzWheBIW2qV+obOaz5J0BOWA/GlGrzbBKlYiMA/vGkCbe+eaRrpM43rn61E93GOsij8a05mRyowaVWZfukj6UlFamY8TyjpI350v2ibH+tf86joosFx4mlDFhI2T1OaDNKesjn/gRplFFh3Y4yu3V2P400kk5JzRRQK4UUUUAf/Z'

export default function Preview() {
  const [playing, setPlaying] = useState(false)
  const [loaded, setLoaded] = useState(false)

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
                style={{ backgroundImage: `url("${TINY_COVER}")` }}
              >
                <img
                  className={loaded ? 'is-loaded' : ''}
                  src="/media/preview/dawn.jpg"
                  alt="新曲预告封面：日出与手写曲谱"
                  decoding="async"
                  onLoad={() => setLoaded(true)}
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
