import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { toast } from "sonner";
import { Phone, Mail, MapPin, Clock, Send, Loader2 } from "lucide-react";

const CONTACT_INFO = [
  {
    icon: MapPin,
    title: "Our Location",
    lines: ["123 Luxury Avenue", "Mykonos, Greece 84600"],
  },
  {
    icon: Phone,
    title: "Phone Number",
    lines: ["+1-123 456 7890", "+1-098 765 4321"],
  },
  {
    icon: Mail,
    title: "Email Address",
    lines: ["hello@novastays.com", "reservations@novastays.com"],
  },
  {
    icon: Clock,
    title: "Working Hours",
    lines: ["Mon – Fri: 8:00 AM – 10:00 PM", "Sat – Sun: 9:00 AM – 8:00 PM"],
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    // Simulate sending
    await new Promise((r) => setTimeout(r, 1200));
    toast.success("Message sent! We'll get back to you within 24 hours.");
    setForm({ name: "", email: "", subject: "", message: "" });
    setIsSending(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Page Header */}
      <div
        className="relative pt-20 pb-20 flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=1600&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-foreground/65" />
        <div className="relative z-10 text-center px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent mb-3">Get In Touch</p>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Contact Us</h1>
            <p className="text-white/65 max-w-xl mx-auto text-base">
              We'd love to hear from you. Reach out for reservations, inquiries, or any assistance.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Contact Info Cards */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CONTACT_INFO.map((info, i) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-card border border-border rounded-lg p-6 text-center shadow-sm"
              >
                <div className="w-12 h-12 bg-accent/15 rounded-full flex items-center justify-center mx-auto mb-4">
                  <info.icon className="w-5 h-5 text-accent" />
                </div>
                <h3 className="font-bold text-foreground text-sm mb-3 uppercase tracking-wide">{info.title}</h3>
                {info.lines.map((line) => (
                  <p key={line} className="text-sm text-muted-foreground leading-relaxed">{line}</p>
                ))}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form + Map */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent mb-3">Send a Message</p>
              <h2 className="text-3xl font-bold text-foreground mb-2">We'd Love to Hear From You</h2>
              <div className="section-divider" style={{ margin: "0 0 1.5rem" }} />
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Whether you have a question about our rooms, amenities, or want to make a special reservation, our team is ready to assist you.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      placeholder="John Doe"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input
                    id="subject"
                    placeholder="Room reservation inquiry"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    placeholder="Tell us how we can help you..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    rows={5}
                    className="resize-none"
                    required
                  />
                </div>

                <Button type="submit" disabled={isSending} className="w-full h-12 gap-2 bg-primary text-primary-foreground hover:bg-primary/90 font-semibold">
                  {isSending ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </motion.div>

            {/* Visual / Map placeholder */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="rounded-lg overflow-hidden h-72 shadow-md">
                <img
                  src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80"
                  alt="Hotel exterior"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
                <h3 className="font-bold text-foreground mb-4">Reservation Hotline</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  For immediate assistance with reservations or special requests, call our dedicated concierge team available 24/7.
                </p>
                <a
                  href="tel:+11234567890"
                  className="flex items-center gap-3 text-accent font-semibold hover:underline"
                >
                  <Phone className="w-5 h-5" />
                  +1-123 456 7890
                </a>
              </div>

              <div className="bg-primary text-primary-foreground rounded-lg p-6">
                <h3 className="font-bold mb-2">Special Packages</h3>
                <p className="text-primary-foreground/75 text-sm leading-relaxed mb-4">
                  Ask about our exclusive honeymoon, anniversary, and corporate packages for an unforgettable experience.
                </p>
                <a href="mailto:hello@novastays.com" className="text-accent text-sm font-semibold hover:underline">
                  hello@novastays.com
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}