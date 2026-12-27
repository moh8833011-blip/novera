import { Link } from 'react-router-dom'
import { nav } from '../content/pages'
import { useLang } from '../i18n/LanguageProvider'
import { useSeo } from '../lib/seo'
import PageHero from '../components/PageHero'

export default function NotFound() {
  const { t, lang } = useLang()
  useSeo({
    title: 'الصفحة مش موجودة | Novera',
    description: 'الصفحة اللي بتدور عليها مش موجودة.',
    path: '/404',
  })

  return (
    <>
      <PageHero
        eyebrow="404"
        title={lang === 'ar' ? 'الصفحة دي مش موجودة' : 'This page does not exist'}
        lead={lang === 'ar' ? 'يمكن اللينك قديم، أو الصفحة اتنقلت.' : 'The link may be old, or the page moved.'}
      >
        <div className="page-hero__actions">
          <Link className="btn btn--primary" to="/">{t(nav.home)}</Link>
          <Link className="btn btn--quiet" to="/services">{t(nav.services)}</Link>
        </div>
      </PageHero>
    </>
  )
}
