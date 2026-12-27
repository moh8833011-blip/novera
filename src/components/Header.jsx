import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { content } from '../content/site'
import { nav } from '../content/pages'
import { useLang } from '../i18n/LanguageProvider'
import { isStaff, useAuth } from '../lib/auth'
import { Logo } from './Logo'

export default function Header() {
  const { t, lang, setLang } = useLang()
  const { session, profile, profileFor } = useAuth()
  const staff = Boolean(session) && profileFor === session?.user?.id && isStaff(profile?.role)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const links = [
    nav.services,
    nav.work,
    nav.about,
    nav.faq,
    nav.blog,
    nav.contact,
  ]

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="container site-header__inner">
        <Link className="brand" to="/" aria-label="Novera">
          <Logo height={26} />
        </Link>

        <nav className="nav" aria-label={lang === 'ar' ? 'روابط الموقع' : 'Site'}>
          {links.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `nav__link${isActive ? ' is-active' : ''}`}
            >
              {t(item)}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="lang-btn"
            onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
            aria-label={t(content.a11y.langSwitch)}
          >
            {t(content.langToggle)}
          </button>

          {staff ? (
            <Link className="btn btn--sm header-dash" to="/admin">
              <span className="header-dash__dot" aria-hidden="true" />
              {lang === 'ar' ? 'لوحة التحكم' : 'Dashboard'}
            </Link>
          ) : null}

          <Link className="btn btn--primary btn--sm header-cta" to="/contact">
            {t(content.cta.primary)}
          </Link>

          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t(content.a11y.close) : t(content.a11y.menu)}
            onClick={() => setOpen((v) => !v)}
          >
            <span className={`menu-btn__bars${open ? ' is-open' : ''}`} aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>

      <div id="mobile-menu" className={`mobile-menu${open ? ' is-open' : ''}`} hidden={!open}>
        <nav className="mobile-menu__nav">
          <Link to="/" onClick={() => setOpen(false)}>
            {t(nav.home)}
          </Link>
          {links.map((item) => (
            <Link key={item.to} to={item.to} onClick={() => setOpen(false)}>
              {t(item)}
            </Link>
          ))}
        </nav>
        {staff ? (
          <Link className="btn mobile-menu__dash" to="/admin" onClick={() => setOpen(false)}>
            {lang === 'ar' ? 'لوحة التحكم' : 'Dashboard'}
          </Link>
        ) : null}
        <Link className="btn btn--primary mobile-menu__cta" to="/contact" onClick={() => setOpen(false)}>
          {t(content.cta.primary)}
        </Link>
      </div>
    </header>
  )
}
