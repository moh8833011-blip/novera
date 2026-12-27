# نشر موقع Novera على Netlify Drop

## اللي معاك
- ملف `novera-site-dist.zip` فيه الموقع جاهز بعد البناء (كل الملفات اللي محتاجها السيرفر).
- ملف `novera-site-source.zip` فيه الكود الأصلي لو حبيت تعدّل بعدين.

## خطوات النشر (٥ دقايق)
1. افتح الرابط: https://app.netlify.com/drop
2. فك ضغط `novera-site-dist.zip` على جهازك، هيطلع لك فولدر اسمه `dist`.
3. اسحب فولدر `dist` كله وارميه جوه المربع اللي في الصفحة.
4. استنى ثواني، Netlify هيديك لينك شغال على طول، شكله كده:
   `https://اسم-عشوائي.netlify.app`
5. من إعدادات الموقع (Site configuration → Change site name) غيّر الاسم لحاجة زي `novera` فيبقى:
   `https://novera.netlify.app`

مش محتاج كارت بنك ولا سيرفر. الخطة المجانية كفاية للموقع ده.

## بعد النشر: غيّر اللينك القديم
الموقع فيه لينكات مؤقتة على `https://novera.netlify.app/` في ٤ ملفات. لو الاسم النهائي مختلف، غيّرهم:

| الملف | اللي تغيّره |
|---|---|
| `index.html` | `canonical`, `og:url`, `og:image`, `twitter:image`, `hreflang` |
| `src/lib/config.js` | `SITE.url` |
| `public/sitemap.xml` | اللينك جوه `<loc>` |
| `public/robots.txt` | سطر `Sitemap:` |

بعد التعديل: `npm install` مرة واحدة، وبعدها `npm run build`، وارفع فولدر `dist` الجديد على Netlify Drop تاني (أو اربط الموقع بـ GitHub وخلي النشر أوتوماتيك).

## تعديل المحتوى
كل الكلام (عربي وإنجليزي) في ملف واحد: `src/content/site.js`.
- الإيميل: `src/lib/config.js` → `SITE.email`
- المشاريع: `src/lib/projects.js` (كارت «Meridian» حقيقي، والكارتين التانيين مكتوب عليهم «قريبًا»)
- الألوان والخطوط: `src/styles/index.css` في أول الملف

## الدومين الخاص (اختياري)
لو جبت دومين زي `novera.eg`، من Netlify: Domain management → Add a domain، وامشي معاه في خطوات الدي إن إس. شهادة HTTPS بتيجي لوحدها مجانًا.

## ملاحظات
- الموقع ثابت (static) بالكامل: مفيش سيرفر ولا قاعدة بيانات في المرحلة دي. صفحة تسجيل الدخول وSupabase متجهزين كأماكن فاضية في الكود (المرحلة التانية).
- الخطوط متخزنة جوه الموقع نفسه، فمفيش اعتماد على Google Fonts.
- الصور واللوجو في `public/brand/`، تقدر تبدّلهم بأي نسخة أحدث بنفس الأسماء.
