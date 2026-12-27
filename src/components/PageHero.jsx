import Reveal from './Reveal'

export default function PageHero({ eyebrow, title, lead, children, dark = false }) {
  return (
    <section className={`page-hero${dark ? ' page-hero--dark' : ''}`}>
      <div className="container">
        <Reveal>
          {eyebrow ? (
            <p className="eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              {eyebrow}
            </p>
          ) : null}
          <h1 className="page-hero__title">{title}</h1>
          {lead ? <p className="page-hero__lead">{lead}</p> : null}
          {children}
        </Reveal>
      </div>
    </section>
  )
}
