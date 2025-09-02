import { Injectable } from '@nestjs/common';
import { GoalStatus } from '../database/schemas/goal.schema';
import { AccountabilityType } from '../database/schemas/user.schema';

export interface FakeUser {
  id: string;
  firstName: string;
  lastName: string;
  username: string;
  reputationScore: number;
  totalCharityPaid: number;
  goalsCompleted: number;
  goalsFailed: number;
  avatar?: string;
}

export interface FakeGoal {
  id: string;
  userId: string;
  title: string;
  description: string;
  status: GoalStatus;
  accountabilityType: AccountabilityType;
  charityAmount?: number;
  reputationImpact?: number;
  completedAt?: Date;
  failedAt?: Date;
  user: FakeUser;
  insultMessage?: string;
}

@Injectable()
export class FakeDataService {
  private insultMessages = [
    // Classic Persian Roasts
    "تو یک بازنده مطلق هستی! حتی نمی‌تونی یه کار ساده رو انجام بدی! همه می‌دونن که تو یه آدم بی‌اراده‌ای! 🤡",
    "چه آدم بی‌اراده‌ای! تو فقط حرف می‌زنی و هیچ کاری نمی‌کنی! خانواده‌ت هم ازت شرمنده‌ن! 😂",
    "تو یه آدم تنبل و بی‌مسئولیتی! هیچ کس بهت اعتماد نداره! حتی خودت هم به خودت اعتماد نداری! 💀",
    "چه آدم ضعیف و ناتوانی! حتی نمی‌تونی به قولت عمل کنی! دوستات هم ازت ناامید شدن! 🗑️",
    "تو یه آدم بی‌عرضه و بی‌استعدادی! فقط وقت مردم رو تلف می‌کنی! بهتره بری یه گوشه بشینی! 🪑",
    
    // Movie Quote Inspired
    "تو مثل یه کاراکتر از فیلم‌های ترسناکه! فقط ترسناک نیستی، خیلی خسته‌کننده‌ای! 🎬💀",
    "حتی در فیلم 'مرد آهنی' هم تو نمی‌تونستی یه آهن‌ربا رو بلند کنی! 🤖",
    "تو مثل یه سوپرمنی که قدرت‌هاش رو گم کرده! فقط کلاه قرمزی رو داری! 🦸‍♂️",
    "حتی 'بتمن' هم نمی‌تونست تو رو نجات بده! چون تو خودت یه جاکر هستی! 🦇",
    "تو مثل یه 'ترمیناتور'ی که باتری‌ش تموم شده! فقط می‌تونی بگی 'I'll be back' ولی برنمی‌گردی! 🤖",
    
    // Comedian Style Roasts
    "تو مثل یه کمدین هستی که هیچ کس بهش نمی‌خنده! حتی خودت هم نمی‌خندی! 😂",
    "حتی 'چارلی چاپلین' هم نمی‌تونست تو رو خنده‌دار کنه! تو خیلی غمگین‌تری! 🎭",
    "تو مثل یه استندآپ کمدینی هستی که روی صحنه می‌ری و همه می‌رن! 🎤",
    "حتی 'جری لوئیس' هم نمی‌تونست تو رو خنده‌دار کنه! تو خیلی جدی‌تری! 😴",
    "تو مثل یه کمدین هستی که جوک‌هاش رو فراموش کرده! فقط می‌تونی گریه کنی! 😭",
    
    // Viral Internet Roasts
    "تو مثل یه میم هستی که هیچ کس نمی‌فهمه! فقط عجیب و غریبه! 🤔",
    "حتی 'دوج کوین' هم از تو باارزش‌تره! تو فقط یه توکن بی‌ارزشی! 🪙",
    "تو مثل یه اینفلوئنسری هستی که هیچ فالووری نداره! فقط خودت فالوور خودتی! 📱",
    "حتی 'تیک‌تاک' هم نمی‌خواد تو رو! تو خیلی خسته‌کننده‌ای! 📺",
    "تو مثل یه یوتیوبری هستی که هیچ ویووری نداره! فقط خودت ویوور خودتی! 🎥",
    
    // Food & Animal Roasts
    "تو مثل یه پیتزایی هستی که پنیرش سوخته! فقط بدبو و بدمزه‌ای! 🍕",
    "حتی یه ساندویچ هم از تو بهتره! حداقل ساندویچ سیر می‌کنه! 🥪",
    "تو مثل یه کیک تولدی هستی که شمع‌هاش خاموش شدن! فقط غمگین و تاریکی! 🎂",
    "حتی یه بستنی هم از تو شیرین‌تره! تو فقط ترش و تلخی! 🍦",
    "تو مثل یه قهوه‌ای هستی که شکر نداره! فقط تلخ و بدمزه‌ای! ☕",
    
    // Animal Kingdom Roasts
    "تو مثل یه گربه‌ای هستی که موش نمی‌گیره! فقط می‌خوابی! 🐱",
    "حتی یه سگ هم از تو وفادارتره! تو فقط خیانت‌کاری! 🐕",
    "تو مثل یه پرنده‌ای هستی که نمی‌تونه پرواز کنه! فقط روی زمین راه می‌ری! 🐦",
    "حتی یه ماهی هم از تو بهتر شنا می‌کنه! تو فقط غرق می‌شی! 🐠",
    "تو مثل یه فیل هستی که یادش رفته چطور راه بره! فقط می‌ایستی! 🐘",
    
    // Technology Roasts
    "تو مثل یه کامپیوتری هستی که ویندوز ۹۵ داره! خیلی قدیمی و کندی! 💻",
    "حتی یه ماشین حساب هم از تو بهتر محاسبه می‌کنه! تو فقط اشتباه می‌کنی! 🧮",
    "تو مثل یه گوشی هستی که باتری‌ش همیشه خالیه! هیچ وقت کار نمی‌کنی! 📱",
    "حتی یه رادیو هم از تو بهتر صدا می‌ده! تو فقط نویز می‌کنی! 📻",
    "تو مثل یه تلویزیونی هستی که فقط یک کانال داره! خیلی محدودی! 📺",
    
    // Sports & Fitness Roasts
    "تو مثل یه فوتبالیستی هستی که تو دروازه خودش گل می‌زنه! فقط اشتباه می‌کنی! ⚽",
    "حتی یه وزنه‌بردار هم از تو قوی‌تره! تو فقط ضعیف و ناتوانی! 🏋️‍♂️",
    "تو مثل یه شناگری هستی که تو خشکی شنا می‌کنه! فقط احمقی! 🏊‍♂️",
    "حتی یه دونده هم از تو سریع‌تره! تو فقط راه می‌ری! 🏃‍♂️",
    "تو مثل یه بوکسوری هستی که با خودش می‌جنگه! فقط خودت رو می‌زنی! 🥊",
    
    // Music & Art Roasts
    "تو مثل یه خواننده‌ای هستی که نت‌ها رو فراموش کرده! فقط صدا می‌کنی! 🎤",
    "حتی یه پیانو هم از تو بهتر موسیقی می‌زنه! تو فقط سر و صدا می‌کنی! 🎹",
    "تو مثل یه نقاشی هستی که رنگ‌هاش محو شدن! فقط خاکستری و کدری! 🎨",
    "حتی یه مجسمه هم از تو بهتر می‌ایسته! تو فقط می‌خوابی! 🗿",
    "تو مثل یه رقاصی هستی که پاهاش قفل شدن! فقط می‌لرزی! 💃",
    
    // Weather & Nature Roasts
    "تو مثل یه روز بارونی هستی که خورشید نمی‌تابه! فقط غمگین و تاریکی! ☔",
    "حتی یه طوفان هم از تو قوی‌تره! تو فقط باد می‌کنی! 🌪️",
    "تو مثل یه برفی هستی که آب شده! فقط لجن و کثیفی! ❄️",
    "حتی یه آفتاب هم از تو گرم‌تره! تو فقط سرد و بی‌روحی! ☀️",
    "تو مثل یه ابری هستی که بارون نمی‌باره! فقط آسمون رو تیره می‌کنی! ☁️",
    
    // Space & Science Roasts
    "تو مثل یه موشکی هستی که نمی‌تونه از زمین بلند بشه! فقط روی زمین می‌مونی! 🚀",
    "حتی یه ماهواره هم از تو بهتر کار می‌کنه! تو فقط دور خودت می‌چرخی! 🛰️",
    "تو مثل یه فضانوردی هستی که لباسش پاره شده! فقط در فضا معلقی! 👨‍🚀",
    "حتی یه تلسکوپ هم از تو بهتر می‌بینه! تو فقط کوری! 🔭",
    "تو مثل یه سیاره‌ای هستی که جاذبه نداره! فقط شناوری! 🪐",
    
    // Transportation Roasts
    "تو مثل یه ماشینی هستی که بنزین نداره! فقط می‌ایستی! 🚗",
    "حتی یه دوچرخه هم از تو بهتر کار می‌کنه! تو فقط می‌لرزی! 🚲",
    "تو مثل یه قطاری هستی که ریل نداره! فقط منحرف می‌شی! 🚂",
    "حتی یه هواپیما هم از تو بهتر پرواز می‌کنه! تو فقط سقوط می‌کنی! ✈️",
    "تو مثل یه کشتی هستی که بادبان نداره! فقط در دریا معلقی! ⛵",
    
    // Gaming & Entertainment Roasts
    "تو مثل یه گیمری هستی که کنترلر نداره! فقط می‌نشینی و نگاه می‌کنی! 🎮",
    "حتی یه کارت بازی هم از تو بهتر کار می‌کنه! تو فقط می‌بازی! 🃏",
    "تو مثل یه پازلی هستی که تکه‌هاش گم شدن! فقط ناقص و ناتمامی! 🧩",
    "حتی یه مونوپولی هم از تو بهتر بازی می‌کنه! تو فقط می‌بازی! 🎲",
    "تو مثل یه روبیک هستی که رنگ‌هاش قاطی شدن! فقط گیج و سردرگمی! 🧊",
    
    // Fashion & Style Roasts
    "تو مثل یه مدلی هستی که لباسش پاره شده! فقط شرمنده و خجالت‌زده‌ای! 👗",
    "حتی یه کفش هم از تو بهتر راه می‌ره! تو فقط می‌لنگانی! 👟",
    "تو مثل یه کلاهی هستی که سوراخ داره! فقط باد از سرت رد می‌شه! 🎩",
    "حتی یه عینک هم از تو بهتر می‌بینه! تو فقط کوری! 👓",
    "تو مثل یه ساعت مچی هستی که باتری‌ش تموم شده! فقط می‌ایستی! ⌚",
    
    // Food Delivery & Service Roasts
    "تو مثل یه پیتزا دلیوری هستی که پیتزا رو فراموش کرده! فقط جعبه خالی آوردی! 🍕",
    "حتی یه تاکسی هم از تو بهتر مسافر می‌بره! تو فقط می‌ایستی! 🚕",
    "تو مثل یه رستورانی هستی که غذا نداره! فقط میز و صندلی داری! 🍽️",
    "حتی یه کافه هم از تو بهتر قهوه می‌ده! تو فقط آب می‌دهی! ☕",
    "تو مثل یه سوپرمارکتی هستی که کالا نداره! فقط قفسه‌های خالی داری! 🛒",
    
    // Social Media & Internet Roasts
    "تو مثل یه پستی هستی که هیچ لایکی نداره! فقط خودت لایک خودتی! 👍",
    "حتی یه کامنت هم از تو بهتر نظر می‌ده! تو فقط اسپم می‌کنی! 💬",
    "تو مثل یه استوری هستی که ۲۴ ساعت تموم شده! فقط محو می‌شی! 📱",
    "حتی یه هشتگ هم از تو بهتر ترند می‌شه! تو فقط فراموش می‌شی! #",
    "تو مثل یه فیلتری هستی که صورت رو زشت می‌کنه! فقط بدتر می‌کنی! 📸",
    
    // Final Epic Roasts
    "تو مثل یه کتابی هستی که صفحه‌هاش سفیدن! فقط جلد داری! 📚",
    "حتی یه مدادی هم از تو بهتر می‌نویسه! تو فقط خط می‌کشی! ✏️",
    "تو مثل یه پاک‌کنی هستی که خودش پاک شده! فقط ناپدید می‌شی! 🧽",
    "حتی یه چسب هم از تو بهتر می‌چسبه! تو فقط می‌لغزی! 🧴",
    "تو مثل یه قیچی هستی که تیغه‌هاش کند شدن! فقط می‌بری ولی نمی‌بری! ✂️",
    
    // Ultimate Roast
    "تو مثل یه آینه‌ای هستی که تصویر رو برعکس نشون می‌ده! فقط اشتباه می‌کنی! 🪞",
    "حتی یه سایه هم از تو بهتر می‌ایسته! تو فقط محو می‌شی! 👤",
    "تو مثل یه اکوی هستی که صدا رو برمی‌گردونه! فقط تکرار می‌کنی! 🗣️",
    "حتی یه انعکاس هم از تو بهتر کار می‌کنه! تو فقط کپی می‌کنی! 💫",
    "تو مثل یه رویای هستی که بیدار می‌شی! فقط فراموش می‌کنی! 💭"
  ];

