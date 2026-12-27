import { content } from '../content/site'
import { useLang } from '../i18n/LanguageProvider'
import Reveal from './Reveal'

function BrowserMock() {
  return (
    <div className="mock-browser">
      <div className="mock-browser__bar">
        <span className="mock-dot" />
        <span className="mock-dot" />
        <span className="mock-dot" />
        <span className="mock-url">novera.me</span>
      </div>
      <div className="mock-browser__screen">
        <div className="mini-nav">
          <span className="mini-mark" />
          <span className="mini-line w10" />
          <span className="mini-line w08" />
          <span className="mini-line w07" />
          <span className="mini-pill solid sm" />
        </div>
        <div className="mini-hero">
          <span className="mini-line xl w78" />
          <span className="mini-line xl w52 teal" />
          <span className="mini-line w62 muted" />
          <span className="mini-line w48 muted" />
          <div className="mini-ctas">
            <span className="mini-pill solid" />
            <span className="mini-pill ghost" />
          </div>
        </div>
        <div className="mini-cards">
          {[0, 1, 2].map((i) => (
            <div className="mini-card" key={i}>
              <span className="mini-sq" />
              <span className="mini-line w70" />
              <span className="mini-line w50 muted" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function PhoneMock() {
  return (
    <div className="mock-phone">
      <div className="mock-phone__screen">
        <div className="phone-top">
          <span className="phone-time">9:41</span>
          <span className="phone-notch" />
        </div>
        <div className="phone-app">
          <div className="phone-app__title">Meridian</div>
          <div className="phone-map">
            <span className="phone-map__pin" />
          </div>
          <div className="phone-row">
            <span className="phone-dot teal" />
            <span className="mini-line w60" />
          </div>
          <div className="phone-row">
            <span className="phone-dot" />
            <span className="mini-line w48" />
          </div>
          <div className="phone-row">
            <span className="phone-dot" />
            <span className="mini-line w55" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Hero() {
  const { t } = useLang()

  return (
    <section className="hero" id="top">
      <div className="container hero__grid">
        <div className="hero__text">
          <Reveal as="p" className="eyebrow">
            <span className="eyebrow__dot" aria-hidden="true" />
            {t(content.hero.eyebrow)}
          </Reveal>

          <Reveal as="h1" className="hero__title" delay={60}>
            <span className="hero__title-line">{t(content.hero.titleA)}</span>
            <span className="hero__title-line hero__title-line--teal">{t(content.hero.titleB)}</span>
          </Reveal>

          <Reveal as="p" className="hero__lead" delay={120}>
            {t(content.hero.lead)}
          </Reveal>

          <Reveal className="hero__actions" delay={180}>
            <a className="btn btn--primary" href="#contact">
              {t(content.cta.primary)}
            </a>
            <a className="btn btn--ghost" href="#work">
              {t(content.cta.secondary)}
            </a>
          </Reveal>

          <Reveal as="p" className="hero__meta" delay={240}>
            {t(content.hero.meta)}
          </Reveal>
        </div>

        <Reveal className="hero__visual" delay={140} aria-hidden="true">
          <div className="hero__glow" />
          <BrowserMock />
          <PhoneMock />
        </Reveal>
      </div>
    </section>
  )
}
