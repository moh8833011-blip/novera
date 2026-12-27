import { Link } from 'react-router-dom'
import { common } from '../content/pages'
import { useProjects } from '../hooks/useProjects'
import { useLang } from '../i18n/LanguageProvider'
import { useSeo } from '../lib/seo'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'

export default function WorkPage() {
  const { t, lang } = useLang()
  const { items: projects } = useProjects()
  useSeo({
    title: 'أعمالنا | Novera — مشاريع ونماذج تجريبية',
    description: 'مشاريع Novera: تطبيق Meridian للسفر، ونموذجان تجريبيان كاملان لموقع مطعم وموقع جيم.',
    path: '/work',
  })

  return (
    <>
      <PageHero
        eyebrow={lang === 'ar' ? 'أعمالنا' : 'Work'}
        title={lang === 'ar' ? 'شغل حقيقي، ونماذج نقدر نبنيها لك' : 'Real work, and demos we can build for you'}
        lead={lang === 'ar'
          ? 'كل مشروع هنا مكتوب عليه نوعه: مشروع حقيقي اتبنى، أو نموذج تجريبي كامل. مفيش شغل عميل متخيّل.'
          : 'Every project here says what it is: real work we built, or a complete demo. No invented client work.'}
      />
      <section className="section">
        <div className="container">
          <div className="cards">
            {projects.map((p, i) => (
              <Reveal key={p.slug} className="card card--service" delay={i * 80}>
                <span className={`badge ${p.kind === 'real' ? 'badge--teal' : 'badge--ghost'}`}>
                  {p.kind === 'real' ? t(common.real) : t(common.demo)}
                </span>
                <h2 className="card__title">{t(p.title)}</h2>
                <p className="card__tagline">{t(p.subtitle)}</p>
                <p className="card__text">{t(p.summary)}</p>
                <ul className="tags">{p.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
                <Link className="card__link" to={`/work/${p.slug}`}>{t(common.viewProject)}</Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
