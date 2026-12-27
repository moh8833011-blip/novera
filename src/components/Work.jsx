import { Link } from 'react-router-dom'
import { content } from '../content/site'
import { useLang } from '../i18n/LanguageProvider'
import { useProjects } from '../hooks/useProjects'
import Reveal from './Reveal'

function MeridianArt() {
  return (
    <div className="art art--meridian" aria-hidden="true">
      <div className="art__map">
        <span className="art__route" />
        <span className="art__pin" />
        <span className="art__pin art__pin--b" />
      </div>
      <div className="art__sheet">
        <span className="art__sheet-title" />
        <span className="art__row" />
        <span className="art__row art__row--short" />
        <span className="art__row art__row--short" />
      </div>
    </div>
  )
}

function DemoArt({ tone = 'teal' }) {
  return (
    <div className={`art art--demo art--demo-${tone}`} aria-hidden="true">
      <div className="art__demo-bar">
        <span /><span /><span />
      </div>
      <span className="art__demo-title" />
      <span className="art__demo-line" />
      <span className="art__demo-line art__demo-line--short" />
      <span className="art__demo-pill" />
    </div>
  )
}

function PlaceholderArt() {
  return (
    <div className="art art--empty" aria-hidden="true">
      <span className="art__plus" />
    </div>
  )
}

export default function Work() {
  const { t, lang } = useLang()
  const { items: projects } = useProjects()

  return (
    <section className="section section--dark work" id="work">
      <div className="container">
        <Reveal className="section-head section-head--dark">
          <p className="eyebrow eyebrow--mint">
            <span className="eyebrow__dot" aria-hidden="true" />
            {t(content.work.eyebrow)}
          </p>
          <h2 className="section-title">{t(content.work.title)}</h2>
          <p className="section-lead">{t(content.work.lead)}</p>
        </Reveal>

        <div className="work__grid">
          {projects.map((project, i) => {
            const isReal = project.kind === 'real'
            const isDemo = project.kind === 'demo'
            return (
              <Reveal
                as="article"
                className={`work-card${isReal ? ' work-card--real' : isDemo ? ' work-card--demo' : ' work-card--empty'}`}
                key={project.slug ?? project.id}
                delay={i * 90}
              >
                <div className="work-card__media">
                  {isReal ? <MeridianArt /> : isDemo ? <DemoArt tone={(project.id ?? project.slug) === 'zagazig-gym' ? 'dark' : 'warm'} /> : <PlaceholderArt />}
                  <span className={`badge ${isReal || isDemo ? 'badge--teal' : 'badge--ghost'}`}>
                    {isReal ? t(content.work.realBadge) : isDemo ? t(content.work.demoBadge) : t(content.work.soonBadge)}
                  </span>
                </div>

                <div className="work-card__body">
                  <div className="work-card__head">
                    <h3 className="work-card__title">{t(project.title)}</h3>
                    <span className="work-card__sub">{t(project.subtitle)}</span>
                  </div>
                  <p className="work-card__text">
                    {project.description ? t(project.description) : t(content.work.placeholderNote)}
                  </p>
                  <ul className="tags" aria-label={lang === 'ar' ? 'التقنيات' : 'Tech'}>
                    {project.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                  <Link className="work-card__link" to={`/work/${project.slug ?? project.id}`}>
                    {lang === 'ar' ? 'شوف المشروع' : 'View project'}
                  </Link>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
