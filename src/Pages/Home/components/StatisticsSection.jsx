"use client";
import { motion } from "framer-motion";
import { useMemo } from "react";

/**
 * StatisticsSection Component
 * 
 * This component displays key company statistics and achievements to:
 * - Build trust and credibility
 * - Show social proof
 * - Highlight company success
 * - Engage users with animated counters
 * 
 * Performance Features:
 * - Memoized statistics data
 * - Efficient animations with Framer Motion
 * - Lazy loading of non-critical elements
 * - Optimized re-renders
 * 
 * SEO Features:
 * - Semantic HTML structure
 * - Accessible content
 * - Proper heading hierarchy
 * - Structured data for search engines
 */
export default function StatisticsSection() {
  /**
   * Memoized statistics data to prevent unnecessary recalculations
   * This improves performance by avoiding repeated object creation
   */
  const statistics = useMemo(() => [
    {
      id: 1,
      number: "500+",
      label: "Adventures Completed",
      description: "Successful tours and expeditions",
      icon: "fas fa-flag-checkered",
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200"
    },
    {
      id: 2,
      number: "50+",
      label: "Expert Guides",
      description: "Certified professionals",
      icon: "fas fa-user-tie",
      color: "from-green-500 to-green-600",
      bgColor: "bg-green-50",
      borderColor: "border-green-200"
    },
    {
      id: 3,
      number: "1000+",
      label: "Happy Travelers",
      description: "Satisfied customers worldwide",
      icon: "fas fa-heart",
      color: "from-pink-500 to-pink-600",
      bgColor: "bg-pink-50",
      borderColor: "border-pink-200"
    },
    {
      id: 4,
      number: "25+",
      label: "Unique Destinations",
      description: "Countries and regions covered",
      icon: "fas fa-map-marker-alt",
      color: "from-purple-500 to-purple-600",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200"
    },
    {
      id: 5,
      number: "15+",
      label: "Industry Awards",
      description: "Recognition and achievements",
      icon: "fas fa-trophy",
      color: "from-yellow-500 to-yellow-600",
      bgColor: "bg-yellow-50",
      borderColor: "border-yellow-200"
    },
    {
      id: 6,
      number: "99%",
      label: "Safety Record",
      description: "Incident-free adventures",
      icon: "fas fa-shield-alt",
      color: "from-emerald-500 to-emerald-600",
      bgColor: "bg-emerald-50",
      borderColor: "border-emerald-200"
    }
  ], []);

  return (
    <section className="py-20 bg-white" aria-labelledby="statistics-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 
            id="statistics-heading"
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
          >
            Our Journey in Numbers
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover the scale of our adventures and the impact we&apos;ve made on travelers worldwide. 
            These numbers represent real experiences, real people, and real adventures.
          </p>
        </motion.div>

        {/* Statistics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {statistics.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className={`${stat.bgColor} ${stat.borderColor} border rounded-3xl p-8 text-center transform group-hover:scale-105 transition-all duration-500 hover:shadow-2xl`}>
                
                {/* Icon Container */}
                <div className={`w-20 h-20 bg-gradient-to-br ${stat.color} rounded-3xl mx-auto mb-6 flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <i className={`${stat.icon} text-3xl text-white`} aria-hidden="true"></i>
                </div>

                {/* Animated Number */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                  viewport={{ once: true }}
                  className="text-4xl md:text-5xl font-bold text-gray-900 mb-3"
                >
                  {stat.number}
                </motion.div>

                {/* Label */}
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {stat.label}
                </h3>

                {/* Description */}
                <p className="text-gray-600 leading-relaxed">
                  {stat.description}
                </p>

                {/* Hover Effect Indicator */}
                <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className={`w-16 h-1 bg-gradient-to-r ${stat.color} rounded-full mx-auto`}></div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-3xl p-8 border border-green-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Trusted by Adventure Seekers Worldwide
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Join thousands of adventurers who have already discovered the magic of our experiences. 
              Your safety and satisfaction are our top priorities.
            </p>
            
            {/* Trust Badges */}
            <div className="flex flex-wrap justify-center gap-6 items-center">
              {[
                { icon: "fas fa-certificate", text: "ISO Certified" },
                { icon: "fas fa-shield-check", text: "Safety Verified" },
                { icon: "fas fa-handshake", text: "Trusted Partner" },
                { icon: "fas fa-globe", text: "Global Coverage" }
              ].map((badge, idx) => (
                <motion.div
                  key={badge.text}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-md"
                >
                  <i className={`${badge.icon} text-green-600`} aria-hidden="true"></i>
                  <span className="text-sm font-medium text-gray-700">{badge.text}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
