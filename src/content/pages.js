// كل نصوص الصفحات. عربي أول، وإنجليزي تحته.
export const nav = {
  home: { ar: 'الرئيسية', en: 'Home', to: '/' },
  services: { ar: 'الخدمات', en: 'Services', to: '/services' },
  work: { ar: 'أعمالنا', en: 'Work', to: '/work' },
  about: { ar: 'عننا', en: 'About', to: '/about' },
  faq: { ar: 'أسئلة شائعة', en: 'FAQ', to: '/faq' },
  blog: { ar: 'مدونة', en: 'Blog', to: '/blog' },
  contact: { ar: 'تواصل', en: 'Contact', to: '/contact' },
}

export const common = {
  readMore: { ar: 'اقرأ أكتر', en: 'Read more' },
  viewService: { ar: 'تفاصيل الخدمة', en: 'Service details' },
  viewProject: { ar: 'شوف المشروع', en: 'View project' },
  backTo: { ar: 'رجوع', en: 'Back' },
  talk: { ar: 'اتكلم معانا', en: 'Talk to us' },
  whatsapp: { ar: 'واتساب', en: 'WhatsApp' },
  included: { ar: 'اللي بتاخده', en: 'What you get' },
  allServices: { ar: 'كل الخدمات', en: 'All services' },
  allWork: { ar: 'كل الأعمال', en: 'All work' },
  allPosts: { ar: 'كل المقالات', en: 'All posts' },
  demo: { ar: 'نموذج تجريبي', en: 'Demo' },
  real: { ar: 'مشروع حقيقي', en: 'Real project' },
}

export const services = [
  {
    slug: 'web-development',
    icon: 'web',
    title: { ar: 'تطوير المواقع', en: 'Web development' },
    tagline: { ar: 'مواقع سريعة، نظيفة، وبتظهر في جوجل', en: 'Fast, clean sites that show up on Google' },
    short: {
      ar: 'موقع تعريفي أو متجر أو صفحة هبوط — مبني بـ React، سريع على الموبايل، ومهيّأ لمحركات البحث من أول يوم.',
      en: 'A brochure site, a store, or a landing page — built with React, fast on mobile, and search-ready from day one.',
    },
    lead: {
      ar: 'الموقع اللي بيحمّل في ثانية وبيبان مرتب على الموبايل بيبيع أكتر من موقع تقيل. إحنا بنبني بالمواصفات دي من الأول: كود نظيف، صور مضغوطة، وخطوط متخزنة جوه الموقع نفسه.',
      en: 'A site that loads in a second and looks right on a phone sells more than a heavy one. We build to that spec from the start: clean code, compressed images, and fonts hosted with the site itself.',
    },
    points: [
      { ar: 'تصميم خاص بمشروعك، مش قالب جاهز', en: 'A design made for your project, not a template' },
      { ar: 'سرعة عالية على النت الضعيف', en: 'Fast on slow connections' },
      { ar: 'عربي وإنجليزي، واتجاه RTL صح', en: 'Arabic and English, with correct RTL' },
      { ar: 'عنوان ووصف وخريطة موقع لكل صفحة', en: 'Title, description and sitemap for every page' },
      { ar: 'أزرار واتساب وإيميل جاهزة', en: 'WhatsApp and email buttons wired up' },
      { ar: 'تسليم الكود كامل، ملكك', en: 'Full source code handed over, yours to keep' },
    ],
    steps: [
      { ar: 'نتكلم نص ساعة: نشاطك، عميلك، واللي محتاجه', en: 'A half-hour call: your business, your customer, what you need' },
      { ar: 'نعملك تصميم الصفحة الرئيسية الأول ونوافق عليه', en: 'We design the home page first and get your sign-off' },
      { ar: 'نبني باقي الصفحات ونربط واتساب والإيميل', en: 'We build the rest and wire up WhatsApp and email' },
      { ar: 'نختبر على موبايل ولابتوب، وبعدها النشر', en: 'We test on phone and laptop, then publish' },
    ],
  },
  {
    slug: 'ux-ui',
    icon: 'design',
    title: { ar: 'تصميم UX/UI', en: 'UX/UI design' },
    tagline: { ar: 'واجهة بتفهمها من أول نظرة', en: 'An interface people understand at a glance' },
    short: {
      ar: 'ترتيب المحتوى، رحلة العميل، وتصميم الواجهة — في Figma، جاهز للتنفيذ.',
      en: 'Content structure, the customer journey, and the interface — in Figma, ready to build.',
    },
    lead: {
      ar: 'التصميم مش صور حلوة. التصميم إن العميل يوصل للي عايزه في أقل عدد من الخطوات. بنرتب المحتوى الأول، وبعدها نرسم الشاشات، وبعدها نبني.',
      en: 'Design is not pretty pictures. Design is getting the customer to what they want in the fewest steps. We structure the content first, then draw the screens, then build.',
    },
    points: [
      { ar: 'هيكل صفحات واضح قبل أي رسم', en: 'A clear page structure before any drawing' },
      { ar: 'نظام ألوان وخطوط ومكونات', en: 'A colour, type and component system' },
      { ar: 'نسخة موبايل لكل شاشة', en: 'A mobile version of every screen' },
      { ar: 'ملفات Figma منظمة تقدر تعدل فيها', en: 'Tidy Figma files you can edit' },
    ],
    steps: [
      { ar: 'ورشة قصيرة: مين عميلك وإيه اللي بيدور عليه', en: 'A short workshop: who your customer is and what they look for' },
      { ar: 'هيكل الصفحات والمحتوى', en: 'Page structure and content' },
      { ar: 'تصميم الواجهة على نسختين موبايل وديسكتوب', en: 'Interface design for mobile and desktop' },
      { ar: 'تسليم الملفات وتنفيذها', en: 'File handover and build' },
    ],
  },
]

