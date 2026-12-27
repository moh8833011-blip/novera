import { Link, Navigate, useParams } from 'react-router-dom'
import { common, posts } from '../content/pages'
import { useLang } from '../i18n/LanguageProvider'
import { useSeo } from '../lib/seo'
import PageHero from '../components/PageHero'
import { formatDate } from './Blog'

export default function BlogPost() {
  const { slug } = useParams()
  const { t, lang } = useLang()
  const post = posts.find((p) => p.slug === slug)

  useSeo({
    title: post ? `${t(post.title)} | Novera` : 'Novera',
    description: post ? t(post.excerpt) : '',
    path: `/blog/${slug}`,
  })

  if (!post) return <Navigate to="/blog" replace />

  return (
    <>
      <PageHero
        eyebrow={`${formatDate(post.date, lang)} · ${t(post.reading)}`}
        title={t(post.title)}
        lead={t(post.excerpt)}
      />
      <section className="section">
        <div className="container container--narrow">
          <article className="article">
            {post.body.map((p) => <p key={t(p)}>{t(p)}</p>)}
          </article>
          <div className="section__actions">
            <Link className="btn btn--quiet" to="/blog">{t(common.allPosts)}</Link>
            <Link className="btn btn--primary" to="/contact">{t(common.talk)}</Link>
          </div>
        </div>
      </section>
    </>
  )
}
