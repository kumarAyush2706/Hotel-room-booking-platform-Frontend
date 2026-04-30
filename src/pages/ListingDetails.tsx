import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { motion } from "framer-motion";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Badge } from "../components/ui/badge";
import { Separator } from "../components/ui/separator";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { listingsAPI, bookingsAPI, type Listing } from "../lib/api";
import { useHotelAuth } from "../lib/auth-context";
import { toast } from "sonner";
import {
  MapPin,
  Star,
  Wifi,
  Car,
  Coffee,
  Waves,
  ArrowLeft,
  Users,
  Loader2,
  ChevronLeft,
  ChevronRight,
  Dumbbell,
  Utensils,
} from "lucide-react";

const AMENITIES = [
  { icon: Wifi, label: "Free WiFi" },
  { icon: Car, label: "Free Parking" },
  { icon: Coffee, label: "Breakfast Included" },
  { icon: Waves, label: "Swimming Pool" },
  { icon: Dumbbell, label: "Fitness Center" },
  { icon: Utensils, label: "Fine Dining" },
];

// Demo data fallback for when API is not connected
const DEMO_LISTINGS: Record<string, Listing> = {
  "1": { _id: "1", title: "Single Room", description: "Elegant and cozy, perfect for solo travelers seeking comfort and style in the heart of the city. Features a plush king-size bed, marble bathroom, and city views.", location: "Mykonos, Greece", price: 180, images: ["https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=80", "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80"], hostId: "", bookedDates: [] },
  "2": { _id: "2", title: "Double Room", description: "Spacious and refined, ideal for couples with premium amenities and stunning sea views. Includes a private balcony, jacuzzi, and personalized butler service.", location: "Santorini, Greece", price: 280, images: ["https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80", "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80"], hostId: "", bookedDates: [] },
  "3": { _id: "3", title: "Family Suite", description: "Generous living space designed for families with all modern comforts and a private terrace. Features two bedrooms, a living area, and a fully equipped kitchen.", location: "Paris, France", price: 420, images: ["https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80", "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1200&q=80"], hostId: "", bookedDates: [] },
  "4": { _id: "4", title: "Super Suite", description: "Indulge in our most prestigious suite with panoramic views and exclusive butler service. The pinnacle of luxury with a private pool and dedicated concierge.", location: "Dubai, UAE", price: 680, images: ["https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1200&q=80", "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1200&q=80"], hostId: "", bookedDates: [] },
  "5": { _id: "5", title: "Deluxe Suite", description: "Unmatched luxury with private terrace, jacuzzi, and personalized concierge service. Wake up to breathtaking ocean views every morning.", location: "Bali, Indonesia", price: 850, images: ["https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1200&q=80", "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=80"], hostId: "", bookedDates: [] },
  "6": { _id: "6", title: "Premium Suite", description: "The pinnacle of luxury — a private sanctuary above the clouds with unrivaled amenities. Features a private rooftop terrace, infinity pool, and 24/7 butler service.", location: "Tokyo, Japan", price: 1200, images: ["https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=80", "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=80"], hostId: "", bookedDates: [] },
};

