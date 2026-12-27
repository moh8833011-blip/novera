import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

const LangContext = createContext(null)
const STORAGE_KEY = 'novera:lang'

function initialLang() {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get('lang')
    if (fromUrl === 'en' || fromUrl === 'ar') return fromUrl
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'en' || saved === 'ar') return saved
  } catch {
    /* ignore */
  }
  return 'ar'
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(initialLang)

  useEffect(() => {
    const root = document.documentElement
    root.lang = lang
    root.dir = lang === 'ar' ? 'rtl' : 'ltr'
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      /* ignore */
    }
    // خلي اللغة في الرابط عشان المشاركة والـ SEO / keep the language in the URL
    try {
      const url = new URL(window.location.href)
      url.searchParams.set('lang', lang)
      window.history.replaceState({}, '', url)
    } catch {
      /* ignore */
    }
  }, [lang])

  const t = useCallback((pair) => (pair && pair[lang] != null ? pair[lang] : ''), [lang])
  const value = useMemo(
    () => ({ lang, setLang, t, isAr: lang === 'ar' }),
    [lang, t]
  )

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export function useLang() {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang must be used inside <LanguageProvider>')
  return ctx
}