export const projects = [
  {
    slug: 'meridian',
    kind: 'real',
    title: { ar: 'Meridian', en: 'Meridian' },
    subtitle: { ar: 'تطبيق سفر بـ React', en: 'React travel app' },
    year: '2026',
    tags: ['React', 'Web App', 'RTL'],
    summary: {
      ar: 'تطبيق ويب للسفر: تخطيط رحلة، أماكن مقترحة، وخريطة — بواجهة عربية وإنجليزية.',
      en: 'A travel web app: trip planning, suggested places, and a map — in Arabic and English.',
    },
    body: [
      { ar: 'Meridian بدأ من مشكلة بسيطة: تخطيط رحلة لمكان جديد بياخد ساعات بين عشرين تاب وصفحة. الفكرة إن كل حاجة في مكان واحد: الأيام، الأماكن، والخريطة.', en: 'Meridian started from a simple problem: planning a trip to a new place takes hours across twenty tabs. The idea is one place for everything: days, places, and the map.' },
      { ar: 'الواجهة اتبنت بـ React، وبتشتغل بنفس الشكل بالعربي والإنجليزي مع اتجاه RTL كامل. البيانات بتتخزن محليًا في النسخة الحالية، والخطوة الجاية ربطها بحساب المستخدم.', en: 'The interface is built with React and works the same in Arabic and English with full RTL. Data is stored locally in the current version; the next step is tying it to a user account.' },
      { ar: 'أهم حاجة اتعلمناها: الخريطة لازم تكون جزء من التخطيط، مش تاب تاني. عشان كده الخريطة والجدول بيشتغلوا على نفس الشاشة.', en: 'The main lesson: the map has to be part of the planning, not a separate tab. So the map and the day list work on the same screen.' },
    ],
    facts: [
      { label: { ar: 'الدور', en: 'Role' }, value: { ar: 'تصميم وتطوير كامل', en: 'Design and build' } },
      { label: { ar: 'المدة', en: 'Timeline' }, value: { ar: '٤ أسابيع', en: '4 weeks' } },
      { label: { ar: 'الحالة', en: 'Status' }, value: { ar: 'شغال، نسخة أولى', en: 'Live, first version' } },
    ],
    url: null,
  },
  {
    slug: 'nile-restaurant',
    kind: 'demo',
    title: { ar: 'مطعم النيل', en: 'Nile Restaurant' },
    subtitle: { ar: 'موقع مطعم', en: 'Restaurant site' },
    year: '2026',
    tags: ['HTML', 'RTL', 'WhatsApp'],
    summary: {
      ar: 'موقع مطعم كامل: منيو بثلاث أقسام، مواعيد، خريطة، وطلب على واتساب.',
      en: 'A full restaurant site: three-part menu, hours, map, and WhatsApp ordering.',
    },
    body: [
      { ar: 'ده نموذج تجريبي بنيناه عشان نورّي شكل موقع مطعم مصري بيعمل إيه بالظبط. مفيش بيانات عميل حقيقية فيه، وكل الأسعار توضيحية.', en: 'This is a demo we built to show what an Egyptian restaurant site should do. No real client data is in it, and all prices are illustrative.' },
      { ar: 'الصفحة الرئيسية بتجاوب على تلات أسئلة بسرعة: بتاكلوا إيه، بتفتحوا إمتى، وفين. وزرار واتساب ثابت للطلب أو حجز ترابيزة.', en: 'The home page answers three questions fast: what do you serve, when are you open, and where. A WhatsApp button handles orders or table bookings.' },
      { ar: 'المنيو مقسوم لثلاث أقسام بدل قائمة طويلة، لأن العميل بيدور على نوع الأكل الأول. والمواعيد والخريطة في بلوك واحد عشان ميتوهش.', en: 'The menu is split into three sections instead of one long list, because customers look for a category first. Hours and the map sit in one block so nobody gets lost.' },
    ],
    facts: [
      { label: { ar: 'النوع', en: 'Type' }, value: { ar: 'نموذج تجريبي', en: 'Demo project' } },
      { label: { ar: 'الصفحات', en: 'Pages' }, value: { ar: 'صفحة واحدة', en: 'One page' } },
      { label: { ar: 'الطلب', en: 'Orders' }, value: { ar: 'واتساب', en: 'WhatsApp' } },
    ],
    url: '/demos/nile-restaurant/',
  },
  {
    slug: 'zagazig-gym',
    kind: 'demo',
    title: { ar: 'جيم الزقازيق', en: 'Zagazig Gym' },
    subtitle: { ar: 'موقع جيم', en: 'Gym site' },
    year: '2026',
    tags: ['HTML', 'Form', 'WhatsApp'],
    summary: {
      ar: 'موقع جيم: كلاسات، جدول أسبوعي، ونموذج اشتراك بيجهّز رسالة واتساب.',
      en: 'A gym site: classes, weekly schedule, and a join form that builds a WhatsApp message.',
    },
    body: [
      { ar: 'نموذج تجريبي تاني، المرة دي لجيم. الفكرة إن الجيم بيبيع حاجتين: الكلاسات والمواعيد. عشان كده الجدول الأسبوعي هو قلب الصفحة.', en: 'A second demo, this time for a gym. A gym sells two things: classes and times. So the weekly schedule is the heart of the page.' },
      { ar: 'نموذج الاشتراك بياخد الاسم والرقم والهدف، وبيجهّز رسالة واتساب كاملة للجيم — من غير قاعدة بيانات ولا سيرفر.', en: 'The join form takes a name, a number and a goal, then builds a complete WhatsApp message for the gym — no database, no server.' },
      { ar: 'الأسعار والمواعيد توضيحية، والموقع مش مربوط بجيم حقيقي.', en: 'Prices and times are illustrative, and the site is not connected to a real gym.' },
    ],
    facts: [
      { label: { ar: 'النوع', en: 'Type' }, value: { ar: 'نموذج تجريبي', en: 'Demo project' } },
      { label: { ar: 'الصفحات', en: 'Pages' }, value: { ar: 'صفحة واحدة', en: 'One page' } },
      { label: { ar: 'الاشتراك', en: 'Signup' }, value: { ar: 'نموذج + واتساب', en: 'Form + WhatsApp' } },
    ],
    url: '/demos/zagazig-gym/',
  },
  {
    slug: 'shifa-clinic',
    kind: 'demo',
    title: { ar: 'عيادة الشفا', en: 'El Shifa Clinic' },
    subtitle: { ar: 'موقع عيادة أسنان', en: 'Dental clinic site' },
    year: '2026',
    tags: ['HTML', 'Booking', 'WhatsApp'],
    summary: {
      ar: 'موقع عيادة أسنان: الخدمات بخطواتها، المواعيد، وخريطة — والحجز على واتساب.',
      en: 'A dental clinic site: each service with its steps, opening hours, and a map — booking on WhatsApp.',
    },
    body: [
      { ar: 'نموذج تجريبي تالت، المرة دي لعيادة أسنان. العيادة بتبيع ثقة قبل أي حاجة: المريض عايز يعرف إنت بتعمل إيه، وهيتعمل معاه إيه، وإمتى.', en: 'A third demo, this time for a dental clinic. A clinic sells trust before anything else: the patient wants to know what you do, what will happen to them, and when.' },
      { ar: 'كل خدمة مكتوب تحتها الخطوات: أشعة، تشخيص، جلسة، متابعة. المريض بيدخل الجلسة وهو عارف هيقعد قد إيه.', en: 'Every service lists its steps: X-ray, diagnosis, session, follow-up. The patient walks in knowing how long the appointment takes.' },
      { ar: 'الحجز على واتساب بزرارين: واحد لموعد عادي وواحد لحالة مستعجلة، لأن الحالتين بيتعاملوا بشكل مختلف. المواعيد في النموذج توضيحية.', en: 'Booking runs on two WhatsApp buttons: one for a normal appointment and one for an urgent case, because the two are handled differently. The times in the demo are illustrative.' },
    ],
    facts: [
      { label: { ar: 'النوع', en: 'Type' }, value: { ar: 'نموذج تجريبي', en: 'Demo project' } },
      { label: { ar: 'الصفحات', en: 'Pages' }, value: { ar: 'صفحة واحدة', en: 'One page' } },
      { label: { ar: 'الحجز', en: 'Booking' }, value: { ar: 'واتساب، مسارين', en: 'WhatsApp, two paths' } },
    ],
    url: '/demos/shifa-clinic/',
  },
  {
    slug: 'layla-store',
    kind: 'demo',
    title: { ar: 'ليلى ستور', en: 'Layla Store' },
    subtitle: { ar: 'متجر ملابس', en: 'Clothing store' },
    year: '2026',
    tags: ['HTML', 'Catalogue', 'WhatsApp'],
    summary: {
      ar: 'متجر ملابس: ست قطع بمقاساتها، وكل قطعة ليها زرار طلب بيفتح واتساب برسالة جاهزة.',
      en: 'A clothing store: six pieces with their sizes, and an order button per piece that opens WhatsApp with the message ready.',
    },
    body: [
      { ar: 'المتاجر اللي بتبيع على فيسبوك بتقع في نفس المشكلة: العميل بيسأل عن المقاسات في الكومنتات، وصاحبة المتجر بترد نفس الرد عشرين مرة في اليوم.', en: 'Shops that sell on Facebook hit the same wall: customers ask about sizes in the comments, and the owner types the same reply twenty times a day.' },
      { ar: 'الحل هنا إن كل قطعة ليها بلوك مستقل: القماش، اللون، المقاسات المتاحة، وزرار طلب واحد. الزرار بيفتح واتساب واسم القطعة مكتوب في الرسالة، فمفيش لبس بين قطعتين.', en: 'Here each piece gets its own block: fabric, colour, available sizes, and one order button. The button opens WhatsApp with the piece name already written, so two orders never get mixed up.' },
      { ar: 'ضفنا سطرين عن الشحن والاستبدال، لأن دي أكتر حاجة بتتسأل بعد المقاسات. النموذج تجريبي ومفيش بيع حقيقي.', en: 'We added a short shipping and returns note, because that is the next question after sizes. This is a demo; nothing is really for sale.' },
    ],
    facts: [
      { label: { ar: 'النوع', en: 'Type' }, value: { ar: 'نموذج تجريبي', en: 'Demo project' } },
      { label: { ar: 'الصفحات', en: 'Pages' }, value: { ar: 'صفحة واحدة', en: 'One page' } },
      { label: { ar: 'الطلب', en: 'Orders' }, value: { ar: 'واتساب لكل قطعة', en: 'WhatsApp per piece' } },
    ],
    url: '/demos/layla-store/',
  },
  {
    slug: 'coach-ahmed',
    kind: 'demo',
    title: { ar: 'كوتش أحمد', en: 'Coach Ahmed' },
    subtitle: { ar: 'صفحة حجز تمرين شخصي', en: 'Personal trainer booking' },
    year: '2026',
    tags: ['HTML', 'Form', 'WhatsApp'],
    summary: {
      ar: 'صفحة حجز لترينر شخصي: المواعيد المتاحة، ونموذج بيجهّز رسالة واتساب بكل بيانات الحجز.',
      en: 'A booking page for a personal trainer: open slots, and a form that builds a complete WhatsApp booking message.',
    },
    body: [
      { ar: 'الترينر الشخصي بيبيع مواعيد، وأغلب حجزه بيحصل في شات: «فيه موعد بكرة؟» و«الساعة كام؟». كل حجز بياخد خمس رسائل قبل ما يتأكد.', en: 'A personal trainer sells times, and most booking happens in chat: is tomorrow free, what time. Every booking takes five messages before it is confirmed.' },
      { ar: 'الصفحة بتعرض المواعيد المتاحة والمحجوزة بشكل واضح، ونموذج الحجز بياخد الاسم والرقم والهدف، وبيجهّز رسالة واتساب كاملة — من غير قاعدة بيانات ولا سيرفر.', en: 'The page shows open and taken slots clearly, and the booking form takes name, number and goal, then builds a complete WhatsApp message, with no database or server.' },
      { ar: 'ضفنا شهادتين قصيرتين وبرنامج الجلسة، لأن اللي بيدور على ترينر بيسأل الأول «هتعمل معايا إيه؟». الشهادات والمواعيد توضيحية.', en: 'We added two short testimonials and what a session includes, because someone looking for a trainer asks what will actually happen first. The testimonials and times are illustrative.' },
    ],
    facts: [
      { label: { ar: 'النوع', en: 'Type' }, value: { ar: 'نموذج تجريبي', en: 'Demo project' } },
      { label: { ar: 'الصفحات', en: 'Pages' }, value: { ar: 'صفحة واحدة', en: 'One page' } },
      { label: { ar: 'الحجز', en: 'Booking' }, value: { ar: 'نموذج + واتساب', en: 'Form + WhatsApp' } },
    ],
    url: '/demos/coach-ahmed/',
  },
]

