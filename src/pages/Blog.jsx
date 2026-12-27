import { Link } from 'react-router-dom'
import { common, posts } from '../content/pages'
import { useLang } from '../i18n/LanguageProvider'
import { useSeo } from '../lib/seo'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'

export function formatDate(date, lang) {
  const d = new Date(date)
  return d.toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', { year: 'numeric', month: 'long', day: 'numeric' })
}

export default function BlogPage() {
  const { t, lang } = useLang()
  useSeo({
    title: 'مدونة | Novera — مقالات عن المواقع والأعمال الصغيرة',
    description: 'ثلاث مقالات قصيرة: هل تحتاج موقع أم صفحة فيسبوك، إزاي تنظم طلبات واتساب، وإزاي تختار دومين واسم لموقعك.',
    path: '/blog',
  })

  return (
    <>
      <PageHero
        eyebrow={lang === 'ar' ? 'مدونة' : 'Blog'}
        title={lang === 'ar' ? 'مقالات قصيرة، بلا حشو' : 'Short posts, no filler'}
        lead={lang === 'ar'
          ? 'بنكتب عن الحاجات اللي بتتسأل أكتر: الموقع، واتساب، والدومين.'
          : 'We write about what gets asked most: sites, WhatsApp, and domains.'}
      />
      <section className="section">
        <div className="container">
          <div className="cards cards--two">
            {posts.map((post, i) => (
              <Reveal key={post.slug} className="card card--post" delay={i * 70}>
                <span className="card__kicker">{formatDate(post.date, lang)} · {t(post.reading)}</span>
                <h2 className="card__title">{t(post.title)}</h2>
                <p className="card__text">{t(post.excerpt)}</p>
                <Link className="card__link" to={`/blog/${post.slug}`}>{t(common.readMore)}</Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
