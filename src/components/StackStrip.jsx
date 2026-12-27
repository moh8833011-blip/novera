import { content } from '../content/site'
import { useLang } from '../i18n/LanguageProvider'

const ITEMS = ['React', 'Supabase', 'Figma', 'Netlify', 'GitHub']

export default function StackStrip() {
  const { t } = useLang()
  const row = [...ITEMS, ...ITEMS]

  return (
    <section className="stack" aria-label={t(content.stack.label)}>
      <div className="container stack__inner">
        <span className="stack__label">{t(content.stack.label)}</span>
        <div className="marquee">
          <div className="marquee__track">
            {row.map((item, i) => (
              <span className="marquee__item" key={`${item}-${i}`}>
                {item}
                <span className="marquee__dot" aria-hidden="true" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
