import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { motion } from "framer-motion";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Badge } from "../components/ui/badge";
import { Separator } from "../components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "../components/ui/dialog";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { listingsAPI, type Listing, type ListingData } from "../lib/api";
import { useHotelAuth } from "../lib/auth-context";
import { toast } from "sonner";
import {
  Plus,
  Edit,
  Trash2,
  MapPin,
  DollarSign,
  Loader2,
  Hotel,
  Eye,
  ImageIcon,
  TrendingUp,
  Home,
} from "lucide-react";

const EMPTY_FORM: ListingData = {
  title: "",
  description: "",
  location: "",
  price: 0,
  images: [],
};

export default function HostListings() {
  const navigate = useNavigate();
  const { user, isAuthenticated, isLoading: authLoading } = useHotelAuth();
  const [listings, setListings] = useState<Listing[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ListingData>(EMPTY_FORM);
  const [imagesInput, setImagesInput] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate("/login");
      return;
    }
    if (!authLoading && isAuthenticated && !user?.isHost) {
      navigate("/");
      toast.error("Only hosts can access this page");
    }
  }, [authLoading, isAuthenticated, user, navigate]);

  useEffect(() => {
    if (isAuthenticated && user?.isHost) {
      fetchListings();
    }
  }, [isAuthenticated, user]);

  const fetchListings = async () => {
    setIsLoading(true);
    try {
      const response = await listingsAPI.getMyListings();
      setListings(response.data);
    } catch {
      toast.error("Failed to load listings");
    } finally {
      setIsLoading(false);
    }
  };

  const openCreate = () => {
    setForm(EMPTY_FORM);
    setImagesInput("");
    setEditingId(null);
    setFormOpen(true);
  };

  const openEdit = (listing: Listing) => {
    setForm({
      title: listing.title,
      description: listing.description,
      location: listing.location,
      price: listing.price,
      images: listing.images,
    });
    setImagesInput(listing.images.join("\n"));
    setEditingId(listing._id);
    setFormOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const images = imagesInput
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
    const payload = { ...form, images };

    setIsSaving(true);
    try {
      if (editingId) {
        await listingsAPI.update(editingId, payload);
        toast.success("Listing updated successfully!");
      } else {
        await listingsAPI.create(payload);
        toast.success("Listing created successfully!");
      }
      setFormOpen(false);
      fetchListings();
    } catch {
      toast.error("Failed to save listing");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    setIsDeleting(true);
    try {
      await listingsAPI.delete(deleteId);
      toast.success("Listing deleted");
      setDeleteId(null);
      fetchListings();
    } catch {
      toast.error("Failed to delete listing");
    } finally {
      setIsDeleting(false);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  const totalRevenue = listings.reduce((sum, l) => sum + l.price, 0);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header Banner */}
      <div
        className="relative h-40 md:h-48"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1600&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-foreground/65" />
        <div className="relative z-10 h-full flex items-end pb-6 px-4">
          <div className="max-w-7xl mx-auto w-full">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent mb-1">Host Dashboard</p>
            <h1 className="text-3xl font-bold text-white">My Listings</h1>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
          {[
            { icon: Home, label: "Total Listings", value: listings.length.toString() },
            { icon: TrendingUp, label: "Avg. Price/Night", value: listings.length > 0 ? `$${Math.round(totalRevenue / listings.length)}` : "$0" },
            { icon: DollarSign, label: "Total Value/Night", value: `$${totalRevenue}` },
          ].map((stat) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-card border border-border rounded-xl p-5 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 bg-accent/15 rounded-lg flex items-center justify-center">
                  <stat.icon className="w-4 h-4 text-accent" />
                </div>
                <span className="text-xs text-muted-foreground font-medium uppercase tracking-wide">{stat.label}</span>
              </div>
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Header with Add Button */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-foreground">All Listings</h2>
          <Button onClick={openCreate} className="gap-2 bg-accent text-accent-foreground hover:bg-accent/90">
            <Plus className="w-4 h-4" />
            Add New Listing
          </Button>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-24">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : listings.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-24 bg-card border border-border rounded-xl"
          >
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Hotel className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">No listings yet</h3>
            <p className="text-muted-foreground mb-6 max-w-sm mx-auto">
              Create your first listing to start welcoming guests and earning revenue.
            </p>
            <Button onClick={openCreate} className="gap-2">
              <Plus className="w-4 h-4" />
              Create First Listing
            </Button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {listings.map((listing, i) => {
              const imageUrl = listing.images?.[0] || "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80";
              return (
                <motion.div
                  key={listing._id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.06 }}
                  className="bg-card border border-border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                >
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={imageUrl}
                      alt={listing.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 right-3">
                      <Badge className="bg-accent text-accent-foreground text-xs font-bold">
                        ${listing.price}/night
                      </Badge>
                    </div>
                    {listing.images.length > 1 && (
                      <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-background/80 backdrop-blur-sm rounded px-2 py-1">
                        <ImageIcon className="w-3 h-3 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">{listing.images.length} photos</span>
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <h3 className="font-bold text-foreground text-base mb-1.5">{listing.title}</h3>
                    <div className="flex items-center gap-1.5 text-muted-foreground mb-3">
                      <MapPin className="w-3.5 h-3.5 shrink-0" />
                      <span className="text-sm truncate">{listing.location}</span>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed mb-4">
                      {listing.description}
                    </p>

                    <Separator className="mb-4" />

                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 gap-1.5"
                        onClick={() => navigate(`/listings/${listing._id}`)}
                      >
                        <Eye className="w-3.5 h-3.5" />
                        Preview
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 gap-1.5"
                        onClick={() => openEdit(listing)}
                      >
                        <Edit className="w-3.5 h-3.5" />
                        Edit
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setDeleteId(listing._id)}
                        className="text-destructive hover:text-destructive hover:bg-destructive/10 px-3"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* Create/Edit Dialog */}
      <Dialog open={formOpen} onOpenChange={setFormOpen}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingId ? "Edit Listing" : "Create New Listing"}</DialogTitle>
            <DialogDescription>
              {editingId ? "Update your listing details below." : "Fill in the details to create a new listing."}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSave} className="space-y-4 py-2">
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                placeholder="e.g. Deluxe Ocean View Suite"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Describe your listing..."
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                rows={3}
                className="resize-none"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="location"
                  placeholder="City, Country"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className="pl-10"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="price">Price per Night ($)</Label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="price"
                  type="number"
                  min={1}
                  placeholder="150"
                  value={form.price || ""}
                  onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
                  className="pl-10"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="images">Image URLs (one per line)</Label>
              <Textarea
                id="images"
                placeholder={"https://example.com/image1.jpg\nhttps://example.com/image2.jpg"}
                value={imagesInput}
                onChange={(e) => setImagesInput(e.target.value)}
                rows={3}
                className="resize-none font-mono text-xs"
              />
              <p className="text-xs text-muted-foreground">Enter one image URL per line</p>
            </div>
            <DialogFooter className="gap-2 pt-2">
              <Button type="button" variant="outline" onClick={() => setFormOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={isSaving} className="bg-accent text-accent-foreground hover:bg-accent/90">
                {isSaving ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Saving...
                  </>
                ) : editingId ? (
                  "Update Listing"
                ) : (
                  "Create Listing"
                )}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Delete Listing</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this listing? This action cannot be undone and all associated bookings may be affected.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 mt-4">
            <Button variant="outline" onClick={() => setDeleteId(null)}>
              Cancel
            </Button>
            <Button
              variant="outline"
              className="text-destructive hover:bg-destructive/10"
              onClick={handleDelete}
              disabled={isDeleting}
            >
              {isDeleting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Deleting...
                </>
              ) : (
                "Delete Listing"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
}