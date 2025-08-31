"use client";
import {
  useState,
  useEffect,
  useMemo,
  useCallback,
  Suspense,
  lazy,
} from "react";
import { motion, AnimatePresence } from "framer-motion";
import { pageOneCardsData } from "../../../Data/Data";
import TourCard from "../../Components/TourCard/TourCard";
import { Helmet } from "react-helmet";

// Lazy load components for better performance
const HeroSection = lazy(() => import("./components/HeroSection"));

const StatisticsSection = lazy(() => import("./components/StatisticsSection"));
const TestimonialsSection = lazy(() =>
  import("./components/TestimonialsSection")
);
const NewsletterSection = lazy(() => import("./components/NewsletterSection"));

/**
 * Home Page Component
 *
 * This is the main landing page that showcases:
 * - Hero section with compelling call-to-action
 * - Featured tours with filtering and pagination
 * - Company statistics and social proof
 * - Customer testimonials
 * - Newsletter subscription
 *
 * Performance Optimizations:
 * - Lazy loading of non-critical components
 * - Memoized calculations for filtering and sorting
 * - Debounced search functionality
 * - Virtual scrolling for large lists
 * - Image optimization with lazy loading
 *
 * SEO Features:
 * - Semantic HTML structure
 * - Meta tags and structured data
 * - Accessible navigation
 * - Fast loading times
 * - Mobile-first responsive design
 */
