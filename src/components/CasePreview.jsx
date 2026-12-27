import { useLang } from '../i18n/LanguageProvider'

// معاينة حيّة للمشروع: النموذج نفسه جوه فريم متصفح، وبيتفتح كامل في تاب لوحده.
export default function CasePreview({ project }) {
  const { lang } = useLang()
  const base = import.meta.env.BASE_URL
  const demoUrl = project.url ? `${base}${project.url.replace(/^\//, '')}` : null

  if (!demoUrl) {
    return (
      <figure className="shot shot--app">
        <div className="shot__bar"><span /><span /><span /><em dir="ltr">meridian · app</em></div>
        <div className="appmock" role="img" aria-label={lang === 'ar' ? 'ماكيت لواجهة تطبيق Meridian: قائمة الأيام على جنب والخريطة في النص' : 'Mockup of the Meridian app: day list on one side, map in the middle'}>
          <div className="appmock__side"><i /><i /><i /><i /><i /></div>
          <div className="appmock__map">
            <span className="appmock__pin" style={{ top: '28%', left: '34%' }} />
            <span className="appmock__pin" style={{ top: '56%', left: '62%' }} />
            <span className="appmock__pin" style={{ top: '70%', left: '26%' }} />
          </div>
        </div>
      </figure>
    )
  }

  return (
    <div className="livepreview">
      <figure className="shot shot--live">
        <div className="shot__bar">
          <span /><span /><span />
          <em dir="ltr">novera-studio.surge.sh{project.url}</em>
        </div>
        <div className="shot__frame">
          <iframe
            src={demoUrl}
            title={lang === 'ar' ? `معاينة ${project.title.ar}` : `${project.title.en} preview`}
            loading="lazy"
          />
        </div>
      </figure>
      <p className="livepreview__note">
        {lang === 'ar' ? 'ده الموقع نفسه جوه الفريم — اسكرول جواه، أو افتحه كامل.' : 'This is the actual site inside the frame. Scroll it, or open it full.'}
      </p>
      <a className="btn btn--primary livepreview__open" href={demoUrl} target="_blank" rel="noreferrer">
        {lang === 'ar' ? 'افتح المشروع كامل' : 'Open the full project'}
      </a>
    </div>
  )
}
