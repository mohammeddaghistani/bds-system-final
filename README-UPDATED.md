# نظام إدارة تطوير الأعمال - BDS System v3.0

## 📋 نظرة عامة

نظام إدارة تطوير الأعمال هو منصة شاملة لإدارة العقود والفرص الاستثمارية والمشاريع.

### ✨ المميزات الأساسية:
- 🔐 نظام تسجيل دخول آمن
- 📊 لوحة معلومات تفاعلية
- 📄 إدارة العقود والوثائق
- 💼 متابعة الفرص الاستثمارية
- 📈 تقارير مالية شاملة

---

## 🚀 نشر Backend على Railway

### 1️⃣ إنشاء مشروع Railway:
1. اذهب إلى https://railway.app
2. اضغط "New Project"
3. اختر "Deploy from GitHub repo"
4. اختر repository الخاص بك

### 2️⃣ إعدادات Railway المهمة:
⚠️ **مهم جداً:** في إعدادات المشروع:
- **Root Directory:** `backend`
- **Build Command:** `npm install`
- **Start Command:** `npm start`

### 3️⃣ متغيرات البيئة:
اذهب لـ Variables وأضف:
```env
NODE_ENV=production
PORT=3000
JWT_SECRET=your-secret-key-here-123
```

### 4️⃣ الحصول على URL مشروعك:
بعد النشر الناجح، ستحصل على URL مثل:
```
https://your-project-name-production.up.railway.app
```
**⚠️ احفظ هذا URL - ستحتاجه للـ Frontend!**

---

## 🌐 نشر Frontend على Vercel

### 1️⃣ تحديث API URL أولاً (مهم جداً!):
قبل النشر، **يجب تحديث API URL**:

1. افتح ملف `frontend-react/bds-react/config.js`
2. استبدل `YOUR-PROJECT-NAME` بـ URL مشروعك من Railway:
```javascript
BASE_URL: 'https://your-actual-railway-url.up.railway.app'
```

### 2️⃣ نشر على Vercel:
1. اذهب إلى https://vercel.com/dashboard
2. اضغط "New Project"
3. اختر repository من GitHub
4. في الإعدادات:
   - **Framework:** Other
   - **Root Directory:** `frontend-react/bds-react`
   - **Build Command:** `echo "Static build complete"`
   - **Output Directory:** `.`

### 3️⃣ اختبار الاتصال:
1. افتح موقع Vercel
2. جرب تسجيل الدخول بـ: `admin` / `Admin@123`
3. إذا فشل الاتصال، تحقق من URL في config.js

---

## 👥 المستخدمين الافتراضيين

| المستخدم | كلمة المرور | الدور |
|-----------|-------------|--------|
| `admin` | `Admin@123` | مدير عام |
| `manager` | `Admin@123` | مدير |
| `employee1` | `Admin@123` | موظف |

---

## 📡 API Endpoints

### تسجيل الدخول:
```http
POST /api/auth/login
Content-Type: application/json

{
  "username": "admin",
  "password": "Admin@123"
}
```

### العقود:
```http
GET /api/contracts
```

### إحصائيات Dashboard:
```http
GET /api/dashboard/stats
```

---

## 🔧 استكشاف الأخطاء الشائعة

### ❌ "خطأ في الاتصال بالخادم":
**السبب:** URL خطأ في config.js
**الحل:** 
1. تأكد من صحة URL في `frontend-react/bds-react/config.js`
2. تأكد أن Backend يعمل: افتح `YOUR-URL/api` في متصفح
3. تأكد من عدم وجود `/` إضافي في نهاية URL

### ❌ "502 Bad Gateway" في Railway:
**السبب:** إعدادات خاطئة
**الحل:**
1. تحقق من Root Directory = `backend`
2. تحقق من أن PORT = 3000 في متغيرات البيئة
3. راجع Deploy Logs في Railway

### ❌ "Cannot read package.json" في Vercel:
**السبب:** مشكلة في encoding
**الحل:**
1. تأكد من Root Directory = `frontend-react/bds-react`
2. امسح package.json وأعد إنشاءه في Notepad العادي

### ❌ "بيانات دخول غير صحيحة":
**السبب:** Backend لا يستجيب
**الحل:**
1. تأكد أن Backend يعمل: افتح `YOUR-RAILWAY-URL/api`
2. تحقق من إعدادات CORS
3. راجع Railway Logs

---

## ✅ فحص سلامة النظام

### بعد النشر، اختبر هذه الروابط:

1. **Backend Health:**
```
https://your-railway-url.up.railway.app/api
```
يجب أن يعرض: `{"status":"OK",...}`

2. **Frontend Login:**
```
https://your-vercel-url.vercel.app
```
يجب أن يعرض صفحة تسجيل دخول عربية

3. **تسجيل دخول تجريبي:**
- Username: `admin`
- Password: `Admin@123`
- النتيجة: لوحة معلومات مع إحصائيات

---

## 📁 هيكل المشروع

```
bds-system/
├── backend/
│   ├── index.js          # خادم Express.js
│   ├── package.json      # dependencies
│   └── Dockerfile        # للنشر
├── frontend-react/
│   └── bds-react/
│       ├── index.html    # التطبيق الرئيسي
│       ├── config.js     # إعدادات API (⚠️ يجب تحديثه!)
│       └── package.json  # إعدادات المشروع
└── README.md             # هذا الملف
```

---

## 🔄 التحديثات المستقبلية

### الإصدار القادم (v3.1):
- [ ] قاعدة بيانات حقيقية (PostgreSQL)
- [ ] نظام أذونات متقدم
- [ ] إشعارات في الوقت الفعلي
- [ ] تقارير PDF
- [ ] تكامل مع الأنظمة الخارجية

---

## 🛡️ الأمان

- تسجيل الدخول مطلوب لجميع العمليات
- التحقق من صحة البيانات المُدخلة
- CORS مُفعل للمجالات المصرح بها
- تشفير كلمات المرور (في الإصدار الكامل)

---

## 📞 الدعم التقني

**شركة البلد الأمين**  
📧 Email: support@bds.com  
📱 Phone: +966-XX-XXX-XXXX  

---

## 🚀 ملاحظات مهمة للنشر

### قبل النشر:
1. ✅ **أنشئ مشروع Railway** واحصل على URL
2. ✅ **حدّث config.js** بالـ URL الصحيح
3. ✅ **اختبر Backend** بفتح /api endpoint
4. ✅ **أنشئ مشروع Vercel** مع الإعدادات الصحيحة

### بعد النشر:
1. ✅ **اختبر تسجيل الدخول** بالمستخدمين التجريبيين
2. ✅ **تحقق من Console** في متصفح للتأكد من عدم وجود أخطاء
3. ✅ **راقب السجلات** في Railway و Vercel

---

**آخر تحديث:** مارس 2026  
**الإصدار:** 3.0.0 (مُصحح)  
**الحالة:** ✅ جاهز للنشر مع إرشادات دقيقة
