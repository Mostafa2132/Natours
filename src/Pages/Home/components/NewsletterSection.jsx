"use client";
import { motion } from "framer-motion";
import { useState, useCallback } from "react";

/**
 * NewsletterSection Component
 * 
 * This component provides a newsletter subscription form to:
 * - Capture user emails for marketing
 * - Build an engaged audience
 * - Provide exclusive content and offers
 * - Increase user retention
 * 
 * Performance Features:
 * - Optimized form handling
 * - Efficient state management
 * - Minimal re-renders
 * - Accessible form controls
 * 
 * SEO Features:
 * - Semantic HTML structure
 * - Accessible form labels
 * - Proper form validation
 * - Privacy-focused messaging
 */
export default function NewsletterSection() {
  // State management for form
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  /**
   * Handle form submission with validation
   * @param {Event} e - Form submission event
   */
  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    
    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Success handling
      setIsSubscribed(true);
      setEmail("");
      
      // Reset success state after 5 seconds
      setTimeout(() => setIsSubscribed(false), 5000);
      
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }, [email]);

  /**
   * Handle email input changes
   * @param {Event} e - Input change event
   */
  const handleEmailChange = useCallback((e) => {
    setEmail(e.target.value);
    if (error) setError(""); // Clear error when user types
  }, [error]);

  return (
    <section className="py-20 bg-gradient-to-r from-green-600 to-blue-600" aria-labelledby="newsletter-heading">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 
            id="newsletter-heading"
            className="text-4xl md:text-5xl font-bold text-white mb-6"
          >
            Stay Adventurous
          </h2>
          <p className="text-xl text-green-100 max-w-2xl mx-auto leading-relaxed">
            Get exclusive access to new adventures, special offers, and insider tips delivered straight to your inbox. 
            Join our community of adventure seekers!
          </p>
        </motion.div>

        {/* Newsletter Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20"
        >
          {!isSubscribed ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Email Input */}
              <div className="relative">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address for newsletter subscription
                </label>
                <div className="relative">
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={handleEmailChange}
                    placeholder="Enter your email address"
                    className="w-full px-6 py-4 pl-12 pr-32 bg-white/90 backdrop-blur-sm border border-white/30 rounded-2xl text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-white focus:border-transparent transition-all duration-300"
                    required
                    aria-describedby="newsletter-error"
                  />
                  <i className="fas fa-envelope absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                  
                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    disabled={isLoading}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-green-600 to-blue-600 text-white px-6 py-2 rounded-xl font-semibold hover:from-green-700 hover:to-blue-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? (
                      <div className="flex items-center gap-2">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        <span>Subscribing...</span>
                      </div>
                    ) : (
                      <span>Subscribe</span>
                    )}
                  </motion.button>
                </div>
                
                {/* Error Message */}
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    id="newsletter-error"
                    className="mt-2 text-red-200 text-sm text-left"
                    role="alert"
                  >
                    <i className="fas fa-exclamation-circle mr-1"></i>
                    {error}
                  </motion.div>
                )}
              </div>

              {/* Benefits List */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-green-100">
                {[
                  { icon: "fas fa-gift", text: "Exclusive Offers" },
                  { icon: "fas fa-map", text: "New Destinations" },
                  { icon: "fas fa-lightbulb", text: "Travel Tips" }
                ].map((benefit, idx) => (
                  <motion.div
                    key={benefit.text}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-2 justify-center"
                  >
                    <i className={`${benefit.icon} text-green-300`} aria-hidden="true"></i>
                    <span>{benefit.text}</span>
                  </motion.div>
                ))}
              </div>

              {/* Privacy Notice */}
              <p className="text-xs text-green-200 max-w-md mx-auto">
                By subscribing, you agree to receive marketing emails from us. 
                You can unsubscribe at any time. We respect your privacy.
              </p>
            </form>
          ) : (
            /* Success Message */
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-8"
            >
              <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="fas fa-check text-white text-3xl"></i>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">
                Welcome to the Adventure!
              </h3>
              <p className="text-green-100 mb-6">
                You&apos;ve successfully subscribed to our newsletter. 
                Get ready for amazing adventures and exclusive offers!
              </p>
              <motion.button
                onClick={() => setIsSubscribed(false)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white/20 text-white px-6 py-3 rounded-xl font-semibold hover:bg-white/30 transition-all duration-300"
              >
                Subscribe Another Email
              </motion.button>
            </motion.div>
          )}
        </motion.div>

        {/* Additional Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-12"
        >
          <div className="flex flex-wrap justify-center gap-6 items-center text-green-100">
            {[
              { icon: "fas fa-lock", text: "100% Secure" },
              { icon: "fas fa-user-shield", text: "Privacy Protected" },
              { icon: "fas fa-times-circle", text: "Easy Unsubscribe" },
              { icon: "fas fa-headset", text: "24/7 Support" }
            ].map((indicator, idx) => (
              <motion.div
                key={indicator.text}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full border border-white/20"
              >
                <i className={`${indicator.icon} text-green-300`} aria-hidden="true"></i>
                <span className="text-sm font-medium">{indicator.text}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
