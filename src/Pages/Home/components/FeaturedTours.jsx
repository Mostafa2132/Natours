"use client";
import { motion } from "framer-motion";
import { useMemo } from "react";
import { Link } from "react-router-dom";

/**
 * FeaturedTours Component
 * 
 * This component showcases featured tours to:
 * - Highlight best-selling tours
 * - Provide quick access to popular experiences
 * - Increase conversion rates
 * - Show tour variety and quality
 * 
 * Performance Features:
 * - Memoized featured tours data
 * - Efficient animations with Framer Motion
 * - Lazy loading of images
 * - Optimized re-renders
 * 
 * SEO Features:
 * - Semantic HTML structure
 * - Accessible content
 * - Proper heading hierarchy
 * - Structured data for tours
 */
export default function FeaturedTours() {
  /**
   * Memoized featured tours data to prevent unnecessary recalculations
   * This improves performance by avoiding repeated object creation
   */
  const featuredTours = useMemo(() => [
    {
      id: 1,
      title: "Mountain Trekking Adventure",
      subtitle: "Ultimate Peak Experience",
      image: "/imgs/tour1.jpg",
      duration: "7 days",
      difficulty: "Advanced",
      price: 1299,
      discount: 15,
      rating: 4.9,
      reviews: 127,
      location: "Swiss Alps",
      highlights: ["Summit Views", "Alpine Lakes", "Mountain Huts", "Expert Guides"]
    },
    {
      id: 2,
      title: "Desert Safari Expedition",
      subtitle: "Golden Dunes Adventure",
      image: "/imgs/tour2.jpg",
      duration: "3 days",
      difficulty: "Intermediate",
      price: 599,
      discount: 10,
      rating: 4.8,
      reviews: 89,
      location: "Sahara Desert",
      highlights: ["Sunset Views", "Bedouin Culture", "4x4 Adventure", "Stargazing"]
    },
    {
      id: 3,
      title: "Tropical Paradise Escape",
      subtitle: "Beach & Island Hopping",
      image: "/imgs/tour3.jpg",
      duration: "5 days",
      difficulty: "Beginner",
      price: 899,
      discount: 20,
      rating: 4.7,
      reviews: 156,
      location: "Maldives",
      highlights: ["Crystal Waters", "White Sand Beaches", "Snorkeling", "Island Tours"]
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
        className={`fas fa-star text-sm ${
          index < Math.floor(rating) ? "text-yellow-400" : "text-gray-300"
        }`}
        aria-hidden="true"
      />
    ));
  };

  /**
   * Calculate discounted price
   * @param {number} originalPrice - Original tour price
   * @param {number} discount - Discount percentage
   * @returns {number} Discounted price
   */
  const calculateDiscountedPrice = (originalPrice, discount) => {
    return Math.round(originalPrice * (1 - discount / 100));
  };

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50" aria-labelledby="featured-tours-heading">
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
            id="featured-tours-heading"
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
          >
            Featured Adventures
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our most popular and highly-rated tours. These carefully curated experiences 
            represent the best of what we offer to adventure seekers worldwide.
          </p>
        </motion.div>

        {/* Featured Tours Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {featuredTours.map((tour, index) => (
            <motion.div
              key={tour.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="bg-white rounded-3xl shadow-xl hover:shadow-2xl transform group-hover:scale-105 transition-all duration-500 overflow-hidden border border-gray-100">
                
                {/* Tour Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={tour.image}
                    alt={`${tour.title} - ${tour.subtitle}`}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                  />
                  
                  {/* Discount Badge */}
                  {tour.discount > 0 && (
                    <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                      -{tour.discount}%
                    </div>
                  )}
                  
                  {/* Difficulty Badge */}
                  <div className="absolute top-4 right-4 bg-white/90 text-gray-800 px-3 py-1 rounded-full text-sm font-semibold">
                    {tour.difficulty}
                  </div>
                  
                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Tour Content */}
                <div className="p-6">
                  
                  {/* Tour Title and Subtitle */}
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-green-600 transition-colors duration-300">
                      {tour.title}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {tour.subtitle}
                    </p>
                  </div>

                  {/* Location and Duration */}
                  <div className="flex items-center gap-4 mb-4 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <i className="fas fa-map-marker-alt text-green-500" aria-hidden="true"></i>
                      <span>{tour.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <i className="fas fa-clock text-green-500" aria-hidden="true"></i>
                      <span>{tour.duration}</span>
                    </div>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex items-center gap-1">
                      {renderStars(tour.rating)}
                    </div>
                    <span className="text-sm text-gray-600">
                      {tour.rating} ({tour.reviews} reviews)
                    </span>
                  </div>

                  {/* Highlights */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">Highlights:</h4>
                    <div className="flex flex-wrap gap-2">
                      {tour.highlights.map((highlight, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 bg-green-50 text-green-700 text-xs rounded-full border border-green-200"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Price and CTA */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-baseline gap-2">
                      {tour.discount > 0 ? (
                        <>
                          <span className="text-2xl font-bold text-green-600">
                            ${calculateDiscountedPrice(tour.price, tour.discount)}
                          </span>
                          <span className="text-lg text-gray-500 line-through">
                            ${tour.price}
                          </span>
                        </>
                      ) : (
                        <span className="text-2xl font-bold text-green-600">
                          ${tour.price}
                        </span>
                      )}
                      <span className="text-sm text-gray-500">per person</span>
                    </div>
                    
                    <Link
                      to={`/tour/${tour.id}`}
                      className="bg-gradient-to-r from-green-600 to-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-green-700 hover:to-blue-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
                    >
                      View Details
                    </Link>
                  </div>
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
          <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-3xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">
              Ready for Your Next Adventure?
            </h3>
            <p className="text-green-100 mb-6 max-w-2xl mx-auto">
              Explore our complete collection of tours and find the perfect adventure for you. 
              From beginner-friendly experiences to challenging expeditions, we have something for everyone.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/tours"
                className="bg-white text-green-600 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 shadow-lg"
              >
                <i className="fas fa-compass mr-2"></i>
                Browse All Tours
              </Link>
              <Link
                to="/experience"
                className="border-2 border-white text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-white hover:text-green-600 transform hover:scale-105 transition-all duration-300"
              >
                <i className="fas fa-star mr-2"></i>
                Explore Experiences
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
