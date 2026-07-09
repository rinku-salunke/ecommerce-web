import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { user } = useAuth();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState("");
  const [addingToCart, setAddingToCart] = useState(false);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`https://dummyjson.com/products/${id}`);
        if (!response.ok) throw new Error("Product not found");
        const data = await response.json();
        setProduct(data);
        setSelectedImage(data.images?.[0] || data.thumbnail);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  // Check if there's a pending item after login
  useEffect(() => {
    const pending = sessionStorage.getItem("pendingCartItem");
    if (pending && user) {
      const { productId, quantity: qty } = JSON.parse(pending);
      sessionStorage.removeItem("pendingCartItem");
      addToCart(productId, qty)
        .then(() => {
          alert(`Added ${qty} x "${product?.title}" to cart!`);
        })
        .catch((err) => {
          alert("Failed to add to cart: " + err.message);
        });
    }
  }, [user, addToCart, product]);

  const handleAddToCart = async () => {
    if (!user) {
      // Store the product and quantity for after login
      sessionStorage.setItem(
        "pendingCartItem",
        JSON.stringify({ productId: product.id, quantity })
      );
      setShowLoginPrompt(true);
      return;
    }

    setAddingToCart(true);
    try {
      await addToCart(product.id, quantity);
      alert(`Added ${quantity} x "${product.title}" to cart!`);
    } catch (err) {
      alert("Failed to add to cart: " + err.message);
    } finally {
      setAddingToCart(false);
    }
  };

  const confirmLoginRedirect = () => {
    setShowLoginPrompt(false);
    navigate("/login", { state: { from: `/product/${product.id}` } });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 border-4 border-[#e94560] border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-500 text-sm">Loading product...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <p className="text-red-500 text-lg">⚠️ {error}</p>
          <Link
            to="/products"
            className="mt-4 inline-block px-6 py-2 bg-[#e94560] text-white rounded-full hover:bg-[#c23152] transition"
          >
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  if (!product) return null;

  const hasDiscount = product.discountPercentage > 0;
  const originalPrice = hasDiscount
    ? (product.price / (1 - product.discountPercentage / 100)).toFixed(2)
    : null;

  return (
    <div className="bg-gray-50 min-h-screen py-6 sm:py-8 md:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="text-xs sm:text-sm text-gray-500 mb-4 sm:mb-6 overflow-x-auto whitespace-nowrap pb-1">
          <Link to="/" className="hover:text-[#e94560]">
            Home
          </Link>
          <span className="mx-1 sm:mx-2">/</span>
          <Link to="/products" className="hover:text-[#e94560]">
            Products
          </Link>
          <span className="mx-1 sm:mx-2">/</span>
          <span className="text-gray-700 truncate inline-block max-w-[120px] sm:max-w-[200px] md:max-w-none align-bottom">
            {product.title}
          </span>
        </nav>

        <div className="flex flex-col lg:flex-row gap-6 sm:gap-8 lg:gap-10">
          {/* Images */}
          <div className="lg:w-1/2">
            <div className="bg-white rounded-2xl p-3 sm:p-4 shadow-md overflow-hidden">
              <img
                src={selectedImage}
                alt={product.title}
                className="w-full h-56 xs:h-64 sm:h-72 md:h-80 lg:h-96 object-contain"
              />
            </div>
            {product.images && product.images.length > 1 && (
              <div className="flex gap-2 sm:gap-3 mt-3 sm:mt-4 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-gray-300">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(img)}
                    className={`w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-xl overflow-hidden border-2 flex-shrink-0 ${
                      selectedImage === img
                        ? "border-[#e94560]"
                        : "border-gray-200"
                    } hover:border-[#e94560] transition`}
                  >
                    <img
                      src={img}
                      alt={`Thumb ${idx}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="lg:w-1/2 space-y-4 sm:space-y-5 md:space-y-6">
            <div>
              <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 leading-tight">
                {product.title}
              </h1>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">{product.brand}</p>
              <div className="flex flex-wrap items-center gap-2 mt-2">
                <span className="text-yellow-400 text-sm sm:text-base">★</span>
                <span className="text-sm sm:text-base text-gray-600">{product.rating}</span>
                <span className="text-gray-300">|</span>
                <span className={`text-xs sm:text-sm ${product.stock > 0 ? 'text-green-600' : 'text-red-500'}`}>
                  {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:gap-3 md:gap-4">
              <span className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#e94560]">
                ${product.price.toFixed(2)}
              </span>
              {hasDiscount && (
                <>
                  <span className="text-base sm:text-lg text-gray-400 line-through">
                    ${originalPrice}
                  </span>
                  <span className="bg-red-100 text-red-600 text-xs sm:text-sm font-bold px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full">
                    -{Math.round(product.discountPercentage)}%
                  </span>
                </>
              )}
            </div>

            <p className="text-sm sm:text-base text-gray-600 leading-relaxed border-l-4 border-[#e94560] pl-3 sm:pl-4">
              {product.description || "No description available."}
            </p>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
              <div className="flex items-center border border-gray-300 rounded-xl overflow-hidden">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 sm:px-4 py-2 bg-gray-50 hover:bg-gray-200 transition text-lg sm:text-xl font-bold min-h-[44px] min-w-[44px]"
                >
                  −
                </button>
                <span className="px-4 sm:px-6 py-2 font-medium text-gray-700 border-x border-gray-300 min-w-[40px] sm:min-w-[48px] text-center text-sm sm:text-base">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 sm:px-4 py-2 bg-gray-50 hover:bg-gray-200 transition text-lg sm:text-xl font-bold min-h-[44px] min-w-[44px]"
                >
                  +
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={addingToCart || product.stock === 0}
                className="flex-1 min-w-[140px] sm:min-w-[160px] bg-[#e94560] hover:bg-[#c23152] text-white font-bold py-3 px-4 sm:px-6 rounded-xl shadow-lg hover:shadow-xl transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm sm:text-base"
              >
                {addingToCart ? (
                  <>⏳ Adding...</>
                ) : (
                  <>🛒 Add to Cart</>
                )}
              </button>
            </div>

            {product.stock === 0 && (
              <p className="text-red-500 font-medium text-sm sm:text-base">Out of Stock</p>
            )}

            <div className="border-t border-gray-200 pt-4 sm:pt-6 text-xs sm:text-sm text-gray-500 space-y-1">
              <p>✅ Free shipping on orders over $50</p>
              <p>🔄 30-day easy return policy</p>
            </div>
          </div>
        </div>
      </div>

      {/* ===== LOGIN PROMPT MODAL ===== */}
      {showLoginPrompt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 sm:p-8">
            <div className="text-center">
              <div className="text-5xl mb-4">🔒</div>
              <h3 className="text-xl font-bold text-gray-800">Login Required</h3>
              <p className="text-gray-500 text-sm mt-2">
                You need to be logged in to add items to your cart.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 mt-6">
                <button
                  onClick={confirmLoginRedirect}
                  className="flex-1 bg-[#e94560] text-white font-semibold py-2.5 rounded-xl hover:bg-[#c23152] transition"
                >
                  Login Now
                </button>
                <button
                  onClick={() => setShowLoginPrompt(false)}
                  className="flex-1 bg-gray-200 text-gray-700 font-semibold py-2.5 rounded-xl hover:bg-gray-300 transition"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;