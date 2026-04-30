import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { motion } from "framer-motion";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "../components/ui/dialog";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { bookingsAPI, type Booking, type Listing } from "../lib/api";
import { useHotelAuth } from "../lib/auth-context";
import { toast } from "sonner";
import {
  Calendar,
  MapPin,
  Loader2,
  Trash2,
  Edit,
  Hotel,
  ArrowRight,
} from "lucide-react";

export default function Bookings() {
  const navigate = useNavigate();
  const { isAuthenticated, isLoading: authLoading } = useHotelAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [editBooking, setEditBooking] = useState<Booking | null>(null);
  const [deleteBooking, setDeleteBooking] = useState<Booking | null>(null);
  const [editCheckIn, setEditCheckIn] = useState("");
  const [editCheckOut, setEditCheckOut] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate("/login");
    }
  }, [authLoading, isAuthenticated, navigate]);

  useEffect(() => {
    if (isAuthenticated) {
      fetchBookings();
    }
  }, [isAuthenticated]);

  const fetchBookings = async () => {
    setIsLoading(true);
    try {
      const response = await bookingsAPI.getMyBookings();
      setBookings(response.data);
    } catch {
      toast.error("Failed to load bookings");
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = (booking: Booking) => {
    setEditBooking(booking);
    setEditCheckIn(booking.checkIn.split("T")[0]);
    setEditCheckOut(booking.checkOut.split("T")[0]);
  };

  const handleUpdate = async () => {
    if (!editBooking) return;
    setIsUpdating(true);
    try {
      await bookingsAPI.update(editBooking._id, {
        checkIn: editCheckIn,
        checkOut: editCheckOut,
      });
      toast.success("Booking updated successfully");
      setEditBooking(null);
      fetchBookings();
    } catch {
      toast.error("Failed to update booking");
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteBooking) return;
    setIsDeleting(true);
    try {
      await bookingsAPI.delete(deleteBooking._id);
      toast.success("Booking cancelled");
      setDeleteBooking(null);
      fetchBookings();
    } catch {
      toast.error("Failed to cancel booking");
    } finally {
      setIsDeleting(false);
    }
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const getNights = (checkIn: string, checkOut: string) => {
    const diff = new Date(checkOut).getTime() - new Date(checkIn).getTime();
    return Math.max(1, Math.ceil(diff / (1000 * 60 * 60 * 24)));
  };

  const getStatus = (checkIn: string, checkOut: string) => {
    const now = new Date();
    const inDate = new Date(checkIn);
    const outDate = new Date(checkOut);
    if (now < inDate) return { label: "Upcoming", variant: "default" as const };
    if (now > outDate) return { label: "Completed", variant: "secondary" as const };
    return { label: "Active", variant: "default" as const };
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-16">
        <div className="max-w-5xl mx-auto px-4 py-12">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-8"
          >
            <h1 className="text-3xl font-bold text-foreground mb-2">My Bookings</h1>
            <p className="text-muted-foreground">Manage your upcoming and past stays</p>
          </motion.div>

          {isLoading ? (
            <div className="flex items-center justify-center py-24">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : bookings.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-24"
            >
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <Hotel className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">No bookings yet</h3>
              <p className="text-muted-foreground mb-6">
                Start exploring and book your first stay!
              </p>
              <Button onClick={() => navigate("/listings")} className="gap-2">
                Explore Listings <ArrowRight className="w-4 h-4" />
              </Button>
            </motion.div>
          ) : (
            <div className="space-y-4">
              {bookings.map((booking, i) => {
                const listing = booking.listingId as Listing;
                const status = getStatus(booking.checkIn, booking.checkOut);
                const nights = getNights(booking.checkIn, booking.checkOut);
                const imageUrl =
                  typeof listing === "object" && listing.images?.[0]
                    ? listing.images[0]
                    : "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&q=80";

                return (
                  <motion.div
                    key={booking._id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                    className="bg-card border border-border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="flex flex-col sm:flex-row">
                      <div className="sm:w-48 h-40 sm:h-auto shrink-0">
                        <img
                          src={imageUrl}
                          alt={typeof listing === "object" ? listing.title : "Listing"}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 p-5">
                        <div className="flex items-start justify-between gap-3 mb-3">
                          <div>
                            <h3 className="font-semibold text-foreground text-lg">
                              {typeof listing === "object" ? listing.title : "Hotel Booking"}
                            </h3>
                            {typeof listing === "object" && (
                              <div className="flex items-center gap-1 text-muted-foreground mt-1">
                                <MapPin className="w-3.5 h-3.5" />
                                <span className="text-sm">{listing.location}</span>
                              </div>
                            )}
                          </div>
                          <Badge variant={status.variant}>{status.label}</Badge>
                        </div>

                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                          <div className="flex items-center gap-1.5">
                            <Calendar className="w-4 h-4" />
                            <span>
                              {formatDate(booking.checkIn)} → {formatDate(booking.checkOut)}
                            </span>
                          </div>
                          <span className="text-foreground font-medium">
                            {nights} night{nights !== 1 ? "s" : ""}
                          </span>
                          {typeof listing === "object" && (
                            <span className="text-foreground font-medium">
                              ${listing.price * nights} total
                            </span>
                          )}
                        </div>

                        {status.label !== "Completed" && (
                          <div className="flex gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleEdit(booking)}
                              className="gap-1.5"
                            >
                              <Edit className="w-3.5 h-3.5" />
                              Edit Dates
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setDeleteBooking(booking)}
                              className="gap-1.5 text-destructive hover:text-destructive"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              Cancel
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Edit Dialog */}
      <Dialog open={!!editBooking} onOpenChange={() => setEditBooking(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Booking Dates</DialogTitle>
            <DialogDescription>Update your check-in and check-out dates.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label>Check-in Date</Label>
              <Input
                type="date"
                value={editCheckIn}
                onChange={(e) => setEditCheckIn(e.target.value)}
                min={new Date().toISOString().split("T")[0]}
              />
            </div>
            <div className="space-y-2">
              <Label>Check-out Date</Label>
              <Input
                type="date"
                value={editCheckOut}
                onChange={(e) => setEditCheckOut(e.target.value)}
                min={editCheckIn}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditBooking(null)}>
              Cancel
            </Button>
            <Button onClick={handleUpdate} disabled={isUpdating}>
              {isUpdating ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Updating...
                </>
              ) : (
                "Save Changes"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <Dialog open={!!deleteBooking} onOpenChange={() => setDeleteBooking(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Cancel Booking</DialogTitle>
            <DialogDescription>
              Are you sure you want to cancel this booking? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteBooking(null)}>
              Keep Booking
            </Button>
            <Button variant="destructive" onClick={handleDelete} disabled={isDeleting}>
              {isDeleting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Cancelling...
                </>
              ) : (
                "Cancel Booking"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
}
