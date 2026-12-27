// بيانات الموقع العامة. عدّل من هنا وبس.
export const SITE = {
  name: 'Novera',
  url: 'https://novera-studio.surge.sh',
  email: 'mooooooha682@gmail.com',
}

export const SUPABASE = {
  url: 'https://hkxxfzshimsmgwxfevqb.supabase.co',
  key: 'sb_publishable_cG6zAePHz7vUX8a5hJrsZg_DcjuqwuW',
}

export const GOATCOUNTER = {
  api: 'https://novera.goatcounter.com/api/v0',
  dashboard: 'https://novera.goatcounter.com/',
}

export const WHATSAPP = [
  { digits: '201283990217', intl: '+20 128 399 0217', local: '0128 399 0217' },
  { digits: '201061665762', intl: '+20 10 6166 5762', local: '0106 166 5762' },
]

export function mailtoLink(lang = 'ar') {
  const subject = lang === 'ar' ? 'مشروع جديد مع Novera' : 'New project with Novera'
  const body =
    lang === 'ar'
      ? 'السلام عليكم،\n\nعندي فكرة مشروع وأحب أتكلم عنها:\n\n'
      : "Hi Novera,\n\nI'd like to talk about a project:\n\n"
  return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