export const about = {
  lead: {
    ar: 'نوفرا استوديو صغير في مصر. بنبني مواقع وتطبيقات للأعمال اللي عايزة تبان جدية على النت.',
    en: 'Novera is a small studio in Egypt. We build websites and apps for businesses that want to look serious online.',
  },
  body: [
    { ar: 'بدأنا لأن أكتر الأعمال الصغيرة في مصر عندها صفحة فيسبوك وبس. الصفحة دي كويسة للتواصل، لكنها مش مكان تقدر تتحكم فيه، ومش بتظهر في جوجل لما حد يدور على اللي بتقدمه.', en: 'We started because most small businesses in Egypt have a Facebook page and nothing else. That page is fine for chatting, but it is not a place you control, and it does not show up on Google when someone searches for what you offer.' },
    { ar: 'بنشتغل على مشاريع قليلة في نفس الوقت، عشان كل مشروع ياخد حقه. بنتكلم معاك مباشرة، مفيش وسيط ولا تذاكر دعم مقفولة.', en: 'We take on few projects at a time so each one gets proper attention. You talk to us directly; there is no middleman and no closed ticket queue.' },
    { ar: 'الوقت بنقوله قبل ما نبدأ، وبنمشي على مراحل مكتوبة. لو حاجة اتغيرت في النص، بتعرف قبلها مش بعدها.', en: 'The timeline is agreed before we start, and the work moves in written stages. If something changes mid-project, you hear it before it happens, not after.' },
  ],
  values: [
    { title: { ar: 'وضوح قبل الشياكة', en: 'Clarity before polish' }, text: { ar: 'الزائر لازم يفهم إنت بتقدم إيه في أول ٥ ثواني.', en: 'A visitor has to understand what you offer in the first five seconds.' } },
    { title: { ar: 'سرعة جزء من التصميم', en: 'Speed is part of the design' }, text: { ar: 'موقع بطيء بيخسر عميل قبل ما يشوفه.', en: 'A slow site loses the customer before they see it.' } },
    { title: { ar: 'الكود ملكك', en: 'The code is yours' }, text: { ar: 'بتاخد الكود كامل، ومش مربوط بينا للصيانة.', en: 'You get the full source, with no lock-in to us for maintenance.' } },
    { title: { ar: 'مفيش وعود فاضية', en: 'No empty promises' }, text: { ar: 'بنقول اللي نقدر نعمله، والباقي بنقوله لأ.', en: 'We say what we can do, and we say no to the rest.' } },
  ],
  work: [
    { ar: 'نسمع منك الأول، وبعدها نقترح', en: 'We listen first, then propose' },
    { ar: 'تصميم قبل كود، وموافقة قبل تنفيذ', en: 'Design before code, approval before build' },
    { ar: 'تسليم على مراحل، مش مرة واحدة', en: 'Delivery in stages, not all at once' },
    { ar: 'بعد التسليم، شهر متابعة', en: 'A month of follow-up after delivery' },
  ],
}

