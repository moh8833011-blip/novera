import { GOATCOUNTER } from './config'
import { supabase } from './supabase'

// الأرقام بتتحفظ في المتصفح، فالصفحة بتفتح بالأرقام القديمة على طول
// وبعدين بتحدّث في الخلفية. لو النت بطيء أو الموقع محجوب، مش بنسيبها بتلف.
const CACHE_KEY = 'novera:visitors:v3'
const CACHE_MS = 5 * 60 * 1000
const BUDGET_MS = 6000

const ymd = (d) => d.toISOString().slice(0, 10)

function daysAgo(n) {
  const d = new Date()
  d.setDate(d.getDate() - n)
  return ymd(d)
}

const wait = (ms) => new Promise((r) => setTimeout(r, ms))

export function readVisitorsCache() {
  try {
    const raw = localStorage.getItem(CACHE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (!parsed?.data || !parsed?.t) return null
    return { data: parsed.data, at: parsed.t }
  } catch {
    return null
  }
}

function writeVisitorsCache(data) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ t: Date.now(), data }))
  } catch {
    /* التخزين ممكن يكون مقفول أو مليان */
  }
}

// مهلة صارمة لكل نداء: من غيرها الصفحة ممكن تفضل مستنية للأبد على نت بطيء
async function withTimeout(promise, ms, label) {
  let timer
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error(`timeout:${label}`)), ms)
  })
  try {
    return await Promise.race([promise, timeout])
  } finally {
    clearTimeout(timer)
  }
}

async function token() {
  const q = supabase
    .from('app_settings')
    .select('value')
    .eq('key', 'goatcounter_token')
    .maybeSingle()
  const { data, error } = await withTimeout(q, 4000, 'token')
  if (error || !data?.value) throw new Error('no-token')
  return data.value
}

async function call(path, params, tk, deadline) {
  const qs = new URLSearchParams(params).toString()
  const left = deadline - Date.now()
  if (left <= 0) throw new Error('timeout:budget')
  const res = await withTimeout(
    fetch(`${GOATCOUNTER.api}/${path}?${qs}`, { headers: { Authorization: `Bearer ${tk}` } }),
    left,
    path,
  )
  if (res.status === 429) {
    await wait(900)
    const left2 = deadline - Date.now()
    if (left2 <= 0) throw new Error('timeout:429')
    const retry = await withTimeout(
      fetch(`${GOATCOUNTER.api}/${path}?${qs}`, { headers: { Authorization: `Bearer ${tk}` } }),
      left2,
      path,
    )
    if (!retry.ok) throw new Error(`api-${retry.status}`)
    return retry.json()
  }
  if (!res.ok) throw new Error(`api-${res.status}`)
  return res.json()
}

// بيرجع البيانات الخام (من غير أسماء عربية) عشان تتحفظ وتتعرض بأي لغة
export async function loadVisitors({ lang = 'ar' } = {}) {
  const deadline = Date.now() + BUDGET_MS
  const tk = await token()
  const end = ymd(new Date(Date.now() + 86400000))
  const start = daysAgo(29)
  const params = { start, end }

  // الثلاثة مع بعض بدل ما نستنى واحد ورا التاني
  const [totals, hits, locations] = await Promise.all([
    call('stats/total', params, tk, deadline),
    call('stats/hits', { ...params, limit: 20 }, tk, deadline).catch(() => ({ hits: [] })),
    call('stats/locations', { ...params, limit: 20 }, tk, deadline).catch(() => ({ stats: [] })),
  ])

  const todayKey = ymd(new Date())
  const weekStart = daysAgo(6)
  let today = 0
  let week = 0
  let month = 0
  for (const day of totals.stats ?? []) {
    const n = day.daily ?? (day.hourly ?? []).reduce((a, b) => a + b, 0)
    month += n
    if (day.day >= weekStart) week += n
    if (day.day === todayKey) today += n
  }

  const data = {
    today,
    week,
    month,
    pages: groupRawPages(hits.hits ?? []),
    countries: groupRawCountries(locations.stats ?? []),
    fetchedAt: new Date().toISOString(),
    lang,
  }
  writeVisitorsCache(data)
  return data
}