export default function ListingDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isAuthenticated } = useHotelAuth();
  const [listing, setListing] = useState<Listing | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isBooking, setIsBooking] = useState(false);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [currentImage, setCurrentImage] = useState(0);
  const [isDemoMode, setIsDemoMode] = useState(false);

  useEffect(() => {
    const fetchListing = async () => {
      if (!id) return;
      // Check if it's a demo ID first
      if (DEMO_LISTINGS[id]) {
        try {
          const response = await listingsAPI.getById(id);
          setListing(response.data);
          setIsDemoMode(false);
        } catch {
          // Fall back to demo data
          setListing(DEMO_LISTINGS[id]);
          setIsDemoMode(true);
        }
      } else {
        try {
          const response = await listingsAPI.getById(id);
          setListing(response.data);
          setIsDemoMode(false);
        } catch {
          toast.error("Failed to load listing");
          navigate("/listings");
        }
      }
      setIsLoading(false);
    };
    fetchListing();
  }, [id, navigate]);

  const handleBook = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated) {
      toast.error("Please sign in to book a room");
      navigate("/login");
      return;
    }
    if (!checkIn || !checkOut) {
      toast.error("Please select check-in and check-out dates");
      return;
    }
    if (new Date(checkIn) >= new Date(checkOut)) {
      toast.error("Check-out must be after check-in");
      return;
    }
    if (isDemoMode) {
      toast.info("Connect your API to enable real bookings. This is a demo listing.");
      return;
    }
    setIsBooking(true);
    try {
      await bookingsAPI.create({ listingId: id!, checkIn, checkOut });
      toast.success("Booking confirmed! Check your bookings page.");
      navigate("/bookings");
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } };
      toast.error(error.response?.data?.message || "Booking failed. Please try again.");
    } finally {
      setIsBooking(false);
    }
  };

  const calculateNights = () => {
    if (!checkIn || !checkOut) return 0;
    const diff = new Date(checkOut).getTime() - new Date(checkIn).getTime();
    return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
  };

  const nights = calculateNights();
  const images = listing?.images?.length
    ? listing.images
    : ["https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80"];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="flex items-center justify-center min-h-[60vh]">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  if (!listing) return null;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-16">
        {/* Back Button */}
        <div className="max-w-7xl mx-auto px-4 py-6">
          <Button
            variant="ghost"
            onClick={() => navigate("/listings")}
            className="gap-2 text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Rooms
          </Button>
        </div>

        {/* Image Gallery */}
        <div className="max-w-7xl mx-auto px-4 mb-8">
          <div className="relative rounded-2xl overflow-hidden h-100 md:h-125">
            <img
              src={images[currentImage]}
              alt={listing.title}
              className="w-full h-full object-cover"
            />
            {images.length > 1 && (
              <>
                <button
                  onClick={() => setCurrentImage((prev) => (prev - 1 + images.length) % images.length)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-background/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-background transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setCurrentImage((prev) => (prev + 1) % images.length)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-background/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-background transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  {images.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentImage(i)}
                      className={`w-2 h-2 rounded-full transition-colors ${
                        i === currentImage ? "bg-white" : "bg-white/50"
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Thumbnail Strip */}
          {images.length > 1 && (
            <div className="flex gap-2 mt-3 overflow-x-auto pb-1">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentImage(i)}
                  className={`shrink-0 w-20 h-16 rounded-lg overflow-hidden border-2 transition-colors ${
                    i === currentImage ? "border-primary" : "border-transparent"
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="max-w-7xl mx-auto px-4 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Left: Details */}
            <div className="lg:col-span-2 space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <h1 className="text-3xl font-bold text-foreground">{listing.title}</h1>
                  <Badge className="shrink-0 text-sm px-3 py-1 bg-accent text-accent-foreground">
                    ${listing.price}/night
                  </Badge>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground mb-4">
                  <MapPin className="w-4 h-4" />
                  <span>{listing.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                  <span className="text-sm text-muted-foreground ml-1">5.0 (48 reviews)</span>
                </div>
              </motion.div>

              <Separator />

              <div>
                <h2 className="text-xl font-semibold text-foreground mb-4">About this room</h2>
                <p className="text-muted-foreground leading-relaxed">{listing.description}</p>
              </div>

              <Separator />

              <div>
                <h2 className="text-xl font-semibold text-foreground mb-4">What's included</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {AMENITIES.map((amenity) => (
                    <div key={amenity.label} className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg">
                      <amenity.icon className="w-5 h-5 text-accent" />
                      <span className="text-sm font-medium text-foreground">{amenity.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              <div>
                <h2 className="text-xl font-semibold text-foreground mb-4">Location</h2>
                <div className="flex items-center gap-2 p-4 bg-muted/30 rounded-xl">
                  <MapPin className="w-5 h-5 text-accent shrink-0" />
                  <span className="text-foreground">{listing.location}</span>
                </div>
              </div>
            </div>

            {/* Right: Booking Card */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className="sticky top-24"
              >
                <div className="bg-card border border-border rounded-2xl p-6 shadow-md">
                  <div className="flex items-baseline gap-1 mb-1">
                    <span className="text-3xl font-bold text-foreground">${listing.price}</span>
                    <span className="text-muted-foreground">/night</span>
                  </div>
                  <div className="flex items-center gap-1 mb-6">
                    {[1,2,3,4,5].map((s) => <Star key={s} className="w-3 h-3 fill-accent text-accent" />)}
                    <span className="text-xs text-muted-foreground ml-1">5.0 · 48 reviews</span>
                  </div>

                  {isDemoMode && (
                    <div className="mb-4 p-3 bg-muted/50 rounded-lg border border-border">
                      <p className="text-xs text-muted-foreground text-center">
                        📋 Demo listing — connect your API to enable real bookings
                      </p>
                    </div>
                  )}

                  <form onSubmit={handleBook} className="space-y-4">
                    <div className="border border-border rounded-xl overflow-hidden">
                      <div className="grid grid-cols-2 divide-x divide-border">
                        <div className="p-3">
                          <Label className="text-xs font-bold uppercase tracking-wide text-muted-foreground block mb-1">
                            Check-in
                          </Label>
                          <Input
                            type="date"
                            value={checkIn}
                            onChange={(e) => setCheckIn(e.target.value)}
                            min={new Date().toISOString().split("T")[0]}
                            className="border-0 p-0 h-auto text-sm focus-visible:ring-0 bg-transparent"
                            required
                          />
                        </div>
                        <div className="p-3">
                          <Label className="text-xs font-bold uppercase tracking-wide text-muted-foreground block mb-1">
                            Check-out
                          </Label>
                          <Input
                            type="date"
                            value={checkOut}
                            onChange={(e) => setCheckOut(e.target.value)}
                            min={checkIn || new Date().toISOString().split("T")[0]}
                            className="border-0 p-0 h-auto text-sm focus-visible:ring-0 bg-transparent"
                            required
                          />
                        </div>
                      </div>
                      <div className="border-t border-border p-3 flex items-center gap-2">
                        <Users className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">2 guests</span>
                      </div>
                    </div>

                    {nights > 0 && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="space-y-2 pt-2 border-t border-border"
                      >
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">
                            ${listing.price} × {nights} night{nights !== 1 ? "s" : ""}
                          </span>
                          <span className="font-medium">${listing.price * nights}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Service fee (10%)</span>
                          <span className="font-medium">${Math.round(listing.price * nights * 0.1)}</span>
                        </div>
                        <Separator />
                        <div className="flex justify-between font-bold text-base">
                          <span>Total</span>
                          <span>${listing.price * nights + Math.round(listing.price * nights * 0.1)}</span>
                        </div>
                      </motion.div>
                    )}

                    <Button
                      type="submit"
                      className="w-full h-12 text-base font-semibold bg-accent text-accent-foreground hover:bg-accent/90"
                      disabled={isBooking}
                    >
                      {isBooking ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Booking...
                        </>
                      ) : !isAuthenticated ? (
                        "Sign in to Reserve"
                      ) : (
                        "Reserve Now"
                      )}
                    </Button>
                  </form>

                  <p className="text-xs text-center text-muted-foreground mt-3">
                    {isAuthenticated ? "You won't be charged yet" : "Free cancellation · No hidden fees"}
                  </p>
                </div>

                {/* Quick Info */}
                <div className="mt-4 p-4 bg-muted/30 rounded-xl border border-border">
                  <h3 className="text-sm font-semibold text-foreground mb-3">Why book with us?</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-accent rounded-full shrink-0" />
                      Free cancellation up to 48 hours
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-accent rounded-full shrink-0" />
                      Best price guarantee
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-accent rounded-full shrink-0" />
                      24/7 customer support
                    </li>
                  </ul>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}