export const faq = [
  { q: { ar: 'الموقع بياخد وقت قد إيه؟', en: 'How long does a site take?' }, a: { ar: 'المشروع الصغير بياخد من ١٠ أيام لـ ١٤ يوم، واللي فيه مدونة أو صفحات كتير بياخد من ٣ لـ ٤ أسابيع. الوقت بيبدأ من اليوم اللي بنستلم فيه المحتوى والصور، مش من يوم الاتفاق.', en: 'A small project takes ten to fourteen days; one with a blog or many pages takes three to four weeks. The clock starts when we have your content and photos, not the day we agree.' } },
  { q: { ar: 'أنا مش فاهم في التكنولوجيا، هعمل إيه؟', en: 'I do not understand technology. What do I do?' }, a: { ar: 'مش محتاج تفهم. إحنا بنسألك أسئلة عن شغلك إنت، وإحنا اللي بنحوّلها لموقع. هتستلم لينك تشوف عليه الشغل في أي وقت، وتقول رأيك بكلامك العادي.', en: 'You do not need to. We ask you about your business, and we turn that into a site. You get a link to look at any time and give feedback in plain words.' } },
  { q: { ar: 'الموقع هيطلع في جوجل؟', en: 'Will the site show up on Google?' }, a: { ar: 'بنعمل كل حاجة من ناحيتنا: عنوان ووصف لكل صفحة، خريطة موقع، سرعة تحميل عالية، وربط بجوجل. لكن ظهورك في أول النتائج بيعتمد على المنافسة والكلمات اللي بتستهدفها. اللي بنضمنه إن جوجل يقدر يقرأ موقعك صح.', en: 'We do everything on our side: a title and description per page, a sitemap, fast loading, and Google setup. Ranking first depends on competition and the words you target. What we guarantee is that Google can read your site properly.' } },
  { q: { ar: 'عايز أستقبل الطلبات على واتساب، ينفع؟', en: 'I want orders on WhatsApp. Is that possible?' }, a: { ar: 'أيوه، ودي أكتر حاجة بنعملها. كل زرار في الموقع بيفتح واتساب برسالة جاهزة فيها اسم المنتج أو الخدمة، فمش محتاج تتصل وتسأل. شوف نماذج مطعم النيل وليلى ستور في صفحة أعمالنا.', en: 'Yes, and it is the most common thing we build. Every button opens WhatsApp with a pre-filled message naming the product or service, so nobody has to call and ask. See the Nile Restaurant and Layla Store demos in our work.' } },
  { q: { ar: 'الدومين والاستضافة على مين؟', en: 'Who handles the domain and hosting?' }, a: { ar: 'الدومين بيتسجل باسمك إنت مش باسمنا، عشان يفضل ملكك في أي وقت. الاستضافة للمواقع الثابتة على Netlify أو Surge، وبنشرحلك إزاي ترفع تعديل بنفسك لو حبيت.', en: 'The domain is registered in your name, not ours, so it stays yours. Static hosting runs on Netlify or Surge, and we show you how to publish an update yourself if you want.' } },
  { q: { ar: 'بعد التسليم أقدر أعدل بنفسي؟', en: 'Can I edit it myself after delivery?' }, a: { ar: 'بنسلّمك المحتوى في ملفات مرتبة، وتقدر تعدل النصوص والصور بمساعدتنا في الشهر الأول بعد التسليم. لو عايز تعدل من غير كود خالص، ده معناه نسخة فيها لوحة تحكم، وبنقولك إيه الفرق قبل ما نبدأ.', en: 'You get the content in tidy files and can edit text and images with our help in the first month after delivery. If you want to edit without touching code at all, that means a version with an admin panel, and we explain the difference before we start.' } },
  { q: { ar: 'لو حبيت أزود صفحات بعدين؟', en: 'What if I want more pages later?' }, a: { ar: 'بنعمله، وبنقولك المدة قبل ما نبدأ، والتسليم عادة في أقل من أسبوع.', en: 'We do it, we tell you the timeline before we start, and it usually takes under a week.' } },
  { q: { ar: 'فيه دعم بعد التسليم؟', en: 'Is there support after delivery?' }, a: { ar: 'شهر تعديلات بعد التسليم في كل المشاريع، و٣ شهور دعم في المشاريع اللي فيها حسابات أو بيانات. بعد كده بنتفق على طريقة متابعة تناسبك.', en: 'A month of edits after delivery on every project, and three months of support on projects with accounts or stored data. After that we agree on a follow-up arrangement that suits you.' } },
  { q: { ar: 'أنا في محافظة تانية أو بره مصر، ينفع؟', en: 'I am in another governorate, or outside Egypt. Does that work?' }, a: { ar: 'ينفع. الشغل كله بيتم عن بُعد: مكالمة، ولينك تجريبي بتشوف عليه التقدم، وواتساب للأسئلة السريعة. اشتغلنا مع عملاء مش في نفس المدينة، ومفيش فرق في الشغل.', en: 'It does. Everything runs remotely: one call, a staging link you can watch, and WhatsApp for quick questions. We have worked with clients in other cities and the work is the same.' } },
  { q: { ar: 'الكود بعد التسليم بتاعي؟', en: 'Do I own the code after delivery?' }, a: { ar: 'أيوه. بتاخد الكود كامل، وحسابات الاستضافة والدومين باسمك، وملف مكتوب فيه طريقة تحديث المحتوى. مش مربوط بينا للصيانة.', en: 'You do. You get the full source, the hosting and domain accounts in your name, and a written note on updating the content. You are not tied to us for maintenance.' } },
]

