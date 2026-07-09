import React, { useState } from "react";
import { Link } from "react-router-dom";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate sending email (no actual API)
    setTimeout(() => {
      setSubmitted(true);
      setLoading(false);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 1500);
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* ===== HERO BANNER ===== */}
      <section className="relative bg-gradient-to-r from-[#e94560] via-[#c23152] to-[#6c5ce7] text-white overflow-hidden py-12 sm:py-16 md:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center px-2">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold">
              Get in Touch
            </h1>
            <p className="mt-3 sm:mt-4 text-white/80 text-sm sm:text-base md:text-lg">
              Have a question, feedback, or just want to say hello? We'd love to
              hear from you!
            </p>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full blur-2xl"></div>
      </section>

      {/* ===== CONTACT SECTION ===== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 md:py-16">
        <div className="flex flex-col lg:flex-row gap-8 sm:gap-10 lg:gap-12">
          {/* Left: Contact Info */}
          <div className="lg:w-1/3">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
              Contact Information
            </h2>
            <p className="text-gray-500 text-sm sm:text-base mt-2">
              Reach out to us via any of the channels below, and we'll get back
              to you as soon as possible.
            </p>

            <div className="space-y-4 sm:space-y-5 md:space-y-6 mt-6 sm:mt-8">
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#e94560]/10 rounded-full flex items-center justify-center text-[#e94560] text-lg sm:text-xl flex-shrink-0">
                  📞
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 text-sm sm:text-base">Phone</h3>
                  <p className="text-gray-600 text-sm">+1 (800) 123-4567</p>
                  <p className="text-gray-500 text-xs">Mon–Fri, 9:00 AM – 6:00 PM</p>
                </div>
              </div>

              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#e94560]/10 rounded-full flex items-center justify-center text-[#e94560] text-lg sm:text-xl flex-shrink-0">
                  ✉️
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 text-sm sm:text-base">Email</h3>
                  <p className="text-gray-600 text-sm">hello@shop.com</p>
                  <p className="text-gray-500 text-xs">We reply within 24 hours</p>
                </div>
              </div>

              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#e94560]/10 rounded-full flex items-center justify-center text-[#e94560] text-lg sm:text-xl flex-shrink-0">
                  📍
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 text-sm sm:text-base">Address</h3>
                  <p className="text-gray-600 text-sm">42 Flavor Street, NY 10001</p>
                  <p className="text-gray-500 text-xs">United States</p>
                </div>
              </div>

              {/* Social Icons */}
              <div className="flex flex-wrap gap-3 sm:gap-4 pt-4 border-t border-gray-200">
                <a
                  href="#"
                  className="w-9 h-9 sm:w-10 sm:h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-[#e94560] hover:text-white transition text-sm sm:text-base"
                >
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a
                  href="#"
                  className="w-9 h-9 sm:w-10 sm:h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-[#e94560] hover:text-white transition text-sm sm:text-base"
                >
                  <i className="fab fa-instagram"></i>
                </a>
                <a
                  href="#"
                  className="w-9 h-9 sm:w-10 sm:h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-[#e94560] hover:text-white transition text-sm sm:text-base"
                >
                  <i className="fab fa-tiktok"></i>
                </a>
                <a
                  href="#"
                  className="w-9 h-9 sm:w-10 sm:h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-[#e94560] hover:text-white transition text-sm sm:text-base"
                >
                  <i className="fab fa-youtube"></i>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:w-2/3 bg-white rounded-2xl shadow-md p-5 sm:p-6 md:p-8">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
              Send Us a Message
            </h2>
            <p className="text-gray-500 text-sm mt-1">
              Fill out the form and we'll get back to you shortly.
            </p>

            {submitted ? (
              <div className="mt-6 bg-green-50 border border-green-200 text-green-700 px-4 py-6 rounded-xl text-center">
                <span className="text-4xl">✅</span>
                <h3 className="text-xl font-bold mt-2">Message Sent!</h3>
                <p className="text-sm">
                  Thank you for reaching out. We'll be in touch soon.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 px-6 py-2 bg-[#e94560] text-white rounded-full hover:bg-[#c23152] transition text-sm"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#e94560] focus:border-transparent outline-none transition text-sm"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#e94560] focus:border-transparent outline-none transition text-sm"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#e94560] focus:border-transparent outline-none transition text-sm"
                    placeholder="How can we help?"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#e94560] focus:border-transparent outline-none transition resize-none text-sm"
                    placeholder="Write your message here..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#e94560] hover:bg-[#c23152] text-white font-semibold py-3 rounded-xl shadow-md hover:shadow-lg transition disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm sm:text-base"
                >
                  {loading ? (
                    <>
                      <svg
                        className="animate-spin w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                        />
                      </svg>
                      Sending...
                    </>
                  ) : (
                    "Send Message"
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ===== MAP SECTION ===== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 sm:pb-12 md:pb-16">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">Find Us</h2>
        <div className="rounded-2xl overflow-hidden shadow-md h-56 sm:h-64 md:h-80 lg:h-96 bg-gray-200 relative">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.2219901290355!2d-74.00369368400567!3d40.71312937933038!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a316bb7f2e5%3A0x6e2a42b9d3c0c9f!2s42%20Flavor%20St%2C%20New%20York%2C%20NY%2010001%2C%20USA!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            title="Store Location"
            className="absolute inset-0"
          ></iframe>
          <div className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-sm px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl shadow-lg text-xs sm:text-sm text-gray-700">
            📍 42 Flavor Street, NY 10001
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;