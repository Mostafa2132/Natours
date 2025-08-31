"use client";
import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Helmet } from "react-helmet";
import { toast } from "react-toastify";

export default function Admin() {
  const [bookings, setBookings] = useState([]);
  const [filteredBookings, setFilteredBookings] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedBooking, setSelectedBooking] = useState(null);

  // Load bookings from localStorage on component mount
  useEffect(() => {
    const savedBookings = localStorage.getItem("tourBookings");
    if (savedBookings) {
      const parsedBookings = JSON.parse(savedBookings);
      setBookings(parsedBookings);
      setFilteredBookings(parsedBookings);
    }
  }, []);

  // Filter bookings based on search and status
  useEffect(() => {
    let filtered = bookings;

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(booking => 
        booking.tourTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
        booking.contactEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
        booking.contactPhone.includes(searchTerm)
      );
    }

    // Filter by status
    if (statusFilter !== "all") {
      filtered = filtered.filter(booking => booking.status === statusFilter);
    }

    setFilteredBookings(filtered);
  }, [searchTerm, statusFilter, bookings]);

  const updateBookingStatus = (bookingId, newStatus) => {
    const updatedBookings = bookings.map(booking => 
      booking.id === bookingId ? { ...booking, status: newStatus } : booking
    );
    setBookings(updatedBookings);
    localStorage.setItem("tourBookings", JSON.stringify(updatedBookings));
    toast.success("Booking status updated successfully");
  };

  const deleteBooking = (bookingId) => {
    if (window.confirm("Are you sure you want to delete this booking?")) {
      const updatedBookings = bookings.filter(booking => booking.id !== bookingId);
      setBookings(updatedBookings);
      localStorage.setItem("tourBookings", JSON.stringify(updatedBookings));
      toast.success("Booking deleted successfully");
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "pending": return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "confirmed": return "bg-green-100 text-green-800 border-green-200";
      case "cancelled": return "bg-red-100 text-red-800 border-red-200";
      case "completed": return "bg-blue-100 text-blue-800 border-blue-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const exportBookings = () => {
    const csvContent = "data:text/csv;charset=utf-8," + 
      "Tour,Email,Phone,Date,Participants,Status\n" +
      filteredBookings.map(booking => 
        `${booking.tourTitle},${booking.contactEmail},${booking.contactPhone},${booking.startDate},${booking.participants},${booking.status}`
      ).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "tour_bookings.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
<>
     <Helmet>
        <title>Admin Dashboard </title>
      </Helmet>
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Tour Bookings Admin</h1>
              <p className="text-gray-600 mt-2">Manage and monitor all tour bookings</p>
            </div>
            <div className="flex gap-3 mt-4 md:mt-0">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={exportBookings}
                className="bg-green-600 text-white px-6 py-2 rounded-xl hover:bg-green-700 transition-colors"
              >
                <i className="fas fa-download mr-2"></i>
                Export CSV
              </motion.button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
            <div className="bg-blue-50 p-4 rounded-xl border border-blue-200">
              <div className="flex items-center">
                <i className="fas fa-calendar text-blue-500 text-2xl mr-3"></i>
                <div>
                  <p className="text-sm text-blue-600">Total Bookings</p>
                  <p className="text-2xl font-bold text-blue-800">{bookings.length}</p>
                </div>
              </div>
            </div>
            <div className="bg-yellow-50 p-4 rounded-xl border border-yellow-200">
              <div className="flex items-center">
                <i className="fas fa-clock text-yellow-500 text-2xl mr-3"></i>
                <div>
                  <p className="text-sm text-yellow-600">Pending</p>
                  <p className="text-2xl font-bold text-yellow-800">
                    {bookings.filter(b => b.status === "pending").length}
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-green-50 p-4 rounded-xl border border-green-200">
              <div className="flex items-center">
                <i className="fas fa-check text-green-500 text-2xl mr-3"></i>
                <div>
                  <p className="text-sm text-green-600">Confirmed</p>
                  <p className="text-2xl font-bold text-green-800">
                    {bookings.filter(b => b.status === "confirmed").length}
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-blue-50 p-4 rounded-xl border border-blue-200">
              <div className="flex items-center">
                <i className="fas fa-users text-blue-500 text-2xl mr-3"></i>
                <div>
                  <p className="text-sm text-blue-600">Total Participants</p>
                  <p className="text-2xl font-bold text-blue-800">
                    {bookings.reduce((sum, b) => sum + b.participants, 0)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
              <input
                type="text"
                placeholder="Search by tour name, email, or phone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
            <div className="md:w-48">
              <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="cancelled">Cancelled</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          </div>
        </div>

        {/* Bookings Table */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tour</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contact</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Participants</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredBookings.map((booking) => (
                  <motion.tr
                    key={booking.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <img
                          src={booking.tourImage}
                          alt={booking.tourTitle}
                          className="w-12 h-12 rounded-lg object-cover mr-3"
                        />
                        <div>
                          <div className="text-sm font-medium text-gray-900">{booking.tourTitle}</div>
                          <div className="text-sm text-gray-500">{booking.tourSubtitle}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{booking.contactEmail}</div>
                      <div className="text-sm text-gray-500">{booking.contactPhone}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{new Date(booking.startDate).toLocaleDateString()}</div>
                      <div className="text-sm text-gray-500">{booking.preferredTime || "Any time"}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{booking.participants} people</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <select
                        value={booking.status}
                        onChange={(e) => updateBookingStatus(booking.id, e.target.value)}
                        className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(booking.status)}`}
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="cancelled">Cancelled</option>
                        <option value="completed">Completed</option>
                      </select>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex gap-2">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setSelectedBooking(booking)}
                          className="text-blue-600 hover:text-blue-900"
                        >
                          <i className="fas fa-eye"></i>
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => deleteBooking(booking.id)}
                          className="text-red-600 hover:text-red-900"
                        >
                          <i className="fas fa-trash"></i>
                        </motion.button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredBookings.length === 0 && (
            <div className="text-center py-12">
              <i className="fas fa-inbox text-gray-400 text-4xl mb-4"></i>
              <p className="text-gray-500">No bookings found</p>
            </div>
          )}
        </div>
      </div>

      {/* Booking Details Modal */}
      {selectedBooking && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex justify-center items-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="bg-gradient-to-r from-green-600 to-green-500 text-white p-6 rounded-t-3xl relative">
              <button
                onClick={() => setSelectedBooking(null)}
                className="absolute top-4 right-5 z-10 text-white/80 hover:text-white transition text-xl"
              >
                <i className="fas text-2xl fa-times"></i>
              </button>
              <h2 className="text-2xl font-extrabold text-center drop-shadow-lg">
                Booking Details
              </h2>
            </div>

            <div className="p-6 space-y-6">
              {/* Tour Info */}
              <div className="bg-green-50 p-4 rounded-xl border border-green-200">
                <div className="flex items-center gap-4">
                  <img 
                    src={selectedBooking.tourImage} 
                    alt={selectedBooking.tourTitle}
                    className="w-20 h-20 rounded-xl object-cover"
                  />
                  <div>
                    <h3 className="font-bold text-green-800 text-lg">{selectedBooking.tourTitle}</h3>
                    <p className="text-green-600 text-sm">{selectedBooking.tourSubtitle}</p>
                  </div>
                </div>
              </div>

              {/* Booking Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
                  <p className="text-gray-900">{new Date(selectedBooking.startDate).toLocaleDateString()}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Time</label>
                  <p className="text-gray-900">{selectedBooking.preferredTime || "Any time"}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Participants</label>
                  <p className="text-gray-900">{selectedBooking.participants} people</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                  <p className="text-gray-900 capitalize">{selectedBooking.status}</p>
                </div>
              </div>

              {/* Contact Info */}
              <div className="bg-gray-50 p-4 rounded-xl">
                <h4 className="font-semibold text-gray-800 mb-3">Contact Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <p className="text-gray-900">{selectedBooking.contactEmail}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                    <p className="text-gray-900">{selectedBooking.contactPhone}</p>
                  </div>
                </div>
              </div>

              {/* Additional Info */}
              {selectedBooking.dietaryRequirements && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Dietary Requirements</label>
                  <p className="text-gray-900">{selectedBooking.dietaryRequirements}</p>
                </div>
              )}

              {selectedBooking.accommodationPreference && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Accommodation Preference</label>
                  <p className="text-gray-900">{selectedBooking.accommodationPreference}</p>
                </div>
              )}

              {selectedBooking.specialRequests && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Special Requests</label>
                  <p className="text-gray-900">{selectedBooking.specialRequests}</p>
                </div>
              )}

              {/* Emergency Contact */}
              {(selectedBooking.emergencyContactName || selectedBooking.emergencyContactPhone) && (
                <div className="bg-red-50 p-4 rounded-xl border border-red-200">
                  <h4 className="font-semibold text-red-800 mb-3">Emergency Contact</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {selectedBooking.emergencyContactName && (
                      <div>
                        <label className="block text-sm font-medium text-red-700 mb-1">Name</label>
                        <p className="text-red-900">{selectedBooking.emergencyContactName}</p>
                      </div>
                    )}
                    {selectedBooking.emergencyContactPhone && (
                      <div>
                        <label className="block text-sm font-medium text-red-700 mb-1">Phone</label>
                        <p className="text-red-900">{selectedBooking.emergencyContactPhone}</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </div>
</>
  );
}
