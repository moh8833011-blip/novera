import { Link, Navigate, useParams } from 'react-router-dom'
import { caseNotes, common } from '../content/pages'
import { useProjects } from '../hooks/useProjects'
import { useLang } from '../i18n/LanguageProvider'
import { useSeo } from '../lib/seo'
import PageHero from '../components/PageHero'
import CasePreview from '../components/CasePreview'
import Reveal from '../components/Reveal'

export default function ProjectDetail() {
  const { slug } = useParams()
  const { t, lang } = useLang()
  const { items, ready } = useProjects()
  const project = items.find((p) => p.slug === slug)
  const notes = project ? caseNotes[project.slug] : null

  useSeo({
    title: project ? `${t(project.title)} | Novera` : 'Novera',
    description: project ? t(project.summary) : '',
    path: `/work/${slug}`,
  })

  if (!project) {
    // لحد ما مشاريع قاعدة البيانات توصل، مانعملش redirect عشان مشروع جديد ميتطردش
    if (!ready) return <section className="section"><div className="container"><p className="adm-note">لحظة…</p></div></section>
    return <Navigate to="/work" replace />
  }

  return (
    <>
      <PageHero
        eyebrow={project.kind === 'real' ? t(common.real) : t(common.demo)}
        title={t(project.title)}
        lead={t(project.summary)}
      >
        <ul className="tags">{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
        {project.url ? (
          <div className="page-hero__actions">
            <a className="btn btn--primary" href={`${import.meta.env.BASE_URL}${project.url.replace(/^\//, '')}`} target="_blank" rel="noreferrer">
              {lang === 'ar' ? 'افتح النموذج' : 'Open the demo'}
            </a>
          </div>
        ) : null}
      </PageHero>

      <section className="section case-top">
        <div className="container case-top__inner">
          <Reveal>
            <CasePreview project={project} />
          </Reveal>
          <Reveal delay={80}>
            <div className="case">
              {notes ? (
                <>
                  <h2 className="case__label">{lang === 'ar' ? 'المشكلة' : 'The problem'}</h2>
                  <p className="prose">{t(notes.problem)}</p>
                  <h2 className="case__label">{lang === 'ar' ? 'اللي اتعمل' : 'What we built'}</h2>
                  <p className="prose">{t(notes.built)}</p>
                  <h2 className="case__label">{lang === 'ar' ? 'النتيجة' : 'What changed'}</h2>
                  <p className="prose">{t(notes.result)}</p>
                </>
              ) : (
                <>
                  <h2 className="case__label">{lang === 'ar' ? 'عن المشروع' : 'About the project'}</h2>
                  <p className="prose">{t(project.summary)}</p>
                </>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--tight case-foot">
        <div className="container">
          <dl className="case-facts">
            <div><dt>{lang === 'ar' ? 'السنة' : 'Year'}</dt><dd>{project.year}</dd></div>
            {project.facts.map((f) => (
              <div key={t(f.label)}><dt>{t(f.label)}</dt><dd>{t(f.value)}</dd></div>
            ))}
          </dl>
          <div className="section__actions">
            <Link className="btn btn--quiet" to="/work">{t(common.allWork)}</Link>
          </div>
        </div>
      </section>
    </>
  )
}
