// ReviewsModal.jsx
import { motion, AnimatePresence } from "motion/react";
import { useState, useMemo } from "react";
import { toast } from "react-toastify";
import { userContext } from "../../Context/UserContext";
import { useContext } from "react";

export default function ReviewsModal({ isOpen, onClose, reviews = [] }) {
  const { isSignedIn } = useContext(userContext);
  const [filterRate, setFilterRate] = useState("all");
  const [likes, setLikes] = useState({});
  const [expanded, setExpanded] = useState({});

  // --- Demo Comments ---
  const demoReviews = [
    {
      userName: "Sarah Johnson",
      userImg: "https://i.pravatar.cc/150?img=32",
      rate: 5,
      comment:
        "Absolutely amazing! The food was delicious, and the service was top-notch. I’ll definitely come back again.",
    },
    {
      userName: "Mohamed Ali",
      userImg: "https://i.pravatar.cc/150?img=56",
      rate: 4,
      comment:
        "Great atmosphere and friendly staff. The food was very tasty, although I wish the portion size was a bit bigger.",
    },
    {
      userName: "Emily Brown",
      userImg: "https://i.pravatar.cc/150?img=12",
      rate: 0,
      comment:
        "I didn’t get to try enough dishes to give a fair rating, but the place looks really cozy and welcoming.",
    },
    {
      userName: "David Lee",
      userImg: "https://i.pravatar.cc/150?img=41",
      rate: 3,
      comment:
        "It was okay, nothing special. Some dishes were nice, others were bland. Room for improvement.",
    },
    {
      userName: "Mona Ibrahim",
      userImg: "https://i.pravatar.cc/150?img=22",
      rate: 2,
      comment:
        "Not satisfied with the quality compared to the price. I expected better.",
    },
  ];

  const allReviews = [...demoReviews, ...reviews];

  const filteredReviews = useMemo(() => {
    if (filterRate === "all") return allReviews;
    return allReviews.filter((r) => Math.floor(r.rate) === Number(filterRate));
  }, [filterRate, allReviews]);

  const handleLike = (id) => {
    if (!isSignedIn) {
      toast.warn("You must be signed in to like reviews.");
      return;
    }
    setLikes((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const toggleExpand = (id) => {
    setExpanded((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const truncateText = (text, id) => {
    if (expanded[id] || text.length <= 120) return text;
    return text.slice(0, 120) + "...";
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/70 backdrop-blur-md flex justify-center items-center z-50 p-4"
        >
          <motion.div
            initial={{ y: 100, opacity: 0, scale: 0.9 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 100, opacity: 0, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 120, damping: 20 }}
            className="bg-white rounded-3xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-y-auto p-8"
          >
            {/* Header */}
            <div className="flex justify-between items-center border-b pb-4 mb-6">
              <h2 className="text-3xl font-bold text-green-600 flex items-center gap-2">
                <i className="fas fa-comments"></i> Reviews
              </h2>
              <span className="text-gray-500">{allReviews.length} total reviews</span>
              <button
                onClick={onClose}
                className="text-gray-500 hover:text-red-500 transition text-2xl"
              >
                <i className="fas fa-times-circle"></i>
              </button>
            </div>

            {/* Filter */}
            <div className="flex justify-between items-center mb-8">
              <div className="flex gap-2 flex-wrap">
                {["all", 5, 4, 3, 2, 1].map((val) => (
                  <button
                    key={val}
                    onClick={() => setFilterRate(val)}
                    className={`px-5 py-2 rounded-full text-sm font-semibold transition ${
                      filterRate === val
                        ? "bg-green-500 text-white shadow"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    {val === "all" ? "All" : `${val} ★`}
                  </button>
                ))}
              </div>
              <span className="text-gray-500 text-sm">
                {filteredReviews.length} reviews found
              </span>
            </div>

            {/* Reviews List */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredReviews.map((review, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  className="bg-gradient-to-br from-white to-gray-50 border border-gray-200 p-6 shadow-lg rounded-2xl relative hover:shadow-xl transition"
                >
                  {/* User */}
                  <div className="flex items-center gap-3">
                    <img
                      src={review.userImg}
                      alt={review.userName}
                      className="w-12 h-12 rounded-full object-cover border"
                      loading="lazy"
                    />
                    <div>
                      <p className="font-semibold text-gray-800">{review.userName}</p>
                      <div className="flex items-center gap-1 text-yellow-500">
                        {review.rate > 0 ? (
                          <>
                            {Array.from({ length: Math.floor(review.rate) }, (_, i) => (
                              <i key={i} className="fas fa-star"></i>
                            ))}
                            <span className="ml-2 text-xs text-gray-500">
                              {review.rate}/5
                            </span>
                          </>
                        ) : (
                          <span className="text-xs text-gray-400">No rating provided</span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Comment */}
                  <p className="text-gray-600 text-sm leading-relaxed mt-4">
                    {truncateText(review.comment, idx)}
                  </p>
                  {review.comment.length > 120 && (
                    <button
                      onClick={() => toggleExpand(idx)}
                      className="text-green-600 text-xs mt-1 hover:underline"
                    >
                      {expanded[idx] ? "Read less" : "Read more"}
                    </button>
                  )}

                  {/* Like Button */}
                  <div className="flex justify-between items-center mt-4">
                    <button
                      onClick={() => handleLike(idx)}
                      className={`text-xl transition ${
                        likes[idx]
                          ? "text-red-500 scale-110"
                          : "text-gray-400 hover:text-red-400"
                      }`}
                    >
                      <i className="fas fa-heart"></i>
                    </button>
                    <span className="text-xs text-gray-400">
                      {likes[idx] ? "You liked this" : "Be the first to like"}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
