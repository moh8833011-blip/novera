import { Link } from 'react-router-dom'
import { common, services } from '../content/pages'
import { useLang } from '../i18n/LanguageProvider'
import { useSeo } from '../lib/seo'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'

export default function ServicesPage() {
  const { t, lang } = useLang()
  useSeo({
    title: 'الخدمات | Novera — تطوير مواقع وتصميم UX/UI',
    description: 'خدمتان: تطوير مواقع سريعة، وتصميم واجهات UX/UI — بخطة ومواعيد واضحة.',
    path: '/services',
  })

  return (
    <>
      <PageHero
        eyebrow={lang === 'ar' ? 'الخدمات' : 'Services'}
        title={lang === 'ar' ? 'خدمتين، بتركيز' : 'Two services, done properly'}
        lead={lang === 'ar'
          ? 'بنعمل الموقع أو التصميم — وكل خدمة ليها صفحة بتشرح إيه اللي بتاخده بالظبط.'
          : 'A site or a design — each one has its own page explaining exactly what you get.'}
      />
      <section className="section">
        <div className="container">
          <div className="cards">
            {services.map((s, i) => (
              <Reveal key={s.slug} className="card card--service" delay={i * 80}>
                <h2 className="card__title">{t(s.title)}</h2>
                <p className="card__tagline">{t(s.tagline)}</p>
                <p className="card__text">{t(s.short)}</p>
                <Link className="card__link" to={`/services/${s.slug}`}>{t(common.viewService)}</Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
