import React from 'react';
import { motion } from 'framer-motion';
import { 
  CheckCircleIcon, 
  XCircleIcon, 
  HeartIcon, 
  StarIcon,
  FireIcon,
  TrophyIcon
} from '@heroicons/react/24/outline';

interface FakeUser {
  id: string;
  firstName: string;
  lastName: string;
  username: string;
  reputationScore: number;
  totalCharityPaid: number;
  goalsCompleted: number;
  goalsFailed: number;
}

interface FakeGoal {
  id: string;
  userId: string;
  title: string;
  description: string;
  status: 'COMPLETED' | 'FAILED';
  accountabilityType: 'REPUTATION' | 'CHARITY';
  charityAmount?: number;
  reputationImpact?: number;
  completedAt?: Date;
  failedAt?: Date;
  user: FakeUser;
  insultMessage?: string;
}

interface TodaysResultsProps {
  completed: FakeGoal[];
  failed: FakeGoal[];
  totalCompleted: number;
  totalFailed: number;
  totalUsers: number;
}

const TodaysResults: React.FC<TodaysResultsProps> = ({
  completed,
  failed,
  totalCompleted,
  totalFailed,
  totalUsers,
}) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fa-IR').format(amount) + ' تومان';
  };

  const getAccountabilityIcon = (type: string) => {
    return type === 'CHARITY' ? (
      <HeartIcon className="h-4 w-4 text-pink-500" />
    ) : (
      <StarIcon className="h-4 w-4 text-yellow-500" />
    );
  };

  const getAccountabilityText = (goal: FakeGoal) => {
    if (goal.accountabilityType === 'CHARITY') {
      return `تعهد خیریه: ${formatCurrency(goal.charityAmount || 0)}`;
    } else {
      return `تأثیر امتیاز: ${goal.reputationImpact || 0}`;
    }
  };

  return (
    <div className="py-16 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            نمایشگاه بازندگان امروز! 🔥
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            ببینید چه کسانی امروز آدم بودن و چه کسانی فقط حرف زدن! 
            بازندگان رو می‌سوزونیم و موفق‌ها رو ستایش می‌کنیم! 💀
          </p>
        </motion.div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="card text-center bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800"
          >
            <CheckCircleIcon className="h-12 w-12 text-green-500 mx-auto mb-4" />
            <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">
              {totalCompleted}
            </div>
            <div className="text-green-700 dark:text-green-300 font-medium">
              آدم‌های واقعی! 👑
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="card text-center bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800"
          >
            <XCircleIcon className="h-12 w-12 text-red-500 mx-auto mb-4" />
            <div className="text-3xl font-bold text-red-600 dark:text-red-400 mb-2">
              {totalFailed}
            </div>
            <div className="text-red-700 dark:text-red-300 font-medium">
              بازندگان محض! 💀
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="card text-center bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800"
          >
            <FireIcon className="h-12 w-12 text-blue-500 mx-auto mb-4" />
            <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">
              {totalUsers}
            </div>
            <div className="text-blue-700 dark:text-blue-300 font-medium">
              آدم‌های شجاع! 🔥
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Completed Goals */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-3 mb-6">
              <CheckCircleIcon className="h-8 w-8 text-green-500" />
              <h3 className="text-2xl font-bold text-green-600 dark:text-green-400">
                آدم‌های واقعی! 👑
              </h3>
            </div>
            
            {completed && completed.length > 0 ? (
              <div className="space-y-4">
                {completed.map((goal, index) => (
                  <motion.div
                    key={goal.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="card bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                            <span className="text-white text-sm font-bold">
                              {goal.user.firstName.charAt(0)}
                            </span>
                          </div>
                          <div>
                            <div className="font-medium text-gray-900 dark:text-gray-100">
                              {goal.user.firstName} {goal.user.lastName}
                            </div>
                            <div className="text-sm text-gray-500 dark:text-gray-400">
                              @{goal.user.username}
                            </div>
                          </div>
                        </div>
                        <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">
                          {goal.title}
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                          {goal.description}
                        </p>
                        <div className="flex items-center gap-2 text-sm">
                          {getAccountabilityIcon(goal.accountabilityType)}
                          <span className="text-gray-600 dark:text-gray-300">
                            {getAccountabilityText(goal)}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-green-600 dark:text-green-400 font-medium">
                          +{goal.reputationImpact || 0} امتیاز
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
                  امروز هیچ آدم واقعی‌ای نبوده! همه بازنده بودن! 💀
                </p>
              </div>
            )}
          </motion.div>

          {/* Failed Goals */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-3 mb-6">
              <XCircleIcon className="h-8 w-8 text-red-500" />
              <h3 className="text-2xl font-bold text-red-600 dark:text-red-400">
                بازندگان امروز
              </h3>
            </div>
            
            {failed && failed.length > 0 ? (
              <div className="space-y-4">
                {failed.map((goal, index) => (
                  <motion.div
                    key={goal.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="card bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
                            <span className="text-white text-sm font-bold">
                              {goal.user.firstName.charAt(0)}
                            </span>
                          </div>
                          <div>
                            <div className="font-medium text-gray-900 dark:text-gray-100">
                              {goal.user.firstName} {goal.user.lastName}
                            </div>
                            <div className="text-sm text-gray-500 dark:text-gray-400">
                              @{goal.user.username}
                            </div>
                          </div>
                        </div>
                        <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">
                          {goal.title}
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                          {goal.description}
                        </p>
                        
                        {/* Harsh Insult Message */}
                        {goal.insultMessage && (
                          <div className="bg-red-100 dark:bg-red-800/30 border border-red-300 dark:border-red-700 rounded-lg p-3 mb-3">
                            <div className="flex items-center gap-2 mb-1">
                              <XCircleIcon className="h-4 w-4 text-red-600 dark:text-red-400" />
                              <span className="text-sm font-bold text-red-700 dark:text-red-300">
                                پیام جهنم:
                              </span>
                            </div>
                            <p className="text-sm font-medium text-red-800 dark:text-red-200 leading-relaxed">
                              {goal.insultMessage}
                            </p>
                          </div>
                        )}
                        
                        <div className="flex items-center gap-2 text-sm">
                          {getAccountabilityIcon(goal.accountabilityType)}
                          <span className="text-gray-600 dark:text-gray-300">
                            {getAccountabilityText(goal)}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-red-600 dark:text-red-400 font-medium">
                          {goal.reputationImpact && goal.reputationImpact < 0 
                            ? `${goal.reputationImpact} امتیاز` 
                            : goal.charityAmount 
                              ? `پرداخت ${formatCurrency(goal.charityAmount)}`
                              : 'شکست'
                          }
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

export default TodaysResults;

