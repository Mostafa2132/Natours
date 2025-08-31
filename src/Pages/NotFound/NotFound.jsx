"use client";
import { motion } from "motion/react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
<>
     <Helmet>
        <title>Natours | 404 Not Found</title>
        <meta name="description" content="The page you are looking for does not exist." />
      </Helmet>

    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center p-4">
      <div className="text-center max-w-2xl mx-auto">
        {/* Main 404 Number */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ 
            type: "spring", 
            stiffness: 200, 
            damping: 20,
            delay: 0.2
          }}
          className="mb-8"
        >
          <h1 className="text-9xl md:text-[12rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-green-500 leading-none">
            404
          </h1>
        </motion.div>

        {/* Error Message */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ 
            type: "spring", 
            stiffness: 100,
            delay: 0.4
          }}
          className="mb-8"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Oops! Page Not Found
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            The page you&apos;re looking for seems to have wandered off on an adventure. 
            Don&apos;t worry, even the best explorers sometimes take wrong turns!
          </p>
        </motion.div>

        {/* Decorative Elements */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ 
            type: "spring", 
            stiffness: 100,
            delay: 0.6
          }}
          className="mb-8"
        >
          <div className="flex justify-center items-center gap-4 text-green-500">
            <i className="fas fa-compass text-4xl animate-pulse"></i>
            <i className="fas fa-map-marked-alt text-4xl animate-pulse" style={{ animationDelay: '0.5s' }}></i>
            <i className="fas fa-mountain text-4xl animate-pulse" style={{ animationDelay: '1s' }}></i>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ 
            type: "spring", 
            stiffness: 100,
            delay: 0.8
          }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Link to="/">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-green-600 to-green-500 text-white font-bold rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <i className="fas fa-home mr-2"></i>
              Back to Home
            </motion.button>
          </Link>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.history.back()}
            className="px-8 py-4 bg-white text-green-600 font-bold rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border-2 border-green-500 hover:bg-green-50"
          >
            <i className="fas fa-arrow-left mr-2"></i>
            Go Back
          </motion.button>
        </motion.div>

        {/* Additional Help */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-12 p-6 bg-white/50 backdrop-blur-sm rounded-2xl border border-green-200"
        >
          <h3 className="text-lg font-semibold text-gray-800 mb-3">
            <i className="fas fa-lightbulb text-yellow-500 mr-2"></i>
            Need Help?
          </h3>
          <p className="text-gray-600 text-sm">
            You can explore our amazing tours or contact our support team for assistance.
          </p>
        </motion.div>

        {/* Floating Elements Animation */}
        <motion.div
          animate={{ 
            y: [0, -20, 0],
            rotate: [0, 5, 0]
          }}
          transition={{ 
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-20 left-10 text-green-400/30 text-6xl"
        >
          <i className="fas fa-leaf"></i>
        </motion.div>
        
        <motion.div
          animate={{ 
            y: [0, 15, 0],
            rotate: [0, -5, 0]
          }}
          transition={{ 
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
          className="absolute top-40 right-10 text-green-400/30 text-4xl"
        >
          <i className="fas fa-tree"></i>
        </motion.div>
      </div>
    </div>
</>
  );
}
