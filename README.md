# نظام إدارة تطوير الأعمال - BDS System

## 📋 نظرة عامة

نظام إدارة تطوير الأعمال هو منصة شاملة لإدارة العقود والفرص الاستثمارية والمشاريع.

### ✨ المميزات الأساسية:
- 🔐 نظام تسجيل دخول آمن
- 📊 لوحة معلومات تفاعلية
- 📄 إدارة العقود والوثائق
- 💼 متابعة الفرص الاستثمارية
- 📈 تقارير مالية شاملة
- 🗺️ خرائط تفاعلية للمواقع

---

## 🚀 التشغيل السريع

### متطلبات النظام:
- Node.js 18+ 
- حساب Railway (للـ Backend)
- حساب Vercel (للـ Frontend)

---

## 🛠️ نشر Backend على Railway

### 1️⃣ إنشاء مشروع Railway:
```bash
# افتح https://railway.app
# اضغط "New Project"
# اختر "Deploy from GitHub repo"
# اختر هذا المشروع
```

### 2️⃣ إعدادات Railway:
- **Root Directory:** `backend`
- **Build Command:** `npm install`
- **Start Command:** `npm start`

### 3️⃣ متغيرات البيئة (Railway Variables):
```env
NODE_ENV=production
PORT=3000
JWT_SECRET=your-secret-key-here
```

### 4️⃣ اختبار Backend:
```
GET https://your-app.up.railway.app/api
```

---

## 🌐 نشر Frontend على Vercel

### 1️⃣ إنشاء مشروع Vercel:
```bash
# افتح https://vercel.com/dashboard
# اضغط "New Project" 
# اختر هذا المشروع من GitHub
```

### 2️⃣ إعدادات Vercel:
- **Framework:** Other
- **Root Directory:** `frontend-react/bds-react`
- **Build Command:** `echo "Static build complete"`
- **Output Directory:** `.`

### 3️⃣ متغيرات البيئة (Vercel):
```env
VITE_API_URL=https://your-railway-app.up.railway.app
```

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
Authorization: Bearer {token}
```

### إحصائيات Dashboard:
```http
GET /api/dashboard/stats
Authorization: Bearer {token}
```

---

## 🔧 التشغيل المحلي

### Backend:
```bash
cd backend
npm install
npm start
# يعمل على http://localhost:3000
```

### Frontend:
```bash
cd frontend-react/bds-react
# افتح index.html في المتصفح
```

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
│       └── package.json  # إعدادات المشروع
└── README.md             # هذا الملف
```

---

## 🛡️ الأمان

- تسجيل الدخول مطلوب لجميع العمليات
- التحقق من صحة البيانات المُدخلة
- CORS مُفعل للمجالات المصرح بها
- تشفير كلمات المرور (في الإصدار الكامل)

---

## 🔄 التحديثات المستقبلية

### الإصدار القادم (v3.1):
- [ ] قاعدة بيانات حقيقية (PostgreSQL)
- [ ] نظام أذونات متقدم
- [ ] إشعارات في الوقت الفعلي
- [ ] تقارير PDF
- [ ] تكامل مع الأنظمة الخارجية

---

## 📞 الدعم التقني

**شركة البلد الأمين**  
📧 Email: support@bds.com  
📱 Phone: +966-XX-XXX-XXXX  

---

## 📝 الترخيص

Copyright © 2026 شركة البلد الأمين  
جميع الحقوق محفوظة

---

## 🚀 ملاحظات النشر

### نصائح مهمة:
1. **تأكد من تحديث API URL** في Frontend بعد نشر Backend
2. **اختبر جميع الـ endpoints** بعد النشر
3. **قم بنسخ احتياطي** من قاعدة البيانات بانتظام
4. **راقب السجلات** في Railway للتأكد من عدم وجود أخطاء

### استكشاف الأخطاء:
- **502 Bad Gateway:** تحقق من إعدادات Railway
- **CORS Error:** تحقق من إعدادات CORS في Backend
- **404 Not Found:** تحقق من صحة الروابط والـ endpoints

---

**آخر تحديث:** مارس 2026  
**الإصدار:** 3.0.0
