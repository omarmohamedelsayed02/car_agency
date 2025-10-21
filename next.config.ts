// next.config.js

/** @type {import('next').NextConfig} */
const nextConfig = {
    // إعدادات خاصة بالصور
    images: {
        // قائمة بأسماء النطاقات (Hostnames) المسموح بتحميل الصور منها
        remotePatterns: [
            {
                // اسم النطاق الذي يظهر في رسالة الخطأ
                hostname: 'raw.githubusercontent.com', 
            },
        ],
    },
    // يمكن إضافة إعدادات أخرى هنا إذا لزم الأمر
};

module.exports = nextConfig;