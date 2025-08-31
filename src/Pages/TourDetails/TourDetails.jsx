/**
 * TourDetails - Optimized Tour Details Page
 * Features: Performance, SEO, Accessibility, Responsive Design
 */

import { useParams } from "react-router-dom";
import { tourCardDetails } from "../../../Data/Data";
import { userContext } from "../../Context/UserContext";
import { useContext, useState, useMemo, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "react-toastify";
import ReviewsModal from "../../Components/ReviewsModal/ReviewsModal";

// Utility Components
const LoadingSpinner = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-green-500 mx-auto"></div>
  </div>
);

const AnimatedItem = ({ children, delay = 0, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay }}
    className={className}
  >
    {children}
  </motion.div>
);

// Main Components
const TourHero = ({ tour }) => (
  <div
    style={{
      clipPath: "polygon(0 0, 100% 0, 100% 65%, 0% 100%)",
      backgroundImage: `url(${tour.img})`,
    }}
    className="mt-20 relative bg-cover bg-center min-h-[80vh]"
  >
    <div
      style={{ clipPath: "polygon(0 0, 100% 0, 100% 65%, 0% 100%)" }}
      className="layer bg-green-700/50 absolute flex flex-col items-center justify-center inset-0"
    >
      <AnimatedItem>
        <h2 className="text-white text-3xl md:text-4xl font-bold bg-green-600/70 px-3 py-1 tracking-wide rounded-lg">
          {tour.title}
        </h2>
      </AnimatedItem>
      <AnimatedItem delay={0.2}>
        <h2 className="text-white ms-4 text-3xl md:text-4xl font-bold tracking-wide bg-green-600 px-3 py-1 inline-block mt-2 rounded-lg">
          {tour.subTitle}
        </h2>
      </AnimatedItem>
      <AnimatedItem
        delay={0.4}
        className="flex items-center mt-5 gap-6 uppercase text-white text-sm md:text-base"
      >
        <span className="font-bold">
          <i className="fa-solid fa-clock mr-2"></i> {tour.duration}
        </span>
        <span className="font-bold">
          <i className="fa-solid fa-location-dot mr-2"></i> {tour.location}
        </span>
      </AnimatedItem>
    </div>
  </div>
);

const QuickFacts = ({ facts }) => (
  <div className="space-y-6 pt-8 mb-12">
    {facts?.map((fact, idx) => (
      <motion.li
        key={idx}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: idx * 0.1 }}
        className="flex items-center text-gray-700 uppercase gap-3"
      >
        <i className={`fa-solid text-2xl text-green-500 ${fact?.icon}`}></i>
        <span className="font-semibold">{fact?.label}</span>
        <span className="text-gray-500 ms-4 normal-case">{fact?.value}</span>
      </motion.li>
    ))}
  </div>
);

const TourGuides = ({ guides }) => (
  <div className="space-y-6 pt-8 mb-12">
    {guides?.map((guide, idx) => (
      <motion.li
        key={idx}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: idx * 0.1 }}
        className="flex items-center text-gray-600 gap-3"
      >
        <img
          src={guide.img}
          className="w-12 h-12 rounded-full object-cover"
          alt={guide.name}
          loading="lazy"
        />
        <div>
          <span className="font-semibold">{guide.name}</span>
          <p className="text-gray-500">{guide.role}</p>
          <span className="text-yellow-500">
            {Array.from({ length: guide.rate }, (_, i) => (
              <i key={i} className="fa-solid fa-star"></i>
            ))}
          </span>
        </div>
      </motion.li>
    ))}
  </div>
);

const TourImages = ({ images }) => (
  <div
    style={{ clipPath: "polygon(0 0, 100% 0, 100% 75%, 0% 100%)" }}
    className="grid grid-cols-3 justify-center my-20"
  >
    {images?.map((img, idx) => (
      <motion.img
        key={idx}
        src={img.img}
        alt={`Tour Image ${idx + 1}`}
        className="w-full h-auto shadow-md"
        loading="lazy"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: idx * 0.2 }}
      />
    ))}
  </div>
);

const LocationMap = ({ location }) => (
  <div
    style={{ clipPath: "polygon(0 0, 100% 0, 100% 70%, 0% 100%)" }}
    className="grid grid-cols-3 justify-center my-10"
  >
    <iframe
      src={`https://www.google.com/maps?q=${encodeURIComponent(
        location
      )}&output=embed`}
      title="Tour Location"
      className="w-full h-[500px] col-span-3 rounded-lg shadow-md"
      allowFullScreen
      loading="lazy"
    />
  </div>
);