  private getRandomInsult(): string {
    return this.insultMessages[Math.floor(Math.random() * this.insultMessages.length)];
  }

  private fakeUsers: FakeUser[] = [
    {
      id: '1',
      firstName: 'علی',
      lastName: 'احمدی',
      username: 'ali_ahmadi',
      reputationScore: 1250,
      totalCharityPaid: 500000,
      goalsCompleted: 8,
      goalsFailed: 2,
    },
    {
      id: '2',
      firstName: 'فاطمه',
      lastName: 'محمدی',
      username: 'fateme_mohammadi',
      reputationScore: 2100,
      totalCharityPaid: 0,
      goalsCompleted: 15,
      goalsFailed: 0,
    },
    {
      id: '3',
      firstName: 'حسن',
      lastName: 'رضایی',
      username: 'hasan_rezaei',
      reputationScore: 850,
      totalCharityPaid: 750000,
      goalsCompleted: 5,
      goalsFailed: 3,
    },
    {
      id: '4',
      firstName: 'زهرا',
      lastName: 'کریمی',
      username: 'zahra_karimi',
      reputationScore: 1800,
      totalCharityPaid: 200000,
      goalsCompleted: 12,
      goalsFailed: 1,
    },
    {
      id: '5',
      firstName: 'محمد',
      lastName: 'حسینی',
      username: 'mohammad_hosseini',
      reputationScore: 950,
      totalCharityPaid: 300000,
      goalsCompleted: 6,
      goalsFailed: 2,
    },
    {
      id: '6',
      firstName: 'نرگس',
      lastName: 'نوری',
      username: 'narges_nouri',
      reputationScore: 1650,
      totalCharityPaid: 0,
      goalsCompleted: 11,
      goalsFailed: 0,
    },
    {
      id: '7',
      firstName: 'رضا',
      lastName: 'موسوی',
      username: 'reza_mousavi',
      reputationScore: 720,
      totalCharityPaid: 400000,
      goalsCompleted: 4,
      goalsFailed: 4,
    },
    {
      id: '8',
      firstName: 'سارا',
      lastName: 'صادقی',
      username: 'sara_sadeghi',
      reputationScore: 1950,
      totalCharityPaid: 100000,
      goalsCompleted: 13,
      goalsFailed: 1,
    },
  ];