export const posts = [
  {
    slug: 'do-i-need-a-website',
    date: '2026-12-20',
    reading: { ar: '٤ دقايق', en: '4 min read' },
    title: { ar: 'محتاج موقع ولا صفحة فيسبوك كفاية؟', en: 'Do I need a website, or is a Facebook page enough?' },
    excerpt: { ar: 'صفحة فيسبوك بتبدأ المحادثة، لكنها مش بتملك المكان. الفرق بين الاتنين، ومتى تحتاج موقع فعلاً.', en: 'A Facebook page starts the conversation, but it does not own the room. The difference between the two, and when you actually need a site.' },
    body: [
      { ar: 'صفحة فيسبوك مجانية وبتوصلك لناس كتير، وده حقيقي. المشكلة إن الصفحة مش ملكك: الخوارزمية بتقرر مين يشوف منشوراتك، والتصميم مش تحت سيطرتك، ومفيش طريقة تظهر في جوجل لما حد يدور على الخدمة اللي بتقدمها.', en: 'A Facebook page is free and reaches a lot of people, and that is true. The problem is you do not own it: the algorithm decides who sees your posts, the design is not yours, and there is no way to appear on Google when someone searches for what you offer.' },
      { ar: 'الموقع بيعمل حاجة واحدة الصفحة مش بتعملها: بيبقى مرجع. لما عميل يسأل «إنتوا بتعملوا إيه وفين»، بتبعتله لينك. اللينك ده ثابت، وشكله محترم، وبيشتغل في أي وقت من غير إعلان.', en: 'A site does one thing a page cannot: it becomes the reference. When a customer asks what you do and where, you send a link. That link is stable, it looks serious, and it works any time without an ad.' },
      { ar: 'في حالات الصفحة كفاية: لو لسه بتجرب الفكرة، أو شغلك كله بيلف حول محتوى يومي. وفي حالات الموقع أهم: لو عندك منتجات وعنوان ومواعيد، أو بتستقبل طلبات، أو بتتعامل مع شركات بتدور عليك بالاسم على جوجل.', en: 'Sometimes the page is enough: you are testing an idea, or your work is all daily content. A site matters more when you have products, an address and hours, or you take orders, or you deal with companies that search for you by name on Google.' },
      { ar: 'الحل العملي لأغلب المحلات: الاتنين. الموقع بيبقى المرجع، والصفحة بتبقى المحادثة. زرار واتساب في الموقع بيوصل التنين في خطوة واحدة.', en: 'The practical answer for most shops is both. The site is the reference, the page is the conversation. A WhatsApp button on the site connects the two in one step.' },
    ],
  },
  {
    slug: 'whatsapp-orders',
    date: '2026-12-22',
    reading: { ar: '٥ دقايق', en: '5 min read' },
    title: { ar: 'الطلبات على واتساب: إزاي تخليها منظمة بدل ما تضيع', en: 'WhatsApp orders: how to keep them from getting lost' },
    excerpt: { ar: 'واتساب أسرع قناة طلبات في مصر، وأسهلها إنها تضيع. تلات حاجات بسيطة بتنظمه.', en: 'WhatsApp is the fastest order channel in Egypt, and the easiest to lose track of. Three simple fixes.' },
    body: [
      { ar: 'لو بتستقبل أوردرات على واتساب، غالبًا بتقعد تدور على رسالة قديمة عشان تعرف العميل طلب إيه. المشكلة مش واتساب، المشكلة إن كل رسالة بتبدأ من الصفر: مفيش منتج واضح، ولا تفاصيل، ولا عنوان.', en: 'If you take orders on WhatsApp, you probably scroll back to find what a customer asked for. The problem is not WhatsApp; it is that every message starts from zero: no clear product, no details, no address.' },
      { ar: 'الحل الأول: خلي الرسالة تبدأ جاهزة. لو العميل داس على زرار «اطلب» جنب المنتج، واتساب بيفتح برسالة فيها اسم المنتج. ده بيوفر عليه الكتابة، وبيوفر عليك السؤال.', en: 'First fix: start the message for them. If the customer taps an Order button next to a product, WhatsApp opens with the product name in it. That saves them typing and saves you asking.' },
      { ar: 'الحل التاني: اطلب البيانات المهمة في أول رسالة. الاسم، العنوان، والوقت اللي يناسبه. تقدر تحط ده في نص الرسالة الجاهزة نفسها، فالعميل بيكملها بس.', en: 'Second fix: ask for the key details in the first message. Name, address, and a convenient time. You can put that in the pre-filled text itself so the customer just fills the blanks.' },
      { ar: 'الحل التالت: افصل بين الطلبات والشات العادي. رقم مخصص للطلبات، أو رد آلي بيقول المواعيد المتاحة. لما الرسائل تبقى في مكان واحد ومفهومة، مش هتضيع أوردرات.', en: 'Third fix: separate orders from chat. A dedicated order number, or an auto-reply with available times. When messages land in one clear place, orders stop getting lost.' },
      { ar: 'كل ده بنعمله في الموقع نفسه: أزرار واتساب لكل منتج، ونموذج بسيط بيجهّز الرسالة كاملة قبل ما تتبعت.', en: 'We build all of this into the site itself: a WhatsApp button per product, and a small form that prepares the full message before it is sent.' },
    ],
  },
  {
    slug: 'choosing-a-domain',
    date: '2026-12-24',
    reading: { ar: '٤ دقايق', en: '4 min read' },
    title: { ar: 'إزاي تختار اسم ودومين لموقعك', en: 'How to choose a name and a domain for your site' },
    excerpt: { ar: 'الاسم القصير اللي يتقال على التليفون، والدومين اللي يفضل معاك سنين. قواعد بسيطة.', en: 'A name people can say over the phone, and a domain you keep for years. Simple rules.' },
    body: [
      { ar: 'أول اختبار لأي اسم: تقدر تقوله في تليفون من غير ما تعيده؟ لو محتاج تتهجى، الاسم طويل. الاسم اللي بيتقال مرة ويفهم صح هو اللي بيتحفظ.', en: 'The first test for any name: can you say it on a phone call without repeating it? If you have to spell it, it is too long. A name understood the first time is a name that sticks.' },
      { ar: 'تانى اختبار: هل الاسم بيقول إنت بتعمل إيه؟ «الزقازيق جيم» بيقول كل حاجة. الأسماء الغامضة محتاجة فلوس إعلانات عشان تشرح نفسها.', en: 'Second test: does the name say what you do? A name like Zagazig Gym explains itself. Vague names need ad money to explain themselves.' },
      { ar: 'بالنسبة للدومين: الـ .com هو الافتراضي اللي الناس بتكتبه لوحدها. لو مش متاح، اختار امتداد مفهوم زي .com.eg أو .studio بدل حروف غريبة أو شرطات كتير. الشرطة في الدومين بتتقال غلط على التليفون.', en: 'For the domain: .com is the default people type on their own. If it is taken, pick a clear extension like .com.eg or .studio rather than odd letters or too many hyphens. A hyphen gets misheard on the phone.' },
      { ar: 'قبل ما تشتري، اتأكد إن الاسم مش محجوز على السوشيال ميديا. واختار مسجل معروف زي Porkbun أو Cloudflare، وسجله باسمك إنت مش باسم المطور.', en: 'Before buying, check the name is free on social media. Use a known registrar like Porkbun or Cloudflare, and register it in your name, not the developer.' },
    ],
  },
]

