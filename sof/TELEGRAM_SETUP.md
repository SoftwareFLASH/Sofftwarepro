# دليل إعداد تسجيل الدخول عبر تيليغرام

## 📋 المتطلبات

1. حساب تيليغرام
2. خادم ويب يدعم PHP (Apache/Nginx)
3. بوت تيليغرام

---

## 🤖 خطوات إنشاء بوت تيليغرام

### الخطوة 1: إنشاء البوت

1. افتح تطبيق تيليغرام
2. ابحث عن: `@BotFather`
3. أرسل الأمر: `/newbot`
4. اختر اسم للبوت (مثال: USDT Flash Login)
5. اختر username للبوت (يجب أن ينتهي بـ bot، مثال: `USDTFlashLoginBot`)
6. ستحصل على **Token** مثل: `1234567890:ABCdefGHIjklMNOpqrsTUVwxyz`

### الخطوة 2: تفعيل Domain للبوت

1. أرسل الأمر: `/setdomain` إلى @BotFather
2. اختر البوت الذي أنشأته
3. أدخل رابط موقعك (مثال: `https://yourdomain.com`)

---

## ⚙️ إعداد الملفات

### 1. تحديث ملف `telegram-auth.php`

افتح الملف وعدّل السطور التالية:

```php
define('BOT_TOKEN', 'YOUR_BOT_TOKEN_HERE'); // ضع التوكن هنا
define('BOT_USERNAME', 'YOUR_BOT_USERNAME'); // ضع username البوت (بدون @)
```

**مثال:**
```php
define('BOT_TOKEN', '1234567890:ABCdefGHIjklMNOpqrsTUVwxyz');
define('BOT_USERNAME', 'USDTFlashLoginBot');
```

### 2. تحديث ملف `login.html`

ابحث عن السطر:
```javascript
script.setAttribute('data-telegram-login', 'YOUR_BOT_USERNAME');
```

واستبدله بـ:
```javascript
script.setAttribute('data-telegram-login', 'USDTFlashLoginBot'); // ضع username البوت
```

وأيضاً السطر:
```javascript
window.location.href = 'tg://resolve?domain=YOUR_BOT_USERNAME&start=login';
```

استبدله بـ:
```javascript
window.location.href = 'tg://resolve?domain=USDTFlashLoginBot&start=login';
```

---

## 🔐 إعداد الأمان

### 1. تأمين ملف users.json

أضف ملف `.htaccess` في نفس المجلد:

```apache
<Files "users.json">
    Order Allow,Deny
    Deny from all
</Files>
```

### 2. تفعيل HTTPS

تأكد من أن موقعك يعمل على HTTPS (مطلوب من تيليغرام)

---

## 🚀 رفع الملفات على الخادم

1. ارفع جميع الملفات إلى خادم الويب
2. تأكد من أن PHP مفعّل
3. تأكد من صلاحيات الكتابة على المجلد (لإنشاء users.json)

```bash
chmod 755 /path/to/your/website
chmod 644 *.php
```

---

## 🧪 اختبار النظام

### 1. اختبار صفحة تسجيل الدخول

افتح: `https://yourdomain.com/login.html`

### 2. اختبار تسجيل الدخول

1. اضغط على زر "تسجيل الدخول عبر تيليغرام"
2. سيتم فتح تيليغرام
3. اضغط على "تأكيد"
4. سيتم توجيهك إلى لوحة التحكم

---

## 📱 طريقة عمل النظام

### تدفق تسجيل الدخول:

```
المستخدم → login.html
    ↓
يضغط على زر تيليغرام
    ↓
يفتح تيليغرام → يوافق
    ↓
تيليغرام يرسل البيانات → telegram-auth.php
    ↓
التحقق من صحة البيانات (hash verification)
    ↓
إنشاء/تحديث حساب المستخدم في users.json
    ↓
إنشاء جلسة PHP
    ↓
توجيه إلى dashboard.html
```

---

## 🔍 استكشاف الأخطاء

### المشكلة: "Invalid authorization"

**الحل:**
- تأكد من صحة BOT_TOKEN
- تأكد من أن الموقع يعمل على HTTPS

### المشكلة: لا يتم التوجيه إلى لوحة التحكم

**الحل:**
- تحقق من أن PHP Sessions مفعّلة
- تحقق من صلاحيات الكتابة على المجلد

### المشكلة: "No hash provided"

**الحل:**
- تأكد من أن BOT_USERNAME صحيح في login.html
- تأكد من تفعيل domain في @BotFather

---

## 📊 قاعدة البيانات (users.json)

سيتم إنشاء ملف `users.json` تلقائياً بهذا الشكل:

```json
[
    {
        "telegram_id": 123456789,
        "username": "john_doe",
        "first_name": "John",
        "last_name": "Doe",
        "photo_url": "https://...",
        "balance": 50000,
        "transactions": [],
        "created_at": "2025-01-15 10:30:00",
        "last_login": "2025-01-15 14:20:00"
    }
]
```

---

## 🔄 ترقية إلى قاعدة بيانات MySQL (اختياري)

إذا أردت استخدام MySQL بدلاً من JSON:

1. أنشئ قاعدة بيانات
2. أنشئ جدول users:

```sql
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    telegram_id BIGINT UNIQUE NOT NULL,
    username VARCHAR(255),
    first_name VARCHAR(255),
    last_name VARCHAR(255),
    photo_url TEXT,
    balance DECIMAL(15,2) DEFAULT 50000,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_login TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

3. عدّل ملف `telegram-auth.php` لاستخدام MySQL

---

## 📞 الدعم

إذا واجهت أي مشاكل:
1. تحقق من ملف error_log في الخادم
2. تأكد من جميع الإعدادات
3. راجع وثائق Telegram Bot API: https://core.telegram.org/bots

---

## ✅ قائمة التحقق النهائية

- [ ] تم إنشاء البوت في @BotFather
- [ ] تم الحصول على BOT_TOKEN
- [ ] تم تحديث telegram-auth.php بالتوكن
- [ ] تم تحديث login.html بـ username البوت
- [ ] تم رفع الملفات على خادم HTTPS
- [ ] تم اختبار تسجيل الدخول
- [ ] يعمل النظام بشكل صحيح

---

© 2025 USDT FLASH - جميع الحقوق محفوظة
