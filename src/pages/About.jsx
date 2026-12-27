import { Link } from 'react-router-dom'
import { about, common } from '../content/pages'
import { useLang } from '../i18n/LanguageProvider'
import { useSeo } from '../lib/seo'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'

export default function AboutPage() {
  const { t, lang } = useLang()
  useSeo({
    title: 'عننا | Novera — استوديو تصميم وتطوير مصري',
    description: 'نوفرا استوديو مصري صغير بيبني مواقع وتطبيقات للأعمال اللي عايزة تبان جدية على النت. بنشتغل على مشاريع قليلة، وبنكلم العميل مباشرة.',
    path: '/about',
  })

  return (
    <>
      <PageHero
        eyebrow={lang === 'ar' ? 'عننا' : 'About'}
        title={lang === 'ar' ? 'استوديو صغير، شغل مركّز' : 'A small studio, focused work'}
        lead={t(about.lead)}
      />

      <section className="section">
        <div className="container split">
          <Reveal>
            <h2 className="block-title">{lang === 'ar' ? 'البداية' : 'How we started'}</h2>
            {about.body.map((p) => <p key={t(p)} className="prose">{t(p)}</p>)}
          </Reveal>
          <Reveal delay={90}>
            <h2 className="block-title">{lang === 'ar' ? 'بنشتغل إزاي' : 'How we work'}</h2>
            <ol className="step-list">
              {about.work.map((s, i) => (
                <li key={t(s)}>
                  <span className="step-list__num">{String(i + 1).padStart(2, '0')}</span>
                  {t(s)}
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <h2 className="block-title">{lang === 'ar' ? 'أربع قواعد بنمشي عليها' : 'Four rules we work by'}</h2>
          <div className="cards cards--four">
            {about.values.map((v, i) => (
              <Reveal key={t(v.title)} className="card card--dark" delay={i * 70}>
                <h3 className="card__title">{t(v.title)}</h3>
                <p className="card__text">{t(v.text)}</p>
              </Reveal>
            ))}
          </div>
          <div className="section__actions">
            <Link className="btn btn--primary" to="/contact">{t(common.talk)}</Link>
          </div>
        </div>
      </section>
    </>
  )
}
