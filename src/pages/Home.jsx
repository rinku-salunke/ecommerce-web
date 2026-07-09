import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [products, setProducts] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  // Fetch ALL products from DummyJSON (limit=100 gets all 100 products)
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(
          "https://dummyjson.com/products?limit=100",
        );
        if (!response.ok) throw new Error("Failed to fetch products");
        const data = await response.json();
        setProducts(data.products);
        setFeaturedProducts(data.products.slice(0, 4));
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Perform search and update state
  const performSearch = async (query) => {
    if (!query.trim()) {
      clearSearch();
      return;
    }

    setIsSearching(true);
    setLoading(true);
    setSearchQuery(query);
    try {
      const response = await fetch(
        `https://dummyjson.com/products/search?q=${encodeURIComponent(
          query.trim(),
        )}`,
      );
      if (!response.ok) throw new Error("Failed to search products");
      const data = await response.json();
      setSearchResults(data.products || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Handle search form submission
  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      navigate("/");
      return;
    }
    navigate(`/?q=${encodeURIComponent(searchQuery.trim())}`);
  };

  // Clear search and go back to home
  const clearSearch = () => {
    setSearchQuery("");
    setSearchResults([]);
    setIsSearching(false);
    navigate("/");
  };

  // Sync with URL query parameter
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const query = params.get("q");

    if (query) {
      if (query !== searchQuery) {
        performSearch(query);
      }
    } else {
      if (isSearching) {
        setSearchQuery("");
        setSearchResults([]);
        setIsSearching(false);
      }
    }
  }, [location.search]);

  if (loading && !isSearching) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 border-4 border-[#e94560] border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-500 text-sm">Loading awesome products...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <p className="text-red-500 text-lg">⚠️ {error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 px-6 py-2 bg-[#e94560] text-white rounded-full hover:bg-[#c23152] transition"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* ===== HERO BANNER (FULLY RESPONSIVE) ===== */}
      <section className="relative bg-gradient-to-r from-[#e94560] via-[#c23152] to-[#6c5ce7] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-20 lg:py-24 relative z-10">
          <div className="max-w-3xl mx-auto text-center px-2">
            <h1 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Discover Amazing <br />
              <span className="text-yellow-300">Products</span> Just for You
            </h1>
            <p className="mt-3 sm:mt-4 text-white/80 text-sm xs:text-base sm:text-lg max-w-2xl mx-auto px-2">
              Shop the latest trends, top brands, and exclusive deals – all in
              one place.
            </p>

            {/* ===== SEARCH BAR (RESPONSIVE) ===== */}
            <form
              onSubmit={handleSearch}
              className="mt-6 sm:mt-8 max-w-2xl mx-auto flex flex-col xs:flex-row gap-2 sm:gap-3 px-2"
            >
              <div className="flex-1 relative">
                <input
                  type="text"
                  placeholder="Search for products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 sm:px-5 py-3 sm:py-3.5 rounded-full text-gray-800 focus:outline-none focus:ring-2 focus:ring-yellow-300 shadow-lg text-sm sm:text-base"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={clearSearch}
                    className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition text-sm sm:text-base"
                  >
                    ✕
                  </button>
                )}
              </div>
              <button
                type="submit"
                className="px-6 sm:px-8 py-3 sm:py-3.5 bg-yellow-300 text-[#e94560] font-semibold rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all text-sm sm:text-base flex-shrink-0"
              >
                🔍 Search
              </button>
            </form>

            {isSearching && searchResults.length === 0 && !loading && (
              <p className="mt-4 text-white/80 text-sm">
                No products found for "{searchQuery}"
              </p>
            )}
          </div>
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full blur-2xl"></div>
        </div>
      </section>

      {/* ===== SEARCH RESULTS (RESPONSIVE GRID) ===== */}
      {isSearching && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6 sm:mb-8">
            <div>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800">
                Search Results
              </h2>
              <p className="text-gray-500 text-xs sm:text-sm mt-1">
                {loading
                  ? "Searching..."
                  : `${searchResults.length} products found for "${searchQuery}"`}
              </p>
            </div>
            <button
              onClick={clearSearch}
              className="text-[#e94560] font-medium hover:underline flex items-center gap-1 text-sm sm:text-base"
            >
              Clear Search <span className="text-lg">✕</span>
            </button>
          </div>

          {loading ? (
            <div className="flex justify-center py-12">
              <div className="w-12 h-12 border-4 border-[#e94560] border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : searchResults.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
              {searchResults.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <span className="text-6xl">🔍</span>
              <h3 className="text-xl font-semibold text-gray-700 mt-4">
                No products found
              </h3>
              <p className="text-gray-400 text-sm mt-1">
                Try adjusting your search term or clear the search to see all
                products.
              </p>
              <button
                onClick={clearSearch}
                className="mt-4 px-6 py-2 bg-[#e94560] text-white rounded-full hover:bg-[#c23152] transition"
              >
                Clear Search
              </button>
            </div>
          )}
        </section>
      )}

      {/* ===== FEATURED PRODUCTS (RESPONSIVE) ===== */}
      {!isSearching && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6 sm:mb-8">
            <div>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800">
                Featured Products
              </h2>
              <p className="text-gray-500 text-xs sm:text-sm mt-1">
                Handpicked just for you
              </p>
            </div>
            <Link
              to="/products"
              className="text-[#e94560] font-medium hover:underline flex items-center gap-1 text-sm sm:text-base"
            >
              View All <span className="text-lg">→</span>
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* ===== ALL PRODUCTS (RESPONSIVE) ===== */}
      {!isSearching && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 border-t border-gray-200">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6 sm:mb-8">
            <div>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800">
                All Products
              </h2>
              <p className="text-gray-500 text-xs sm:text-sm mt-1">
                Explore our full collection ({products.length} products)
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* ===== NEWSLETTER / CTA (RESPONSIVE) ===== */}
      <section className="bg-[#1a1a2e] text-white py-10 sm:py-12 mt-8">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h3 className="text-xl sm:text-2xl font-bold">Stay in the Loop</h3>
          <p className="text-white/60 text-sm sm:text-base mt-2">
            Subscribe to get special offers, free giveaways, and exclusive
            deals.
          </p>
          <form className="mt-6 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-full text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#e94560] text-sm sm:text-base"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-[#e94560] hover:bg-[#c23152] rounded-full font-semibold transition text-sm sm:text-base"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

// ===== PRODUCT CARD COMPONENT (RESPONSIVE) =====
const ProductCard = ({ product }) => {
  const hasDiscount = product.discountPercentage > 0;
  const originalPrice = hasDiscount
    ? (product.price / (1 - product.discountPercentage / 100)).toFixed(2)
    : null;

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group">
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative overflow-hidden bg-gray-100">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="w-full aspect-square object-cover group-hover:scale-105 transition duration-300"
            loading="lazy"
          />
          {hasDiscount && (
            <span className="absolute top-2 right-2 sm:top-3 sm:right-3 bg-[#e94560] text-white text-[10px] sm:text-xs font-bold px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-full shadow-lg">
              -{Math.round(product.discountPercentage)}%
            </span>
          )}
        </div>
        <div className="p-2 sm:p-3 md:p-4">
          <h3
            className="text-xs sm:text-sm font-medium text-gray-800 truncate"
            title={product.title}
          >
            {product.title}
          </h3>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-sm sm:text-base md:text-lg font-bold text-[#e94560]">
              ${product.price.toFixed(2)}
            </span>
            {hasDiscount && (
              <span className="text-[10px] sm:text-xs text-gray-400 line-through">
                ${originalPrice}
              </span>
            )}
          </div>
          <div className="flex items-center gap-1 mt-1 sm:mt-2">
            <span className="text-yellow-400 text-[10px] sm:text-sm">★</span>
            <span className="text-[10px] sm:text-sm text-gray-600">{product.rating}</span>
            <span className="text-[10px] sm:text-xs text-gray-400 ml-auto">
              {product.stock > 0 ? "In Stock" : "Out of Stock"}
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default Home;