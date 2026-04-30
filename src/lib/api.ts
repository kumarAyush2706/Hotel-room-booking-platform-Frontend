import axios from "axios";

const BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "https://hotel-room-booking-platform-backend.onrender.com";

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

// ─────────────────────────────────────────────
// Request Interceptor
// ─────────────────────────────────────────────
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// ─────────────────────────────────────────────
// Response Interceptor
// ─────────────────────────────────────────────
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      switch (error.response.status) {
        case 401:
          clearAuth();
          window.location.href = "/login";
          break;

        case 403:
          console.error("Access denied.");
          break;

        case 404:
          console.error("Resource not found.");
          break;

        case 500:
          console.error("Server error.");
          break;

        default:
          console.error(
            error.response.data?.message || "Something went wrong."
          );
      }
    } else if (error.request) {
      console.error("Network error. Please check your connection.");
    } else {
      console.error("Unexpected error:", error.message);
    }

    return Promise.reject(error);
  }
);

// ─────────────────────────────────────────────
// Type Definitions
// ─────────────────────────────────────────────
export interface ProfileData {
  bio?: string;
  phone?: string;
  gender?: string;
  dob?: string;
  avatar?: string;
  location?: string;
}

export interface ListingData {
  title: string;
  description: string;
  location: string;
  price: number;
  images: string[];
}

export interface User {
  _id: string;
  name: string;
  email: string;
  isHost: boolean;
}

export interface Listing {
  _id: string;
  title: string;
  description: string;
  location: string;
  price: number;
  images: string[];
  hostId: string | User;
  bookedDates: { start: string; end: string }[];
}

export interface Booking {
  _id: string;
  listingId: string | Listing;
  userId: string | User;
  checkIn: string;
  checkOut: string;
  createdAt?: string;
}

// ─────────────────────────────────────────────
// Authentication APIs
// ─────────────────────────────────────────────
export const authAPI = {
  register: (data: {
    name: string;
    email: string;
    password: string;
    isHost?: boolean;
  }) => api.post("/api/auth/register", data),

  login: (data: { email: string; password: string }) =>
    api.post("/api/auth/login", data),

  getCurrentUser: () => api.get("/api/auth/me"),
};

// ─────────────────────────────────────────────
// Profile APIs
// ─────────────────────────────────────────────
export const profileAPI = {
  get: () => api.get("/api/profile"),

  create: (data: ProfileData) => api.post("/api/profile", data),

  update: (data: ProfileData) => api.put("/api/profile", data),

  delete: () => api.delete("/api/profile"),
};

// ─────────────────────────────────────────────
// Listings APIs
// ─────────────────────────────────────────────
export const listingsAPI = {
  getAll: (params?: {
    location?: string;
    minPrice?: number;
    maxPrice?: number;
  }) => api.get("/api/listings", { params }),

  getById: (id: string) => api.get(`/api/listings/${id}`),

  create: (data: ListingData) => api.post("/api/listings", data),

  update: (id: string, data: Partial<ListingData>) =>
    api.put(`/api/listings/${id}`, data),

  delete: (id: string) => api.delete(`/api/listings/${id}`),

  getMyListings: () => api.get("/api/listings"),
};

// ─────────────────────────────────────────────
// Booking APIs
// ─────────────────────────────────────────────
export const bookingsAPI = {
  create: (data: {
    listingId: string;
    checkIn: string;
    checkOut: string;
  }) => api.post("/api/bookings", data),

  getMyBookings: () => api.get("/api/bookings/my-bookings"),

  getById: (id: string) => api.get(`/api/bookings/${id}`),

  update: (
    id: string,
    data: {
      checkIn: string;
      checkOut: string;
    }
  ) => api.put(`/api/bookings/${id}`, data),

  delete: (id: string) => api.delete(`/api/bookings/${id}`),
};

// ─────────────────────────────────────────────
// Local Storage Auth Helpers
// ─────────────────────────────────────────────
export const setAuthToken = (token: string, user: User) => {
  localStorage.setItem("token", token);
  localStorage.setItem("user", JSON.stringify(user));
};

export const clearAuth = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};

export const getStoredUser = (): User | null => {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
};

export const isAuthenticated = (): boolean => {
  return !!localStorage.getItem("token");
};

// ─────────────────────────────────────────────
// Default Export
// ─────────────────────────────────────────────
export default api;