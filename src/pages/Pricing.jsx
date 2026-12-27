import { Link } from 'react-router-dom'
import { common, compare, pricing } from '../content/pages'
import { useLang } from '../i18n/LanguageProvider'
import { useSeo } from '../lib/seo'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'

export default function PricingPage() {
  const { t, lang } = useLang()
  useSeo({
    title: 'الأسعار | Novera — باقات مواقع من ٦٥٠٠ جنيه',
    description: 'ثلاث باقات بأسعار مكتوبة بالجنيه المصري: البداية ٦٥٠٠، النمو ١٢٠٠٠، والمخصص من ٢٥٠٠٠ — وكل باقة موضح فيها اللي داخل واللي مش داخل.',
    path: '/pricing',
  })

  return (
    <>
      <PageHero
        eyebrow={lang === 'ar' ? 'الأسعار' : 'Pricing'}
        title={lang === 'ar' ? 'أسعار واضحة من الأول' : 'Clear prices from the start'}
        lead={t(pricing.intro)}
      />

      <section className="section">
        <div className="container">
          <div className="price-grid">
            {pricing.plans.map((plan, i) => (
              <Reveal key={plan.id} className={`price-card${plan.best ? ' price-card--best' : ''}`} delay={i * 80}>
                {plan.best ? <span className="price-card__flag">{lang === 'ar' ? 'الأكثر طلبًا' : 'Most picked'}</span> : null}
                <h2 className="price-card__name">{t(plan.name)}</h2>
                <p className="price-card__for">{t(plan.for)}</p>
                <p className="price-card__amount">
                  <span className="price-card__from">{t(common.from)}</span>
                  <strong>{plan.price.toLocaleString('en-US')}</strong>
                  <span className="price-card__cur">{t(common.egp)}</span>
                </p>
                <p className="price-card__days">{t(plan.days)}</p>
                <ul className="tick-list tick-list--sm">
                  {plan.includes.map((f) => <li key={t(f)}>{t(f)}</li>)}
                </ul>
                {plan.excludes.length ? (
                  <>
                    <p className="price-card__sub">{t(common.notIncluded)}</p>
                    <ul className="cross-list">
                      {plan.excludes.map((f) => <li key={t(f)}>{t(f)}</li>)}
                    </ul>
                  </>
                ) : null}
                <Link className="btn btn--primary price-card__cta" to="/contact">{t(common.talk)}</Link>
              </Reveal>
            ))}
          </div>
          <p className="price-note">{t(pricing.note)}</p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <h2 className="block-title">{t(compare.title)}</h2>
          <div className="table-wrap">
            <table className="compare">
              <thead>
                <tr>
                  <th scope="col">{lang === 'ar' ? 'البند' : 'Item'}</th>
                  {compare.cols.map((c) => <th key={t(c)} scope="col">{t(c)}</th>)}
                </tr>
              </thead>
              <tbody>
                {compare.rows.map((row) => (
                  <tr key={t(row.label)}>
                    <th scope="row">{t(row.label)}</th>
                    {row.values.map((v, i) => <td key={i}>{t(v)}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <h2 className="block-title">{t(compare.title)}</h2>
          <div className="table-wrap">
            <table className="compare">
              <thead>
                <tr>
                  <th scope="col">{lang === 'ar' ? 'البند' : 'Item'}</th>
                  {compare.cols.map((c) => <th key={t(c)} scope="col">{t(c)}</th>)}
                </tr>
              </thead>
              <tbody>
                {compare.rows.map((row) => (
                  <tr key={t(row.label)}>
                    <th scope="row">{t(row.label)}</th>
                    {row.values.map((v, i) => <td key={i}>{t(v)}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  )
}
