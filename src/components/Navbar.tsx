import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { useHotelAuth } from "../lib/auth-context";
import {
  Menu,
  X,
  User,
  LogOut,
  BookOpen,
  Home,
  PlusCircle,
  Hotel,
} from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/listings", label: "Rooms" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated, logout } = useHotelAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isHome = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (href: string) => location.pathname === href;

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const navBg = isHome
    ? scrolled
      ? "bg-background/95 backdrop-blur-md shadow-sm border-b border-border"
      : "bg-transparent"
    : "bg-background/95 backdrop-blur-md shadow-sm border-b border-border";

  const textColor = isHome && !scrolled ? "text-white" : "text-foreground";
  const logoColor = isHome && !scrolled ? "text-white" : "text-foreground";
  const linkColor = isHome && !scrolled
    ? "text-white/80 hover:text-white"
    : "text-muted-foreground hover:text-foreground";
  const activeLinkColor = isHome && !scrolled ? "text-white" : "text-foreground";

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-accent rounded-sm flex items-center justify-center shrink-0">
              <Hotel className="w-4 h-4 text-foreground" />
            </div>
            <span className={`font-bold text-xl tracking-tight ${logoColor} transition-colors duration-300`}>
              Nova Stays
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`text-sm font-medium tracking-wide uppercase transition-colors duration-200 ${
                  isActive(link.href) ? activeLinkColor + " border-b-2 border-accent pb-0.5" : linkColor
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            {isAuthenticated && user ? (
              <>
                {user.isHost && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => navigate("/host/listings")}
                    className="gap-2 text-xs"
                  >
                    <PlusCircle className="w-3.5 h-3.5" />
                    My Listings
                  </Button>
                )}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className={`gap-2 h-9 px-3 ${isHome && !scrolled ? "text-white hover:bg-white/10" : ""}`}>
                      <Avatar className="w-7 h-7">
                        <AvatarFallback className="text-xs bg-accent text-accent-foreground font-semibold">
                          {user.name?.charAt(0).toUpperCase() || "U"}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm font-medium">{user.name?.split(" ")[0]}</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48">
                    <DropdownMenuItem onClick={() => navigate("/profile")}>
                      <User className="w-4 h-4 mr-2" />
                      Profile
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => navigate("/bookings")}>
                      <BookOpen className="w-4 h-4 mr-2" />
                      My Bookings
                    </DropdownMenuItem>
                    {user.isHost && (
                      <DropdownMenuItem onClick={() => navigate("/host/listings")}>
                        <Home className="w-4 h-4 mr-2" />
                        My Listings
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout} className="text-destructive">
                      <LogOut className="w-4 h-4 mr-2" />
                      Sign Out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => navigate("/login")}
                  className={isHome && !scrolled ? "text-white hover:bg-white/10" : ""}
                >
                  Sign In
                </Button>
                <Button
                  size="sm"
                  onClick={() => navigate("/register")}
                  className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
                >
                  Book Now
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className={`md:hidden p-2 rounded-md transition-colors ${isHome && !scrolled ? "text-white hover:bg-white/10" : "text-muted-foreground hover:text-foreground"}`}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-border bg-background"
          >
            <div className="px-4 py-4 space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="block text-sm font-medium uppercase tracking-wide text-muted-foreground hover:text-foreground py-2"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-2 border-t border-border space-y-2">
                {isAuthenticated && user ? (
                  <>
                    <Button variant="outline" size="sm" className="w-full" onClick={() => { navigate("/profile"); setMobileOpen(false); }}>
                      Profile
                    </Button>
                    <Button variant="outline" size="sm" className="w-full" onClick={() => { navigate("/bookings"); setMobileOpen(false); }}>
                      My Bookings
                    </Button>
                    <Button variant="outline" size="sm" className="w-full text-destructive" onClick={() => { handleLogout(); setMobileOpen(false); }}>
                      Sign Out
                    </Button>
                  </>
                ) : (
                  <>
                    <Button variant="outline" size="sm" className="w-full" onClick={() => { navigate("/login"); setMobileOpen(false); }}>
                      Sign In
                    </Button>
                    <Button size="sm" className="w-full bg-accent text-accent-foreground hover:bg-accent/90" onClick={() => { navigate("/register"); setMobileOpen(false); }}>
                      Book Now
                    </Button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}