import React, { useState } from 'react';
import axios from 'axios';
import { Send, CheckCircle2, AlertTriangle, MessageSquareHeart, Star, Sparkles } from 'lucide-react';

export default function QueryForms() {
  // 1. Machine Location Inquiry & Packaging Food Suggestion Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    queryType: 'location_request',
    suggestedFood: '',
    message: ''
  });
  const [status, setStatus] = useState({ loading: false, success: '', error: '' });

  // 2. Separate Feedback Form State
  const [feedbackData, setFeedbackData] = useState({
    name: '',
    email: '',
    rating: 5,
    message: ''
  });
  const [feedbackStatus, setFeedbackStatus] = useState({ loading: false, success: '', error: '' });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFeedbackChange = (e) => {
    setFeedbackData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // Submit Location Inquiry / Packaging Food Suggestion
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: '', error: '' });

    try {
      const payload = {
        ...formData,
        message:
          formData.queryType === 'packaging_food' && formData.suggestedFood
            ? `Suggested Packaging Food: ${formData.suggestedFood}\n${formData.message}`
            : formData.message
      };

      const res = await axios.post('https://yumbitee-web-1.onrender.com/api/queries', payload);
      setStatus({
        loading: false,
        success: res.data.message || 'Submitted successfully!',
        error: ''
      });
      setFormData({
        name: '',
        email: '',
        phone: '',
        location: '',
        queryType: 'location_request',
        suggestedFood: '',
        message: ''
      });
    } catch (err) {
      setStatus({
        loading: false,
        success: '',
        error: err.response?.data?.message || 'Could not submit form. Check if backend is running.'
      });
    }
  };

  // Submit Separate Feedback Form
  const handleFeedbackSubmit = async (e) => {
    e.preventDefault();
    setFeedbackStatus({ loading: true, success: '', error: '' });

    try {
      const res = await axios.post('https://yumbitee-web-1.onrender.com/api/queries', {
        name: feedbackData.name,
        email: feedbackData.email,
        queryType: 'feedback',
        rating: Number(feedbackData.rating),
        message: feedbackData.message
      });

      setFeedbackStatus({
        loading: false,
        success: res.data.message || 'Thank you for your feedback!',
        error: ''
      });
      setFeedbackData({
        name: '',
        email: '',
        rating: 5,
        message: ''
      });
    } catch (err) {
      setFeedbackStatus({
        loading: false,
        success: '',
        error: err.response?.data?.message || 'Could not submit feedback. Check if backend is running.'
      });
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-24 py-12 sm:py-16 lg:py-24 bg-[#faf7f2] border-t border-orange-100/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Shared Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 leading-tight">
            Connect With Yumbitee
          </h2>
          <p className="mt-2.5 sm:mt-3 text-gray-600 text-sm sm:text-base leading-relaxed">
            Suggest where we should install a vending machine, recommend a packaged food item, or share your experience with us.
          </p>
        </div>

        {/* Side-by-Side Responsive Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {/* CARD 1: Location Installation Inquiry & Suggest a Packaging Food */}
          <form
            onSubmit={handleSubmit}
            className="bg-white p-5 sm:p-6 lg:p-8 rounded-2xl sm:rounded-3xl border border-orange-100/90 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between space-y-5"
          >
            <div className="space-y-4 sm:space-y-5">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-[11px] sm:text-xs font-semibold mb-3">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span>Installation & Food Requests</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
                  Suggest a Machine Location
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-gray-600 leading-relaxed">
                  Tell us where you want a Yumbitee machine installed, inquire about franchise, or{' '}
                  <span className="font-semibold text-orange-600">
                    suggest a packaging food
                  </span>.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full px-3.5 sm:px-4 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none bg-white text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full px-3.5 sm:px-4 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none bg-white text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className="w-full px-3.5 sm:px-4 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none bg-white text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                    Where Should We Install? (City / Spot) *
                  </label>
                  <input
                    type="text"
                    name="location"
                    required
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="e.g., VGU Campus / Civil Lines, Jaipur"
                    className="w-full px-3.5 sm:px-4 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none bg-white text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                  Inquiry Type
                </label>
                <select
                  name="queryType"
                  value={formData.queryType}
                  onChange={handleChange}
                  className="w-full px-3.5 sm:px-4 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none bg-white text-sm"
                >
                  <option value="location_request">Where to Install a Machine (Location Inquiry)</option>
                  <option value="franchise">Franchise Inquiry</option>
                  <option value="packaging_food">Suggest a Packaging Food for this Machine</option>
                  <option value="general">General Question</option>
                </select>
              </div>

              {formData.queryType === 'packaging_food' && (
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                    Suggested Packaging Food Name *
                  </label>
                  <input
                    type="text"
                    name="suggestedFood"
                    required
                    value={formData.suggestedFood}
                    onChange={handleChange}
                    placeholder="e.g., Protein bar, Masala chips, Cold coffee can..."
                    className="w-full px-3.5 sm:px-4 py-2.5 rounded-xl border border-orange-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none bg-white text-sm"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                  Message (Optional)
                </label>
                <textarea
                  name="message"
                  rows="3"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder={
                    formData.queryType === 'packaging_food'
                      ? 'Tell us the brand, flavor, or why you want this packaged food in the machine...'
                      : 'Tell us which spot, campus, office, or area needs a machine and why...'
                  }
                  className="w-full px-3.5 sm:px-4 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none bg-white text-sm resize-y"
                />
              </div>
            </div>

            <div className="space-y-3 sm:space-y-4 pt-2">
              {status.success && (
                <div className="flex items-start gap-2 p-3 rounded-xl bg-emerald-50 text-emerald-700 text-xs sm:text-sm border border-emerald-200">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{status.success}</span>
                </div>
              )}

              {status.error && (
                <div className="flex items-start gap-2 p-3 rounded-xl bg-red-50 text-red-700 text-xs sm:text-sm border border-red-200">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{status.error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status.loading}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-3 rounded-xl bg-orange-500 text-white font-semibold hover:bg-orange-600 active:scale-[0.99] transition disabled:opacity-60 shadow-sm cursor-pointer text-sm sm:text-base"
              >
                <Send className="w-4 h-4 shrink-0" />
                <span>{status.loading ? 'Submitting...' : 'Submit Inquiry'}</span>
              </button>
            </div>
          </form>

          {/* CARD 2: Feedback Form */}
          <form
            id="feedback"
            onSubmit={handleFeedbackSubmit}
            className="scroll-mt-24 bg-white p-5 sm:p-6 lg:p-8 rounded-2xl sm:rounded-3xl border border-orange-100/90 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between space-y-5"
          >
            <div className="space-y-4 sm:space-y-5">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-[11px] sm:text-xs font-semibold mb-3">
                  <MessageSquareHeart className="w-3.5 h-3.5 shrink-0" />
                  <span>Share Your Experience</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900">Feedback Form</h3>
                <p className="mt-1.5 text-xs sm:text-sm text-gray-600 leading-relaxed">
                  Used a Yumbitee machine? Let us know how we can improve your snacking experience.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={feedbackData.name}
                    onChange={handleFeedbackChange}
                    placeholder="Your name"
                    className="w-full px-3.5 sm:px-4 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none bg-white text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={feedbackData.email}
                    onChange={handleFeedbackChange}
                    placeholder="you@example.com"
                    className="w-full px-3.5 sm:px-4 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none bg-white text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                  Rate Your Experience
                </label>
                <div className="flex flex-wrap items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      aria-label={`Rate ${star} out of 5`}
                      onClick={() => setFeedbackData((prev) => ({ ...prev, rating: star }))}
                      className={`p-2.5 sm:p-2 rounded-xl border transition cursor-pointer ${
                        feedbackData.rating >= star
                          ? 'bg-orange-50 border-orange-400 text-orange-500'
                          : 'bg-gray-50 border-gray-200 text-gray-400'
                      }`}
                    >
                      <Star
                        className={`w-5 h-5 ${feedbackData.rating >= star ? 'fill-orange-500' : ''}`}
                      />
                    </button>
                  ))}
                  <span className="ml-1 sm:ml-2 text-xs sm:text-sm font-semibold text-gray-600">
                    {feedbackData.rating} / 5
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                  Your Feedback *
                </label>
                <textarea
                  name="message"
                  required
                  rows="5"
                  value={feedbackData.message}
                  onChange={handleFeedbackChange}
                  placeholder="Write your feedback about our machines, snacks, payment speed, or service..."
                  className="w-full px-3.5 sm:px-4 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none bg-white text-sm resize-y"
                />
              </div>
            </div>

            <div className="space-y-3 sm:space-y-4 pt-2">
              {feedbackStatus.success && (
                <div className="flex items-start gap-2 p-3 rounded-xl bg-emerald-50 text-emerald-700 text-xs sm:text-sm border border-emerald-200">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{feedbackStatus.success}</span>
                </div>
              )}

              {feedbackStatus.error && (
                <div className="flex items-start gap-2 p-3 rounded-xl bg-red-50 text-red-700 text-xs sm:text-sm border border-red-200">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{feedbackStatus.error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={feedbackStatus.loading}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-3 rounded-xl bg-gray-900 text-white font-semibold hover:bg-gray-800 active:scale-[0.99] transition disabled:opacity-60 shadow-sm cursor-pointer text-sm sm:text-base"
              >
                <Send className="w-4 h-4 shrink-0" />
                <span>{feedbackStatus.loading ? 'Submitting Feedback...' : 'Submit Feedback'}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}