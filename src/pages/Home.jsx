import { Link } from 'react-router-dom'
import { common } from '../content/pages'
import { WHATSAPP } from '../lib/config'
import { useLang } from '../i18n/LanguageProvider'
import { useSeo } from '../lib/seo'
import Hero from '../components/Hero'
import StackStrip from '../components/StackStrip'
import Services from '../components/Services'
import Work from '../components/Work'
import About from '../components/About'
import Process from '../components/Process'
import Contact from '../components/Contact'

export default function Home() {
  const { t, lang } = useLang()
  useSeo({
    title: 'Novera | تصميم وتطوير مواقع في مصر',
    description: 'استوديو مصري بيبني مواقع سريعة وواجهات سهلة الفهم — من أول فكرة لحد النشر.',
    path: '/',
  })

  return (
    <>
      <Hero />
      <StackStrip />
      <Services />
      <section className="statement">
        <div className="container">
          <p className="statement__text">
            {lang === 'ar'
              ? 'موقعك هو أول واحد بيقابل العميل بدالك. لازم يبقى فاهم شغلك، وسريع، ويقوله يعمل إيه بعد كده.'
              : 'Your site is the first thing that meets a customer for you. It has to know your business, load fast, and say what to do next.'}
          </p>
        </div>
      </section>
      <Work />
      <Process />
      <section className="section">
        <div className="container">
          <div className="teaser">
            <div>
              <p className="eyebrow"><span className="eyebrow__dot" aria-hidden="true" />{lang === 'ar' ? 'ابدأ من هنا' : 'Start here'}</p>
              <h2 className="section-title">
                {lang === 'ar' ? 'عندك مشروع؟ اتكلم معانا' : 'Got a project? Talk to us'}
              </h2>
              <p className="section-lead">
                {lang === 'ar'
                  ? 'ابعت سطرين عن شغلك على واتساب، وبنرد عليك في نفس اليوم بخطة وميعاد. مفيش استمارة طويلة.'
                  : 'Send two lines about your business on WhatsApp and we reply the same day with a plan and a timeline. No long form.'}
              </p>
            </div>
            <div className="teaser__actions">
              <a className="btn btn--primary" href={`https://wa.me/${WHATSAPP[0].digits}`} target="_blank" rel="noopener noreferrer">
                {t(common.whatsapp)}
              </a>
              <Link className="btn btn--quiet" to="/contact">{t(common.talk)}</Link>
            </div>
          </div>
        </div>
      </section>
      <About />
      <Contact />
    </>
  )
}
