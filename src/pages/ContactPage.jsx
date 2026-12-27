import { contactPage, common, nav } from '../content/pages'
import { useLang } from '../i18n/LanguageProvider'
import { useSeo } from '../lib/seo'
import PageHero from '../components/PageHero'
import Contact from '../components/Contact'

export default function ContactPage() {
  const { t } = useLang()
  useSeo({
    title: 'تواصل | Novera — واتساب وإيميل',
    description: 'كلمنا على واتساب على +20 128 399 0217 أو +20 10 6166 5762، أو ابعت إيميل على mooooooha682@gmail.com. بنرد في نفس اليوم.',
    path: '/contact',
  })

  return (
    <>
      <PageHero eyebrow={t(nav.contact)} title={t(common.talk)} lead={t(contactPage.lead)} />
      <Contact />
      <section className="section section--tight">
        <div className="container">
          <p className="prose">{t(contactPage.formNote)}</p>
        </div>
      </section>
    </>
  )
}
