import { useEffect } from 'react'

function normalizeTracks(work) {
  if (work.tracks && work.tracks.length) return work.tracks
  if (Array.isArray(work.audio) && work.audio.length) {
    return work.audio.map((a, i) => ({ title: `曲目 ${i + 1}`, en: work.subtitle, audio: a }))
  }
  if (work.audio) return [{ title: work.title, en: work.subtitle, audio: work.audio }]
  return []
}

export default function ProjectModal({ work, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  const tracks = normalizeTracks(work)

  return (
    <div className="modal" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="modal__panel" onClick={(e) => e.stopPropagation()}>
        <button className="modal__close" onClick={onClose} aria-label="关闭">
          ×
        </button>

        <div className="modal__media">
          <img src={work.cover} alt={work.title} />
        </div>

        <div className="modal__body">
          <span className="modal__category">{work.category}</span>
          <h3 className="modal__title">{work.title}</h3>
          <p className="modal__subtitle">{work.subtitle}</p>

          {work.credits && <p className="modal__credits">鸣谢 · {work.credits}</p>}

          {work.description && <p className="modal__desc">{work.description}</p>}

          {work.video && (
            <div className="modal__block">
              <span className="modal__label">视频</span>
              <video className="modal__video" controls playsInline src={work.video} />
            </div>
          )}

          {tracks.length > 0 && (
            <div className="modal__block">
              <span className="modal__label">音频</span>
              <ul className="modal__tracks">
                {tracks.map((t, i) => (
                  <li key={i} className="modal__track">
                    <div className="modal__track-meta">
                      <span className="modal__track-title">{t.title}</span>
                      {t.en && <span className="modal__track-en">{t.en}</span>}
                      {t.note && <span className="modal__track-note">{t.note}</span>}
                    </div>
                    {t.audio ? (
                      <audio controls preload="none" src={t.audio} />
                    ) : (
                      <span className="modal__track-pending">音频待导入</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {work.score && work.score.length > 0 && (
            <div className="modal__block">
              <span className="modal__label">曲谱</span>
              <div className="modal__scores">
                {work.score.map((s, i) => (
                  <a key={i} className="modal__score" href={s.src} target="_blank" rel="noreferrer">
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
