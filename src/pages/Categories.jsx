import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch("https://dummyjson.com/products/categories");
        if (!response.ok) throw new Error("Failed to fetch categories");
        const data = await response.json();
        // Normalize to { slug, name }
        let normalized = data;
        if (Array.isArray(data) && data.length > 0) {
          if (typeof data[0] === "string") {
            normalized = data.map((cat) => ({ slug: cat, name: cat }));
          } else if (typeof data[0] === "object" && data[0].slug) {
            normalized = data;
          } else {
            normalized = data.map((item, idx) => ({
              slug: `cat-${idx}`,
              name: JSON.stringify(item),
            }));
          }
        }
        setCategories(normalized);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 border-4 border-[#e94560] border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-500 text-sm">Loading categories...</p>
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
    <div className="bg-gray-50 min-h-screen py-6 sm:py-8 md:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
            Categories
          </h1>
          <p className="text-gray-500 text-sm sm:text-base mt-1">
            Browse products by category
          </p>
        </div>

        {/* Categories Grid - Responsive */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
          {categories.map((category) => (
            <Link
              key={category.slug}
              to={`/products?category=${encodeURIComponent(category.slug)}`}
              className="bg-white rounded-2xl shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 p-4 sm:p-5 md:p-6 text-center group"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 mx-auto bg-[#e94560]/10 rounded-full flex items-center justify-center text-2xl sm:text-3xl group-hover:scale-110 transition">
                🏷️
              </div>
              <h3 className="mt-2 sm:mt-3 md:mt-4 font-semibold text-gray-800 capitalize text-sm sm:text-base">
                {category.name}
              </h3>
              <p className="text-[10px] sm:text-xs text-gray-400 mt-0.5 sm:mt-1">
                View Products →
              </p>
            </Link>
          ))}
        </div>

        {/* Empty state (if no categories) */}
        {categories.length === 0 && (
          <div className="text-center py-16">
            <span className="text-6xl">📂</span>
            <h3 className="text-xl font-semibold text-gray-700 mt-4">
              No categories found
            </h3>
            <p className="text-gray-400 text-sm mt-1">
              Please try again later.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Categories;