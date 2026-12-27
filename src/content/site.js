// كل نصوص الموقع هنا — عربي وإنجليزي جنب بعض.
// عدّل من الملف ده وبس، ومش محتاج تلمس الكومبوننتس.
// All site copy lives here, Arabic and English side by side.

export const content = {
  nav: {
    services: { ar: 'الخدمات', en: 'Services' },
    work: { ar: 'أعمالنا', en: 'Work' },
    about: { ar: 'عننا', en: 'About' },
    contact: { ar: 'تواصل', en: 'Contact' },
  },

  cta: {
    primary: { ar: 'ابدأ مشروعك', en: 'Start a project' },
    secondary: { ar: 'شوف شغلنا', en: 'See our work' },
  },

  langToggle: { ar: 'EN', en: 'عربي' },

  hero: {
    eyebrow: { ar: 'استوديو تصميم وتطوير · مصر', en: 'Design & development studio · Egypt' },
    titleA: { ar: 'بنعمل مواقع', en: 'We build websites' },
    titleB: { ar: 'بتشتغل من أول يوم.', en: 'that work from day one.' },
    lead: {
      ar: 'نوفرا استوديو مصري بيصمم ويطوّر مواقع سريعة وواجهات استخدام سهلة الفهم — من أول فكرة لحد ما الموقع يطلع على النت.',
      en: 'Novera is an Egyptian studio building fast websites and interfaces people understand at first glance — from the first idea to launch day.',
    },
    meta: {
      ar: 'بنشتغل عن بُعد مع عملاء في مصر وخارجها.',
      en: 'Remote-first, working with clients in Egypt and beyond.',
    },
  },

  stack: {
    label: { ar: 'بنشتغل بـ', en: 'Our stack' },
  },

  services: {
    eyebrow: { ar: 'الخدمات', en: 'Services' },
    title: { ar: 'بنعمل إيه بالظبط', en: 'What we actually do' },
    lead: {
      ar: 'حاجتين، بنعملهم بتركيز ومن أول التخطيط لحد النشر.',
      en: 'Two things, done with focus — from planning to launch.',
    },
    items: [
      {
        key: 'web',
        title: { ar: 'تطوير المواقع', en: 'Website development' },
        text: {
          ar: 'مواقع سريعة على الموبايل، سهلة التعديل، وجاهزة تطلع على النت.',
          en: 'Fast, mobile-first websites that are easy to update and ready to go live.',
        },
        points: [
          { ar: 'مواقع تعريفية وصفحات هبوط', en: 'Brochure sites and landing pages' },
          { ar: 'واجهات React تفاعلية', en: 'Interactive React interfaces' },
          { ar: 'أساسيات السيو والظهور على جوجل', en: 'SEO basics so Google can find you' },
        ],
      },
      {
        key: 'ux',
        title: { ar: 'تصميم UX/UI', en: 'UX/UI design' },
        text: {
          ar: 'واجهات مرتبة وواضحة، المستخدم يلاقي اللي بيدور عليه من غير ما يفكر.',
          en: 'Clear, tidy interfaces where people find what they need without thinking.',
        },
        points: [
          { ar: 'تنظيم المحتوى وتجربة الاستخدام', en: 'Content structure and user flows' },
          { ar: 'تصميم كامل على Figma', en: 'Full design in Figma' },
          { ar: 'نظام تصميم: ألوان وخطوط ومكونات', en: 'A design system: colour, type, components' },
        ],
      },
    ],
  },

  work: {
    eyebrow: { ar: 'أعمالنا', en: 'Work' },
    title: { ar: 'شغل حقيقي، مش صور', en: 'Real work, not mockups' },
    lead: {
      ar: 'بنحط هنا المشاريع اللي بنيناها فعلًا، ومعاها نماذج تجريبية كاملة نقدر نبنيها لك. مفيش شغل عميل متخيّل.',
      en: 'The projects we actually built, plus complete demo sites we can build for you. No invented client work.',
    },
    realBadge: { ar: 'مشروع حقيقي', en: 'Real project' },
    soonBadge: { ar: 'قريبًا', en: 'Coming soon' },
    demoBadge: { ar: 'نموذج تجريبي', en: 'Demo' },
    placeholderNote: {
      ar: 'المكان ده محفوظ لأول مشروع من نوعه. لو عايزه يبقى مشروعك، كلّمنا.',
      en: 'This slot is saved for our first one of these. Want it to be yours? Get in touch.',
    },
  },

  about: {
    eyebrow: { ar: 'عننا', en: 'About' },
    title: { ar: 'استوديو صغير، شغل مركّز', en: 'A small studio, focused work' },
    p1: {
      ar: 'نوفرا استوديو مصري بيبني مواقع. بنشتغل على عدد قليل من المشاريع في نفس الوقت، عشان كل مشروع ياخد وقته بدل ما يبقى رقم في طابور.',
      en: 'Novera is an Egyptian studio that builds websites. We take on a small number of projects at a time so each one gets real attention instead of becoming a number in a queue.',
    },
    p2: {
      ar: 'بتتكلم مباشرة مع اللي بيصمم وبيطوّر مشروعك — من غير وسطاء ولا مهام متوزعة على عشر شركات.',
      en: 'You talk directly to the person designing and building your project — no middlemen, no work scattered across ten agencies.',
    },
    principles: [
      {
        ar: 'اتفاق واضح من الأول: المدة والمطلوب، مكتوبين.',
        en: 'Clear agreement up front: timeline and scope, in writing.',
      },
      {
        ar: 'الكود ملكك، وبتستلم كل حاجة وقت التسليم.',
        en: 'You own the code, and you get everything at handover.',
      },
      {
        ar: 'تحديثات منتظمة، من غير ما تسأل.',
        en: 'Regular updates, without you having to ask.',
      },
    ],
  },

  contact: {
    eyebrow: { ar: 'تواصل', en: 'Contact' },
    title: { ar: 'عندك فكرة؟ خلّينا نبنيها', en: "Got an idea? Let's build it" },
    lead: {
      ar: 'ابعت سطرين عن المشروع على واتساب أو الإيميل، وهنرد عليك بالخطة والوقت.',
      en: "Send two lines about your project on WhatsApp or by email, and we'll reply with a plan and a timeline.",
    },
    emailLabel: { ar: 'الإيميل', en: 'Email' },
    whatsappLabel: { ar: 'واتساب', en: 'WhatsApp' },
    emailCta: { ar: 'افتح الإيميل', en: 'Open email' },
    copy: { ar: 'انسخ العنوان', en: 'Copy address' },
    copied: { ar: 'اتنسخ ✓', en: 'Copied ✓' },
    note: {
      ar: 'بنشتغل عن بُعد من مصر مع عملاء في أي مكان.',
      en: 'Working remotely from Egypt with clients anywhere.',
    },
  },

  footer: {
    tagline: { ar: 'استوديو تصميم وتطوير', en: 'Design & development studio' },
    rights: { ar: 'كل الحقوق محفوظة.', en: 'All rights reserved.' },
    made: { ar: 'اتعمل في مصر', en: 'Made in Egypt' },
  },

  a11y: {
    skip: { ar: 'روح للمحتوى', en: 'Skip to content' },
    menu: { ar: 'القائمة', en: 'Menu' },
    close: { ar: 'اقفل القائمة', en: 'Close menu' },
    langSwitch: { ar: 'غيّر اللغة', en: 'Switch language' },
  },
}