  private fakeGoals: FakeGoal[] = [
    // Today's completed goals
    {
      id: '1',
      userId: '2',
      title: 'خواندن 50 صفحه کتاب',
      description: 'خواندن کتاب "قدرت عادت" - 50 صفحه',
      status: GoalStatus.COMPLETED,
      accountabilityType: AccountabilityType.REPUTATION,
      reputationImpact: 50,
      completedAt: new Date(),
      user: this.fakeUsers[1],
    },
    {
      id: '2',
      userId: '4',
      title: 'تمرین ورزشی 30 دقیقه',
      description: 'تمرین یوگا و مدیتیشن',
      status: GoalStatus.COMPLETED,
      accountabilityType: AccountabilityType.CHARITY,
      charityAmount: 100000,
      completedAt: new Date(),
      user: this.fakeUsers[3],
    },
    {
      id: '3',
      userId: '6',
      title: 'یادگیری 10 کلمه انگلیسی',
      description: 'یادگیری کلمات جدید و تمرین تلفظ',
      status: GoalStatus.COMPLETED,
      accountabilityType: AccountabilityType.REPUTATION,
      reputationImpact: 30,
      completedAt: new Date(),
      user: this.fakeUsers[5],
    },
    {
      id: '4',
      userId: '8',
      title: 'نوشتن 500 کلمه مقاله',
      description: 'نوشتن مقاله درباره هوش مصنوعی',
      status: GoalStatus.COMPLETED,
      accountabilityType: AccountabilityType.CHARITY,
      charityAmount: 200000,
      completedAt: new Date(),
      user: this.fakeUsers[7],
    },
    // Today's failed goals
    {
      id: '5',
      userId: '1',
      title: 'تمیز کردن اتاق',
      description: 'تمیز کردن کامل اتاق و مرتب کردن وسایل',
      status: GoalStatus.FAILED,
      accountabilityType: AccountabilityType.CHARITY,
      charityAmount: 150000,
      failedAt: new Date(),
      user: this.fakeUsers[0],
      insultMessage: this.insultMessages[Math.floor(Math.random() * this.insultMessages.length)],
    },
    {
      id: '6',
      userId: '3',
      title: 'آماده کردن پروژه',
      description: 'تکمیل پروژه دانشگاهی تا ساعت 18',
      status: GoalStatus.FAILED,
      accountabilityType: AccountabilityType.REPUTATION,
      reputationImpact: -25,
      failedAt: new Date(),
      user: this.fakeUsers[2],
      insultMessage: this.insultMessages[Math.floor(Math.random() * this.insultMessages.length)],
    },
    {
      id: '7',
      userId: '5',
      title: 'خرید مواد غذایی',
      description: 'خرید مواد غذایی هفته از سوپرمارکت',
      status: GoalStatus.FAILED,
      accountabilityType: AccountabilityType.CHARITY,
      charityAmount: 100000,
      failedAt: new Date(),
      user: this.fakeUsers[4],
      insultMessage: this.insultMessages[Math.floor(Math.random() * this.insultMessages.length)],
    },
    {
      id: '8',
      userId: '7',
      title: 'تماس با خانواده',
      description: 'تماس تلفنی با والدین و خواهر',
      status: GoalStatus.FAILED,
      accountabilityType: AccountabilityType.REPUTATION,
      reputationImpact: -20,
      failedAt: new Date(),
      user: this.fakeUsers[6],
      insultMessage: this.insultMessages[Math.floor(Math.random() * this.insultMessages.length)],
    },
  ];