const CustomerReviews = ({ reviews, onBookingClick, onShowAll }) => (
  <div className="bg-green-600 p-4">
    <div
      className={`py-8 gap-4 ${
        reviews?.length < 3
          ? "flex justify-center flex-wrap"
          : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
      }`}
    >
      {reviews?.slice(0, 3).map((review, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: idx * 0.1 }}
          className="bg-white space-y-3 p-4 shadow rounded-2xl w-full max-w-sm"
        >
          <div className="flex items-center gap-4">
            <img
              src={review.userImg}
              className="size-10 rounded-full object-cover"
              alt={review.userName}
              loading="lazy"
            />
            <span className="font-semibold text-gray-500">
              {review.userName}
            </span>
          </div>
          <p className="text-gray-600 text-sm">{review.comment}</p>
        </motion.div>
      ))}
    </div>
    <motion.button
      onClick={onShowAll}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="bg-white text-gray-600 py-2 w-fit mx-auto block px-4 rounded-lg shadow hover:bg-green-50 hover:text-green-600 transition-all duration-300"
    >
      Show All Reviews <i className="fas fa-chevron-down"></i>{" "}
    </motion.button>
  </div>
);


const CallToAction = ({ tour, onBookingClick }) => (
  <div className="py-12 px-4">
    <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg flex flex-col md:flex-row items-center md:items-center justify-between p-6 md:py-8 gap-6">
      <div className="flex -space-x-6 justify-center md:justify-start">
        <div className="w-16 h-16 rounded-full bg-green-500 flex items-center justify-center text-white text-2xl font-bold shadow-md">
          <span className="text-3xl">♛</span>
        </div>
        {tour.bookImgs?.map((img, idx) => (
          <img
            key={idx}
            src={img.img}
            alt={`Tour Image ${idx + 1}`}
            className="w-16 h-16 rounded-full object-cover shadow-md"
            loading="lazy"
          />
        ))}
      </div>
      <div className="flex-1 text-center md:text-left px-2">
        <h2 className="text-green-500 font-semibold text-lg">
          WHAT ARE YOU WAITING FOR?
        </h2>
        <p className="text-gray-600 text-sm mt-1">
          {tour.duration} days. 1 adventure. Infinite memories. Make it yours
          today!
        </p>
      </div>
      <motion.button
        onClick={onBookingClick}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="bg-green-500 hover:bg-green-600 text-white text-sm font-semibold px-6 py-2 rounded-full transition-all duration-300 shadow-md"
      >
        BOOK TOUR
      </motion.button>
    </div>
  </div>
);

// Form Components
const FormField = ({ label, icon, children, className = "" }) => (
  <div className={className}>
    <label className="block text-gray-700 font-semibold mb-2">
      <i className={`fas ${icon} text-green-500 mr-2`}></i>
      {label}
    </label>
    {children}
  </div>
);

