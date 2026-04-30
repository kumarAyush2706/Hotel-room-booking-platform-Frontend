import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { motion } from "framer-motion";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Separator } from "../components/ui/separator";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { profileAPI, type ProfileData } from "../lib/api";
import { useHotelAuth } from "../lib/auth-context";
import { toast } from "sonner";
import {
  User,
  Phone,
  MapPin,
  Calendar,
  Loader2,
  Save,
  Trash2,
  LogOut,
  Hotel,
  BookOpen,
  Camera,
  Shield,
} from "lucide-react";

export default function Profile() {
  const navigate = useNavigate();
  const { user, isAuthenticated, isLoading: authLoading, logout } = useHotelAuth();
  const [profile, setProfile] = useState<ProfileData>({});
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [hasProfile, setHasProfile] = useState(false);
  const [activeTab, setActiveTab] = useState<"info" | "account">("info");

  useEffect(() => {
    if (!authLoading && !isAuthenticated) navigate("/login");
  }, [authLoading, isAuthenticated, navigate]);

  useEffect(() => {
    if (isAuthenticated) fetchProfile();
  }, [isAuthenticated]);

  const fetchProfile = async () => {
    setIsLoading(true);
    try {
      const response = await profileAPI.get();
      setProfile(response.data);
      setHasProfile(true);
    } catch {
      setHasProfile(false);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      if (hasProfile) {
        await profileAPI.update(profile);
        toast.success("Profile updated successfully");
      } else {
        await profileAPI.create(profile);
        setHasProfile(true);
        toast.success("Profile created successfully");
      }
    } catch {
      toast.error("Failed to save profile");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteProfile = async () => {
    if (!confirm("Are you sure you want to delete your profile?")) return;
    try {
      await profileAPI.delete();
      setProfile({});
      setHasProfile(false);
      toast.success("Profile deleted");
    } catch {
      toast.error("Failed to delete profile");
    }
  };

  const initials = user?.name
    ? user.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    : "U";

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header Banner */}
      <div
        className="relative h-48 md:h-56"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-foreground/60" />
      </div>

      <div className="max-w-4xl mx-auto px-4">
        {/* Profile Header Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative -mt-16 mb-8 bg-card border border-border rounded-xl shadow-md p-6"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <div className="relative">
              <Avatar className="w-20 h-20 border-4 border-background shadow-md">
                <AvatarImage src={profile.avatar} />
                <AvatarFallback className="text-2xl font-bold bg-accent text-accent-foreground">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <button className="absolute bottom-0 right-0 w-7 h-7 bg-primary text-primary-foreground rounded-full flex items-center justify-center shadow-sm hover:bg-primary/90 transition-colors">
                <Camera className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-3 mb-1">
                <h1 className="text-2xl font-bold text-foreground">{user?.name || "Your Profile"}</h1>
                {user?.isHost && (
                  <span className="inline-flex items-center gap-1 text-xs bg-accent/20 text-accent px-2.5 py-1 rounded-full font-semibold">
                    <Hotel className="w-3 h-3" />
                    Host
                  </span>
                )}
              </div>
              <p className="text-muted-foreground text-sm">{user?.email}</p>
              {profile.location && (
                <div className="flex items-center gap-1.5 text-muted-foreground text-sm mt-1">
                  <MapPin className="w-3.5 h-3.5" />
                  {profile.location}
                </div>
              )}
            </div>
            <div className="flex gap-2 sm:ml-auto">
              <Button variant="outline" size="sm" onClick={() => navigate("/bookings")} className="gap-2">
                <BookOpen className="w-3.5 h-3.5" />
                My Bookings
              </Button>
              {user?.isHost && (
                <Button variant="outline" size="sm" onClick={() => navigate("/host/listings")} className="gap-2">
                  <Hotel className="w-3.5 h-3.5" />
                  My Listings
                </Button>
              )}
            </div>
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-1 mb-6 bg-muted/50 p-1 rounded-lg w-fit">
          {[
            { id: "info", label: "Personal Info", icon: User },
            { id: "account", label: "Account", icon: Shield },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as "info" | "account")}
              className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : activeTab === "info" ? (
          <motion.div
            key="info"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <form onSubmit={handleSave}>
              <div className="bg-card border border-border rounded-xl shadow-sm p-6 mb-6">
                <h2 className="text-lg font-bold text-foreground mb-5 flex items-center gap-2">
                  <User className="w-5 h-5 text-accent" />
                  Personal Information
                </h2>

                <div className="space-y-5">
                  <div className="space-y-2">
                    <Label htmlFor="bio">Bio</Label>
                    <Textarea
                      id="bio"
                      placeholder="Tell us about yourself..."
                      value={profile.bio || ""}
                      onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                      rows={3}
                      className="resize-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          id="phone"
                          placeholder="+1 (555) 000-0000"
                          value={profile.phone || ""}
                          onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                          className="pl-10"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="gender">Gender</Label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          id="gender"
                          placeholder="e.g. Male, Female, Other"
                          value={profile.gender || ""}
                          onChange={(e) => setProfile({ ...profile, gender: e.target.value })}
                          className="pl-10"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="dob">Date of Birth</Label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          id="dob"
                          type="date"
                          value={profile.dob || ""}
                          onChange={(e) => setProfile({ ...profile, dob: e.target.value })}
                          className="pl-10"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="location">Location</Label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          id="location"
                          placeholder="City, Country"
                          value={profile.location || ""}
                          onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                          className="pl-10"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="avatar">Avatar URL</Label>
                    <Input
                      id="avatar"
                      placeholder="https://example.com/avatar.jpg"
                      value={profile.avatar || ""}
                      onChange={(e) => setProfile({ ...profile, avatar: e.target.value })}
                    />
                    {profile.avatar && (
                      <div className="flex items-center gap-3 mt-2">
                        <img src={profile.avatar} alt="Preview" className="w-10 h-10 rounded-full object-cover border border-border" />
                        <span className="text-xs text-muted-foreground">Avatar preview</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <Button type="submit" disabled={isSaving} className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90 px-8">
                  {isSaving ? (
                    <><Loader2 className="w-4 h-4 animate-spin" />Saving...</>
                  ) : (
                    <><Save className="w-4 h-4" />Save Changes</>
                  )}
                </Button>
                {hasProfile && (
                  <Button type="button" variant="outline" onClick={handleDeleteProfile} className="gap-2 text-destructive hover:text-destructive">
                    <Trash2 className="w-4 h-4" />
                    Delete Profile
                  </Button>
                )}
              </div>
            </form>
          </motion.div>
        ) : (
          <motion.div
            key="account"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="bg-card border border-border rounded-xl shadow-sm p-6 mb-4">
              <h2 className="text-lg font-bold text-foreground mb-5 flex items-center gap-2">
                <Shield className="w-5 h-5 text-accent" />
                Account Settings
              </h2>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-muted/40 rounded-lg">
                  <div>
                    <p className="font-medium text-foreground text-sm">Email Address</p>
                    <p className="text-muted-foreground text-sm">{user?.email}</p>
                  </div>
                  <span className="text-xs bg-accent/15 text-accent px-2 py-1 rounded-full font-medium">Verified</span>
                </div>

                <div className="flex items-center justify-between p-4 bg-muted/40 rounded-lg">
                  <div>
                    <p className="font-medium text-foreground text-sm">Account Type</p>
                    <p className="text-muted-foreground text-sm">{user?.isHost ? "Host Account" : "Guest Account"}</p>
                  </div>
                  <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full font-medium">
                    {user?.isHost ? "Host" : "Guest"}
                  </span>
                </div>
              </div>
            </div>

            <Separator className="my-6" />

            <div className="bg-card border border-border rounded-xl shadow-sm p-6">
              <h3 className="font-bold text-foreground mb-4">Danger Zone</h3>
              <div className="flex items-center justify-between p-4 border border-destructive/20 rounded-lg bg-destructive/5">
                <div>
                  <p className="font-medium text-foreground text-sm">Sign Out</p>
                  <p className="text-muted-foreground text-sm">Sign out of your Nova Stays account</p>
                </div>
                <Button
                  variant="outline"
                  onClick={() => { logout(); navigate("/"); }}
                  className="gap-2 border-destructive/30 text-destructive hover:bg-destructive hover:text-destructive-foreground"
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </Button>
              </div>
            </div>
          </motion.div>
        )}

        <div className="pb-16" />
      </div>

      <Footer />
    </div>
  );
}