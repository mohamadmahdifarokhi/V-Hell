import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { motion } from 'framer-motion';
import { FireIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import ThemeToggle from '@/components/ThemeToggle';
import toast from 'react-hot-toast';

export default function Auth() {
  const { user, login } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      router.push('/dashboard');
    }
  }, [user, router]);

  const handleTelegramAuth = async () => {
    setLoading(true);
    try {
      // Check if Telegram WebApp is available
      if (window.Telegram?.WebApp) {
        const webApp = window.Telegram.WebApp;
        const user = webApp.initDataUnsafe?.user;
        
        if (user) {
          const authData = {
            id: user.id.toString(),
            first_name: user.first_name,
            last_name: user.last_name,
            username: user.username,
            auth_date: Math.floor(Date.now() / 1000),
            hash: webApp.initData, // In production, you should verify this hash
          };
          
          await login(authData);
          toast.success('ورود با موفقیت انجام شد!');
          router.push('/dashboard');
        } else {
          toast.error('لطفاً از طریق تلگرام وارد شوید');
        }
      } else {
        // Fallback for development/testing
        const mockAuthData = {
          id: '123456789',
          first_name: 'کاربر',
          last_name: 'تست',
          username: 'test_user',
          auth_date: Math.floor(Date.now() / 1000),
          hash: 'mock_hash_for_development',
        };
        
        await login(mockAuthData);
        toast.success('ورود با موفقیت انجام شد! (حالت تست)');
        router.push('/dashboard');
      }
    } catch (error) {
      console.error('Auth error:', error);
      toast.error('خطا در ورود. لطفاً دوباره تلاش کنید.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Head>
        <title>ورود - V-Hell</title>
        <meta name="description" content="ورود به پلتفرم V-Hell" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-accent-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-md w-full"
        >
          <div className="card text-center">
            <div className="absolute top-4 left-4">
              <ThemeToggle />
            </div>
            <div className="flex justify-center mb-8">
              <div className="relative">
                <FireIcon className="h-20 w-20 text-primary-600" />
                <div className="absolute -top-2 -right-2">
                  <div className="w-6 h-6 bg-accent-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">❤️</span>
                  </div>
                </div>
              </div>
            </div>

            <h1 className="text-3xl font-bold text-gradient mb-2">
              V-Hell
            </h1>
            <p className="text-gray-600 dark:text-gray-300 mb-8">
              شکوفا در قلب جهنم
            </p>

            <div className="space-y-6">
              <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <ExclamationTriangleIcon className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                  <div className="text-sm text-blue-800 dark:text-blue-200">
                    <p className="font-medium mb-1">نحوه ورود:</p>
                    <p>برای استفاده از V-Hell، لطفاً از طریق اپلیکیشن تلگرام وارد شوید.</p>
                  </div>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleTelegramAuth}
                disabled={loading}
                className="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 text-white font-semibold py-4 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center gap-3"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    در حال ورود...
                  </>
                ) : (
                  <>
                    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                    </svg>
                    ورود از طریق تلگرام
                  </>
                )}
              </motion.button>

              <div className="text-xs text-gray-500 dark:text-gray-400">
                با ورود به V-Hell، شما با قوانین و مقررات موافقت می‌کنید
              </div>
            </div>
          </div>

          {/* Development Notice */}
          {process.env.NODE_ENV === 'development' && (
            <div className="mt-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
              <div className="text-sm text-yellow-800 dark:text-yellow-200">
                <p className="font-medium mb-1">حالت توسعه:</p>
                <p>در حال حاضر از داده‌های تست استفاده می‌شود.</p>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </>
  );
}
