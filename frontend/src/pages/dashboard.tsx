import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { motion } from 'framer-motion';
import { 
  PlusIcon, 
  TrophyIcon, 
  FireIcon, 
  HeartIcon,
  StarIcon,
  EyeIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon
} from '@heroicons/react/24/outline';
import ThemeToggle from '@/components/ThemeToggle';
import { Goal, GoalStatus, AccountabilityType } from '@/types';
import api from '@/utils/api';
import toast from 'react-hot-toast';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [goals, setGoals] = useState<Goal[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'my-goals' | 'public-goals' | 'reviews'>('my-goals');

  useEffect(() => {
    if (!user) {
      router.push('/auth');
      return;
    }
    fetchGoals();
  }, [user, router]);

  const fetchGoals = async () => {
    try {
      const response = await api.get('/goals/my-goals');
      setGoals(response.data);
    } catch (error) {
      console.error('Error fetching goals:', error);
      toast.error('خطا در بارگذاری اهداف');
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status: GoalStatus) => {
    switch (status) {
      case GoalStatus.ACTIVE:
        return <ClockIcon className="h-5 w-5 text-blue-500" />;
      case GoalStatus.COMPLETED:
        return <CheckCircleIcon className="h-5 w-5 text-green-500" />;
      case GoalStatus.FAILED:
        return <XCircleIcon className="h-5 w-5 text-red-500" />;
      default:
        return <ClockIcon className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusText = (status: GoalStatus) => {
    switch (status) {
      case GoalStatus.ACTIVE:
        return 'فعال';
      case GoalStatus.COMPLETED:
        return 'تکمیل شده';
      case GoalStatus.FAILED:
        return 'ناموفق';
      default:
        return 'نامشخص';
    }
  };

  const getAccountabilityTypeText = (type: AccountabilityType) => {
    switch (type) {
      case AccountabilityType.REPUTATION:
        return 'امتیاز';
      case AccountabilityType.CHARITY:
        return 'خیریه';
      default:
        return 'نامشخص';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>داشبورد - ببین چقدر آدمی! 🔥</title>
        <meta name="description" content="داشبورد کاربری V-Hell" />
      </Head>

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        {/* Header */}
        <header className="bg-white dark:bg-gray-800 shadow-sm border-b dark:border-gray-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-4">
              <div className="flex items-center gap-3">
                <FireIcon className="h-8 w-8 text-primary-600" />
                <h1 className="text-2xl font-bold text-gradient">V-Hell 🔥</h1>
              </div>
              
              <div className="flex items-center gap-4">
                <ThemeToggle />
                <div className="text-right">
                  <div className="font-medium text-gray-900 dark:text-gray-100">
                    {user?.firstName} {user?.lastName}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    امتیاز: {user?.reputationScore}
                  </div>
                </div>
                <button
                  onClick={logout}
                  className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
                >
                  خروج
                </button>
              </div>
            </div>
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="card text-center"
            >
              <TrophyIcon className="h-8 w-8 text-green-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {user?.goalsCompleted || 0}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-300">اهداف تکمیل شده</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="card text-center"
            >
              <XCircleIcon className="h-8 w-8 text-red-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {user?.goalsFailed || 0}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-300">اهداف ناموفق</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="card text-center"
            >
              <StarIcon className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {user?.reputationScore || 0}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-300">امتیاز</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="card text-center"
            >
              <HeartIcon className="h-8 w-8 text-pink-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {user?.totalCharityPaid || 0}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-300">تومان خیریه</div>
            </motion.div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 mb-8">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => router.push('/goals/create')}
              className="btn-primary inline-flex items-center gap-2"
            >
              <PlusIcon className="h-5 w-5" />
              هدف جدید
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveTab('public-goals')}
              className="btn-secondary inline-flex items-center gap-2"
            >
              <EyeIcon className="h-5 w-5" />
              اهداف عمومی
            </motion.button>
          </div>

          {/* Tabs */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border dark:border-gray-700">
            <div className="border-b border-gray-200 dark:border-gray-700">
              <nav className="flex space-x-8 px-6">
                <button
                  onClick={() => setActiveTab('my-goals')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === 'my-goals'
                      ? 'border-primary-500 text-primary-600'
                      : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
                  }`}
                >
                  اهداف من
                </button>
                <button
                  onClick={() => setActiveTab('public-goals')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === 'public-goals'
                      ? 'border-primary-500 text-primary-600'
                      : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
                  }`}
                >
                  اهداف عمومی
                </button>
                <button
                  onClick={() => setActiveTab('reviews')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === 'reviews'
                      ? 'border-primary-500 text-primary-600'
                      : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
                  }`}
                >
                  بررسی‌ها
                </button>
              </nav>
            </div>

            <div className="p-6">
              {activeTab === 'my-goals' && (
                <div className="space-y-4">
                  {goals.length === 0 ? (
                    <div className="text-center py-12">
                      <TrophyIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-gray-900 mb-2">
                        هنوز هدفی تعریف نکرده‌اید
                      </h3>
                      <p className="text-gray-600 mb-4">
                        اولین هدف خود را تعریف کنید و در مسیر موفقیت قدم بگذارید
                      </p>
                      <button
                        onClick={() => router.push('/goals/create')}
                        className="btn-primary"
                      >
                        تعریف هدف جدید
                      </button>
                    </div>
                  ) : (
                    goals.map((goal) => (
                      <motion.div
                        key={goal.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              {getStatusIcon(goal.status)}
                              <h3 className="text-lg font-semibold text-gray-900">
                                {goal.title}
                              </h3>
                              <span className={`px-2 py-1 text-xs rounded-full ${
                                goal.status === GoalStatus.ACTIVE
                                  ? 'bg-blue-100 text-blue-800'
                                  : goal.status === GoalStatus.COMPLETED
                                  ? 'bg-green-100 text-green-800'
                                  : 'bg-red-100 text-red-800'
                              }`}>
                                {getStatusText(goal.status)}
                              </span>
                            </div>
                            
                            {goal.description && (
                              <p className="text-gray-600 mb-3">{goal.description}</p>
                            )}
                            
                            <div className="flex items-center gap-4 text-sm text-gray-500">
                              <span>نوع: {getAccountabilityTypeText(goal.accountabilityType)}</span>
                              {goal.charityAmount && (
                                <span>مبلغ: {goal.charityAmount.toLocaleString('fa-IR')} تومان</span>
                              )}
                              <span>تاریخ پایان: {new Date(goal.endDate).toLocaleDateString('fa-IR')}</span>
                            </div>
                          </div>
                          
                          <div className="flex gap-2">
                            <button className="text-primary-600 hover:text-primary-800 text-sm">
                              مشاهده
                            </button>
                            {goal.status === GoalStatus.ACTIVE && (
                              <button className="text-green-600 hover:text-green-800 text-sm">
                                تکمیل
                              </button>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    ))
                  )}
                </div>
              )}

              {activeTab === 'public-goals' && (
                <div className="text-center py-12">
                  <EyeIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    اهداف عمومی
                  </h3>
                  <p className="text-gray-600">
                    این بخش به زودی اضافه خواهد شد
                  </p>
                </div>
              )}

              {activeTab === 'reviews' && (
                <div className="text-center py-12">
                  <StarIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    بررسی‌ها
                  </h3>
                  <p className="text-gray-600">
                    این بخش به زودی اضافه خواهد شد
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
