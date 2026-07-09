import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

const Cart = () => {
  const { cart, totalItems, fetchCart, updateCartItem, removeFromCart, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [updating, setUpdating] = useState(false);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <span className="text-6xl">🔒</span>
          <h2 className="text-2xl font-bold text-gray-700 mt-4">Please login to view your cart</h2>
          <Link to="/login" className="mt-4 inline-block bg-[#e94560] text-white px-8 py-3 rounded-full hover:bg-[#c23152] transition">
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  if (!cart || cart.products?.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <span className="text-6xl">🛒</span>
          <h2 className="text-2xl font-bold text-gray-700 mt-4">Your cart is empty</h2>
          <p className="text-gray-400">Browse our products and add items you love.</p>
          <Link to="/products" className="mt-4 inline-block bg-[#e94560] text-white px-8 py-3 rounded-full hover:bg-[#c23152] transition">
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  const subtotal = cart.products.reduce((sum, p) => sum + (p.price * p.quantity), 0);
  const shipping = subtotal > 50 ? 0 : 5.99;
  const total = subtotal + shipping;

  const handleUpdateQuantity = async (productId, newQuantity) => {
    if (newQuantity < 1) return;
    setUpdating(true);
    try {
      await updateCartItem(productId, newQuantity);
      await fetchCart();
    } catch (err) {
      alert("Failed to update: " + err.message);
    } finally {
      setUpdating(false);
    }
  };

  const handleRemoveItem = async (productId) => {
    if (!confirm("Remove this item?")) return;
    setUpdating(true);
    try {
      await removeFromCart(productId);
      await fetchCart();
    } catch (err) {
      alert("Failed to remove: " + err.message);
    } finally {
      setUpdating(false);
    }
  };

  const handleClearCart = async () => {
    if (!confirm("Clear your entire cart?")) return;
    setUpdating(true);
    try {
      await clearCart();
      await fetchCart();
    } catch (err) {
      alert("Failed to clear: " + err.message);
    } finally {
      setUpdating(false);
    }
  };

  const handleCheckout = () => {
    navigate("/checkout");
  };

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8 flex items-center gap-3">
          Shopping Cart
          <span className="text-sm font-normal bg-gray-200 text-gray-600 px-3 py-1 rounded-full">
            {totalItems} items
          </span>
        </h1>

        <div className="flex flex-col lg:flex-row gap-10">
          {/* Cart Items */}
          <div className="w-full lg:w-2/3 space-y-4">
            {cart.products.map((item) => (
              <div key={item.id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col sm:flex-row gap-4 hover:shadow-md transition">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-24 h-24 object-cover rounded-xl bg-gray-50 flex-shrink-0"
                />
                <div className="flex-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="font-semibold text-gray-800">{item.title}</h3>
                    <p className="text-sm text-gray-500">${item.price} each</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                      <button
                        onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                        disabled={updating || item.quantity <= 1}
                        className="px-3 py-1 bg-gray-50 hover:bg-gray-200 transition disabled:opacity-50"
                      >
                        −
                      </button>
                      <span className="px-4 py-1 font-medium text-gray-700 min-w-[32px] text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                        disabled={updating}
                        className="px-3 py-1 bg-gray-50 hover:bg-gray-200 transition disabled:opacity-50"
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() => handleRemoveItem(item.id)}
                      className="text-red-500 hover:text-red-700 transition"
                    >
                      🗑️
                    </button>
                  </div>
                  <div className="text-right sm:text-left">
                    <p className="text-lg font-bold text-[#e94560]">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            <div className="flex justify-between items-center mt-4">
              <button
                onClick={handleClearCart}
                className="text-sm text-red-500 hover:text-red-700 font-medium flex items-center gap-2"
              >
                🗑️ Clear Cart
              </button>
              <Link to="/products" className="text-sm text-[#e94560] hover:underline">
                Continue Shopping →
              </Link>
            </div>
          </div>

          {/* Order Summary */}
          <div className="w-full lg:w-1/3 h-fit bg-white rounded-2xl p-6 shadow-md border border-gray-100 sticky top-24">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Order Summary</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Shipping</span>
                <span className="font-medium">
                  {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="border-t border-gray-200 pt-3 mt-3">
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="text-[#e94560]">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <button
              onClick={handleCheckout}
              className="w-full mt-6 bg-gradient-to-r from-[#e94560] to-[#c23152] text-white font-bold py-3 rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.02] transition disabled:opacity-50"
              disabled={updating || cart.products.length === 0}
            >
              Proceed to Checkout →
            </button>

            <p className="text-xs text-center text-gray-400 mt-3">
              🔒 Secure checkout. Payment is simulated.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;