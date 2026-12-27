import { process } from '../content/pages'
import { useLang } from '../i18n/LanguageProvider'
import Reveal from './Reveal'

export default function Process({ compact = false }) {
  const { t, lang } = useLang()

  return (
    <section className={`section process${compact ? ' process--compact' : ''}`}>
      <div className="container">
        <div className="process__head">
          <p className="eyebrow"><span className="eyebrow__dot" aria-hidden="true" />{lang === 'ar' ? 'طريقة الشغل' : 'How it runs'}</p>
          <h2 className="process__title">{t(process.title)}</h2>
          <p className="process__lead">{t(process.lead)}</p>
        </div>

        <ol className="process__list">
          {process.steps.map((step, i) => (
            <Reveal as="li" key={t(step.title)} className="process__step" delay={i * 60}>
              <div className="process__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</div>
              <div className="process__body">
                <div className="process__row">
                  <h3 className="process__step-title">{t(step.title)}</h3>
                  <span className="process__time">{t(step.time)}</span>
                </div>
                <p className="process__what">{t(step.what)}</p>
                <p className="process__send">
                  <span>{lang === 'ar' ? 'إنت بتبعت:' : 'You send:'}</span> {t(step.send)}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
