import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { motion } from 'framer-motion';
import { 
  FireIcon, 
  TrophyIcon, 
  HeartIcon, 
  StarIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';
import ThemeToggle from '@/components/ThemeToggle';
import TodaysResults from '@/components/TodaysResults';
import PublicShamingBoard from '@/components/PublicShamingBoard';

export default function Home() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalGoals: 0,
    totalCompleted: 0,
  });
  const [todaysResults, setTodaysResults] = useState({
    completed: [],
    failed: [],
    totalCompleted: 0,
    totalFailed: 0,
    totalUsers: 0,
  });
  const [leaderboardData, setLeaderboardData] = useState({
    topUsers: [],
    worstUsers: [],
  });

  useEffect(() => {
    // Fetch public stats
    // This would be implemented with actual API calls
    setStats({
      totalUsers: 1250,
      totalGoals: 3400,
      totalCompleted: 2100,
    });

    // Fetch today's results
    fetchTodaysResults();
    fetchLeaderboardData();
  }, []);

  const fetchTodaysResults = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/fake-data/todays-results');
      if (response.ok) {
        const data = await response.json();
        setTodaysResults(data);
      } else {
        console.error('Failed to fetch today\'s results:', response.status);
        // Keep default empty state
      }
    } catch (error) {
      console.error('Error fetching today\'s results:', error);
      // Keep default empty state
    }
  };

  const fetchLeaderboardData = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/fake-data/leaderboard');
      if (response.ok) {
        const data = await response.json();
        // Split into top and worst users
        const sortedUsers = data.sort((a: any, b: any) => b.reputationScore - a.reputationScore);
        setLeaderboardData({
          topUsers: sortedUsers.slice(0, 5),
          worstUsers: sortedUsers.slice(-5).reverse(),
        });
      } else {
        console.error('Failed to fetch leaderboard data:', response.status);
      }
    } catch (error) {
      console.error('Error fetching leaderboard data:', error);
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
        <title>V-Hell - جایی که بازندگان رو می‌سوزونیم! 🔥</title>
        <meta name="description" content="پلتفرم مسئولیت‌پذیری V-Hell - جایی که بازندگان رو علنی می‌سوزونیم و موفق‌ها رو ستایش می‌کنیم! بیا ببین کی واقعاً آدمه!" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-accent-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        {/* Header */}
        <header className="relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            {/* Theme Toggle */}
            <div className="absolute top-4 left-4">
              <ThemeToggle />
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              <div className="flex justify-center mb-8">
                <div className="relative">
                  <FireIcon className="h-24 w-24 text-primary-600" />
                  <div className="absolute -top-2 -right-2">
                    <HeartIcon className="h-8 w-8 text-accent-500" />
                  </div>
                </div>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-bold text-gradient mb-6">
                V-Hell 🔥
              </h1>
              
              <p className="text-2xl md:text-3xl text-gray-700 mb-4 font-medium">
                جایی که بازندگان رو می‌سوزونیم!
              </p>
              
              <p className="text-lg text-red-600 dark:text-red-400 font-bold mb-8">
                بیا ببین کی واقعاً آدمه و کی فقط حرف می‌زنه! 💀
              </p>
              
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-12 leading-relaxed">
                پلتفرم مسئولیت‌پذیری که بازندگان رو علنی می‌سوزونه و موفق‌ها رو ستایش می‌کنه! 
                اگه نمی‌خوای جلوی همه شرمنده بشی، اهدافت رو تکمیل کن! 🔥
              </p>

              {user ? (
                <div className="space-y-4">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => router.push('/dashboard')}
                    className="btn-primary text-lg px-8 py-4 inline-flex items-center gap-2"
                  >
                    <TrophyIcon className="h-6 w-6" />
                    برو ببین چقدر آدمی! 🔥
                    <ArrowRightIcon className="h-5 w-5" />
                  </motion.button>
                </div>
              ) : (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => router.push('/auth')}
                  className="btn-primary text-lg px-8 py-4 inline-flex items-center gap-2"
                >
                  <FireIcon className="h-6 w-6" />
                  بیا ببین چقدر آدمی! 💀
                  <ArrowRightIcon className="h-5 w-5" />
                </motion.button>
              )}
            </motion.div>
          </div>
        </header>

        {/* Stats Section */}
        <section className="py-16 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              <div className="text-center">
                <div className="text-4xl font-bold text-primary-600 mb-2">
                  {stats.totalUsers.toLocaleString('fa-IR')}
                </div>
                <div className="text-gray-600 dark:text-gray-300">آدم‌های شجاع</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-accent-600 mb-2">
                  {stats.totalGoals.toLocaleString('fa-IR')}
                </div>
                <div className="text-gray-600 dark:text-gray-300">قول‌های داده شده</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-green-600 mb-2">
                  {stats.totalCompleted.toLocaleString('fa-IR')}
                </div>
                <div className="text-gray-600 dark:text-gray-300">قول‌های نگه داشته شده</div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                چرا V-Hell؟ 🔥
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                چون ما بازندگان رو علنی می‌سوزونیم و موفق‌ها رو ستایش می‌کنیم! 
                اگه نمی‌خوای شرمنده بشی، اهدافت رو تکمیل کن! 💀
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="card text-center hover:shadow-lg transition-shadow duration-300"
              >
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <StarIcon className="h-8 w-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold mb-4">سوزاندن عمومی 🔥</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  اگه اهدافت رو تکمیل نکنی، جلوی همه شرمنده می‌شی! 
                  موفق‌ها رو ستایش می‌کنیم و بازندگان رو می‌سوزونیم!
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="card text-center hover:shadow-lg transition-shadow duration-300"
              >
                <div className="w-16 h-16 bg-accent-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <HeartIcon className="h-8 w-8 text-accent-600" />
                </div>
                <h3 className="text-xl font-semibold mb-4">پولت رو می‌سوزونیم! 💸</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  اگه اهدافت رو تکمیل نکنی، پولت رو به خیریه می‌دیم! 
                  حداقل یه کار خوب انجام داده باشی! 😈
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="card text-center hover:shadow-lg transition-shadow duration-300"
              >
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircleIcon className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold mb-4">جاسوس‌های تصادفی 🕵️</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  کاربران تصادفی اهدافت رو چک می‌کنن! 
                  نمی‌تونی تقلب کنی! همه چیز علنیه! 💀
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Today's Results Section */}
        <TodaysResults
          completed={todaysResults.completed}
          failed={todaysResults.failed}
          totalCompleted={todaysResults.totalCompleted}
          totalFailed={todaysResults.totalFailed}
          totalUsers={todaysResults.totalUsers}
        />

        {/* Public Shaming Board */}
        <PublicShamingBoard
          topUsers={leaderboardData.topUsers}
          worstUsers={leaderboardData.worstUsers}
        />

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-primary-600 to-accent-600">
          <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold text-white mb-6">
                آماده‌ای که سوزونیت؟ 🔥
              </h2>
              <p className="text-xl text-white/90 mb-8">
                بیا ببین چقدر آدمی! اگه نمی‌خوای جلوی همه شرمنده بشی، 
                اهدافت رو تعریف کن و ثابت کن که واقعاً آدمی! 💀
              </p>
              {!user && (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => router.push('/auth')}
                  className="bg-white text-primary-600 hover:bg-gray-50 font-semibold py-4 px-8 rounded-lg text-lg transition-colors duration-200"
                >
                  بیا ببین چقدر آدمی! 💀
                </motion.button>
              )}
            </motion.div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-900 text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="flex justify-center mb-6">
              <FireIcon className="h-12 w-12 text-primary-500" />
            </div>
            <h3 className="text-2xl font-bold mb-4">V-Hell 🔥</h3>
            <p className="text-gray-400 mb-6">
              جایی که بازندگان رو می‌سوزونیم و موفق‌ها رو ستایش می‌کنیم! 💀
            </p>
            <div className="text-sm text-gray-500">
              © 2025 V-Hell. تمامی حقوق محفوظ است.
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
