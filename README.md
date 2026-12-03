<div align="center">

# TRAVELIA

**A modern travel agency demo built with Vue 3, Vite and Express**

[🌐 Live Website](https://travelia-web-farzan.onrender.com) · [فارسی](#فارسی) · [English](#english)

</div>

---

## فارسی

**تراولیا** یک نمونه اولیه از وب‌سایت آژانس مسافرتی با رابط کاربری مدرن است. کاربران می‌توانند تورها را مشاهده و فیلتر کنند، جزئیات سفر را بخوانند، حساب کاربری بسازند و درخواست سفر ثبت کنند.

### مشاهده آنلاین
[ورود به وب‌سایت تراولیا](https://travelia-web-farzan.onrender.com)

### فناوری‌ها
- **Frontend:** Vue 3، Vite، Vue Router، Pinia، Bootstrap 5
- **Backend:** Node.js، Express
- **ذخیره‌سازی نمونه:** فایل‌های JSON
- **احراز هویت:** JWT و bcrypt

### اجرای محلی
1. نصب Node.js نسخه 20.6 یا جدیدتر
2. اجرای سرور:
   ```bash
   cd server
   cp .env.example .env
   npm install
   npm run dev
   ```
   مقدار امنی برای `JWT_SECRET` در فایل `.env` قرار دهید.
3. اجرای فرانت‌اند در ترمینال دوم:
   ```bash
   cd client
   npm install
   npm run dev
   ```

برای فرانت‌اند مستقرشده، متغیر `VITE_API_BASE_URL` را روی آدرس API سرور تنظیم کنید.

### نکات مهم
- این پروژه یک **دموی آموزشی و نمونه‌کار** است؛ برای اطلاعات واقعی مشتریان یا پرداخت استفاده نشود.
- اطلاعات در فایل‌های JSON ذخیره می‌شوند و پایگاه داده Production نیستند.
- موجودی زنده پرواز و هتل، پرداخت آنلاین و تأیید پیامکی پیاده‌سازی نشده‌اند.
- فایل `.env` و اطلاعات محرمانه را هرگز در GitHub منتشر نکنید.
- برای استقرار، `CORS_ORIGINS`، `JWT_SECRET` و رمز عبور قوی مدیر را تنظیم کنید.
- فضای ذخیره‌سازی سرویس‌های رایگان ممکن است موقتی باشد؛ برای استفاده واقعی به دیتابیس و فضای ذخیره‌سازی پایدار نیاز است.

---

## English

**TRAVELIA** is a modern travel agency website demo. Visitors can explore and filter trips, review trip details, create an account, and submit travel requests.

### Live Demo
[Visit the TRAVELIA website](https://travelia-web-farzan.onrender.com)

### Tech Stack
- **Frontend:** Vue 3, Vite, Vue Router, Pinia, Bootstrap 5
- **Backend:** Node.js, Express
- **Demo persistence:** JSON files
- **Authentication:** JWT and bcrypt

### Run Locally
1. Install Node.js 20.6 or newer.
2. Start the backend:
   ```bash
   cd server
   cp .env.example .env
   npm install
   npm run dev
   ```
   Set a secure `JWT_SECRET` in the `.env` file.
3. In a second terminal, start the frontend:
   ```bash
   cd client
   npm install
   npm run dev
   ```

For a deployed frontend, set `VITE_API_BASE_URL` to your backend API base URL.

### Important Notes
- This is an **educational/demo portfolio project**. Do not use it for real customer data or payments.
- Data is stored in JSON files; this is not a production database.
- Live flight/hotel inventory, online payments, and SMS verification are not implemented.
- Never commit `.env` files or credentials to GitHub.
- Configure `CORS_ORIGINS`, `JWT_SECRET`, and a strong administrator password before deployment.
- Free hosting filesystems may be ephemeral. A persistent database and file storage are required for production use.

---

<div align="center">

Made with care · TRAVELIA

</div>
