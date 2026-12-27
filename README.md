# Novera — موقع الاستوديو (المصدر)

موقع Novera: صفحات عامة (عربي/إنجليزي) + لوحة تحكم (الزوار، المشاريع، الفريق).

## التشغيل
```
npm install
npm run dev        # تطوير محلي
npm run build      # بيطلع dist + صفحات ثابتة لكل راوت (prerender)
```

## النشر
الموقع منشور على https://novera-studio.surge.sh/
```
npx surge ./dist novera-studio.surge.sh
```
(deploy.sh بيعمل نفس الحاجة لو مفتاح الحساب موجود في الـ vault)

## قاعدة البيانات (Supabase)
- المشروع: hkxxfzshimsmgwxfevqb
- المفاتيح في src/lib/config.js (المفتاح العام بس؛ مفيش service key هنا)
- الهيكل والصلاحيات: supabase/schema.sql
- دالة حذف عضو من الفريق: public.delete_member(uuid) — بتتحقق من الصلاحيات جوه الداتابيز
- قاعدة قديمة اتشالت: مفيش «أول حساب يبقى owner»؛ أي حساب جديد = member إلا لو إيميله في الدعوات

## ملاحظات
- أرقام واتساب الحقيقية في src/lib/config.js وبتظهر في الفوتر وصفحة التواصل فقط.
- صفحات الديمو في public/demos محمية: أي زرار واتساب/اتصال بيظهر رسالة «نموذج تجريبي» ومش بيبعت حاجة.
