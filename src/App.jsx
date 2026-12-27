import { Routes, Route } from 'react-router-dom'
import { content } from './content/site'
import { useLang } from './i18n/LanguageProvider'
import Layout from './components/Layout'
import Home from './pages/Home'
import Services from './pages/Services'
import ServiceDetail from './pages/ServiceDetail'
import Work from './pages/Work'
import ProjectDetail from './pages/ProjectDetail'
import About from './pages/About'
import Faq from './pages/Faq'
import Blog from './pages/Blog'
import BlogPost from './pages/BlogPost'
import ContactPage from './pages/ContactPage'
import NotFound from './pages/NotFound'
import AuthPage from './pages/Auth'
import Admin from './pages/Admin'

export default function App() {
  const { t } = useLang()

  return (
    <>
      <a className="skip-link" href="#main">
        {t(content.a11y.skip)}
      </a>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/work" element={<Work />} />
          <Route path="/work/:slug" element={<ProjectDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/login" element={<AuthPage />} />
          <Route path="/register" element={<AuthPage initialMode="up" />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  )
}
