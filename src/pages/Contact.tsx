import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

// Exact Google Maps coordinates for Rajdhani Poly Tech
const GOOGLE_MAPS_URL = "https://www.google.com/maps/place/22%C2%B032'06.9%22N+73%C2%B027'13.7%22E/@22.53525,73.4538056,17z";
const GOOGLE_MAPS_EMBED_URL = "https://www.openstreetmap.org/export/embed.html?bbox=73.4500%2C22.5320%2C73.4580%2C22.5385&layer=mapnik&marker=22.53525%2C73.4538056";
const contactInfo = [
  {
    icon: MapPin,
    title: "Visit Us",
    lines: ["C-1-B/1915, G.I.D.C., Halol 389350", "Dist. Panchmahal, Gujarat, India"],
    link: GOOGLE_MAPS_URL,
  },
  {
    icon: Phone,
    title: "Call Us",
    lines: ["+91 81404 99728"],
  },
  {
    icon: Mail,
    title: "Email Us",
    lines: ["info@rajdhanipolytech.com"],
  },
  {
    icon: Clock,
    title: "Business Hours",
    lines: ["Monday - Saturday", "9:00 AM - 6:00 PM IST"],
  },
];

const productInterests = [
  "Start Connectors",
  "Nipples & Couplings",
  "Elbows & Tees",
  "Ball Valves",
  "Service Saddles",
  "Complete Drip System",
  "Bulk Order",
  "Dealership Inquiry",
  "Other",
];

export default function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    productInterest: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const { data, error } = await supabase.functions.invoke("send-inquiry", {
        body: formData,
      });

      if (error) throw error;

      setIsSubmitted(true);
      toast({
        title: "Inquiry Submitted!",
        description: "We'll get back to you within 24 hours.",
      });

      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        productInterest: "",
        message: "",
      });
    } catch (error: any) {
      console.error("Error sending inquiry:", error);
      toast({
        title: "Error",
        description: "Failed to send inquiry. Please try again or call us directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <title>Contact Us - Rajdhani Poly Tech | Get a Quote</title>
      <meta
        name="description"
        content="Contact Rajdhani Poly Tech for product inquiries, bulk orders, or dealership opportunities. We're here to help with all your irrigation needs."
      />

      {/* Hero Section */}
      <section className="gradient-hero py-16 text-primary-foreground md:py-20">
        <div className="container-section">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto max-w-3xl text-center"
          >
            <h1 className="mb-4 text-4xl font-bold md:text-5xl">Get In Touch</h1>
            <p className="text-lg text-primary-foreground/80">
              Have questions about our products? Need a quote for your project? We're here to help.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding bg-background">
        <div className="container-section">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <Card className="border-0 shadow-elevated">
                <CardContent className="p-6 md:p-8">
                  <h2 className="mb-6 text-2xl font-bold text-foreground">Send Us a Message</h2>

                  {isSubmitted ? (
                    <div className="py-12 text-center">
                      <CheckCircle className="mx-auto mb-4 h-16 w-16 text-secondary" />
                      <h3 className="mb-2 text-xl font-semibold text-foreground">Thank You!</h3>
                      <p className="mb-6 text-muted-foreground">
                        Your inquiry has been submitted. Our team will contact you within 24 hours.
                      </p>
                      <Button variant="outline" onClick={() => setIsSubmitted(false)}>
                        Send Another Message
                      </Button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="name">Full Name *</Label>
                          <Input
                            id="name"
                            required
                            placeholder="Your name"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="phone">Phone Number *</Label>
                          <Input
                            id="phone"
                            type="tel"
                            required
                            placeholder="+91 98765 43210"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          type="email"
                          required
                          placeholder="your.email@example.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="product">Product Interest</Label>
                        <Select
                          value={formData.productInterest}
                          onValueChange={(value) =>
                            setFormData({ ...formData, productInterest: value })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select a product category" />
                          </SelectTrigger>
                          <SelectContent>
                            {productInterests.map((product) => (
                              <SelectItem key={product} value={product}>
                                {product}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="message">Message *</Label>
                        <Textarea
                          id="message"
                          required
                          placeholder="Tell us about your requirements..."
                          rows={5}
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        />
                      </div>

                      <Button
                        type="submit"
                        variant="cta"
                        size="lg"
                        className="w-full"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          "Sending..."
                        ) : (
                          <>
                            Send Inquiry
                            <Send className="ml-2 h-4 w-4" />
                          </>
                        )}
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div>
                <h2 className="mb-2 text-2xl font-bold text-foreground">Contact Information</h2>
                <p className="text-muted-foreground">
                  Reach out to us through any of the channels below.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {contactInfo.map((info) => (
                  <Card key={info.title} className="border bg-card">
                    <CardContent className="p-4">
                      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-secondary/10">
                        {info.link ? (
                          <a 
                            href={info.link} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="transition-transform hover:scale-110"
                            aria-label={`Open ${info.title} in Google Maps`}
                          >
                            <info.icon className="h-5 w-5 text-secondary" />
                          </a>
                        ) : (
                          <info.icon className="h-5 w-5 text-secondary" />
                        )}
                      </div>
                      <h3 className="mb-1 font-semibold text-foreground">{info.title}</h3>
                      {info.link ? (
                        <a 
                          href={info.link} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="group"
                        >
                          {info.lines.map((line) => (
                            <p key={line} className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                              {line}
                            </p>
                          ))}
                          <span className="inline-flex items-center gap-1 text-xs text-secondary mt-1">
                            View on Maps <ExternalLink className="h-3 w-3" />
                          </span>
                        </a>
                      ) : (
                        info.lines.map((line) => (
                          <p key={line} className="text-sm text-muted-foreground">
                            {line}
                          </p>
                        ))
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Map */}
              <Card className="overflow-hidden border">
                <a 
                  href={GOOGLE_MAPS_URL} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block aspect-[4/3] w-full bg-muted sm:aspect-video relative group overflow-hidden"
                >
                  <img 
                    src={`https://api.mapbox.com/styles/v1/mapbox/streets-v12/static/pin-l+16a34a(73.4538056,22.53525)/73.4538056,22.53525,15,0/600x400@2x?access_token=pk.eyJ1IjoibWFwYm94IiwiYSI6ImNpejY4NXVycTA2emYycXBndHRqcmZ3N3gifQ.rJcFIG214AriISLbB6B5aw`}
                    alt="Rajdhani Poly Tech Location - GIDC Halol, Gujarat"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      View on Google Maps
                    </span>
                  </div>
                </a>
                <a 
                  href={GOOGLE_MAPS_URL} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-primary px-4 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
                >
                  <MapPin className="h-4 w-4" />
                  Open in Google Maps
                  <ExternalLink className="h-4 w-4" />
                </a>
              </Card>

              {/* Quick Note */}
              <Card className="border-0 bg-secondary/10">
                <CardContent className="p-6">
                  <h3 className="mb-2 font-semibold text-foreground">For Urgent Inquiries</h3>
                  <p className="text-sm text-muted-foreground">
                    Need immediate assistance? Call our sales hotline at{" "}
                    <a href="tel:+918140499728" className="font-medium text-secondary">
                      +91 81404 99728
                    </a>{" "}
                    for fastest response.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
