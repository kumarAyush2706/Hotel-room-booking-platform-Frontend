import { useState, useEffect } from "react";
import { useSearchParams } from "react-router";
import { motion } from "framer-motion";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Slider } from "../components/ui/slider";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ListingCard from "../components/ListingCard";
import { listingsAPI, type Listing } from "../lib/api";
// import { toast } from "sonner";
import { Search, SlidersHorizontal, MapPin, X, Loader2, Hotel } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../components/ui/sheet";

const DEMO_ROOMS = [
  { _id: "1", title: "Single Room", description: "Elegant and cozy, perfect for solo travelers seeking comfort and style in the heart of the city.", location: "Mykonos, Greece", price: 180, images: ["https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80"], hostId: "", bookedDates: [] },
  { _id: "2", title: "Double Room", description: "Spacious and refined, ideal for couples with premium amenities and stunning sea views.", location: "Santorini, Greece", price: 280, images: ["https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&q=80"], hostId: "", bookedDates: [] },
  { _id: "3", title: "Family Suite", description: "Generous living space designed for families with all modern comforts and a private terrace.", location: "Paris, France", price: 420, images: ["https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80"], hostId: "", bookedDates: [] },
  { _id: "4", title: "Super Suite", description: "Indulge in our most prestigious suite with panoramic views and exclusive butler service.", location: "Dubai, UAE", price: 680, images: ["https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600&q=80"], hostId: "", bookedDates: [] },
  { _id: "5", title: "Deluxe Suite", description: "Unmatched luxury with private terrace, jacuzzi, and personalized concierge service.", location: "Bali, Indonesia", price: 850, images: ["https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600&q=80"], hostId: "", bookedDates: [] },
  { _id: "6", title: "Premium Suite", description: "The pinnacle of luxury — a private sanctuary above the clouds with unrivaled amenities.", location: "Tokyo, Japan", price: 1200, images: ["https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80"], hostId: "", bookedDates: [] },
];

export default function Listings() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [listings, setListings] = useState<Listing[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [location, setLocation] = useState(searchParams.get("location") || "");
  const [priceRange, setPriceRange] = useState([0, 1500]);
  const [filterOpen, setFilterOpen] = useState(false);

  const fetchListings = async () => {
    setIsLoading(true);
    try {
      const params: { location?: string; minPrice?: number; maxPrice?: number } = {};
      if (location) params.location = location;
      if (priceRange[0] > 0) params.minPrice = priceRange[0];
      if (priceRange[1] < 1500) params.maxPrice = priceRange[1];
      const response = await listingsAPI.getAll(params);
      const data = response.data;
      setListings(data.length > 0 ? data : DEMO_ROOMS as Listing[]);
    } catch {
      setListings(DEMO_ROOMS as Listing[]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchListings();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (location) setSearchParams({ location });
    else setSearchParams({});
    fetchListings();
    setFilterOpen(false);
  };

  const clearFilters = () => {
    setLocation("");
    setPriceRange([0, 1500]);
    setSearchParams({});
    fetchListings();
  };

  const hasFilters = location || priceRange[0] > 0 || priceRange[1] < 1500;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Page Header */}
      <div
        className="relative pt-20 pb-20 flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1600&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-foreground/65" />
        <div className="relative z-10 text-center px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent mb-3">Accommodations</p>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Rooms & Accommodation</h1>
            <p className="text-white/65 max-w-xl mx-auto text-base">
              Each room is thoughtfully designed to provide the ultimate comfort and luxury experience.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-card border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-5">
          <form onSubmit={handleSearch} className="flex gap-3 max-w-2xl">
            <div className="flex-1 relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search by location..."
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="pl-10 h-11"
              />
            </div>
            <Button type="submit" className="h-11 gap-2 px-5 bg-primary text-primary-foreground">
              <Search className="w-4 h-4" />
              Search
            </Button>
            <Sheet open={filterOpen} onOpenChange={setFilterOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" className="h-11 gap-2 px-4">
                  <SlidersHorizontal className="w-4 h-4" />
                  Filters
                  {hasFilters && <span className="w-2 h-2 bg-accent rounded-full" />}
                </Button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Filter Rooms</SheetTitle>
                </SheetHeader>
                <div className="mt-6 space-y-6">
                  <div className="space-y-3">
                    <Label>Location</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input placeholder="City, country..." value={location} onChange={(e) => setLocation(e.target.value)} className="pl-10" />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <Label>Price Range: ${priceRange[0]} – ${priceRange[1]}/night</Label>
                    <Slider min={0} max={1500} step={10} value={priceRange} onValueChange={setPriceRange} className="mt-2" />
                  </div>
                  <div className="flex gap-3 pt-4">
                    <Button onClick={handleSearch} className="flex-1">Apply Filters</Button>
                    <Button variant="outline" onClick={clearFilters}>Clear</Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </form>

          {hasFilters && (
            <div className="flex items-center gap-2 mt-3">
              <span className="text-sm text-muted-foreground">Active filters:</span>
              {location && (
                <span className="inline-flex items-center gap-1 bg-accent/15 text-accent text-xs px-2 py-1 rounded-full">
                  <MapPin className="w-3 h-3" />{location}
                </span>
              )}
              {(priceRange[0] > 0 || priceRange[1] < 1500) && (
                <span className="inline-flex items-center gap-1 bg-accent/15 text-accent text-xs px-2 py-1 rounded-full">
                  ${priceRange[0]}–${priceRange[1]}/night
                </span>
              )}
              <button onClick={clearFilters} className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1">
                <X className="w-3 h-3" />Clear all
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Rooms Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-center mb-12"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent mb-3">Our Collection</p>
            <h2 className="text-3xl font-bold text-foreground mb-3">Available Rooms & Suites</h2>
            <div className="section-divider" />
            <p className="text-muted-foreground">
              {isLoading ? "Loading..." : `${listings.length} rooms available`}
            </p>
          </motion.div>

          {isLoading ? (
            <div className="flex items-center justify-center py-24">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : listings.length === 0 ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-24">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <Hotel className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">No rooms found</h3>
              <p className="text-muted-foreground mb-6">
                {hasFilters ? "Try adjusting your filters." : "No rooms available at the moment."}
              </p>
              {hasFilters && <Button variant="outline" onClick={clearFilters}>Clear Filters</Button>}
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {listings.map((listing, i) => (
                <ListingCard key={listing._id} listing={listing} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}