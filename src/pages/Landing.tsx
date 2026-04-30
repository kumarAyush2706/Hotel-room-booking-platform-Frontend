import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "framer-motion";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  Search,
  MapPin,
  Star,
  Phone,
  ChevronRight,
  Wifi,
  Car,
  Coffee,
  Waves,
  Dumbbell,
  Utensils,
  Quote,
} from "lucide-react";

const ROOMS = [
  {
    id: "single",
    title: "Single Room",
    desc: "Elegant and cozy, perfect for solo travelers seeking comfort and style.",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80",
    price: 180,
  },
  {
    id: "double",
    title: "Double Room",
    desc: "Spacious and refined, ideal for couples with premium amenities.",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&q=80",
    price: 280,
  },
  {
    id: "family",
    title: "Family Suite",
    desc: "Generous living space designed for families with all modern comforts.",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80",
    price: 420,
  },
  {
    id: "super",
    title: "Super Suite",
    desc: "Indulge in our most prestigious suite with panoramic views.",
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600&q=80",
    price: 680,
  },
  {
    id: "deluxe",
    title: "Deluxe Suite",
    desc: "Unmatched luxury with private terrace and butler service.",
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600&q=80",
    price: 850,
  },
  {
    id: "premium",
    title: "Premium Suite",
    desc: "The pinnacle of luxury — a private sanctuary above the clouds.",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80",
    price: 1200,
  },
];

