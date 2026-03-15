/**
 * ملف إعدادات API للـ Frontend
 * 
 * تعليمات مهمة:
 * 1. بعد نشر Backend على Railway، ستحصل على URL مثل:
 *    https://your-project-name.up.railway.app
 * 
 * 2. عدّل الرابط التالي ليطابق URL مشروعك في Railway
 * 
 * 3. احفظ الملف وأعد رفعه على Vercel
 */

// غيّر هذا الرابط بعد نشر Backend
const API_CONFIG = {
    BASE_URL: 'https://YOUR-PROJECT-NAME.up.railway.app',
    
    // أمثلة لأسماء مشاريع Railway:
    // https://myproject-production.up.railway.app
    // https://bds-backend-production.up.railway.app
    // https://business-system-production.up.railway.app
    
    ENDPOINTS: {
        LOGIN: '/api/auth/login',
        DASHBOARD: '/api/dashboard/stats',
        CONTRACTS: '/api/contracts',
        HEALTH: '/api/health'
    }
}

// لا تعدّل هذا السطر
window.API_CONFIG = API_CONFIG;
