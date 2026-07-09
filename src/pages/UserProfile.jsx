import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const UserProfile = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem("accessToken");
        const response = await fetch(
          `https://dummyjson.com/carts/user/${user.id}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          },
        );
        const data = await response.json();
        setOrders(data.carts || []);
      } catch (err) {
        console.error("Failed to fetch orders:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user, navigate]);

  if (!user) return null;

  return (
    <div className="bg-gray-50 min-h-screen py-6 sm:py-8 md:py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl sm:rounded-3xl shadow-md overflow-hidden">
          
          {/* Profile Header - Responsive */}
          <div className="bg-gradient-to-r from-[#e94560] to-[#c23152] px-4 sm:px-6 md:px-8 py-6 sm:py-8 text-white">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 text-center sm:text-left">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white/20 rounded-full flex items-center justify-center text-2xl sm:text-3xl font-bold flex-shrink-0">
                {user.firstName?.[0]}
                {user.lastName?.[0]}
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl md:text-3xl font-bold">
                  {user.firstName} {user.lastName}
                </h1>
                <p className="text-white/80 text-xs sm:text-sm">{user.email}</p>
                <p className="text-white/60 text-xs sm:text-sm">
                  Username: {user.username}
                </p>
              </div>
            </div>
          </div>

          {/* Profile Info - Responsive Grid */}
          <div className="p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 border-b border-gray-100">
            <div>
              <p className="text-xs sm:text-sm text-gray-500">Phone</p>
              <p className="text-sm sm:text-base font-medium">
                {user.phone || "Not provided"}
              </p>
            </div>
            <div>
              <p className="text-xs sm:text-sm text-gray-500">Address</p>
              <p className="text-sm sm:text-base font-medium">
                {user.address?.address || "Not provided"}
              </p>
            </div>
            <div>
              <p className="text-xs sm:text-sm text-gray-500">City</p>
              <p className="text-sm sm:text-base font-medium">
                {user.address?.city || "Not provided"}
              </p>
            </div>
            <div>
              <p className="text-xs sm:text-sm text-gray-500">Postal Code</p>
              <p className="text-sm sm:text-base font-medium">
                {user.address?.postalCode || "Not provided"}
              </p>
            </div>
          </div>

          {/* Order History */}
          <div className="p-4 sm:p-6">
            <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">
              Order History
            </h2>
            {loading ? (
              <div className="flex justify-center py-8">
                <div className="w-8 h-8 border-4 border-[#e94560] border-t-transparent rounded-full animate-spin"></div>
              </div>
            ) : orders.length === 0 ? (
              <p className="text-gray-500 text-center py-8 text-sm sm:text-base">
                No orders yet.
              </p>
            ) : (
              <div className="space-y-3 sm:space-y-4">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="border border-gray-200 rounded-xl p-3 sm:p-4 hover:shadow-md transition"
                  >
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2">
                      <div>
                        <p className="font-medium text-gray-800 text-sm sm:text-base">
                          Order #{order.id}
                        </p>
                        <p className="text-xs sm:text-sm text-gray-500">
                          {new Date(
                            order.createdAt || Date.now(),
                          ).toLocaleDateString()}
                        </p>
                      </div>
                      <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full self-start sm:self-auto">
                        {order.status || "Delivered"}
                      </span>
                    </div>
                    <div className="mt-2 text-xs sm:text-sm text-gray-600">
                      {order.products?.length || 0} items · Total: $
                      {order.total?.toFixed(2) || "0.00"}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="p-4 sm:p-6 border-t border-gray-100 flex flex-col sm:flex-row gap-3 sm:gap-4">
            <button
              onClick={() => {
                logout();
                navigate("/");
              }}
              className="w-full sm:w-auto px-6 py-2.5 sm:py-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition text-sm sm:text-base font-medium"
            >
              Logout
            </button>
            <Link
              to="/"
              className="w-full sm:w-auto px-6 py-2.5 sm:py-2 bg-gray-200 text-gray-700 rounded-full hover:bg-gray-300 transition text-center text-sm sm:text-base font-medium"
            >
              Back to Store
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;