  getTodaysResults() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const todaysGoals = this.fakeGoals.filter(goal => {
      const goalDate = goal.completedAt || goal.failedAt;
      if (!goalDate) return false;
      
      const goalDateOnly = new Date(goalDate);
      goalDateOnly.setHours(0, 0, 0, 0);
      
      return goalDateOnly.getTime() === today.getTime();
    });

    const completed = todaysGoals.filter(goal => goal.status === GoalStatus.COMPLETED);
    const failed = todaysGoals.filter(goal => goal.status === GoalStatus.FAILED);

    return {
      completed,
      failed,
      totalCompleted: completed.length,
      totalFailed: failed.length,
      totalUsers: this.fakeUsers.length,
    };
  }

  getLeaderboard() {
    return this.fakeUsers
      .sort((a, b) => b.reputationScore - a.reputationScore)
      .slice(0, 10);
  }

  getRecentActivity() {
    return this.fakeGoals
      .sort((a, b) => {
        const dateA = a.completedAt || a.failedAt || new Date(0);
        const dateB = b.completedAt || b.failedAt || new Date(0);
        return dateB.getTime() - dateA.getTime();
      })
      .slice(0, 20);
  }

  getAllUsers() {
    return this.fakeUsers;
  }

  getAllGoals() {
    return this.fakeGoals;
  }
}
