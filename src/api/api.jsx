// src/services/api.js
const BASE_URL = "https://dummyjson.com";

// Helper to get the stored token
const getToken = () => localStorage.getItem("accessToken");

// Generic fetcher with automatic Auth header injection
const apiFetch = async (endpoint, options = {}) => {
  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  const token = getToken();
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
  return response.json();
};

// --- Public APIs ---
export const getProducts = (limit = 12, skip = 0) =>
  apiFetch(`/products?limit=${limit}&skip=${skip}`);

export const getProductById = (id) => apiFetch(`/products/${id}`);

export const searchProducts = (query) =>
  apiFetch(`/products/search?q=${query}`);

export const getCategories = () => apiFetch("/products/categories");

// --- Auth APIs (Public) ---
export const loginUser = (username, password) =>
  apiFetch("/auth/login", {
    method: "POST",
    body: JSON.stringify({ username, password, expiresInMins: 60 }),
  });

// --- Protected APIs (Requires Token) ---
export const getCurrentUser = () => apiFetch("/auth/me");

export const getUserCart = (userId) => apiFetch(`/carts/user/${userId}`);

export const addToCart = (userId, productId, quantity = 1) =>
  apiFetch("/carts/add", {
    method: "POST",
    body: JSON.stringify({
      userId,
      products: [{ id: productId, quantity }],
    }),
  });

export const updateCart = (cartId, products) =>
  apiFetch(`/carts/${cartId}`, {
    method: "PUT",
    body: JSON.stringify({ merge: false, products }),
  });