const normPath = (p) => {
  const clean = (p || '/').split('?')[0].replace(/\/+$/, '')
  return clean || '/'
}

function groupRawPages(hits) {
  const byPath = new Map()
  for (const h of hits) {
    const key = normPath(h.path)
    byPath.set(key, (byPath.get(key) ?? 0) + (h.count ?? 0))
  }
  return [...byPath.entries()]
    .map(([path, count]) => ({ path, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5)
}

function groupRawCountries(stats) {
  const byName = new Map()
  for (const c of stats) {
    const key = c.name || ''
    byName.set(key, (byName.get(key) ?? 0) + (c.count ?? 0))
  }
  return [...byName.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5)
}

export function pagesForLang(data, lang = 'ar') {
  const byLabel = new Map()
  for (const p of data?.pages ?? []) {
    const label = pageName(p.path, lang)
    byLabel.set(label, (byLabel.get(label) ?? 0) + p.count)
  }
  return [...byLabel.entries()].map(([label, count]) => ({ label, count })).sort((a, b) => b.count - a.count).slice(0, 5)
}

export function countriesForLang(data, lang = 'ar') {
  return (data?.countries ?? []).map((c) => ({ label: countryName(c.name, lang), count: c.count }))
}

export function isFresh(data) {
  return Boolean(data?.fetchedAt) && Date.now() - new Date(data.fetchedAt).getTime() < CACHE_MS
}

const PAGES_AR = {
  '/': 'الصفحة الرئيسية',
  '/services': 'الخدمات',
  '/services/web-development': 'تطوير المواقع',
  '/services/ux-ui': 'تصميم UX/UI',
  '/work': 'أعمالنا',
  '/work/meridian': 'مشروع Meridian',
  '/work/nile-restaurant': 'مطعم النيل',
  '/work/zagazig-gym': 'جيم الزقازيق',
  '/work/shifa-clinic': 'عيادة الشفا',
  '/work/layla-store': 'ليلى ستور',
  '/work/coach-ahmed': 'كوتش أحمد',
  '/about': 'عننا',
  '/faq': 'أسئلة شائعة',
  '/blog': 'المدونة',
  '/contact': 'تواصل',
  '/login': 'صفحة الدخول',
  '/admin': 'لوحة التحكم',
}

const PAGES_EN = {
  '/': 'Home',
  '/services': 'Services',
  '/services/web-development': 'Web development',
  '/services/ux-ui': 'UX/UI design',
  '/work': 'Work',
  '/work/meridian': 'Meridian',
  '/work/nile-restaurant': 'Nile Restaurant',
  '/work/zagazig-gym': 'Zagazig Gym',
  '/work/shifa-clinic': 'El Shifa Clinic',
  '/work/layla-store': 'Layla Store',
  '/work/coach-ahmed': 'Coach Ahmed',
  '/about': 'About',
  '/faq': 'FAQ',
  '/blog': 'Blog',
  '/contact': 'Contact',
  '/login': 'Sign-in page',
  '/admin': 'Dashboard',
}

export function pageName(path, lang = 'ar') {
  const clean = normPath(path)
  const map = lang === 'en' ? PAGES_EN : PAGES_AR
  if (map[clean]) return map[clean]
  if (clean.startsWith('/demos/')) return clean.replace('/demos/', '')
  if (clean.startsWith('/blog/')) return clean.replace('/blog/', '')
  return clean
}

const COUNTRIES_AR = {
  Egypt: 'مصر',
  'Saudi Arabia': 'السعودية',
  'United Arab Emirates': 'الإمارات',
  Kuwait: 'الكويت',
  Qatar: 'قطر',
  Bahrain: 'البحرين',
  Oman: 'عمان',
  Jordan: 'الأردن',
  'United States': 'أمريكا',
  'United Kingdom': 'بريطانيا',
  Germany: 'ألمانيا',
  France: 'فرنسا',
  Turkey: 'تركيا',
  India: 'الهند',
  Netherlands: 'هولندا',
  Canada: 'كندا',
}

export function countryName(name, lang = 'ar') {
  if (!name) return lang === 'en' ? 'Unknown' : 'غير معروف'
  if (lang === 'en') return name
  return COUNTRIES_AR[name] ?? name
}
