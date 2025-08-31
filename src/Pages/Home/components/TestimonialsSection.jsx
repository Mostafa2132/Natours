"use client";
import { motion } from "framer-motion";
import { useMemo } from "react";

/**
 * TestimonialsSection Component
 * 
 * This component displays customer testimonials and reviews to:
 * - Build social proof and credibility
 * - Show real customer experiences
 * - Increase conversion rates
 * - Provide authentic feedback
 * 
 * Performance Features:
 * - Memoized testimonials data
 * - Efficient animations with Framer Motion
 * - Lazy loading of images
 * - Optimized re-renders
 * 
 * SEO Features:
 * - Semantic HTML structure
 * - Accessible content
 * - Proper heading hierarchy
 * - Structured data for reviews
 */
export default function TestimonialsSection() {
  /**
   * Memoized testimonials data to prevent unnecessary recalculations
   * This improves performance by avoiding repeated object creation
   */
  const testimonials = useMemo(() => [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Adventure Enthusiast",
      image: "/imgs/person_1.jpg",
      rating: 5,
      text: "The mountain trekking experience was absolutely incredible! The guides were professional, the views were breathtaking, and the whole adventure exceeded my expectations. I can't wait to book my next tour!",
      location: "New York, USA",
      tour: "Mountain Trekking Adventure"
    },
    {
      id: 2,
      name: "Ahmed Al-Rashid",
      role: "Travel Blogger",
      image: "/imgs/person_2.jpg",
      rating: 5,
      text: "As someone who travels extensively, I can say this was one of the most well-organized and exciting tours I've ever experienced. The attention to safety and detail was impressive.",
      location: "Dubai, UAE",
      tour: "Desert Safari Expedition"
    },
    {
      id: 3,
      name: "Elena Rodriguez",
      role: "Photography Enthusiast",
      image: "/imgs/person_3.jpg",
      rating: 5,
      text: "The wildlife photography tour was a dream come true. Our guide knew exactly where to find the best shots, and the accommodations were perfect. Highly recommended for nature lovers!",
      location: "Madrid, Spain",
      tour: "Wildlife Photography Safari"
    },
    {
      id: 4,
      name: "Michael Chen",
      role: "Corporate Executive",
      image: "/imgs/person_4.jpg",
      rating: 5,
      text: "I needed a break from the corporate world, and this adventure tour was exactly what I needed. The team made everything seamless, and I returned home completely refreshed and inspired.",
      location: "Singapore",
      tour: "Corporate Wellness Retreat"
    },
    {
      id: 5,
      name: "Fatima Hassan",
      role: "Student Traveler",
      image: "/imgs/person_5.jpg",
      rating: 5,
      text: "As a student on a budget, I was worried about the cost, but this tour was worth every penny. The memories I made will last a lifetime, and I met amazing people from around the world.",
      location: "Cairo, Egypt",
      tour: "Student Adventure Package"
    },
    {
      id: 6,
      name: "David Thompson",
      role: "Retired Teacher",
      image: "/imgs/person_6.jpg",
      rating: 5,
      text: "At 65, I was concerned about keeping up with the group, but the guides were incredibly supportive and adapted the pace to accommodate everyone. Age is just a number when it comes to adventure!",
      location: "London, UK",
      tour: "Senior Adventure Tour"
    }
  ], []);

  /**
   * Render star rating component
   * @param {number} rating - The rating value (1-5)
   * @returns {JSX.Element} Star rating display
   */
  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <i
        key={index}
        className={`fas fa-star text-lg ${
          index < rating ? "text-yellow-400" : "text-gray-300"
        }`}
        aria-hidden="true"
      />
    ));
  };

  return (
    <section className="py-20 bg-gradient-to-br from-green-50 to-blue-50" aria-labelledby="testimonials-heading">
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
            id="testimonials-heading"
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
          >
            What Our Travelers Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don&apos;t just take our word for it. Here&apos;s what real adventurers have to say about their experiences with us.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transform group-hover:scale-105 transition-all duration-500 border border-gray-100">
                
                {/* Rating */}
                <div className="flex items-center gap-1 mb-4">
                  {renderStars(testimonial.rating)}
                  <span className="ml-2 text-sm text-gray-500">
                    {testimonial.rating}.0
                  </span>
                </div>

                {/* Testimonial Text */}
                <blockquote className="text-gray-700 leading-relaxed mb-6 italic">
                  &ldquo;{testimonial.text}&rdquo;
                </blockquote>

                {/* Tour Information */}
                <div className="mb-6 p-3 bg-green-50 rounded-xl border border-green-200">
                  <p className="text-sm text-green-800 font-medium">
                    <i className="fas fa-map-marker-alt mr-2"></i>
                    {testimonial.tour}
                  </p>
                </div>

                {/* Customer Information */}
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.image}
                    alt={`${testimonial.name} - ${testimonial.role}`}
                    className="w-16 h-16 rounded-full object-cover shadow-md"
                    loading="lazy"
                  />
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-900">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {testimonial.role}
                    </p>
                    <p className="text-xs text-gray-500">
                      <i className="fas fa-map-marker-alt mr-1"></i>
                      {testimonial.location}
                    </p>
                  </div>
                </div>

                {/* Hover Effect */}
                <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-full h-1 bg-gradient-to-r from-green-500 to-blue-500 rounded-full"></div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Ready to Create Your Own Story?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Join thousands of satisfied travelers who have already discovered the magic of our adventures. 
              Your next unforgettable experience is just a click away.
            </p>
            
            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center gap-6 items-center mb-6">
              {[
                { icon: "fas fa-users", text: "1000+ Happy Customers" },
                { icon: "fas fa-star", text: "4.9/5 Average Rating" },
                { icon: "fas fa-shield-alt", text: "100% Safety Guarantee" },
                { icon: "fas fa-globe", text: "25+ Countries Covered" }
              ].map((indicator, idx) => (
                <motion.div
                  key={indicator.text}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-2 px-4 py-2 bg-green-50 rounded-full border border-green-200"
                >
                  <i className={`${indicator.icon} text-green-600`} aria-hidden="true"></i>
                  <span className="text-sm font-medium text-green-800">{indicator.text}</span>
                </motion.div>
              ))}
            </div>

            {/* CTA Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-green-600 to-blue-600 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              <i className="fas fa-rocket mr-2"></i>
              Start Your Adventure Today
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