export const contactPage = {
  lead: {
    ar: 'أسرع طريقة للتواصل هي واتساب. اكتب سطرين عن شغلك وإحنا نرد عليك في نفس اليوم.',
    en: 'WhatsApp is the fastest way. Send two lines about your business and we reply the same day.',
  },
  formNote: {
    ar: 'مش محتاج تجهز حاجة. لو معاك صور أو لينك لشغلك، ابعتهم على واتساب على طول.',
    en: 'You do not need to prepare anything. If you have photos or a link to your work, send them on WhatsApp.',
  },
}

// ============ إضافات: العملية، جدول المقارنة، وحكاية كل مشروع ============

export const process = {
  title: { ar: 'الشغل بيمشي إزاي، من أول رسالة لحد النشر', en: 'How a job actually runs, from first message to launch' },
  lead: {
    ar: 'ست مراحل، كل واحدة ليها مخرج مكتوب. مش هتسأل «إحنا فين» لأنك هتعرف من نفسك.',
    en: 'Six stages, each with a written output. You will never have to ask where things stand.',
  },
  steps: [
    {
      title: { ar: 'رسالة واتساب', en: 'A WhatsApp message' },
      time: { ar: 'نفس اليوم', en: 'Same day' },
      what: { ar: 'تبعت سطرين عن نشاطك وإيه اللي محتاجه. بنرد بسؤالين أو تلاتة لو محتاجين توضيح، أو بموعد مكالمة.', en: 'Two lines about your business and what you need. We reply with two or three questions, or a time to talk.' },
      send: { ar: 'اسم النشاط، الخدمة اللي بتقدمها، ولينك لو عندك', en: 'Your business name, what you offer, and a link if you have one' },
    },
    {
      title: { ar: 'مكالمة نص ساعة', en: 'A half-hour call' },
      time: { ar: 'خلال ٤٨ ساعة', en: 'Within 48 hours' },
      what: { ar: 'بنسأل عن عميلك مش عنك: بيجي منين، بيسأل على إيه، وبيختار إزاي. من هنا بيطلع هيكل الموقع.', en: 'We ask about your customer, not you: where they come from, what they ask, how they choose. The site structure comes out of this.' },
      send: { ar: 'مفيش حاجة، المكالمة مجانية', en: 'Nothing. The call is free' },
    },
    {
      title: { ar: 'خطة مكتوبة', en: 'A written plan' },
      time: { ar: 'خلال ٢٤ ساعة من المكالمة', en: '24 hours after the call' },
      what: { ar: 'رسالة واحدة فيها عدد الصفحات، المدة، واللي داخل واللي مش داخل. مفيش بنود مخفية بتظهر بعدين.', en: 'One message with the page count, timeline, and what is and is not included. No hidden lines that appear later.' },
      send: { ar: 'موافقتك على الخطة', en: 'Your go-ahead on the plan' },
    },
    {
      title: { ar: 'تجميع المحتوى والبداية', en: 'Content and kickoff' },
      time: { ar: '٣ أيام عمل', en: '3 working days' },
      what: { ar: 'بنبدأ تصميم الصفحة الرئيسية، وفي نفس الوقت بنجهز قايمة المحتوى الناقص بأسماء واضحة.', en: 'We start the home page design and, at the same time, send a clear list of whatever content is still missing.' },
      send: { ar: 'اللوجو، الصور، ونص عن الشغل (أو نكتبه إحنا)', en: 'Logo, photos, and text about the work, or we write it' },
    },
    {
      title: { ar: 'تصميم، موافقة، تنفيذ', en: 'Design, sign-off, build' },
      time: { ar: '١–٣ أسابيع حسب الباقة', en: '1-3 weeks depending on the package' },
      what: { ar: 'التصميم بيتبعت كصورة للمراجعة. بعد الموافقة بنبني، واللينك التجريبي بيتحدث كل يومين تقدر تشوف عليه التقدم.', en: 'The design comes as an image for review. After sign-off we build, and the staging link updates every couple of days so you can watch progress.' },
      send: { ar: 'ملاحظاتك في جولة تعديل واحدة', en: 'Your notes in one revision round' },
    },
    {
      title: { ar: 'النشر والتسليم', en: 'Launch and handover' },
      time: { ar: 'يوم التسليم', en: 'Delivery day' },
      what: { ar: 'بننشر على الدومين، ونسلمك الكود وحسابات الاستضافة باسمك، وملف فيه طريقة تحديث المحتوى.', en: 'We publish to the domain and hand over the code, the hosting account in your name, and a short file on updating content.' },
      send: { ar: 'ملاحظاتك على النسخة الأخيرة', en: 'Your notes on the final version' },
    },
  ],
}

