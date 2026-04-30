// src/pages/NotFound.tsx

import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "../components/ui/button";
import { Home, ArrowLeft, SearchX } from "lucide-react";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-xl w-full text-center"
      >
        {/* Icon */}
        <div className="w-24 h-24 mx-auto mb-8 rounded-full bg-muted flex items-center justify-center shadow-sm">
          <SearchX className="w-12 h-12 text-muted-foreground" />
        </div>

        {/* Error Code */}
        <h1 className="text-7xl md:text-8xl font-extrabold text-foreground tracking-tight mb-4">
          404
        </h1>

        {/* Heading */}
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
          Page Not Found
        </h2>

        {/* Description */}
        <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-8 max-w-md mx-auto">
          The page you’re looking for doesn’t exist, may have been moved,
          or the URL might be incorrect.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button
            onClick={() => navigate("/")}
            className="gap-2 w-full sm:w-auto"
          >
            <Home className="w-4 h-4" />
            Back to Home
          </Button>

          <Button
            variant="outline"
            onClick={() => navigate(-1)}
            className="gap-2 w-full sm:w-auto"
          >
            <ArrowLeft className="w-4 h-4" />
            Go Back
          </Button>
        </div>

        {/* Footer Text */}
        <p className="text-xs text-muted-foreground mt-10">
          LuxeStay • Luxury booking experience
        </p>
      </motion.div>
    </div>
  );
}