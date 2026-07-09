// src/components/Header.jsx
import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isTopBarVisible, setIsTopBarVisible] = useState(true);
  const { user, logout } = useAuth();
  const { totalItems } = useCart();
  const navigate = useNavigate();
  const [lastScrollY, setLastScrollY] = useState(0);

  const handleLogout = () => {
    logout();
    navigate("/");
    setIsMenuOpen(false);
  };

  // Hide top bar on scroll down, show on scroll up (mobile only)
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 60) {
        setIsTopBarVisible(false);
      } else {
        setIsTopBarVisible(true);
      }
      setLastScrollY(currentScrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <header className="sticky top-0 z-50">
      {/* ===== TOP BAR ===== */}
      <div
        className={`bg-[#1a1a2e] text-white/80 text-xs md:text-sm py-1.5 md:py-2 border-b border-white/10 transition-all duration-300 ${
          isTopBarVisible ? "max-h-20 opacity-100 py-1.5 md:py-2" : "max-h-0 opacity-0 py-0 overflow-hidden md:max-h-20 md:opacity-100 md:py-2"
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-1 md:gap-2">
            {/* Left: Contact Info - Hide on small mobile */}
            <div className="hidden sm:flex flex-wrap items-center gap-2 md:gap-4 text-[10px] md:text-xs lg:text-sm">
              <span className="flex items-center gap-1">
                <i className="fas fa-phone-alt text-[#e94560] text-[10px] md:text-xs"></i>
                <span className="hidden xs:inline">+1 (800) 123-4567</span>
              </span>
              <span className="flex items-center gap-1 hidden md:flex">
                <i className="fas fa-envelope text-[#e94560] text-[10px] md:text-xs"></i>
                <span>hello@shop.com</span>
              </span>
              <span className="flex items-center gap-1 hidden lg:flex">
                <i className="fas fa-map-marker-alt text-[#e94560] text-[10px] md:text-xs"></i>
                <span>42 Flavor Street, NY</span>
              </span>
            </div>

            {/* Right: Promo & Social */}
            <div className="flex items-center gap-2 md:gap-4 w-full sm:w-auto justify-between sm:justify-end">
              <span className="text-[#e94560] font-medium text-[10px] md:text-xs lg:text-sm truncate max-w-[120px] sm:max-w-none">
                <i className="fas fa-fire mr-1"></i>
                <span className="hidden xs:inline">Free Delivery Today!</span>
                <span className="inline xs:hidden">🔥 Free Delivery!</span>
              </span>
              <div className="flex items-center gap-1.5 md:gap-2 text-white/60">
                <a href="#" className="hover:text-[#e94560] transition text-xs md:text-sm">
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a href="#" className="hover:text-[#e94560] transition text-xs md:text-sm hidden sm:inline">
                  <i className="fab fa-instagram"></i>
                </a>
                <a href="#" className="hover:text-[#e94560] transition text-xs md:text-sm hidden md:inline">
                  <i className="fab fa-tiktok"></i>
                </a>
                <a href="#" className="hover:text-[#e94560] transition text-xs md:text-sm hidden lg:inline">
                  <i className="fab fa-youtube"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===== MAIN NAVBAR ===== */}
      <nav className="bg-white shadow-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 md:h-16">
            {/* -------- Logo -------- */}
            <Link to="/" className="flex items-center gap-2 group flex-shrink-0">
              <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-[#e94560] to-[#c23152] rounded-full flex items-center justify-center text-white shadow-lg group-hover:scale-105 transition text-sm md:text-lg">
                <i className="fas fa-utensils"></i>
              </div>
              <div>
                <div className="text-base md:text-xl font-bold tracking-tight leading-none">
                  Shop<span className="text-[#e94560]">Hub</span>
                </div>
                <div className="text-[8px] md:text-[10px] uppercase tracking-widest text-gray-400 font-medium hidden xs:block">
                  Fast Food &amp; Restaurant
                </div>
              </div>
            </Link>

            {/* -------- Desktop Navigation -------- */}
            <ul className="hidden lg:flex items-center gap-0.5 xl:gap-1 font-medium text-gray-700">
              <li>
                <Link to="/" className="nav-link px-3 xl:px-4 py-2 rounded-full hover:bg-[#e94560]/10 hover:text-[#e94560] transition text-sm xl:text-base">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="nav-link px-3 xl:px-4 py-2 rounded-full hover:bg-[#e94560]/10 hover:text-[#e94560] transition text-sm xl:text-base">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/categories" className="nav-link px-3 xl:px-4 py-2 rounded-full hover:bg-[#e94560]/10 hover:text-[#e94560] transition text-sm xl:text-base">
                  Categories
                </Link>
              </li>
              <li>
                <Link to="/about" className="nav-link px-3 xl:px-4 py-2 rounded-full hover:bg-[#e94560]/10 hover:text-[#e94560] transition text-sm xl:text-base hidden xl:inline">
                  About
                </Link>
              </li>
              <li>
                <Link to="/contact" className="nav-link px-3 xl:px-4 py-2 rounded-full hover:bg-[#e94560]/10 hover:text-[#e94560] transition text-sm xl:text-base">
                  Contact
                </Link>
              </li>
            </ul>

            {/* -------- Right Actions -------- */}
            <div className="flex items-center gap-0.5 sm:gap-1 md:gap-1.5">
              {/* Search Button - Mobile */}
              <button
                className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full flex items-center justify-center text-gray-600 hover:bg-[#e94560]/10 hover:text-[#e94560] transition lg:hidden"
                aria-label="Search"
                onClick={() => navigate("/products")}
              >
                <i className="fas fa-search text-sm md:text-base"></i>
              </button>

              {/* Search Button - Desktop */}
              <button
                className="hidden lg:flex w-9 h-9 xl:w-10 xl:h-10 rounded-full items-center justify-center text-gray-600 hover:bg-[#e94560]/10 hover:text-[#e94560] transition"
                aria-label="Search"
                onClick={() => navigate("/products")}
              >
                <i className="fas fa-search text-sm xl:text-base"></i>
              </button>

              {/* Cart */}
              <Link
                to="/cart"
                className="relative w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full flex items-center justify-center text-gray-600 hover:bg-[#e94560]/10 hover:text-[#e94560] transition"
              >
                <i className="fas fa-shopping-bag text-sm sm:text-base md:text-lg"></i>
                {totalItems > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-[#e94560] text-white text-[8px] sm:text-[10px] font-bold w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center rounded-full shadow-lg ring-2 ring-white">
                    {totalItems > 9 ? "9+" : totalItems}
                  </span>
                )}
              </Link>

              {/* User / Login */}
              {user ? (
                <div className="hidden md:flex items-center gap-2 ml-1 md:ml-2">
                  <Link to="/profile" className="text-xs md:text-sm font-medium text-gray-700 hover:text-[#e94560] transition">
                    Hi, {user.firstName?.split(" ")[0] || "User"}
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="px-3 py-1 text-xs md:text-sm font-medium text-gray-600 hover:text-[#e94560] transition"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <Link
                  to="/login"
                  className="hidden sm:inline-block ml-1 md:ml-2 px-3 sm:px-4 md:px-5 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold text-white bg-[#e94560] hover:bg-[#c23152] rounded-full shadow-md hover:shadow-lg transition"
                >
                  <i className="fas fa-user mr-1"></i>
                  <span className="hidden xs:inline">Login</span>
                </Link>
              )}

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full flex items-center justify-center text-gray-600 hover:bg-[#e94560]/10 hover:text-[#e94560] transition"
                aria-label="Toggle menu"
              >
                <i className={`fas ${isMenuOpen ? "fa-times" : "fa-bars"} text-sm sm:text-base md:text-lg`}></i>
              </button>
            </div>
          </div>
        </div>

        {/* ===== MOBILE MENU ===== */}
        <div
          className={`lg:hidden bg-white border-t border-gray-100 overflow-hidden transition-all duration-300 ease-in-out ${
            isMenuOpen ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="py-3 px-4 space-y-1 font-medium text-gray-700">
            <Link
              to="/"
              className="flex items-center px-3 py-2.5 rounded-xl hover:bg-[#e94560]/10 hover:text-[#e94560] transition text-sm"
              onClick={() => setIsMenuOpen(false)}
            >
              <i className="fas fa-home mr-3 w-5 text-center"></i> Home
            </Link>
            <Link
              to="/products"
              className="flex items-center px-3 py-2.5 rounded-xl hover:bg-[#e94560]/10 hover:text-[#e94560] transition text-sm"
              onClick={() => setIsMenuOpen(false)}
            >
              <i className="fas fa-utensils mr-3 w-5 text-center"></i> Products
            </Link>
            <Link
              to="/categories"
              className="flex items-center px-3 py-2.5 rounded-xl hover:bg-[#e94560]/10 hover:text-[#e94560] transition text-sm"
              onClick={() => setIsMenuOpen(false)}
            >
              <i className="fas fa-tags mr-3 w-5 text-center"></i> Categories
            </Link>
            <Link
              to="/about"
              className="flex items-center px-3 py-2.5 rounded-xl hover:bg-[#e94560]/10 hover:text-[#e94560] transition text-sm"
              onClick={() => setIsMenuOpen(false)}
            >
              <i className="fas fa-info-circle mr-3 w-5 text-center"></i> About
            </Link>
            <Link
              to="/contact"
              className="flex items-center px-3 py-2.5 rounded-xl hover:bg-[#e94560]/10 hover:text-[#e94560] transition text-sm"
              onClick={() => setIsMenuOpen(false)}
            >
              <i className="fas fa-envelope mr-3 w-5 text-center"></i> Contact
            </Link>
            <Link
              to="/admin"
              className="flex items-center px-3 py-2.5 rounded-xl hover:bg-[#e94560]/10 hover:text-[#e94560] transition text-sm"
              onClick={() => setIsMenuOpen(false)}
            >
              <i className="fas fa-cog mr-3 w-5 text-center"></i> Admin
            </Link>
            <div className="border-t border-gray-100 pt-2 mt-2">
              {user ? (
                <div className="px-3 py-2">
                  <p className="text-sm text-gray-600">Welcome, {user.firstName}!</p>
                  <button
                    onClick={() => { handleLogout(); setIsMenuOpen(false); }}
                    className="w-full mt-2 text-center bg-red-50 text-red-600 px-4 py-2.5 rounded-xl hover:bg-red-100 transition text-sm"
                  >
                    <i className="fas fa-sign-out-alt mr-2"></i> Logout
                  </button>
                </div>
              ) : (
                <Link
                  to="/login"
                  className="block text-center bg-[#e94560] text-white px-4 py-2.5 rounded-xl hover:bg-[#c23152] transition text-sm"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <i className="fas fa-user mr-2"></i> Login
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}