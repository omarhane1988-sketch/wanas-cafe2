# Cafe POS Pro

نظام كافيه يعمل عبر الإنترنت بعد نشره على Render.

## التشغيل المحلي

```bash
npm install
cp .env.example .env
npm run init-db
npm start
```

## النشر على Render

1. ارفع المشروع إلى GitHub.
2. من Render اختر New > Blueprint.
3. اختر المستودع.
4. اضغط Apply Blueprint.

## الحسابات الافتراضية

- admin / admin123
- cashier / cashier123
- captain / captain123
- kitchen / kitchen123

## الميزات

- دخول مستخدمين
- صلاحيات Admin/Cashier/Captain/Kitchen
- إدارة مستخدمين من لوحة Admin
- منتجات وتصنيفات
- طاولات
- POS بيع مباشر للمحاسب أو الكابتن
- طلبات معلقة للدفع
- شاشة طلبات للمطبخ والكابتن والمحاسب
- مصاريف
- تقرير يومي بسيط
- Socket.io للتحديث اللحظي
