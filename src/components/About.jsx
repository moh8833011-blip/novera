import { content } from '../content/site'
import { useLang } from '../i18n/LanguageProvider'
import Reveal from './Reveal'

export default function About() {
  const { t } = useLang()

  return (
    <section className="section about" id="about">
      <div className="container about__grid">
        <Reveal className="about__text">
          <p className="eyebrow">
            <span className="eyebrow__dot" aria-hidden="true" />
            {t(content.about.eyebrow)}
          </p>
          <h2 className="section-title">{t(content.about.title)}</h2>
          <p className="about__p">{t(content.about.p1)}</p>
          <p className="about__p">{t(content.about.p2)}</p>
        </Reveal>

        <Reveal className="about__panel" delay={120}>
          <ul className="principles">
            {content.about.principles.map((p, i) => (
              <li key={p.ar}>
                <span className="principles__num">{String(i + 1).padStart(2, '0')}</span>
                <span className="principles__text">{t(p)}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