export const compare = {
  title: { ar: 'مقارنة الباقات', en: 'Packages side by side' },
  cols: [
    { ar: 'البداية', en: 'Start' },
    { ar: 'النمو', en: 'Grow' },
    { ar: 'المخصص', en: 'Custom' },
  ],
  rows: [
    { label: { ar: 'عدد الصفحات', en: 'Pages' }, values: [{ ar: 'لحد ٥', en: 'Up to 5' }, { ar: 'لحد ٨ + صفحة لكل خدمة', en: 'Up to 8, a page per service' }, { ar: 'مفتوح', en: 'Unlimited' }] },
    { label: { ar: 'مدة التنفيذ', en: 'Delivery' }, values: [{ ar: '١٠–١٤ يوم', en: '10-14 days' }, { ar: '٣–٤ أسابيع', en: '3-4 weeks' }, { ar: '٥–٨ أسابيع', en: '5-8 weeks' }] },
    { label: { ar: 'تصميم خاص', en: 'Custom design' }, values: [{ ar: 'أيوه', en: 'Yes' }, { ar: 'أيوه', en: 'Yes' }, { ar: 'أيوه', en: 'Yes' }] },
    { label: { ar: 'مدونة', en: 'Blog' }, values: [{ ar: '—', en: 'No' }, { ar: 'أيوه + ٣ مقالات', en: 'Yes, plus 3 posts' }, { ar: 'أيوه', en: 'Yes' }] },
    { label: { ar: 'تحسين جوجل', en: 'Search setup' }, values: [{ ar: 'أساسي', en: 'Basic' }, { ar: 'كامل + خريطة موقع', en: 'Full, with sitemap' }, { ar: 'كامل', en: 'Full' }] },
    { label: { ar: 'أزرار واتساب', en: 'WhatsApp buttons' }, values: [{ ar: 'أيوه', en: 'Yes' }, { ar: 'أيوه', en: 'Yes' }, { ar: 'أيوه', en: 'Yes' }] },
    { label: { ar: 'حسابات مستخدمين', en: 'User accounts' }, values: [{ ar: '—', en: 'No' }, { ar: '—', en: 'No' }, { ar: 'أيوه', en: 'Yes' }] },
    { label: { ar: 'لوحة تحكم', en: 'Admin panel' }, values: [{ ar: '—', en: 'No' }, { ar: '—', en: 'No' }, { ar: 'أيوه', en: 'Yes' }] },
    { label: { ar: 'بوابة دفع', en: 'Payments' }, values: [{ ar: '—', en: 'No' }, { ar: '—', en: 'No' }, { ar: 'أيوه', en: 'Yes' }] },
    { label: { ar: 'متابعة بعد التسليم', en: 'After launch' }, values: [{ ar: 'تعديلين', en: 'Two edits' }, { ar: 'شهر تعديلات', en: 'A month of edits' }, { ar: '٣ شهور دعم', en: '3 months of support' }] },
  ],
}

