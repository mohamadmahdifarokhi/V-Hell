# V-Hell 🔥

**شکوفا در قلب جهنم** - پلتفرم مسئولیت‌پذیری

V-Hell یک پلتفرم منحصر به فرد برای مسئولیت‌پذیری است که به کاربران کمک می‌کند تا اهداف خود را در سخت‌ترین شرایط محقق کنند. با سیستم بررسی تصادفی و انواع مختلف مسئولیت‌پذیری، هرگز تنها نخواهید بود.

## ✨ ویژگی‌ها

### 🎯 سیستم اهداف
- تعریف اهداف هفتگی، ماهانه یا سفارشی
- تقسیم اهداف به مراحل قابل مدیریت
- پیگیری پیشرفت در زمان واقعی

### 🏆 انواع مسئولیت‌پذیری
- **امتیاز**: کسب امتیاز با تکمیل اهداف
- **خیریه**: تعهد مالی که در صورت عدم تکمیل به خیریه اهدا می‌شود

### 👥 سیستم بررسی تصادفی
- بررسی اهداف توسط کاربران تصادفی
- سیستم امتیازدهی برای بررسی‌کنندگان
- اطمینان از صحت تکمیل اهداف

### 📱 یکپارچگی تلگرام
- ورود از طریق تلگرام
- اعلان‌های خودکار
- دسترسی آسان از طریق اپلیکیشن

## 🛠️ تکنولوژی‌ها

### Backend
- **NestJS** - فریمورک Node.js
- **MongoDB** - پایگاه داده NoSQL
- **JWT** - احراز هویت
- **TypeScript** - زبان برنامه‌نویسی

### Frontend
- **Next.js** - فریمورک React
- **Tailwind CSS** - استایل‌دهی
- **TypeScript** - زبان برنامه‌نویسی
- **Framer Motion** - انیمیشن‌ها

### DevOps
- **Docker** - کانتینری‌سازی
- **Docker Compose** - مدیریت سرویس‌ها

## 🚀 نصب و راه‌اندازی

### پیش‌نیازها
- Node.js 18+
- Docker & Docker Compose
- Git

### راه‌اندازی سریع

1. **کلون کردن پروژه**
```bash
git clone <repository-url>
cd V-Hell
```

2. **راه‌اندازی با Docker**
```bash
# کپی کردن فایل محیط
cp env.example .env

# ویرایش متغیرهای محیطی
nano .env

# راه‌اندازی سرویس‌ها
docker-compose up -d
```

3. **راه‌اندازی دستی**

```bash
# نصب وابستگی‌ها
npm run install:all

# راه‌اندازی پایگاه داده
docker-compose up -d mongodb

# راه‌اندازی Backend
cd backend
npm run start:dev

# راه‌اندازی Frontend (ترمینال جدید)
cd frontend
npm run dev
```

## 📁 ساختار پروژه

```
V-Hell/
├── backend/                 # NestJS Backend
│   ├── src/
│   │   ├── auth/           # احراز هویت
│   │   ├── users/          # مدیریت کاربران
│   │   ├── goals/          # مدیریت اهداف
│   │   ├── reviews/        # سیستم بررسی
│   │   └── database/       # اسکیمای پایگاه داده
│   ├── scripts/            # اسکریپت‌های MongoDB
│   └── Dockerfile
├── frontend/               # Next.js Frontend
│   ├── src/
│   │   ├── components/     # کامپوننت‌های React
│   │   ├── pages/          # صفحات
│   │   ├── contexts/       # Context API
│   │   └── styles/         # استایل‌ها
│   └── Dockerfile
├── docker-compose.yml      # تنظیمات Docker
└── README.md
```

## 🔧 تنظیمات

### متغیرهای محیطی

```env
# Database
MONGODB_URI=mongodb://admin:password123@localhost:27017/vhell?authSource=admin

# JWT
JWT_SECRET=your-super-secret-jwt-key-change-in-production

# Telegram Bot
TELEGRAM_BOT_TOKEN=your-telegram-bot-token

# Frontend
NEXT_PUBLIC_API_URL=http://localhost:3001

# Environment
NODE_ENV=development
```

### تنظیم تلگرام

1. ایجاد ربات تلگرام از طریق [@BotFather](https://t.me/botfather)
2. دریافت توکن ربات
3. اضافه کردن توکن به متغیرهای محیطی

## 📊 API Documentation

### احراز هویت
- `POST /api/auth/telegram` - ورود از طریق تلگرام
- `GET /api/auth/profile` - دریافت پروفایل کاربر
- `POST /api/auth/refresh` - تازه‌سازی توکن

### اهداف
- `GET /api/goals` - دریافت لیست اهداف
- `POST /api/goals` - ایجاد هدف جدید
- `GET /api/goals/:id` - دریافت هدف خاص
- `PATCH /api/goals/:id` - ویرایش هدف
- `DELETE /api/goals/:id` - حذف هدف

### بررسی‌ها
- `POST /api/reviews/assign` - تخصیص بررسی‌کننده
- `GET /api/reviews/my-reviews` - بررسی‌های من
- `POST /api/reviews/:id/submit` - ارسال بررسی

## 🎮 نحوه استفاده

### 1. ورود
- از طریق اپلیکیشن تلگرام وارد شوید
- یا در حالت توسعه از دکمه "ورود از طریق تلگرام" استفاده کنید

### 2. ایجاد هدف
- روی "هدف جدید" کلیک کنید
- اطلاعات هدف را پر کنید
- نوع مسئولیت‌پذیری را انتخاب کنید
- مراحل هدف را تعریف کنید

### 3. پیگیری پیشرفت
- در داشبورد، اهداف خود را مشاهده کنید
- وضعیت هر هدف را بررسی کنید
- امتیاز و آمار خود را ببینید

### 4. بررسی اهداف دیگران
- اهداف عمومی را مشاهده کنید
- به عنوان بررسی‌کننده انتخاب شوید
- اهداف دیگران را بررسی کنید

## 🤝 مشارکت

ما از مشارکت شما استقبال می‌کنیم! لطفاً:

1. Fork کنید
2. شاخه جدید ایجاد کنید (`git checkout -b feature/amazing-feature`)
3. تغییرات را commit کنید (`git commit -m 'Add amazing feature'`)
4. Push کنید (`git push origin feature/amazing-feature`)
5. Pull Request ایجاد کنید

## 📝 لایسنس

این پروژه تحت لایسنس MIT منتشر شده است. برای جزئیات بیشتر فایل [LICENSE](LICENSE) را مطالعه کنید.

## 📞 تماس

- **ایمیل**: [your-email@example.com]
- **تلگرام**: [@your-telegram]
- **وب‌سایت**: [https://v-hell.com]

## 🙏 تشکر

از تمامی کسانی که در توسعه این پروژه مشارکت داشته‌اند، تشکر می‌کنیم.

---

**V-Hell** - جایی که اهداف شما در قلب چالش‌ها شکوفا می‌شوند 🌸
