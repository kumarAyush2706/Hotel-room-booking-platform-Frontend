import { Link } from "react-router";
import { Hotel, Phone, Mail, MapPin, X } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-background/10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-8 h-8 bg-accent rounded-sm flex items-center justify-center">
                <Hotel className="w-4 h-4 text-foreground" />
              </div>
              <span className="font-bold text-lg text-background">Nova Stays</span>
            </div>
            <p className="text-sm text-background/55 leading-relaxed mb-6">
              Experience luxury and comfort at its finest. Curated stays across the world's most beautiful destinations.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-background/40 hover:text-accent transition-colors">
                <X className="w-4 h-4" />
              </a>
              <a href="#" className="text-background/40 hover:text-accent transition-colors">
                <X className="w-4 h-4" />
              </a>
              <a href="#" className="text-background/40 hover:text-accent transition-colors">
                <X className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-xs uppercase tracking-widest text-background/50 mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { label: "Home", href: "/" },
                { label: "Rooms & Suites", href: "/listings" },
                { label: "Contact Us", href: "/contact" },
                { label: "My Bookings", href: "/bookings" },
              ].map((item) => (
                <li key={item.label}>
                  <Link to={item.href} className="text-sm text-background/55 hover:text-accent transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Amenities */}
          <div>
            <h4 className="font-semibold text-xs uppercase tracking-widest text-background/50 mb-5">Amenities</h4>
            <ul className="space-y-3">
              {["Swimming Pool", "Iconic Spa", "Fine Dining", "Fitness Center", "Concierge Service"].map((item) => (
                <li key={item}>
                  <span className="text-sm text-background/55">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-xs uppercase tracking-widest text-background/50 mb-5">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <span className="text-sm text-background/55">123 Luxury Avenue, Mykonos, Greece</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-accent shrink-0" />
                <span className="text-sm text-background/55">+1-123 456 7890</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-accent shrink-0" />
                <span className="text-sm text-background/55">hello@novastays.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-background/35">
            © 2025 Nova Stays. All rights reserved.
          </p>
          <p className="text-sm text-background/35">
            Crafted with care for travelers worldwide
          </p>
        </div>
      </div>
    </footer>
  );
}