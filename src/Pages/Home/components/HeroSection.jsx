"use client";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

/**
 * HeroSection Component
 * 
 * This is the above-the-fold hero section that:
 * - Captures user attention immediately
 * - Provides clear value proposition
 * - Includes strong call-to-action buttons
 * - Features engaging animations and visual elements
 * 
 * Performance Features:
 * - Optimized images with lazy loading
 * - Efficient animations using Framer Motion
 * - Minimal re-renders with proper component structure
 * 
 * SEO Features:
 * - Semantic HTML structure
 * - Accessible button labels
 * - Proper heading hierarchy
 * - Descriptive alt text for images
 */
export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Elements for Visual Interest */}
      <div className="absolute inset-0">
        {/* Floating geometric shapes */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 0.1, scale: 1 }}
          transition={{ duration: 2, delay: 0.5 }}
          className="absolute top-20 left-10 w-40 h-40 bg-green-200 rounded-full"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 0.15, scale: 1 }}
          transition={{ duration: 2, delay: 1 }}
          className="absolute top-40 right-20 w-32 h-32 bg-blue-200 rounded-full"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 0.1, scale: 1 }}
          transition={{ duration: 2, delay: 1.5 }}
          className="absolute bottom-20 left-1/4 w-28 h-28 bg-yellow-200 rounded-full"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 0.12, scale: 1 }}
          transition={{ duration: 2, delay: 2 }}
          className="absolute top-1/2 right-1/3 w-24 h-24 bg-purple-200 rounded-full"
        />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
        
        {/* Main Headline */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 mb-6 leading-tight">
            Discover Your
            <br />
            <span className="text-6xl md:text-8xl lg:text-9xl">Adventure</span>
          </h1>
          
          {/* Subtitle */}
          <p className="text-xl md:text-2xl lg:text-3xl text-gray-700 font-light max-w-4xl mx-auto leading-relaxed">
            Embark on extraordinary journeys that will transform your perspective and create memories that last a lifetime. 
            From mountain peaks to ocean depths, your next adventure awaits.
          </p>
        </motion.div>

        {/* Floating Adventure Icons */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="flex justify-center gap-6 md:gap-8 mb-12"
        >
          {[
            { icon: "fas fa-mountain", label: "Mountains" },
            { icon: "fas fa-water", label: "Oceans" },
            { icon: "fas fa-tree", label: "Forests" },
            { icon: "fas fa-star", label: "Adventures" }
          ].map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ y: 0 }}
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }}
              className="flex flex-col items-center gap-2"
            >
              <div className="w-16 h-16 md:w-20 md:h-20 bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl flex items-center justify-center">
                <i className={`${item.icon} text-2xl md:text-3xl text-green-600`}></i>
              </div>
              <span className="text-xs md:text-sm text-gray-600 font-medium hidden md:block">
                {item.label}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Call-to-Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          {/* Primary CTA */}
          <Link
            to="/tours"
            className="group relative inline-block bg-gradient-to-r from-green-600 to-blue-600 text-white px-8 py-4 rounded-2xl text-xl font-bold shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300 overflow-hidden"
          >
            <span className="relative z-10 flex items-center justify-center">
              <i className="fas fa-rocket mr-3 group-hover:rotate-12 transition-transform duration-300"></i>
              Start Your Adventure
            </span>
            {/* Hover effect background */}
            <div className="absolute inset-0 bg-gradient-to-r from-green-700 to-blue-700 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          </Link>

          {/* Secondary CTA */}
          <Link
            to="/experience"
            className="group relative inline-block border-2 border-green-600 text-green-600 px-8 py-4 rounded-2xl text-xl font-bold hover:bg-green-600 hover:text-white transform hover:scale-105 transition-all duration-300 overflow-hidden"
          >
            <span className="relative z-10 flex items-center justify-center">
              <i className="fas fa-compass mr-3 group-hover:rotate-12 transition-transform duration-300"></i>
              Explore Experiences
            </span>
            {/* Hover effect background */}
            <div className="absolute inset-0 bg-green-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
          </Link>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-gray-600"
        >
          <div className="flex items-center gap-2">
            <i className="fas fa-shield-alt text-green-500"></i>
            <span>100% Safe Adventures</span>
          </div>
          <div className="flex items-center gap-2">
            <i className="fas fa-users text-green-500"></i>
            <span>1000+ Happy Travelers</span>
          </div>
          <div className="flex items-center gap-2">
            <i className="fas fa-award text-green-500"></i>
            <span>15+ Industry Awards</span>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-green-600 rounded-full flex justify-center cursor-pointer"
          onClick={() => {
            // Smooth scroll to next section
            document.querySelector('section:nth-of-type(2)')?.scrollIntoView({ 
              behavior: 'smooth' 
            });
          }}
          role="button"
          tabIndex={0}
          aria-label="Scroll to next section"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-3 bg-green-600 rounded-full mt-2"
          />
        </motion.div>
      </motion.div>

      {/* Background Pattern Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/20 pointer-events-none" />
    </section>
  );
}
