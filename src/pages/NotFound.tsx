import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Home } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-rose-50 px-4">
      <div className="text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="text-9xl font-black text-rose-200 mb-8"
        >
          404
        </motion.div>
        <h1 className="text-4xl font-black text-gray-900 mb-6 font-serif">দুঃখিত, পাতাটি খুঁজে পাওয়া যায়নি!</h1>
        <p className="text-lg text-gray-600 mb-10 max-w-md mx-auto italic">
          আপনি যে পাতাটি খুঁজছেন তা হয়তো ডিলিট করা হয়েছে অথবা নাম পরিবর্তন করা হয়েছে।
        </p>
        <Link
          to="/"
          className="inline-flex items-center px-8 py-4 bg-rose-500 text-white rounded-full font-bold shadow-lg hover:bg-rose-600 transition-all transform hover:scale-105"
        >
          <Home className="w-5 h-5 mr-3" />
          হোম পেজে ফিরে যান
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
