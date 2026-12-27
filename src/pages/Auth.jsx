import { useEffect, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../lib/auth'
import { useLang } from '../i18n/LanguageProvider'
import { useSeo } from '../lib/seo'

export default function AuthPage({ initialMode = 'in' }) {
  const { session, loading, signIn, signUp } = useAuth()
  const { lang } = useLang()
  const ar = lang === 'ar'
  const L = {
    eyebrow: ar ? 'دخول الفريق' : 'Team sign-in',
    inTitle: ar ? 'ادخل على حسابك' : 'Sign in to your account',
    upTitle: ar ? 'إنشاء حساب جديد' : 'Create a new account',
    inLead: ar ? 'الصفحة دي لفريق Novera بس. الزوار مش محتاجين حساب.' : 'This page is for the Novera team. Visitors do not need an account.',
    upLead: ar ? 'اعمل حساب بإيميلك، وتقدر ترجع لتفاصيل مشروعك في أي وقت.' : 'Create an account with your email and come back to your project details any time.',
    email: ar ? 'الإيميل' : 'Email',
    password: ar ? 'الباسورد' : 'Password',
    in: ar ? 'دخول' : 'Sign in',
    up: ar ? 'اعمل الحساب' : 'Create account',
    wait: ar ? 'لحظة…' : 'One moment…',
    noAccount: ar ? 'معندكش حساب؟' : 'No account yet?',
    haveAccount: ar ? 'عندك حساب بالفعل؟' : 'Already have an account?',
    toUp: ar ? 'إنشاء حساب' : 'Create one',
    toIn: ar ? 'ادخل' : 'Sign in',
    back: ar ? 'رجوع للموقع' : 'Back to the site',
    errExists: ar ? 'الإيميل ده معمول له حساب بالفعل. جرّب تدخل.' : 'That email already has an account. Try signing in.',
    errCreds: ar ? 'الإيميل أو الباسورد غلط.' : 'Wrong email or password.',
    errShort: ar ? 'الباسورد لازم ٦ حروف على الأقل.' : 'The password needs at least 6 characters.',
    errOther: ar ? 'حصلت مشكلة. جرّب تاني.' : 'Something went wrong. Try again.',
  }
  const navigate = useNavigate()
  const [mode, setMode] = useState(initialMode)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  useEffect(() => {
    setMode(initialMode)
    setError('')
    setNotice('')
  }, [initialMode])

  useSeo({
    title: mode === 'in' ? 'دخول | Novera' : 'إنشاء حساب | Novera',
    description: mode === 'in' ? 'صفحة دخول فريق Novera.' : 'اعمل حساب جديد على موقع Novera.',
    path: mode === 'in' ? '/login' : '/register',
  })

  // صفحة خاصة: مانعهاش من الفهرسة
  useEffect(() => {
    const tag = document.querySelector('meta[name="robots"]')
    const before = tag?.getAttribute('content')
    if (tag) tag.setAttribute('content', 'noindex, nofollow')
    return () => {
      if (tag && before) tag.setAttribute('content', before)
    }
  }, [])

  if (!loading && session) return <Navigate to="/admin" replace />

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    setNotice('')
    setBusy(true)
    try {
      if (mode === 'in') {
        await signIn(email.trim(), password)
        navigate('/admin', { replace: true })
      } else {
        await signUp(email.trim(), password)
        navigate('/admin', { replace: true })
      }
    } catch (err) {
      const msg = err?.message ?? ''
      if (/already registered|already exists/i.test(msg)) setError(L.errExists)
      else if (/Invalid login credentials/i.test(msg)) setError(L.errCreds)
      else if (/at least 6 characters/i.test(msg)) setError(L.errShort)
      else setError(L.errOther)
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="section auth-page">
      <div className="container auth-box">
        <p className="eyebrow"><span className="eyebrow__dot" aria-hidden="true" />{L.eyebrow}</p>
        <h1 className="auth-box__title">{mode === 'in' ? L.inTitle : L.upTitle}</h1>
        <p className="auth-box__lead">{mode === 'in' ? L.inLead : L.upLead}</p>

        <form className="auth-form" onSubmit={submit}>
          <label className="auth-field">
            <span>{L.email}</span>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required dir="ltr" autoComplete="email" />
          </label>
          <label className="auth-field">
            <span>{L.password}</span>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} dir="ltr" autoComplete={mode === 'in' ? 'current-password' : 'new-password'} />
          </label>

          {error ? <p className="auth-msg auth-msg--error">{error}</p> : null}
          {notice ? <p className="auth-msg">{notice}</p> : null}

          <button className="btn btn--primary auth-submit" type="submit" disabled={busy}>
            {busy ? L.wait : mode === 'in' ? L.in : L.up}
          </button>
        </form>

        <p className="auth-switch">
          {mode === 'in' ? L.noAccount : L.haveAccount}{' '}
          <Link className="auth-link" to={mode === 'in' ? '/register' : '/login'}>
            {mode === 'in' ? L.toUp : L.toIn}
          </Link>
        </p>
        <p className="auth-back"><Link to="/">{L.back}</Link></p>
      </div>
    </section>
  )
}
