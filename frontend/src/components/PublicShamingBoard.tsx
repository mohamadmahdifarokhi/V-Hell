import React from 'react';
import { motion } from 'framer-motion';
import { 
  TrophyIcon, 
  XCircleIcon, 
  FireIcon, 
  ExclamationTriangleIcon,
  HeartIcon,
  UserIcon
} from '@heroicons/react/24/outline';

interface User {
  id: string;
  firstName: string;
  lastName: string;
  username: string;
  reputationScore: number;
  totalCharityPaid: number;
  goalsCompleted: number;
  goalsFailed: number;
}

interface PublicShamingBoardProps {
  topUsers: User[];
  worstUsers: User[];
}

const PublicShamingBoard: React.FC<PublicShamingBoardProps> = ({ topUsers, worstUsers }) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fa-IR').format(amount) + ' تومان';
  };

  const getShameMessage = (user: User) => {
    const messages = [
      `${user.firstName} ${user.lastName} فقط ${user.goalsCompleted} تا از ${user.goalsCompleted + user.goalsFailed} تا هدفش رو تکمیل کرده! چه آدم بی‌اراده‌ای! 🤡`,
      `${user.firstName} ${user.lastName} ${user.goalsFailed} بار شکست خورده! واقعاً آدم ضعیفی هستی! 💀`,
      `${user.firstName} ${user.lastName} ${formatCurrency(user.totalCharityPaid)} پولش رو به خیریه داده چون نمی‌تونسته اهدافش رو تکمیل کنه! 🗑️`,
      `${user.firstName} ${user.lastName} امتیازش فقط ${user.reputationScore} هست! هیچ کس بهش اعتماد نداره! 😂`,
      `${user.firstName} ${user.lastName} یه آدم تنبل و بی‌مسئولیتیه! هیچ وقت موفق نمی‌شه! 🪑`,
      `${user.firstName} ${user.lastName} مثل یه کاراکتر از فیلم‌های ترسناکه! فقط ترسناک نیستی، خیلی خسته‌کننده‌ای! 🎬💀`,
      `${user.firstName} ${user.lastName} حتی در فیلم 'مرد آهنی' هم نمی‌تونستی یه آهن‌ربا رو بلند کنی! 🤖`,
      `${user.firstName} ${user.lastName} مثل یه سوپرمنی که قدرت‌هاش رو گم کرده! فقط کلاه قرمزی رو داری! 🦸‍♂️`,
      `${user.firstName} ${user.lastName} حتی 'بتمن' هم نمی‌تونست تو رو نجات بده! چون تو خودت یه جاکر هستی! 🦇`,
      `${user.firstName} ${user.lastName} مثل یه 'ترمیناتور'ی که باتری‌ش تموم شده! فقط می‌تونی بگی 'I'll be back' ولی برنمی‌گردی! 🤖`,
      `${user.firstName} ${user.lastName} مثل یه کمدین هستی که هیچ کس بهش نمی‌خنده! حتی خودت هم نمی‌خندی! 😂`,
      `${user.firstName} ${user.lastName} حتی 'چارلی چاپلین' هم نمی‌تونست تو رو خنده‌دار کنه! تو خیلی غمگین‌تری! 🎭`,
      `${user.firstName} ${user.lastName} مثل یه استندآپ کمدینی هستی که روی صحنه می‌ری و همه می‌رن! 🎤`,
      `${user.firstName} ${user.lastName} مثل یه میم هستی که هیچ کس نمی‌فهمه! فقط عجیب و غریبه! 🤔`,
      `${user.firstName} ${user.lastName} حتی 'دوج کوین' هم از تو باارزش‌تره! تو فقط یه توکن بی‌ارزشی! 🪙`,
      `${user.firstName} ${user.lastName} مثل یه اینفلوئنسری هستی که هیچ فالووری نداره! فقط خودت فالوور خودتی! 📱`,
      `${user.firstName} ${user.lastName} مثل یه پیتزایی هستی که پنیرش سوخته! فقط بدبو و بدمزه‌ای! 🍕`,
      `${user.firstName} ${user.lastName} حتی یه ساندویچ هم از تو بهتره! حداقل ساندویچ سیر می‌کنه! 🥪`,
      `${user.firstName} ${user.lastName} مثل یه کیک تولدی هستی که شمع‌هاش خاموش شدن! فقط غمگین و تاریکی! 🎂`,
      `${user.firstName} ${user.lastName} مثل یه گربه‌ای هستی که موش نمی‌گیره! فقط می‌خوابی! 🐱`,
      `${user.firstName} ${user.lastName} حتی یه سگ هم از تو وفادارتره! تو فقط خیانت‌کاری! 🐕`,
      `${user.firstName} ${user.lastName} مثل یه پرنده‌ای هستی که نمی‌تونه پرواز کنه! فقط روی زمین راه می‌ری! 🐦`,
      `${user.firstName} ${user.lastName} مثل یه کامپیوتری هستی که ویندوز ۹۵ داره! خیلی قدیمی و کندی! 💻`,
      `${user.firstName} ${user.lastName} حتی یه ماشین حساب هم از تو بهتر محاسبه می‌کنه! تو فقط اشتباه می‌کنی! 🧮`,
      `${user.firstName} ${user.lastName} مثل یه گوشی هستی که باتری‌ش همیشه خالیه! هیچ وقت کار نمی‌کنی! 📱`,
      `${user.firstName} ${user.lastName} مثل یه فوتبالیستی هستی که تو دروازه خودش گل می‌زنه! فقط اشتباه می‌کنی! ⚽`,
      `${user.firstName} ${user.lastName} حتی یه وزنه‌بردار هم از تو قوی‌تره! تو فقط ضعیف و ناتوانی! 🏋️‍♂️`,
      `${user.firstName} ${user.lastName} مثل یه شناگری هستی که تو خشکی شنا می‌کنه! فقط احمقی! 🏊‍♂️`,
      `${user.firstName} ${user.lastName} مثل یه خواننده‌ای هستی که نت‌ها رو فراموش کرده! فقط صدا می‌کنی! 🎤`,
      `${user.firstName} ${user.lastName} حتی یه پیانو هم از تو بهتر موسیقی می‌زنه! تو فقط سر و صدا می‌کنی! 🎹`,
      `${user.firstName} ${user.lastName} مثل یه نقاشی هستی که رنگ‌هاش محو شدن! فقط خاکستری و کدری! 🎨`,
      `${user.firstName} ${user.lastName} مثل یه روز بارونی هستی که خورشید نمی‌تابه! فقط غمگین و تاریکی! ☔`,
      `${user.firstName} ${user.lastName} حتی یه طوفان هم از تو قوی‌تره! تو فقط باد می‌کنی! 🌪️`,
      `${user.firstName} ${user.lastName} مثل یه موشکی هستی که نمی‌تونه از زمین بلند بشه! فقط روی زمین می‌مونی! 🚀`,
      `${user.firstName} ${user.lastName} حتی یه ماهواره هم از تو بهتر کار می‌کنه! تو فقط دور خودت می‌چرخی! 🛰️`,
      `${user.firstName} ${user.lastName} مثل یه ماشینی هستی که بنزین نداره! فقط می‌ایستی! 🚗`,
      `${user.firstName} ${user.lastName} حتی یه دوچرخه هم از تو بهتر کار می‌کنه! تو فقط می‌لرزی! 🚲`,
      `${user.firstName} ${user.lastName} مثل یه گیمری هستی که کنترلر نداره! فقط می‌نشینی و نگاه می‌کنی! 🎮`,
      `${user.firstName} ${user.lastName} حتی یه کارت بازی هم از تو بهتر کار می‌کنه! تو فقط می‌بازی! 🃏`,
      `${user.firstName} ${user.lastName} مثل یه مدلی هستی که لباسش پاره شده! فقط شرمنده و خجالت‌زده‌ای! 👗`,
      `${user.firstName} ${user.lastName} حتی یه کفش هم از تو بهتر راه می‌ره! تو فقط می‌لنگانی! 👟`,
      `${user.firstName} ${user.lastName} مثل یه پیتزا دلیوری هستی که پیتزا رو فراموش کرده! فقط جعبه خالی آوردی! 🍕`,
      `${user.firstName} ${user.lastName} حتی یه تاکسی هم از تو بهتر مسافر می‌بره! تو فقط می‌ایستی! 🚕`,
      `${user.firstName} ${user.lastName} مثل یه پستی هستی که هیچ لایکی نداره! فقط خودت لایک خودتی! 👍`,
      `${user.firstName} ${user.lastName} حتی یه کامنت هم از تو بهتر نظر می‌ده! تو فقط اسپم می‌کنی! 💬`,
      `${user.firstName} ${user.lastName} مثل یه کتابی هستی که صفحه‌هاش سفیدن! فقط جلد داری! 📚`,
      `${user.firstName} ${user.lastName} حتی یه مدادی هم از تو بهتر می‌نویسه! تو فقط خط می‌کشی! ✏️`,
      `${user.firstName} ${user.lastName} مثل یه آینه‌ای هستی که تصویر رو برعکس نشون می‌ده! فقط اشتباه می‌کنی! 🪞`,
      `${user.firstName} ${user.lastName} حتی یه سایه هم از تو بهتر می‌ایسته! تو فقط محو می‌شی! 👤`,
      `${user.firstName} ${user.lastName} مثل یه اکوی هستی که صدا رو برمی‌گردونه! فقط تکرار می‌کنی! 🗣️`,
      `${user.firstName} ${user.lastName} مثل یه رویای هستی که بیدار می‌شی! فقط فراموش می‌کنی! 💭`
    ];
    return messages[Math.floor(Math.random() * messages.length)];
  };

  const getPraiseMessage = (user: User) => {
    const messages = [
      `${user.firstName} ${user.lastName} یه آدم واقعی و مسئولیت‌پذیره! ${user.goalsCompleted} تا هدفش رو تکمیل کرده!`,
      `${user.firstName} ${user.lastName} امتیازش ${user.reputationScore} هست! همه بهش احترام می‌ذارن!`,
      `${user.firstName} ${user.lastName} هیچ وقت شکست نخورده! یه آدم موفق و بااراده‌ست!`,
      `${user.firstName} ${user.lastName} یه الگوی واقعی برای همه‌ست! همه باید ازش یاد بگیرن!`,
      `${user.firstName} ${user.lastName} یه آدم شجاع و مسئولیت‌پذیره! همه بهش افتخار می‌کنن!`
    ];
    return messages[Math.floor(Math.random() * messages.length)];
  };

  return (
    <div className="py-16 bg-gradient-to-r from-red-50 to-yellow-50 dark:from-red-900/20 dark:to-yellow-900/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            نمایشگاه آدم‌ها و بازندگان! 🔥
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            ببینید چه کسانی واقعاً آدم هستن و چه کسانی فقط حرف می‌زنن! 
            بازندگان رو علنی می‌سوزونیم و آدم‌ها رو ستایش می‌کنیم! 💀
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Top Users - Heroes */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-3 mb-6">
              <TrophyIcon className="h-8 w-8 text-yellow-500" />
              <h3 className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
                آدم‌های واقعی! 👑
              </h3>
            </div>
            
            {topUsers.length > 0 ? (
              <div className="space-y-4">
                {topUsers.slice(0, 5).map((user, index) => (
                  <motion.div
                    key={user.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="card bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center">
                            <span className="text-white text-lg font-bold">
                              {user.firstName.charAt(0)}
                            </span>
                          </div>
                          <div>
                            <div className="font-bold text-gray-900 dark:text-gray-100 text-lg">
                              {user.firstName} {user.lastName}
                            </div>
                            <div className="text-sm text-gray-500 dark:text-gray-400">
                              @{user.username}
                            </div>
                          </div>
                        </div>
                        
                        <div className="bg-yellow-100 dark:bg-yellow-800/30 border border-yellow-300 dark:border-yellow-700 rounded-lg p-3 mb-3">
                          <div className="flex items-center gap-2 mb-1">
                            <TrophyIcon className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />
                            <span className="text-sm font-bold text-yellow-700 dark:text-yellow-300">
                              پیام ستایش:
                            </span>
                          </div>
                          <p className="text-sm font-medium text-yellow-800 dark:text-yellow-200 leading-relaxed">
                            {getPraiseMessage(user)}
                          </p>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div className="text-center">
                            <div className="font-bold text-green-600 dark:text-green-400">
                              {user.goalsCompleted}
                            </div>
                            <div className="text-gray-600 dark:text-gray-300">
                              موفقیت
                            </div>
                          </div>
                          <div className="text-center">
                            <div className="font-bold text-yellow-600 dark:text-yellow-400">
                              {user.reputationScore}
                            </div>
                            <div className="text-gray-600 dark:text-gray-300">
                              امتیاز
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="card text-center py-8">
                <TrophyIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 dark:text-gray-400">
                  هنوز هیچ آدم واقعی‌ای پیدا نشده! همه بازنده هستن! 💀
                </p>
              </div>
            )}
          </motion.div>

          {/* Worst Users - Shame Board */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-3 mb-6">
              <UserIcon className="h-8 w-8 text-red-500" />
              <h3 className="text-2xl font-bold text-red-600 dark:text-red-400">
                بازندگان محض! 💀
              </h3>
            </div>
            
            {worstUsers.length > 0 ? (
              <div className="space-y-4">
                {worstUsers.slice(0, 5).map((user, index) => (
                  <motion.div
                    key={user.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="card bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center">
                            <span className="text-white text-lg font-bold">
                              {user.firstName.charAt(0)}
                            </span>
                          </div>
                          <div>
                            <div className="font-bold text-gray-900 dark:text-gray-100 text-lg">
                              {user.firstName} {user.lastName}
                            </div>
                            <div className="text-sm text-gray-500 dark:text-gray-400">
                              @{user.username}
                            </div>
                          </div>
                        </div>
                        
                        <div className="bg-red-100 dark:bg-red-800/30 border border-red-300 dark:border-red-700 rounded-lg p-3 mb-3">
                          <div className="flex items-center gap-2 mb-1">
                            <FireIcon className="h-4 w-4 text-red-600 dark:text-red-400" />
                            <span className="text-sm font-bold text-red-700 dark:text-red-300">
                              پیام شرم:
                            </span>
                          </div>
                          <p className="text-sm font-medium text-red-800 dark:text-red-200 leading-relaxed">
                            {getShameMessage(user)}
                          </p>
                        </div>
                        
                        <div className="grid grid-cols-3 gap-4 text-sm">
                          <div className="text-center">
                            <div className="font-bold text-red-600 dark:text-red-400">
                              {user.goalsFailed}
                            </div>
                            <div className="text-gray-600 dark:text-gray-300">
                              شکست
                            </div>
                          </div>
                          <div className="text-center">
                            <div className="font-bold text-red-600 dark:text-red-400">
                              {user.reputationScore}
                            </div>
                            <div className="text-gray-600 dark:text-gray-300">
                              امتیاز
                            </div>
                          </div>
                          <div className="text-center">
                            <div className="font-bold text-red-600 dark:text-red-400">
                              {formatCurrency(user.totalCharityPaid)}
                            </div>
                            <div className="text-gray-600 dark:text-gray-300">
                              پول سوخته
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="card text-center py-8">
                <TrophyIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 dark:text-gray-400">
                  امروز همه آدم بودن! هیچ بازنده‌ای نبود! 🎉
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default PublicShamingBoard;
