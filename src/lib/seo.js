import { useEffect } from 'react'
import { SITE } from './config'
import { useLang } from '../i18n/LanguageProvider'
import { seoEn } from '../content/seo-en'

function setMeta(attr, key, value) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', value)
}

function setLink(rel, href, extra = {}) {
  const sel = `link[rel="${rel}"]${extra.hreflang ? `[hreflang="${extra.hreflang}"]` : ''}`
  let el = document.head.querySelector(sel)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    if (extra.hreflang) el.setAttribute('hreflang', extra.hreflang)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

/**
 * Per-page SEO. Everything is written into <head> so the prerender step bakes
 * real titles, descriptions and canonicals into each static HTML file.
 */
export function useSeo({ title, description, path = '/', image = '/og.png' }) {
  const { lang } = useLang()
  useEffect(() => {
    if (lang === 'en' && seoEn[path]) {
      title = seoEn[path].title
      description = seoEn[path].description
    }
    const full = `${SITE.url}${path === '/' ? '/' : path + '/'}`
    const img = `${SITE.url}${image}`
    document.title = title
    setMeta('name', 'description', description)
    setLink('canonical', full)
    setLink('alternate', `${full}?lang=ar`, { hreflang: 'ar' })
    setLink('alternate', `${full}?lang=en`, { hreflang: 'en' })
    setLink('alternate', full, { hreflang: 'x-default' })
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:url', full)
    setMeta('property', 'og:image', img)
    setMeta('property', 'og:type', 'website')
    setMeta('name', 'twitter:title', title)
    setMeta('name', 'twitter:description', description)
    setMeta('name', 'twitter:image', img)
  }, [title, description, path, image, lang])
}
