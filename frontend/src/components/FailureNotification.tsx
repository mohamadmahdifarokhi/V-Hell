import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { XCircleIcon, ExclamationTriangleIcon, FireIcon } from '@heroicons/react/24/outline';

interface FailureNotificationProps {
  isVisible: boolean;
  onClose: () => void;
  goalTitle: string;
  insultMessage: string;
  penalty: string;
}

const FailureNotification: React.FC<FailureNotificationProps> = ({
  isVisible,
  onClose,
  goalTitle,
  insultMessage,
  penalty,
}) => {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 50 }}
          transition={{ duration: 0.5, type: "spring", stiffness: 300 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-red-900 dark:bg-red-800 border-2 border-red-600 rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl"
          >
            {/* Header */}
            <div className="text-center mb-6">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.4, type: "spring", stiffness: 300 }}
                className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4"
              >
                <XCircleIcon className="h-8 w-8 text-white" />
              </motion.div>
              <h2 className="text-2xl font-bold text-red-100 mb-2">
                شکست مطلق!
              </h2>
              <p className="text-red-200 text-sm">
                تو نتوانستی هدفت را تکمیل کنی
              </p>
            </div>

            {/* Goal Title */}
            <div className="bg-red-800/50 rounded-lg p-4 mb-4">
              <h3 className="text-lg font-semibold text-red-100 mb-1">
                هدف شکست خورده:
              </h3>
              <p className="text-red-200 font-medium">
                {goalTitle}
              </p>
            </div>

            {/* Harsh Insult */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-red-700/50 border border-red-600 rounded-lg p-4 mb-4"
            >
              <div className="flex items-center gap-2 mb-2">
                <FireIcon className="h-5 w-5 text-red-400" />
                <span className="text-red-200 font-bold text-sm">
                  پیام جهنم:
                </span>
              </div>
              <p className="text-red-100 font-medium leading-relaxed">
                {insultMessage}
              </p>
            </motion.div>

            {/* Penalty */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
              className="bg-red-800/50 rounded-lg p-4 mb-6"
            >
              <div className="flex items-center gap-2 mb-2">
                <ExclamationTriangleIcon className="h-5 w-5 text-red-400" />
                <span className="text-red-200 font-bold text-sm">
                  مجازات:
                </span>
              </div>
              <p className="text-red-100 font-medium">
                {penalty}
              </p>
            </motion.div>

            {/* Close Button */}
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onClose}
              className="w-full bg-red-600 hover:bg-red-500 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-200"
            >
              متوجه شدم (بازنده!)
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default FailureNotification;