const AMENITIES = [
  { icon: Waves, title: "Swimming Pool", desc: "Infinity pool with breathtaking ocean views, open year-round.", image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&q=80" },
  { icon: Dumbbell, title: "Iconic Spa", desc: "World-class spa treatments and wellness therapies.", image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600&q=80" },
  { icon: Utensils, title: "Fine Dining", desc: "Award-winning restaurant with locally sourced ingredients.", image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80" },
];

const GALLERY = [
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80",
  "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=600&q=80",
  "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&q=80",
  "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600&q=80",
  "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600&q=80",
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80",
];

const TESTIMONIALS = [
  {
    name: "Emily Hunt",
    rating: 5,
    text: "An absolutely unforgettable experience. The staff went above and beyond to make our stay magical. We will definitely return.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
  },
  {
    name: "James Brook",
    rating: 5,
    text: "The finest hotel I have ever stayed in. Every detail was perfect — from the room to the dining experience.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
  },
  {
    name: "Morgan Jonathan",
    rating: 5,
    text: "Breathtaking views, impeccable service, and world-class amenities. Nova Stays exceeded every expectation.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
  },
];

const PERKS = [
  { icon: Wifi, label: "Free WiFi" },
  { icon: Car, label: "Free Parking" },
  { icon: Coffee, label: "Breakfast" },
  { icon: Waves, label: "Pool Access" },
];

export default function Landing() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  // const [activeTestimonial, setActiveTestimonial] = useState(0);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/listings${searchQuery ? `?location=${encodeURIComponent(searchQuery)}` : ""}`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1800&q=85')" }}
        />
        <div className="absolute inset-0 hero-overlay" />

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }}>
            <p className="text-accent text-xs font-semibold uppercase tracking-[0.3em] mb-5">
              Luxury Hotel & Best Resort
            </p>
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
              Experience the Life
              <br />
              <span className="text-accent">of Luxury</span>
            </h1>
            <p className="text-white/75 text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
              Our amazing hotel has some of the best rooms on earth.
              Book now for the best summer deals.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button
              size="lg"
              onClick={() => navigate("/listings")}
              className="bg-accent text-accent-foreground hover:bg-accent/90 px-10 h-13 text-base font-semibold tracking-wide"
            >
              See Rooms
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => navigate("/contact")}
              className="border-white/50 hover:bg-white/10 px-10 h-13 hover:text-white"
            >
              Contact Us
            </Button>
          </motion.div>

          {/* Search */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-12 bg-background/90 backdrop-blur-sm rounded-xl p-3 shadow-2xl max-w-xl mx-auto"
          >
            <form onSubmit={handleSearch} className="flex gap-2">
              <div className="flex-1 relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search by destination..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 border-0 bg-transparent focus-visible:ring-0 h-11 text-sm"
                />
              </div>
              <Button type="submit" className="h-11 px-5 bg-primary text-primary-foreground">
                <Search className="w-4 h-4" />
              </Button>
            </form>
          </motion.div>
        </div>

        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <div className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-white/60 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* ── ABOUT ── */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent mb-4">About Us</p>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
                Experience the Life
                <br />of Mykonos City
              </h2>
              <div className="section-divider" style={{ margin: "0 0 1.5rem" }} />
              <p className="text-muted-foreground leading-relaxed mb-6">
                Nestled in the heart of the Mediterranean, Nova Stays offers an unparalleled luxury experience. Our hotel combines timeless elegance with modern sophistication, creating a sanctuary where every detail is crafted for your comfort.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                From our world-class spa to our award-winning restaurant, every aspect of your stay is designed to exceed expectations. Let us take you on a journey of indulgence and relaxation.
              </p>
              <Button onClick={() => navigate("/listings")} className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
                Discover More <ChevronRight className="w-4 h-4" />
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-4">
                <img
                  src="https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=500&q=80"
                  alt="Hotel interior"
                  className="rounded-lg w-full h-64 object-cover shadow-lg"
                />
                <img
                  src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=500&q=80"
                  alt="Hotel spa"
                  className="rounded-lg w-full h-64 object-cover shadow-lg mt-8"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── PERKS BANNER ── */}
      <section className="py-14 bg-primary text-primary-foreground">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {PERKS.map((perk, i) => (
              <motion.div
                key={perk.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="flex flex-col items-center gap-3 text-center"
              >
                <div className="w-12 h-12 rounded-full border border-primary-foreground/30 flex items-center justify-center">
                  <perk.icon className="w-5 h-5 text-accent" />
                </div>
                <span className="text-sm font-medium tracking-wide">{perk.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ROOMS ── */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent mb-3">Accommodations</p>
            <h2 className="text-4xl font-bold text-foreground mb-3">Available Rooms & Suites</h2>
            <div className="section-divider" />
            <p className="text-muted-foreground max-w-xl mx-auto">
              Each room is thoughtfully designed to provide the ultimate comfort and luxury experience.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {ROOMS.map((room, i) => (
              <motion.div
                key={room.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group card-hover bg-card border border-border rounded-lg overflow-hidden shadow-sm cursor-pointer"
                onClick={() => navigate("/listings")}
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={room.image}
                    alt={room.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="bg-accent text-accent-foreground text-xs font-bold px-3 py-1.5 rounded">
                      From ${room.price}/night
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-accent transition-colors">
                    {room.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">{room.desc}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-foreground">From ${room.price}<span className="text-muted-foreground font-normal">/night</span></span>
                    <span className="text-xs text-accent font-semibold uppercase tracking-wide group-hover:underline">
                      Read More →
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button
              onClick={() => navigate("/listings")}
              variant="outline"
              className="gap-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8"
            >
              View All Rooms <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* ── AMENITIES ── */}
      <section className="py-24 bg-muted/40 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent mb-3">Facilities</p>
            <h2 className="text-4xl font-bold text-foreground mb-3">Amenities & Facilities</h2>
            <div className="section-divider" />
            <p className="text-muted-foreground max-w-xl mx-auto">
              World-class facilities designed to make your stay extraordinary.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {AMENITIES.map((amenity, i) => (
              <motion.div
                key={amenity.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group card-hover bg-card border border-border rounded-lg overflow-hidden shadow-sm"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={amenity.image}
                    alt={amenity.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-foreground mb-2">{amenity.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">{amenity.desc}</p>
                  <span className="text-xs text-accent font-semibold uppercase tracking-wide cursor-pointer hover:underline">
                    Read More →
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── GALLERY ── */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent mb-3">Visual Tour</p>
            <h2 className="text-4xl font-bold text-foreground mb-3">Gallery</h2>
            <div className="section-divider" />
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {GALLERY.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="group relative overflow-hidden rounded-lg aspect-square cursor-pointer"
              >
                <img
                  src={img}
                  alt={`Gallery ${i + 1}`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-24 bg-muted/40 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent mb-3">Reviews</p>
            <h2 className="text-4xl font-bold text-foreground mb-3">What Our Guests Say</h2>
            <div className="section-divider" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-card border border-border rounded-lg p-6 shadow-sm"
              >
                <div className="flex items-center gap-1 mb-3">
                  {[1,2,3,4,5].map((s) => (
                    <Star key={s} className="w-3.5 h-3.5 fill-accent text-accent" />
                  ))}
                  <span className="text-xs text-muted-foreground ml-1">4.5/5</span>
                </div>
                <Quote className="w-6 h-6 text-accent/40 mb-3" />
                <p className="text-sm text-muted-foreground leading-relaxed mb-5 italic">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                  <span className="font-semibold text-sm text-foreground">{t.name}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section
        className="relative py-28 px-4 text-center overflow-hidden"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=1600&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        <div className="absolute inset-0 bg-foreground/70" />
        <div className="relative z-10 max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent mb-4">Limited Offer</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Enjoy Unforgettable
              <br />Experience
            </h2>
            <p className="text-white/65 mb-8 text-lg">
              Book your stay now and receive exclusive summer deals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                size="lg"
                onClick={() => navigate("/listings")}
                className="bg-accent text-accent-foreground hover:bg-accent/90 px-10 font-semibold"
              >
                Book Your Stay Now
              </Button>
              <a href="tel:+11234567890" className="flex items-center gap-2 text-white/80 hover:text-white transition-colors">
                <Phone className="w-4 h-4" />
                <span className="text-sm">+1-123 456 7890</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

