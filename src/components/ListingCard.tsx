import { motion } from "framer-motion";
import { Link } from "react-router";
import { MapPin, Star, Wifi, Coffee } from "lucide-react";
import type { Listing } from "../lib/api";

interface ListingCardProps {
  listing: Listing;
  index?: number;
}

export default function ListingCard({ listing, index = 0 }: ListingCardProps) {
  const imageUrl = listing.images?.[0] || "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
    >
      <Link to={`/listings/${listing._id}`} className="block group card-hover rounded-lg overflow-hidden bg-card border border-border shadow-sm">
        {/* Image */}
        <div className="relative h-56 overflow-hidden">
          <img
            src={imageUrl}
            alt={listing.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="absolute top-3 right-3">
            <span className="bg-accent text-accent-foreground text-xs font-bold px-2.5 py-1 rounded">
              ${listing.price}/night
            </span>
          </div>
          <div className="absolute bottom-4 left-0 right-0 flex justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span className="bg-primary text-primary-foreground text-xs font-semibold px-4 py-2 rounded">
              View Details
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          <h3 className="font-bold text-foreground text-base mb-1.5 group-hover:text-accent transition-colors">
            {listing.title}
          </h3>
          <div className="flex items-center gap-1.5 text-muted-foreground mb-3">
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span className="text-sm truncate">{listing.location}</span>
          </div>
          <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed mb-4">
            {listing.description}
          </p>
          <div className="flex items-center justify-between pt-3 border-t border-border">
            <div className="flex items-center gap-1">
              {[1,2,3,4,5].map((s) => (
                <Star key={s} className="w-3 h-3 fill-accent text-accent" />
              ))}
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Wifi className="w-3.5 h-3.5" />
              <Coffee className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}