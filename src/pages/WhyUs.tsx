import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Shield,
  Droplets,
  Truck,
  Award,
  Factory,
  Headphones,
  BadgeCheck,
  Leaf,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const reasons = [
  {
    icon: Shield,
    title: "Premium Quality Materials",
    description:
      "We use only high-grade virgin polymers, ensuring our products are durable, UV-resistant, and built to last in harsh outdoor conditions.",
  },
  {
    icon: Droplets,
    title: "Precision Engineering",
    description:
      "Every fitting is manufactured to precise specifications, guaranteeing accurate flow rates and leak-free performance in your irrigation system.",
  },
  {
    icon: Factory,
    title: "Modern Manufacturing",
    description:
      "Our state-of-the-art production facility employs the latest technology to maintain consistent quality across millions of products.",
  },
  {
    icon: Award,
    title: "Export Quality Standards",
    description:
      "Our products meet international quality standards, making them suitable for export markets while remaining affordable for Indian farmers.",
  },
  {
    icon: Truck,
    title: "Pan-India Distribution",
    description:
      "With dealers in all 28 states, we ensure prompt delivery and availability of our products wherever you are in India.",
  },
  {
    icon: Headphones,
    title: "Technical Support",
    description:
      "Our experienced team provides comprehensive technical support, from product selection to installation guidance.",
  },
  {
    icon: BadgeCheck,
    title: "Competitive Pricing",
    description:
      "We believe quality shouldn't be expensive. Our efficient manufacturing keeps costs low without compromising on quality.",
  },
  {
    icon: Leaf,
    title: "Sustainable Farming",
    description:
      "Our drip irrigation solutions help conserve up to 60% water compared to traditional methods, promoting sustainable agriculture.",
  },
];

const testimonials = [
  {
    quote:
      "Rajdhani Poly Tech products have transformed my farm. The quality is excellent and the fittings last for years without any issues.",
    author: "Ramesh Patel",
    location: "Gujarat",
  },
  {
    quote:
      "As a dealer, I've been associated with Rajdhani for 8 years. Their consistent quality and support make them my preferred supplier.",
    author: "Suresh Kumar",
    location: "Maharashtra",
  },
  {
    quote:
      "The water savings from their drip system have significantly reduced my farming costs. Highly recommended for all farmers.",
    author: "Manjunath B.",
    location: "Karnataka",
  },
];

export default function WhyUs() {
  return (
    <>
      <title>Why Choose Us - Rajdhani Poly Tech | Quality Irrigation Solutions</title>
      <meta
        name="description"
        content="Discover why 10,000+ farmers trust Rajdhani Poly Tech for their irrigation needs. Premium quality, competitive pricing, and pan-India service."
      />

      {/* Hero Section */}
      <section className="gradient-hero py-16 text-primary-foreground md:py-20">
        <div className="container-section">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto max-w-3xl text-center"
          >
            <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-wider text-secondary">
              The Rajdhani Advantage
            </span>
            <h1 className="mb-4 text-4xl font-bold md:text-5xl">
              Why Choose Rajdhani Poly Tech?
            </h1>
            <p className="text-lg text-primary-foreground/80">
              Quality, reliability, and value - the pillars of our commitment to Indian agriculture
            </p>
          </motion.div>
        </div>
      </section>

      {/* Reasons Grid */}
      <section className="section-padding bg-background">
        <div className="container-section">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {reasons.map((reason, index) => (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="h-full border-0 bg-card transition-all hover:shadow-elevated">
                  <CardContent className="p-6">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/10">
                      <reason.icon className="h-6 w-6 text-secondary" />
                    </div>
                    <h3 className="mb-2 text-lg font-semibold text-foreground">{reason.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {reason.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-muted">
        <div className="container-section">
          <div className="mx-auto max-w-4xl">
            <div className="grid gap-8 text-center md:grid-cols-4">
              {[
                { value: "15+", label: "Years Experience" },
                { value: "500+", label: "Product Variants" },
                { value: "10K+", label: "Happy Farmers" },
                { value: "28", label: "States Covered" },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="text-4xl font-bold text-primary md:text-5xl">{stat.value}</div>
                  <div className="mt-2 text-sm text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-background">
        <div className="container-section">
          <div className="mb-12 text-center">
            <span className="mb-2 text-sm font-semibold uppercase tracking-wider text-secondary">
              Customer Stories
            </span>
            <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
              Trusted by Farmers Across India
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.author}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full border-0 bg-muted">
                  <CardContent className="p-6">
                    <div className="mb-4 text-4xl text-secondary">"</div>
                    <p className="mb-6 text-foreground">{testimonial.quote}</p>
                    <div>
                      <div className="font-semibold text-foreground">{testimonial.author}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.location}</div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-muted">
        <div className="container-section">
          <Card className="border-0 bg-primary p-8 text-primary-foreground md:p-12">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="mb-4 text-2xl font-bold md:text-3xl">
                Ready to Experience the Rajdhani Difference?
              </h2>
              <p className="mb-8 text-primary-foreground/80">
                Join thousands of satisfied farmers who trust our products for their irrigation needs.
              </p>
              <div className="flex flex-col justify-center gap-4 sm:flex-row">
                <Button variant="hero" size="lg" asChild>
                  <Link to="/products">
                    Browse Products
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="heroOutline" size="lg" asChild>
                  <Link to="/contact">Contact Sales</Link>
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </>
  );
}
