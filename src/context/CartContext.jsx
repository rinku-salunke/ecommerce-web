import React, { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "./AuthContext";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cart, setCart] = useState(null);
  const [totalItems, setTotalItems] = useState(0);
  const [loading, setLoading] = useState(true);

  const fetchCart = async () => {
    if (!user?.id) {
      setCart(null);
      setTotalItems(0);
      setLoading(false);
      return;
    }

    try {
      const token = localStorage.getItem("accessToken");
      const response = await fetch(`https://dummyjson.com/carts/user/${user.id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      const userCart = data.carts?.[0] || null;
      setCart(userCart);
      setTotalItems(userCart?.totalQuantity || 0);
    } catch (error) {
      console.error("Failed to fetch cart:", error);
      setCart(null);
      setTotalItems(0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, [user]);

  const addToCart = async (productId, quantity = 1) => {
    if (!user) throw new Error("Please login first");
    const token = localStorage.getItem("accessToken");
    const response = await fetch("https://dummyjson.com/carts/add", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        userId: user.id,
        products: [{ id: productId, quantity }],
      }),
    });
    const data = await response.json();
    await fetchCart();
    return data;
  };

  // NEW: Update cart item quantity
  const updateCartItem = async (productId, newQuantity) => {
    if (!cart) throw new Error("No cart found");
    const token = localStorage.getItem("accessToken");
    const updatedProducts = cart.products.map((p) =>
      p.id === productId ? { ...p, quantity: newQuantity } : p
    );
    const response = await fetch(`https://dummyjson.com/carts/${cart.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        merge: false,
        products: updatedProducts.map((p) => ({
          id: p.id,
          quantity: p.quantity,
        })),
      }),
    });
    const data = await response.json();
    // Update local state
    setCart(data);
    setTotalItems(data.totalQuantity || 0);
    return data;
  };

  // NEW: Remove item from cart
  const removeFromCart = async (productId) => {
    if (!cart) throw new Error("No cart found");
    const token = localStorage.getItem("accessToken");
    const updatedProducts = cart.products.filter((p) => p.id !== productId);
    const response = await fetch(`https://dummyjson.com/carts/${cart.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        merge: false,
        products: updatedProducts.map((p) => ({
          id: p.id,
          quantity: p.quantity,
        })),
      }),
    });
    const data = await response.json();
    setCart(data);
    setTotalItems(data.totalQuantity || 0);
    return data;
  };

  // NEW: Clear cart
  const clearCart = async () => {
    if (!cart) throw new Error("No cart found");
    const token = localStorage.getItem("accessToken");
    const response = await fetch(`https://dummyjson.com/carts/${cart.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        merge: false,
        products: [],
      }),
    });
    const data = await response.json();
    setCart(data);
    setTotalItems(0);
    return data;
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        totalItems,
        loading,
        fetchCart,
        addToCart,
        updateCartItem,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);