export const caseNotes = {
  meridian: {
    problem: { ar: 'تخطيط رحلة لمكان جديد كان بياخد ساعات بين عشرين تاب: أماكن في ملاحظات، خريطة في تاب تاني، وجدول في ورقة. مفيش مكان واحد بيجمعهم.', en: 'Planning a trip to a new place took hours across twenty tabs: places in notes, a map in another tab, a schedule on paper. Nothing held them together.' },
    built: { ar: 'تطبيق React بواجهة واحدة بتقسم الشاشة: الأيام على جنب، والخريطة في النص، والأماكن بتتضاف بالسحب. البيانات بتتخزن محليًا، والواجهة بالعربي والإنجليزي مع RTL كامل.', en: 'A React app with one split screen: days on the side, the map in the middle, places added by drag. Data is stored locally, and the interface works in Arabic and English with full RTL.' },
    result: { ar: 'التخطيط بقى على شاشة واحدة بدل عشرين تاب. أهم حاجة اتعلمناها: الخريطة لازم تكون جزء من التخطيط مش تاب تاني، فبنيناها على نفس الشاشة من الأول.', en: 'Planning now happens on one screen instead of twenty tabs. The lesson: the map has to be part of the planning, not a separate tab, so we built it into the same screen from the start.' },
  },
  'nile-restaurant': {
    problem: { ar: 'المطاعم بتشتغل بصفحة فيسبوك فيها صور أكل ومنشورات قديمة، والعميل بيسأل في الكومنتات «بتفتحوا إمتى» و«عندكم منيو؟» كل يوم.', en: 'Restaurants run on a Facebook page full of food photos and old posts, and customers ask when they open and whether there is a menu in the comments every day.' },
    built: { ar: 'صفحة واحدة بتجاوب على تلات أسئلة بالترتيب: بتاكلوا إيه، بتفتحوا إمتى، وفين. المنيو مقسوم لثلاث أقسام بدل قائمة طويلة، والمواعيد والخريطة في بلوك واحد، وزرار واتساب ثابت بيفتح برسالة فيها اسم الطبق.', en: 'One page answering three questions in order: what you serve, when you open, and where. The menu splits into three sections instead of one long list, hours and map sit in one block, and a fixed WhatsApp button opens with the dish name filled in.' },
    result: { ar: 'كل الأسئلة اللي كانت بتتكرر في الكومنتات بقت على الصفحة، والطلب بقى برسالة جاهزة بدل محادثة من الصفر. النموذج ده بنيناه بنفسنا عشان نوريه لأصحاب المطاعم.', en: 'The questions that repeated in the comments now sit on the page, and an order starts from a prepared message instead of a blank chat. We built this demo ourselves to show restaurant owners.' },
  },
  'zagazig-gym': {
    problem: { ar: 'الجيم بيبيع مواعيد، وأغلب الجيمات بتنشر الجدول كصورة على فيسبوك، فبيضيع في التايم لاين والعميل بيسأل «فيه كلاس إمتى».', en: 'A gym sells times, and most gyms post the schedule as an image on Facebook, where it disappears down the feed while customers ask when the next class is.' },
    built: { ar: 'الجدول الأسبوعي بقى جدول حقيقي على الصفحة، مش صورة. ونموذج الاشتراك بياخد الاسم والرقم والهدف، وبيجهّز رسالة واتساب كاملة — من غير قاعدة بيانات ولا سيرفر.', en: 'The weekly schedule is a real table on the page, not an image. The join form takes a name, number and goal, then builds a complete WhatsApp message, with no database or server.' },
    result: { ar: 'الجدول بقى مقروء على الموبايل، والاشتراك بقى رسالة واحدة فيها كل حاجة بدل خمس رسائل. النموذج ده بنيناه بنفسنا، ومش مربوط بجيم حقيقي.', en: 'The schedule is readable on a phone, and signing up is one message with everything in it instead of five. We built this demo ourselves; it is not connected to a real gym.' },
  },
  'shifa-clinic': {
    problem: { ar: 'العيادة كانت بتشرح خدماتها في الكومنتات، والمريض بيسأل «بتفتحوا إمتى» قبل ما يحجز. كل حجز بياخد مكالمة.', en: 'The clinic explained its services in the comments, and patients asked when it opens before booking. Every booking took a phone call.' },
    built: { ar: 'صفحة واحدة فيها كل خدمة بخطواتها ومدة الجلسة، والمواعيد والخريطة في بلوك واحد، وزرارين حجز على واتساب: موعد عادي وحالة مستعجلة.', en: 'One page with each service and its steps and session length, hours and map in a single block, and two WhatsApp booking buttons: a normal appointment and an urgent case.' },
    result: { ar: 'المريض بقى بيدخل وهو فاهم الجلسة هتاخد قد إيه، والحجز بقى رسالة واحدة فيها الخدمة والموعد. النموذج ده بنيناه بنفسنا، ومش مربوط بعيادة حقيقية.', en: 'The patient now arrives knowing how long the session takes, and booking is one message naming the service and the time. We built this demo ourselves; it is not connected to a real clinic.' },
  },
  'layla-store': {
    problem: { ar: 'البيع كان في الكومنتات: «فيه مقاس؟» و«متاح إمتى؟» عشرين مرة في اليوم، والقطعة بتخلص قبل ما حد يعرف إنها متاحة.', en: 'Sales happened in the comments: is there a size, when is it available, twenty times a day, and a piece sold out before anyone knew it was there.' },
    built: { ar: 'ست قطع، كل واحدة ببلوك فيه القماش واللون والمقاسات المتاحة، وزرار طلب بيفتح واتساب واسم القطعة مكتوب في الرسالة. ومعاها سطرين عن الشحن والاستبدال.', en: 'Six pieces, each in a block with fabric, colour and available sizes, and an order button that opens WhatsApp with the piece name already in the message, plus a short shipping and returns note.' },
    result: { ar: 'السؤال المتكرر بقى على الصفحة، والطلب بقى برسالة فيها اسم القطعة بدل محادثة من الصفر. النموذج تجريبي ومفيش بيع حقيقي.', en: 'The repeated question now sits on the page, and an order starts from a message naming the piece instead of a blank chat. This is a demo; nothing is really for sale.' },
  },
  'coach-ahmed': {
    problem: { ar: 'الحجز كله في الشات: «فيه موعد بكرة؟» و«الساعة كام؟» — خمس رسائل لكل حجز، والمواعيد متفرقة بين المحادثات.', en: 'All booking happened in chat: is tomorrow free, what time. Five messages per booking, with times scattered across conversations.' },
    built: { ar: 'صفحة فيها المواعيد المتاحة والمحجوزة بشكل واضح، ونموذج بياخد الاسم والرقم والهدف والملاحظة، وبيجهّز رسالة واتساب كاملة — من غير سيرفر ولا قاعدة بيانات.', en: 'A page showing open and taken slots clearly, and a form that takes name, number, goal and a note, then builds a complete WhatsApp message, with no server and no database.' },
    result: { ar: 'الحجز بقى رسالة واحدة فيها كل حاجة، والمواعيد بقت ظاهرة قبل ما حد يسأل. النموذج ده بنيناه بنفسنا، والشهادات والمواعيد توضيحية.', en: 'Booking is now one message with everything in it, and the times are visible before anyone asks. We built this demo ourselves; the testimonials and times are illustrative.' },
  },
}
