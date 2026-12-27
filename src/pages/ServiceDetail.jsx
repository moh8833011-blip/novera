import { Link, Navigate, useParams } from 'react-router-dom'
import { common, services } from '../content/pages'
import { useLang } from '../i18n/LanguageProvider'
import { useSeo } from '../lib/seo'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'

export default function ServiceDetail() {
  const { slug } = useParams()
  const { t, lang } = useLang()
  const service = services.find((s) => s.slug === slug)

  useSeo({
    title: service ? `${t(service.title)} | Novera` : 'Novera',
    description: service ? t(service.short) : '',
    path: `/services/${slug}`,
  })

  if (!service) return <Navigate to="/services" replace />

  return (
    <>
      <PageHero
        eyebrow={t(common.allServices)}
        title={t(service.title)}
        lead={t(service.tagline)}
      >
        <p className="page-hero__body">{t(service.lead)}</p>
        <div className="page-hero__actions">
          <Link className="btn btn--primary" to="/contact">{t(common.talk)}</Link>
          <Link className="btn btn--quiet" to="/work">{t(common.allWork)}</Link>
        </div>
      </PageHero>

      <section className="section">
        <div className="container split">
          <Reveal>
            <h2 className="block-title">{t(common.included)}</h2>
            <ul className="tick-list">
              {service.points.map((p) => (
                <li key={t(p)}>{t(p)}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={90}>
            <h2 className="block-title">{lang === 'ar' ? 'بنشتغل إزاي' : 'How we work'}</h2>
            <ol className="step-list">
              {service.steps.map((s, i) => (
                <li key={t(s)}>
                  <span className="step-list__num">{String(i + 1).padStart(2, '0')}</span>
                  {t(s)}
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="cards cards--two">
            {services.filter((s) => s.slug !== slug).map((s) => (
              <Link key={s.slug} className="card card--link" to={`/services/${s.slug}`}>
                <span className="card__kicker">{t(common.allServices)}</span>
                <h3 className="card__title">{t(s.title)}</h3>
                <p className="card__text">{t(s.tagline)}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
