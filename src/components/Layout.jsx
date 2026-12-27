import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'

export default function Layout() {
  const { pathname } = useLocation()
  const firstRender = useRef(true)

  useEffect(() => {
    window.scrollTo(0, 0)
    // GoatCounter بيعدّ التحميل الأول لوحده، فبنسجّل بس التنقل بين الصفحات.
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    const gc = window.goatcounter
    if (gc && typeof gc.count === 'function') {
      gc.count({ path: pathname + window.location.search, title: document.title })
    }
  }, [pathname])

  return (
    <>
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
