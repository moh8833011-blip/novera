// طبقة بيانات المشاريع.
// Phase 1: مصفوفة ثابتة. في Phase 2 استبدل جسم getProjects() بكويري Supabase
// (نفس الشكل اللي بيرجع: مصفوفة فيها نفس الحقول) والكومبوننتس مش هتتغير.
//
// Phase 1: a static array. In phase 2, swap the body of getProjects() for a
// Supabase query that returns the same shape — the components won't change.

const projects = [
  {
    id: 'meridian',
    kind: 'real',
    year: '2026',
    title: { ar: 'Meridian', en: 'Meridian' },
    subtitle: { ar: 'تطبيق سفر', en: 'Travel app' },
    description: {
      ar: 'تطبيق ويب للسفر بـ React: تخطيط رحلة، أماكن مقترحة، وخريطة — بواجهة عربية وإنجليزية.',
      en: 'A React travel web app: trip planning, suggested places, and a map — in Arabic and English.',
    },
    tags: ['React', 'Web App', 'RTL'],
    url: null, // ضيف رابط المشروع هنا لو بقى أونلاين
  },
  {
    id: 'nile-restaurant',
    kind: 'demo',
    year: '2026',
    title: { ar: 'مطعم النيل', en: 'Nile Restaurant' },
    subtitle: { ar: 'موقع مطعم', en: 'Restaurant site' },
    description: {
      ar: 'موقع مطعم كامل: منيو بثلاث أقسام، مواعيد العمل، خريطة الموقع، وزر طلب وحجز على واتساب.',
      en: 'A full restaurant site: a three-part menu, opening hours, a location map, and WhatsApp order and booking buttons.',
    },
    tags: ['HTML', 'RTL', 'WhatsApp'],
    url: `${import.meta.env.BASE_URL}demos/nile-restaurant/`,
  },
  {
    id: 'zagazig-gym',
    kind: 'demo',
    year: '2026',
    title: { ar: 'جيم الزقازيق', en: 'Zagazig Gym' },
    subtitle: { ar: 'موقع جيم', en: 'Gym site' },
    description: {
      ar: 'موقع جيم: تعريف بالكلاسات، جدول أسبوعي، ونموذج اشتراك بيجهّز رسالة واتساب ببيانات العضو.',
      en: 'A gym site: class overview, a weekly schedule, and a join form that builds a WhatsApp message from the member details.',
    },
    tags: ['HTML', 'Form', 'WhatsApp'],
    url: `${import.meta.env.BASE_URL}demos/zagazig-gym/`,
  },
  {
    id: 'shifa-clinic',
    kind: 'demo',
    year: '2026',
    title: { ar: 'عيادة الشفا', en: 'El Shifa Clinic' },
    subtitle: { ar: 'موقع عيادة أسنان', en: 'Dental clinic site' },
    description: {
      ar: 'موقع عيادة: الخدمات بخطواتها، المواعيد، والخريطة — والحجز على واتساب بمسارين.',
      en: 'A clinic site: services with their steps, hours, and a map — with two WhatsApp booking paths.',
    },
    tags: ['HTML', 'Booking', 'WhatsApp'],
    url: `${import.meta.env.BASE_URL}demos/shifa-clinic/`,
  },
  {
    id: 'layla-store',
    kind: 'demo',
    year: '2026',
    title: { ar: 'ليلى ستور', en: 'Layla Store' },
    subtitle: { ar: 'متجر ملابس', en: 'Clothing store' },
    description: {
      ar: 'متجر ملابس: ست قطع بمقاساتها، وكل قطعة ليها زرار طلب بيفتح واتساب برسالة جاهزة.',
      en: 'A clothing store: six pieces with sizes, and an order button per piece that opens WhatsApp with the message ready.',
    },
    tags: ['HTML', 'Catalogue', 'WhatsApp'],
    url: `${import.meta.env.BASE_URL}demos/layla-store/`,
  },
  {
    id: 'coach-ahmed',
    kind: 'demo',
    year: '2026',
    title: { ar: 'كوتش أحمد', en: 'Coach Ahmed' },
    subtitle: { ar: 'صفحة حجز تمرين', en: 'Trainer booking' },
    description: {
      ar: 'صفحة حجز لترينر شخصي: المواعيد المتاحة، ونموذج بيجهّز رسالة واتساب بكل بيانات الحجز.',
      en: 'A booking page for a personal trainer: open slots, and a form that builds a complete WhatsApp booking message.',
    },
    tags: ['HTML', 'Form', 'WhatsApp'],
    url: `${import.meta.env.BASE_URL}demos/coach-ahmed/`,
  },
]

export function getProjects() {
  return projects
}
