import { content } from '../content/site'
import { useLang } from '../i18n/LanguageProvider'
import Reveal from './Reveal'

const ICONS = {
  ux: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M12 3.2 14.6 9l6.2.6-4.7 4.1 1.4 6.1L12 16.7 6.5 19.8l1.4-6.1L3.2 9.6 9.4 9z" strokeLinejoin="round" />
    </svg>
  ),
}

export default function Services() {
  const { t } = useLang()

  return (
    <section className="section services" id="services">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">
            <span className="eyebrow__dot" aria-hidden="true" />
            {t(content.services.eyebrow)}
          </p>
          <h2 className="section-title">{t(content.services.title)}</h2>
          <p className="section-lead">{t(content.services.lead)}</p>
        </Reveal>

        <div className="services__grid">
          {content.services.items.map((item, i) => (
            <Reveal as="article" className="service-card" key={item.key} delay={i * 90}>
              <div className="service-card__top">
                <span className="service-card__icon">{ICONS[item.key]}</span>
                <span className="service-card__num">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3 className="service-card__title">{t(item.title)}</h3>
              <p className="service-card__text">{t(item.text)}</p>
              <ul className="service-card__list">
                {item.points.map((p) => (
                  <li key={p.ar}>
                    <span className="tick" aria-hidden="true" />
                    {t(p)}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
