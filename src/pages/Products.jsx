import React, { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get("category") || "",
  );
  const [searchQuery, setSearchQuery] = useState(searchParams.get("q") || "");
  const [currentPage, setCurrentPage] = useState(
    parseInt(searchParams.get("page")) || 1,
  );
  const [totalPages, setTotalPages] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);
  const itemsPerPage = 12;

  // Fetch products based on search/category
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError(null);
      try {
        let url = `https://dummyjson.com/products?limit=${itemsPerPage}&skip=${
          (currentPage - 1) * itemsPerPage
        }`;

        if (searchQuery.trim()) {
          url = `https://dummyjson.com/products/search?q=${encodeURIComponent(
            searchQuery.trim(),
          )}&limit=${itemsPerPage}&skip=${(currentPage - 1) * itemsPerPage}`;
        } else if (selectedCategory) {
          url = `https://dummyjson.com/products/category/${encodeURIComponent(
            selectedCategory,
          )}?limit=${itemsPerPage}&skip=${(currentPage - 1) * itemsPerPage}`;
        }

        const response = await fetch(url);
        if (!response.ok) throw new Error("Failed to fetch products");
        const data = await response.json();
        setProducts(data.products || []);
        setTotalProducts(data.total || 0);
        setTotalPages(Math.ceil((data.total || 0) / itemsPerPage));
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [currentPage, selectedCategory, searchQuery]);

  // Fetch categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch(
          "https://dummyjson.com/products/categories",
        );
        const data = await response.json();
        let normalized = data;
        if (Array.isArray(data) && data.length > 0) {
          if (typeof data[0] === "string") {
            normalized = data.map((cat) => ({ slug: cat, name: cat }));
          } else if (typeof data[0] === "object" && data[0].slug) {
            normalized = data;
          } else {
            normalized = data.map((item, index) => ({
              slug: `cat-${index}`,
              name: JSON.stringify(item),
            }));
          }
        }
        setCategories(normalized);
      } catch (err) {
        console.error("Failed to fetch categories:", err);
      }
    };
    fetchCategories();
  }, []);

  // Update URL params
  useEffect(() => {
    const params = {};
    if (selectedCategory) params.category = selectedCategory;
    if (searchQuery) params.q = searchQuery;
    if (currentPage > 1) params.page = currentPage;
    setSearchParams(params);
  }, [selectedCategory, searchQuery, currentPage, setSearchParams]);

  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage(1);
  };

  const handleCategoryChange = (categorySlug) => {
    setSelectedCategory(categorySlug === selectedCategory ? "" : categorySlug);
    setCurrentPage(1);
    setSearchQuery("");
  };

  const clearFilters = () => {
    setSelectedCategory("");
    setSearchQuery("");
    setCurrentPage(1);
  };

  if (loading && products.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 border-4 border-[#e94560] border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-500 text-sm">Loading products...</p>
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

  const selectedCategoryName =
    categories.find((c) => c.slug === selectedCategory)?.name ||
    selectedCategory;

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
            {searchQuery
              ? `Search Results for "${searchQuery}"`
              : selectedCategory
                ? selectedCategoryName.charAt(0).toUpperCase() +
                  selectedCategoryName.slice(1)
                : "All Products"}
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            {totalProducts} products found
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl shadow-sm p-4 mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
            <form onSubmit={handleSearch} className="flex-1 w-full md:max-w-md">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-2.5 pl-10 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#e94560] focus:border-transparent outline-none transition"
                />
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                  <i className="fas fa-search"></i>
                </span>
              </div>
            </form>

            <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
              <span className="text-sm text-gray-500 font-medium mr-1">
                Categories:
              </span>
              <button
                onClick={clearFilters}
                className={`px-3 py-1.5 text-sm rounded-full transition ${
                  !selectedCategory && !searchQuery
                    ? "bg-[#e94560] text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                All
              </button>
              {categories.slice(0, 6).map((category) => (
                <button
                  key={category.slug}
                  onClick={() => handleCategoryChange(category.slug)}
                  className={`px-3 py-1.5 text-sm rounded-full transition capitalize ${
                    selectedCategory === category.slug
                      ? "bg-[#e94560] text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {category.name}
                </button>
              ))}
              {categories.length > 6 && (
                <span className="text-xs text-gray-400">
                  +{categories.length - 6} more
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {products.length === 0 ? (
          <div className="text-center py-16">
            <span className="text-6xl">🔍</span>
            <h3 className="text-xl font-semibold text-gray-700 mt-4">
              No products found
            </h3>
            <p className="text-gray-400 text-sm mt-1">
              Try adjusting your search or filters
            </p>
            <button
              onClick={clearFilters}
              className="mt-4 px-6 py-2 bg-[#e94560] text-white rounded-full hover:bg-[#c23152] transition"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-10">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <i className="fas fa-chevron-left"></i>
            </button>

            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              let pageNum;
              if (totalPages <= 5) {
                pageNum = i + 1;
              } else if (currentPage <= 3) {
                pageNum = i + 1;
              } else if (currentPage >= totalPages - 2) {
                pageNum = totalPages - 4 + i;
              } else {
                pageNum = currentPage - 2 + i;
              }
              return (
                <button
                  key={pageNum}
                  onClick={() => setCurrentPage(pageNum)}
                  className={`w-10 h-10 rounded-lg font-medium transition ${
                    currentPage === pageNum
                      ? "bg-[#e94560] text-white"
                      : "hover:bg-gray-100 text-gray-700"
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}

            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <i className="fas fa-chevron-right"></i>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// ===== PRODUCT CARD =====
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
            className="w-full h-48 object-cover group-hover:scale-105 transition duration-300"
            loading="lazy"
          />
          {hasDiscount && (
            <span className="absolute top-3 right-3 bg-[#e94560] text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-lg">
              -{Math.round(product.discountPercentage)}%
            </span>
          )}
          {product.stock === 0 && (
            <span className="absolute top-3 left-3 bg-gray-800 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-lg">
              Out of Stock
            </span>
          )}
        </div>
        <div className="p-4">
          <h3 className="text-sm font-medium text-gray-800 truncate">
            {product.title}
          </h3>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-lg font-bold text-[#e94560]">
              ${product.price.toFixed(2)}
            </span>
            {hasDiscount && (
              <span className="text-sm text-gray-400 line-through">
                ${originalPrice}
              </span>
            )}
          </div>
          <div className="flex items-center gap-1 mt-2">
            <span className="text-yellow-400 text-sm">★</span>
            <span className="text-sm text-gray-600">{product.rating}</span>
            <span className="text-xs ml-auto text-gray-400">
              {product.stock > 0 ? "In Stock" : "Out of Stock"}
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default Products;