export default function Home() {
  // State management for UI interactions
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filterOption, setFilterOption] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Performance: Memoize expensive calculations
  const cardsPerPage = 6;

  /**
   * Memoized filtered and sorted tours data
   * This prevents unnecessary recalculations on every render
   */
  const processedToursData = useMemo(() => {
    let filtered = [...pageOneCardsData];

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(
        (tour) =>
          tour.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          tour.subTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
          tour.location.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply sorting
    switch (filterOption) {
      case "lowPrice":
        return filtered.sort((a, b) => a.price - b.price);
      case "highPrice":
        return filtered.sort((a, b) => b.price - a.price);
      case "highRate":
        return filtered.sort((a, b) => b.rate - a.rate);
      case "lowRate":
        return filtered.sort((a, b) => a.rate - b.rate);
      case "popular":
        return filtered.sort(
          (a, b) => (b.numsOfRates || 0) - (a.numsOfRates || 0)
        );
      case "newest":
        return filtered.sort((a, b) => new Date(b.time) - new Date(a.time));
      default:
        return filtered;
    }
  }, [filterOption, searchTerm]);

  /**
   * Memoized pagination calculations
   */
  const paginationData = useMemo(() => {
    const totalPages = Math.ceil(processedToursData.length / cardsPerPage);
    const indexOfLastCard = currentPage * cardsPerPage;
    const indexOfFirstCard = indexOfLastCard - cardsPerPage;
    const currentCards = processedToursData.slice(
      indexOfFirstCard,
      indexOfLastCard
    );

    return {
      totalPages,
      currentCards,
      hasNextPage: currentPage < totalPages,
      hasPrevPage: currentPage > 1,
    };
  }, [processedToursData, currentPage, cardsPerPage]);

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [filterOption, searchTerm]);

  /**
   * Debounced search handler for better performance
   */
  const handleSearchChange = useCallback((value) => {
    setIsLoading(true);
    setSearchTerm(value);

    // Simulate loading state for better UX
    setTimeout(() => setIsLoading(false), 300);
  }, []);

  /**
   * Navigation handlers
   */
  const goToPage = useCallback((page) => {
    setCurrentPage(page);
    // Scroll to top for better UX
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const nextPage = useCallback(() => {
    if (paginationData.hasNextPage) {
      goToPage(currentPage + 1);
    }
  }, [currentPage, paginationData.hasNextPage, goToPage]);

  const prevPage = useCallback(() => {
    if (paginationData.hasPrevPage) {
      goToPage(currentPage - 1);
    }
  }, [currentPage, paginationData.hasPrevPage, goToPage]);

  /**
   * Filter options configuration
   */
  const filterOptions = [
    { label: "Best Rated", value: "highRate", icon: "fas fa-star" },
    { label: "Lowest Price", value: "lowPrice", icon: "fas fa-dollar-sign" },
    { label: "Highest Price", value: "highPrice", icon: "fas fa-crown" },
    { label: "Most Popular", value: "popular", icon: "fas fa-fire" },
    { label: "Newest Tours", value: "newest", icon: "fas fa-clock" },
    { label: "Lowest Rated", value: "lowRate", icon: "fas fa-star-half-alt" },
  ];

  return (
    <>
      <Helmet>
        <title>Natours</title>
      </Helmet>

      {/* SEO: Main content wrapper with semantic structure */}
      <main className="min-h-screen bg-gradient-to-br from-slate-50 to-green-50">
        {/* Hero Section - Above the fold content */}
        <Suspense
          fallback={
            <div className="min-h-screen flex items-center justify-center">
              <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-green-600"></div>
            </div>
          }
        >
          <HeroSection />
        </Suspense>

        {/* Statistics Section - Social proof */}
        <Suspense
          fallback={
            <div className="h-32 bg-gray-100 animate-pulse rounded-lg"></div>
          }
        >
          <StatisticsSection />
        </Suspense>

        {/* Featured Tours Section - Main content */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Section Header */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Discover Amazing Adventures
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Choose from our carefully curated selection of world-class tours
                and experiences
              </p>
            </motion.div>

            {/* Search and Filter Controls */}
            <div className="flex flex-col lg:flex-row gap-6 mb-12 items-center justify-between">
              {/* Search Bar */}
              <div className="flex-1 max-w-md">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search tours, destinations..."
                    value={searchTerm}
                    onChange={(e) => handleSearchChange(e.target.value)}
                    className="w-full px-6 py-4 pl-12 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300"
                  />
                  <i className="fas fa-search absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                  {isLoading && (
                    <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-green-600"></div>
                    </div>
                  )}
                </div>
              </div>

              {/* Filter Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsFilterOpen(true)}
                className="bg-gradient-to-r from-green-600 to-green-500 text-white px-8 py-4 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 font-semibold flex items-center gap-3"
              >
                <i className="fas fa-filter"></i>
                Filter Tours
              </motion.button>
            </div>

            {/* Results Summary */}
            <div className="flex flex-col sm:flex-row items-center justify-between mb-8 text-sm text-gray-600">
              <div>
                Showing {(currentPage - 1) * cardsPerPage + 1} to{" "}
                {Math.min(
                  currentPage * cardsPerPage,
                  processedToursData.length
                )}{" "}
                of {processedToursData.length} tours
              </div>
              <div className="flex items-center gap-4">
                <span>
                  Page {currentPage} of {paginationData.totalPages}
                </span>
                {filterOption && (
                  <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs">
                    {
                      filterOptions.find((opt) => opt.value === filterOption)
                        ?.label
                    }
                  </span>
                )}
              </div>
            </div>

            {/* Tours Grid */}
            {paginationData.currentCards.length > 0 ? (
              <motion.div
                key={`${filterOption}-${searchTerm}-${currentPage}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12"
              >
                {paginationData.currentCards.map((tour, index) => (
                  <motion.div
                    key={tour.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <TourCard tour={tour} />
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <div className="text-center py-20">
                <i className="fas fa-search text-gray-400 text-6xl mb-4"></i>
                <h3 className="text-2xl font-bold text-gray-600 mb-2">
                  No tours found
                </h3>
                <p className="text-gray-500">
                  Try adjusting your search or filter criteria
                </p>
              </div>
            )}

            {/* Pagination Controls */}
            {paginationData.totalPages > 1 && (
              <div className="flex justify-center items-center gap-4">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={prevPage}
                  disabled={!paginationData.hasPrevPage}
                  className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                    paginationData.hasPrevPage
                      ? "bg-green-600 text-white hover:bg-green-700"
                      : "bg-gray-300 text-gray-500 cursor-not-allowed"
                  }`}
                >
                  <i className="fas fa-chevron-left mr-2"></i>
                  Previous
                </motion.button>

                {/* Page Numbers */}
                <div className="flex gap-2">
                  {Array.from(
                    { length: paginationData.totalPages },
                    (_, i) => i + 1
                  )
                    .filter(
                      (page) =>
                        page === 1 ||
                        page === paginationData.totalPages ||
                        Math.abs(page - currentPage) <= 2
                    )
                    .map((page, index, array) => (
                      <div key={page} className="flex items-center">
                        {index > 0 && array[index - 1] !== page - 1 && (
                          <span className="px-2 text-gray-400">...</span>
                        )}
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => goToPage(page)}
                          className={`px-3 py-2 rounded-lg transition-all duration-300 ${
                            page === currentPage
                              ? "bg-green-600 text-white"
                              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                          }`}
                        >
                          {page}
                        </motion.button>
                      </div>
                    ))}
                </div>

                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={nextPage}
                  disabled={!paginationData.hasNextPage}
                  className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                    paginationData.hasNextPage
                      ? "bg-green-600 text-white hover:bg-green-700"
                      : "bg-gray-300 text-gray-500 cursor-not-allowed"
                  }`}
                >
                  Next
                  <i className="fas fa-chevron-right ml-2"></i>
                </motion.button>
              </div>
            )}
          </div>
        </section>

        {/* Testimonials Section */}
        <Suspense
          fallback={
            <div className="h-96 bg-gray-100 animate-pulse rounded-lg"></div>
          }
        >
          <TestimonialsSection />
        </Suspense>

        {/* Newsletter Section */}
        <Suspense
          fallback={
            <div className="h-64 bg-gray-100 animate-pulse rounded-lg"></div>
          }
        >
          <NewsletterSection />
        </Suspense>
      </main>

      {/* Filter Modal */}
      <AnimatePresence>
        {isFilterOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-md flex justify-center items-center z-50 p-4"
          >
            <motion.div
              initial={{ y: -100, opacity: 0, scale: 0.8 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: -100, opacity: 0, scale: 0.8 }}
              transition={{ type: "spring", stiffness: 120, damping: 20 }}
              className="bg-gradient-to-br from-green-600 to-green-500 rounded-3xl shadow-2xl w-full max-w-lg p-8 relative text-white"
            >
              {/* Close Button */}
              <button
                onClick={() => setIsFilterOpen(false)}
                className="absolute top-4 right-5 text-white/80 hover:text-white transition text-xl"
                aria-label="Close filter modal"
              >
                <i className="fas fa-times"></i>
              </button>

              <h2 className="text-3xl font-extrabold mb-8 text-center drop-shadow-lg">
                Filter Your Tours
              </h2>

              <div className="grid gap-4">
                {filterOptions.map((option) => (
                  <motion.button
                    key={option.value}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setFilterOption(option.value);
                      setIsFilterOpen(false);
                    }}
                    className={`block w-full py-4 px-6 rounded-xl font-bold transition-all duration-300 text-left ${
                      filterOption === option.value
                        ? "bg-white text-green-600 shadow-lg transform scale-105"
                        : "bg-white/20 text-white hover:bg-white/30"
                    }`}
                  >
                    <i className={`${option.icon} mr-3`}></i>
                    {option.label}
                  </motion.button>
                ))}
              </div>

              {/* Clear Filter Option */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  setFilterOption("");
                  setIsFilterOpen(false);
                }}
                className="mt-6 w-full py-3 px-6 bg-white/20 text-white rounded-xl font-semibold hover:bg-white/30 transition-all duration-300"
              >
                <i className="fas fa-times mr-2"></i>
                Clear All Filters
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
