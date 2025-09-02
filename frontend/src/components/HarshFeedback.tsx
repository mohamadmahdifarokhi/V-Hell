import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  XCircleIcon, 
  ExclamationTriangleIcon, 
  FireIcon,
  SkullIcon,
  BoltIcon
} from '@heroicons/react/24/outline';

interface HarshFeedbackProps {
  failedGoals: any[];
  onDismiss: (goalId: string) => void;
}

const HarshFeedback: React.FC<HarshFeedbackProps> = ({ failedGoals, onDismiss }) => {
  const [currentInsult, setCurrentInsult] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const harshMessages = [
    "تو یک بازنده مطلق هستی! حتی نمی‌تونی یه کار ساده رو انجام بدی!",
    "چه آدم بی‌اراده‌ای! تو فقط حرف می‌زنی و هیچ کاری نمی‌کنی!",
    "تو یه آدم تنبل و بی‌مسئولیتی! هیچ کس بهت اعتماد نداره!",
    "چه آدم ضعیف و ناتوانی! حتی نمی‌تونی به قولت عمل کنی!",
    "تو یه آدم بی‌عرضه و بی‌استعدادی! فقط وقت مردم رو تلف می‌کنی!",
    "چه آدم بی‌اراده و بی‌مسئولیتی! تو هیچ وقت موفق نمی‌شی!",
    "تو یه آدم تنبل و بی‌اراده‌ای! حتی نمی‌تونی یه کار کوچیک رو انجام بدی!",
    "چه آدم ضعیف و ناتوانی! تو فقط حرف می‌زنی و هیچ کاری نمی‌کنی!",
    "تو یه آدم بی‌عرضه و بی‌استعدادی! هیچ کس بهت احترام نمی‌ذاره!",
    "چه آدم بی‌اراده و بی‌مسئولیتی! تو هیچ وقت به جایی نمی‌رسی!"
  ];

  const failureTitles = [
    "شکست مطلق!",
    "بازنده محض!",
    "ناتوانی کامل!",
    "بی‌ارادگی مطلق!",
    "تنبلی محض!",
    "بی‌مسئولیتی کامل!",
    "ضعف مطلق!",
    "ناتوانی محض!",
    "بی‌عرضگی کامل!",
    "شکست محض!"
  ];

  useEffect(() => {
    if (failedGoals.length > 0) {
      setIsVisible(true);
      const interval = setInterval(() => {
        setCurrentInsult((prev) => (prev + 1) % harshMessages.length);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [failedGoals.length]);

  if (!isVisible || failedGoals.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -50 }}
      className="fixed top-4 left-4 right-4 z-40 max-w-2xl mx-auto"
    >
      <div className="bg-red-900 dark:bg-red-800 border-2 border-red-600 rounded-xl p-6 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
              className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center"
            >
              <SkullIcon className="h-6 w-6 text-white" />
            </motion.div>
            <div>
              <h3 className="text-lg font-bold text-red-100">
                {failureTitles[currentInsult]}
              </h3>
              <p className="text-red-200 text-sm">
                {failedGoals.length} هدف شکست خورده
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsVisible(false)}
            className="text-red-300 hover:text-red-100 transition-colors"
          >
            <XCircleIcon className="h-6 w-6" />
          </button>
        </div>

        {/* Harsh Message */}
        <motion.div
          key={currentInsult}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          transition={{ duration: 0.3 }}
          className="bg-red-800/50 border border-red-600 rounded-lg p-4 mb-4"
        >
          <div className="flex items-center gap-2 mb-2">
            <FireIcon className="h-5 w-5 text-red-400" />
            <span className="text-red-200 font-bold text-sm">
              پیام جهنم:
            </span>
          </div>
          <p className="text-red-100 font-medium leading-relaxed">
            {harshMessages[currentInsult]}
          </p>
        </motion.div>

        {/* Failed Goals List */}
        <div className="space-y-2 max-h-32 overflow-y-auto">
          {failedGoals.slice(0, 3).map((goal, index) => (
            <motion.div
              key={goal.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center justify-between bg-red-800/30 rounded-lg p-3"
            >
              <div className="flex items-center gap-3">
                <BoltIcon className="h-4 w-4 text-red-400" />
                <div>
                  <p className="text-red-100 font-medium text-sm">
                    {goal.title}
                  </p>
                  <p className="text-red-200 text-xs">
                    {goal.accountabilityType === 'CHARITY' 
                      ? `پرداخت ${new Intl.NumberFormat('fa-IR').format(goal.charityAmount || 0)} تومان`
                      : `${goal.reputationImpact || 0} امتیاز منفی`
                    }
                  </p>
                </div>
              </div>
              <button
                onClick={() => onDismiss(goal.id)}
                className="text-red-300 hover:text-red-100 text-xs"
              >
                حذف
              </button>
            </motion.div>
          ))}
          {failedGoals.length > 3 && (
            <p className="text-red-200 text-xs text-center">
              و {failedGoals.length - 3} هدف شکست خورده دیگر...
            </p>
          )}
        </div>

        {/* Action Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setIsVisible(false)}
          className="w-full mt-4 bg-red-600 hover:bg-red-500 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-200"
        >
          متوجه شدم (بازنده!)
        </motion.button>
      </div>
    </motion.div>
  );
};

export default HarshFeedback;
