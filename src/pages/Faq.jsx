import { Link } from 'react-router-dom'
import { common, faq } from '../content/pages'
import { useLang } from '../i18n/LanguageProvider'
import { useSeo } from '../lib/seo'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'

export default function FaqPage() {
  const { t, lang } = useLang()
  useSeo({
    title: 'أسئلة شائعة | Novera — الوقت، جوجل، وواتساب',
    description: 'عشرة أسئلة بيسألها أصحاب المحلات قبل ما يعملوا موقع: المدة، جوجل، واتساب، الدومين، والتعديل بعد التسليم.',
    path: '/faq',
  })

  return (
    <>
      <PageHero
        eyebrow={lang === 'ar' ? 'أسئلة شائعة' : 'FAQ'}
        title={lang === 'ar' ? 'الأسئلة اللي بتتكرر' : 'The questions that keep coming up'}
        lead={lang === 'ar'
          ? 'لو سؤالك مش هنا، ابعته على واتساب وهنجاوبك بصراحة.'
          : 'If your question is not here, send it on WhatsApp and we will answer straight.'}
      />
      <section className="section">
        <div className="container">
          <div className="faq">
            {faq.map((item, i) => (
              <Reveal key={t(item.q)} className="faq__item" delay={i * 40}>
                <details>
                  <summary>
                    <span className="faq__q">{t(item.q)}</span>
                  </summary>
                  <p className="faq__a">{t(item.a)}</p>
                </details>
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
