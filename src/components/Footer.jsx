import { Link } from 'react-router-dom'
import { content } from '../content/site'
import { nav } from '../content/pages'
import { useLang } from '../i18n/LanguageProvider'
import { SITE, WHATSAPP, mailtoLink } from '../lib/config'
import { isStaff, useAuth } from '../lib/auth'
import { Logo } from './Logo'

export default function Footer() {
  const { t, lang } = useLang()
  const { session, profile, signOut } = useAuth()
  const year = new Date().getFullYear()

  const links = [nav.services, nav.work, nav.about, nav.faq, nav.blog, nav.contact]

  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__brand">
          <Logo height={24} />
          <p className="site-footer__tagline">{t(content.footer.tagline)}</p>
        </div>

        <nav className="site-footer__nav" aria-label={lang === 'ar' ? 'روابط الفوتر' : 'Footer'}>
          {links.map((item) => (
            <Link key={item.to} to={item.to}>
              {t(item)}
            </Link>
          ))}
          <a href={mailtoLink(lang)} dir="ltr">
            {SITE.email}
          </a>
          {WHATSAPP.map((n) => (
            <a key={n.digits} href={`https://wa.me/${n.digits}`} target="_blank" rel="noopener noreferrer" dir="ltr">
              {n.intl}
            </a>
          ))}
        </nav>
      </div>

      <div className="container site-footer__bottom">
        <span>
          © {year} {SITE.name}. {t(content.footer.rights)}
        </span>
        <span className="site-footer__made">
          {t(content.footer.made)}
          {session ? (
            <span className="site-footer__account">
              {isStaff(profile?.role) ? (
                <Link className="site-footer__dash" to="/admin">{lang === 'ar' ? 'لوحة التحكم' : 'Dashboard'}</Link>
              ) : null}
              <span dir="ltr">{profile?.email ?? ''}</span>
              <button type="button" className="site-footer__signout" onClick={() => signOut()}>
                {lang === 'ar' ? 'خروج' : 'Sign out'}
              </button>
            </span>
          ) : (
            <Link className="site-footer__login" to="/login">{lang === 'ar' ? 'دخول الفريق' : 'Team sign-in'}</Link>
          )}
        </span>
      </div>
    </footer>
  )
}
