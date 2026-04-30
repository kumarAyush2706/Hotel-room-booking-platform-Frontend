// src/App.tsx

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import Listings from "./pages/Linsting";
import ListingDetail from "./pages/ListingDetails";
import Bookings from "./pages/Booking";
import HostListings from "./pages/HostListings";
import NotFound from "./pages/NotFound";

import { HotelAuthProvider } from "./lib/auth-context";
import Contact from "./pages/Contacts";

export default function App() {
  return (
    <HotelAuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* User Routes */}
          <Route path="/profile" element={<Profile />} />
          <Route path="/bookings" element={<Bookings />} />
          <Route path="/contact" element={<Contact />} />

          {/* Listings Routes */}
          <Route path="/listings" element={<Listings />} />
          <Route path="/listings/:id" element={<ListingDetail />} />

          {/* Host Dashboard */}
          <Route path="/host/listings" element={<HostListings />} />

          {/* 404 Page */}
          <Route path="*" element={<NotFound />} />
        </Routes>

        {/* Global Toast Notifications */}
        <Toaster
          position="top-right"
          richColors
          closeButton
          duration={3000}
        />
      </BrowserRouter>
    </HotelAuthProvider>
  );
}