const BookingModal = ({
  isOpen,
  onClose,
  tour,
  bookingData,
  onSubmit,
  onChange,
}) => (
  <AnimatePresence>
    {isOpen && (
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
          className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-green-600 to-green-500 text-white p-6 rounded-t-3xl relative">
            <button
              onClick={onClose}
              className="absolute top-4 right-5 text-white/80 z-10 hover:text-white transition text-xl"
              aria-label="Close modal"
            >
              <i className="fas text-2xl fa-times"></i>
            </button>
            <h2 className="text-3xl font-extrabold text-center drop-shadow-lg">
              Book Tour: {tour.title}
            </h2>
            <p className="text-center mt-2 text-green-100">
              Fill in the details below to complete your booking
            </p>
          </div>

          {/* Form */}
          <form onSubmit={onSubmit} className="p-6 space-y-6">
            {/* Tour Info */}
            <div className="bg-green-50 p-4 rounded-xl border border-green-200">
              <div className="flex items-center gap-4">
                <img
                  src={tour.img}
                  alt={tour.title}
                  className="w-20 h-20 rounded-xl object-cover"
                  loading="lazy"
                />
                <div className="flex-1">
                  <h3 className="font-bold text-green-800 text-lg">
                    {tour.title}
                  </h3>
                  <p className="text-green-600 text-sm mb-2">{tour.subTitle}</p>
                  <div className="grid grid-cols-2 gap-3 text-sm text-green-700">
                    <span>
                      <i className="fas fa-clock mr-1"></i>
                      {tour.duration}
                    </span>
                    <span>
                      <i className="fas fa-location-dot mr-1"></i>
                      {tour.location}
                    </span>
                    <span>
                      <i className="fas fa-arrow-trend-up mr-1"></i>
                      {tour.diffculty}
                    </span>
                    <span>
                      <i className="fas fa-calendar mr-1"></i>
                      {tour.time}
                    </span>
                  </div>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-green-200 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-yellow-500">
                    {Array.from({ length: Math.floor(tour.rate) }, (_, i) => (
                      <i key={i} className="fas fa-star text-sm"></i>
                    ))}
                  </span>
                  <span className="text-green-700 text-sm font-medium">
                    {tour.rate}/5 ({tour.numsOfRates || 0} reviews)
                  </span>
                </div>
                {tour.price && (
                  <div className="text-right">
                    <span className="text-2xl font-bold text-green-600">
                      ${tour.price}
                    </span>
                    {tour.discount && (
                      <span className="text-sm text-red-500 ml-2 line-through">
                        ${Math.round(tour.price * (1 + tour.discount / 100))}
                      </span>
                    )}
                    <p className="text-xs text-green-600">per person</p>
                  </div>
                )}
              </div>
            </div>

            {/* Form Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField label="Tour Start Date" icon="fa-calendar">
                <input
                  type="date"
                  name="startDate"
                  value={bookingData.startDate}
                  onChange={onChange}
                  required
                  min={new Date().toISOString().split("T")[0]}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300"
                />
              </FormField>
              <FormField label="Preferred Time" icon="fa-clock">
                <select
                  name="preferredTime"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300"
                >
                  <option value="">Any time</option>
                  <option value="morning">Morning (6 AM - 12 PM)</option>
                  <option value="afternoon">Afternoon (12 PM - 6 PM)</option>
                  <option value="evening">Evening (6 PM - 10 PM)</option>
                </select>
              </FormField>
              <FormField label="Number of Participants" icon="fa-users">
                <select
                  name="participants"
                  value={bookingData.participants}
                  onChange={onChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300"
                >
                  {Array.from(
                    { length: Math.min(20, tour.numsOfPeople || 10) },
                    (_, i) => i + 1
                  ).map((num) => (
                    <option key={num} value={num}>
                      {num} {num === 1 ? "person" : "people"}
                    </option>
                  ))}
                </select>
              </FormField>
              <FormField label="Tour Type" icon="fa-tag">
                <div className="px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl text-gray-700">
                  <span className="font-medium">
                    {tour.title} {tour.subTitle}
                  </span>
                  <p className="text-sm text-gray-500 mt-1">
                    Difficulty: {tour.diffculty}
                  </p>
                </div>
              </FormField>
              <FormField label="Phone Number" icon="fa-phone">
                <input
                  type="tel"
                  name="contactPhone"
                  value={bookingData.contactPhone}
                  onChange={onChange}
                  required
                  placeholder="+966 50 123 4567"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300"
                />
              </FormField>
              <FormField label="Email Address" icon="fa-envelope">
                <input
                  type="email"
                  name="contactEmail"
                  value={bookingData.contactEmail}
                  onChange={onChange}
                  required
                  placeholder="example@email.com"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300"
                />
              </FormField>
              <FormField label="Dietary Requirements" icon="fa-utensils">
                <select
                  name="dietaryRequirements"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300"
                >
                  <option value="">No special requirements</option>
                  <option value="vegetarian">Vegetarian</option>
                  <option value="vegan">Vegan</option>
                  <option value="gluten-free">Gluten Free</option>
                  <option value="halal">Halal</option>
                  <option value="kosher">Kosher</option>
                </select>
              </FormField>
              <FormField label="Accommodation Preference" icon="fa-bed">
                <select
                  name="accommodationPreference"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300"
                >
                  <option value="">Standard</option>
                  <option value="single">Single Room</option>
                  <option value="double">Double Room</option>
                  <option value="shared">Shared Dormitory</option>
                </select>
              </FormField>
              <FormField label="Emergency Contact Name" icon="fa-user-shield">
                <input
                  type="text"
                  name="emergencyContactName"
                  placeholder="Full name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300"
                />
              </FormField>
              <FormField label="Emergency Contact Phone" icon="fa-phone">
                <input
                  type="tel"
                  name="emergencyContactPhone"
                  placeholder="+966 50 123 4567"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300"
                />
              </FormField>
            </div>

            <FormField label="Special Requests (Optional)" icon="fa-comment">
              <textarea
                name="specialRequests"
                value={bookingData.specialRequests}
                onChange={onChange}
                rows="3"
                placeholder="Any special requests, medical conditions, or additional notes..."
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300 resize-none"
              ></textarea>
            </FormField>

            {/* Submit Button */}
            <div className="pt-4">
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-gradient-to-r from-green-600 to-green-500 text-white font-bold py-4 px-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 text-lg relative overflow-hidden group"
              >
                <span className="relative z-10 flex items-center justify-center">
                  <i className="fas fa-check mr-2"></i>Confirm Booking
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-green-700 to-green-600 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              </motion.button>
              <div className="mt-3 text-center">
                <p className="text-xs text-gray-500">
                  By clicking &quot;Confirm Booking&quot;, you agree to our{" "}
                  <a href="#" className="text-green-600 hover:underline">
                    Terms & Conditions
                  </a>{" "}
                  and{" "}
                  <a href="#" className="text-green-600 hover:underline">
                    Privacy Policy
                  </a>
                </p>
              </div>
            </div>

            {/* Tour Highlights & What's Included */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-blue-50 p-4 rounded-xl border border-blue-200">
                <h4 className="font-semibold text-blue-800 mb-3 flex items-center">
                  <i className="fas fa-lightbulb text-blue-500 mr-2"></i>Tour
                  Highlights
                </h4>
                <div className="grid grid-cols-1 gap-3 text-sm">
                  <div className="flex items-center gap-2">
                    <i className="fas fa-map-marker-alt text-blue-500"></i>
                    <span className="text-blue-700">
                      Location: {tour.location}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <i className="fas fa-clock text-blue-500"></i>
                    <span className="text-blue-700">
                      Duration: {tour.duration}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <i className="fas fa-users text-blue-500"></i>
                    <span className="text-blue-700">
                      Max Group: {tour.numsOfPeople} people
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <i className="fas fa-calendar-alt text-blue-500"></i>
                    <span className="text-blue-700">Season: {tour.time}</span>
                  </div>
                </div>
              </div>
              <div className="bg-green-50 p-4 rounded-xl border border-green-200">
                <h4 className="font-semibold text-green-800 mb-3 flex items-center">
                  <i className="fas fa-check-circle text-green-500 mr-2"></i>
                  What&apos;s Included
                </h4>
                <div className="grid grid-cols-1 gap-3 text-sm">
                  <div className="flex items-center gap-2">
                    <i className="fas fa-shield-alt text-green-500"></i>
                    <span className="text-green-700">Safety Equipment</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <i className="fas fa-user-tie text-green-500"></i>
                    <span className="text-green-700">Professional Guides</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <i className="fas fa-utensils text-green-500"></i>
                    <span className="text-green-700">Meals (if specified)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <i className="fas fa-car text-green-500"></i>
                    <span className="text-green-700">Transportation</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center text-sm text-gray-500">
              <p>
                <i className="fas fa-info-circle text-green-500 mr-1"></i>
                We&apos;ll contact you within 24 hours to confirm your booking
              </p>
              <p className="mt-1">
                <i className="fas fa-shield-alt text-green-500 mr-1"></i>All
                tours include safety equipment and professional guides
              </p>
            </div>
          </form>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);

// Main Component
export default function TourDetails() {
  const { isSignedIn } = useContext(userContext);
  const [isReviewsModalOpen, setIsReviewsModalOpen] = useState(false);

  const { id } = useParams();
  const tour = useMemo(
    () => tourCardDetails.find((tour) => tour.id == id),
    [id]
  );
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [bookingData, setBookingData] = useState({
    startDate: "",
    participants: 1,
    specialRequests: "",
    contactPhone: "",
    contactEmail: "",
  });

  const handleBookingClick = useCallback(() => {
    if (!isSignedIn) {
      toast.warn("Please sign in to book a tour.");
      return;
    }
    setIsBookingModalOpen(true);
  }, [isSignedIn]);

  const handleInputChange = useCallback((e) => {
    const { name, value } = e.target;
    setBookingData((prev) => ({ ...prev, [name]: value }));
  }, []);

  const handleBookingSubmit = useCallback(
    (e) => {
      e.preventDefault();
      const newBooking = {
        id: Date.now().toString(),
        tourId: tour.id,
        tourTitle: tour.title,
        tourSubtitle: tour.subTitle,
        tourImage: tour.img,
        startDate: bookingData.startDate,
        participants: bookingData.participants,
        specialRequests: bookingData.specialRequests,
        contactPhone: bookingData.contactPhone,
        contactEmail: bookingData.contactEmail,
        preferredTime: e.target.preferredTime?.value || "",
        dietaryRequirements: e.target.dietaryRequirements?.value || "",
        accommodationPreference: e.target.accommodationPreference?.value || "",
        emergencyContactName: e.target.emergencyContactName?.value || "",
        emergencyContactPhone: e.target.emergencyContactPhone?.value || "",
        status: "pending",
        createdAt: new Date().toISOString(),
      };
      const existingBookings = JSON.parse(
        localStorage.getItem("tourBookings") || "[]"
      );
      localStorage.setItem(
        "tourBookings",
        JSON.stringify([...existingBookings, newBooking])
      );
      toast.success(
        "Your booking request has been submitted! We'll be in touch soon."
      );
      setIsBookingModalOpen(false);
      setBookingData({
        startDate: "",
        participants: 1,
        specialRequests: "",
        contactPhone: "",
        contactEmail: "",
      });
    },
    [tour, bookingData]
  );

  // SEO optimization
  useEffect(() => {
    if (tour) {
      document.title = `${tour.title} - ${tour.subTitle} | Natours`;
      const metaDescription = document.querySelector(
        'meta[name="description"]'
      );
      if (metaDescription)
        metaDescription.setAttribute(
          "content",
          `Book ${tour.title} - ${tour.subTitle}. ${tour.duration} days of adventure in ${tour.location}. Professional guides, safety equipment included.`
        );

      const structuredData = {
        "@context": "https://schema.org",
        "@type": "TouristAttraction",
        name: tour.title,
        description: tour.subTitle,
        image: tour.img,
        url: `${window.location.origin}/tour/${tour.id}`,
        address: { "@type": "PostalAddress", addressLocality: tour.location },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: tour.rate || 5,
          reviewCount: tour.numsOfRates || 0,
        },
        offers: {
          "@type": "Offer",
          price: tour.price,
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
        },
      };

      const existingScript = document.querySelector(
        "script[data-tour-structured]"
      );
      if (existingScript) existingScript.remove();

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.setAttribute("data-tour-structured", "true");
      script.textContent = JSON.stringify(structuredData);
      document.head.appendChild(script);
    }
  }, [tour]);

  if (!tour) return <LoadingSpinner />;

  return (
    <>
      <TourHero tour={tour} />

      <div className="max-w-[83rem] mx-auto px-4 sm:px-6 lg:px-8 my-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div className="left_sec">
            <AnimatedItem>
              <h2 className="text-2xl font-bold text-green-600 uppercase">
                Quick Facts
              </h2>
            </AnimatedItem>
            <QuickFacts facts={tour.quickFacts} />
            <AnimatedItem delay={0.2}>
              <h3 className="text-2xl font-bold text-green-600 uppercase">
                Your Tour Guides
              </h3>
            </AnimatedItem>
            <TourGuides guides={tour.guides} />
          </div>
          <AnimatedItem
            delay={0.3}
            className="right_sec bg-white shadow-lg rounded-xl p-8"
          >
            <h4 className="text-2xl font-bold text-green-600 mb-6">
              About The Mountain Biker
            </h4>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Arguably the most exciting and dreaded mountain biking trail in
              India, the Manali-Leh trail takes you through the best of the
              Himalayas. Starting from Manali, the route stretches over the
              Himalayas and spans up to Khardungla - the highest motorable road
              in the world.
            </p>
            <p className="text-gray-600 leading-relaxed">
              The fact that this trail traverses some of the most grueling
              passes of the Lesser Himalayas along with the colossal nature in
              the backdrop, makes it one of the most challenging rides to
              accomplish. Dare to complete it at least once in a lifetime and
              live to narrate the stories of real thrill.
            </p>
          </AnimatedItem>
        </div>
      </div>

      <TourImages images={tour.bookImgs} />
      <LocationMap location={tour.location} />
       <CustomerReviews
        reviews={tour.coments}
        onBookingClick={handleBookingClick}
        onShowAll={() => setIsReviewsModalOpen(true)}
      />

      <CallToAction tour={tour} onBookingClick={handleBookingClick} />

      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        tour={tour}
        bookingData={bookingData}
        onSubmit={handleBookingSubmit}
        onChange={handleInputChange}
      />
  
      <ReviewsModal
        isOpen={isReviewsModalOpen}
        onClose={() => setIsReviewsModalOpen(false)}
        reviews={tour.coments}
      />
    </>
  );
}
