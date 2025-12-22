import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Droplets, Shield, Truck, Award, CheckCircle, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import heroImage from "@/assets/hero-irrigation.jpg";
import productsImage from "@/assets/products-fittings.jpg";
import farmImage from "@/assets/farm-aerial.jpg";

const strengths = [
  {
    icon: Shield,
    title: "High-Quality Materials",
    description: "Premium materials ensuring durability and long service life for all products.",
  },
  {
    icon: Droplets,
    title: "Accurate Performance",
    description: "Precision-engineered fittings for optimal water distribution and minimal wastage.",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "All-India supply network with international exports and quick turnaround.",
  },
  {
    icon: Award,
    title: "Export Quality",
    description: "Products manufactured to international standards for global markets.",
  },
];

const categories = [
  { name: "Polyfittings", count: "50+ variants", image: productsImage },
  { name: "Mini Sprinkler Fittings", count: "20+ variants", image: productsImage },
  { name: "Start Connectors & Nipples", count: "25+ variants", image: productsImage },
  { name: "Elbows, Tees & Valves", count: "30+ variants", image: productsImage },
];

const stats = [
  { value: "15+", label: "Years Experience" },
  { value: "500+", label: "Products" },
  { value: "28", label: "States Covered" },
  { value: "10K+", label: "Happy Farmers" },
];

export default function Index() {
  return (
    <>
      {/* SEO Meta */}
      <title>Rajdhani Poly Tech - Drip Irrigation & Poly Fittings Manufacturers India</title>
      <meta
        name="description"
        content="Leading manufacturer of high-quality drip irrigation systems and poly fittings in India. Export quality products for sustainable agriculture. Contact us for bulk orders."
      />

      {/* Hero Section */}
      <section className="relative min-h-[85vh] overflow-hidden md:min-h-[90vh]">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Drip irrigation system in agricultural field"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/90 to-primary/80 md:via-primary/85 md:to-primary/70" />
        </div>

        {/* Content */}
        <div className="container-section relative z-10 flex min-h-[85vh] items-center pb-24 pt-8 md:min-h-[90vh] md:pb-32 md:pt-0">
          <div className="w-full max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="mb-4 inline-block rounded-full bg-secondary/20 px-3 py-1 text-xs font-medium text-secondary sm:px-4 sm:py-1.5 sm:text-sm">
                Trusted by 10,000+ Farmers Across India
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-4 text-3xl font-bold leading-tight text-primary-foreground sm:mb-6 sm:text-4xl md:text-5xl lg:text-6xl"
            >
              Manufacturers of
              <span className="block text-secondary">Drip Irrigation</span>
              & Poly Fittings
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-6 max-w-xl text-base leading-relaxed text-primary-foreground/80 sm:mb-8 sm:text-lg"
            >
              Strong, reliable, and farmer-friendly products for modern agriculture. 
              Moving towards the Green Revolution with competitive pricing and fast delivery.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col gap-3 sm:flex-row sm:gap-4"
            >
              <Button variant="hero" size="lg" className="w-full sm:w-auto sm:px-8" asChild>
                <Link to="/products">
                  View Products
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="heroOutline" size="lg" className="w-full sm:w-auto sm:px-8" asChild>
                <Link to="/contact">Contact Us</Link>
              </Button>
            </motion.div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="absolute bottom-0 left-0 right-0 bg-primary-dark/80 backdrop-blur-sm">
          <div className="container-section">
            <div className="grid grid-cols-2 gap-2 py-4 sm:gap-4 sm:py-6 md:grid-cols-4 md:gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-xl font-bold text-secondary sm:text-2xl md:text-3xl">{stat.value}</div>
                  <div className="text-xs text-primary-foreground/70 sm:text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="section-padding bg-background">
        <div className="container-section">
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <span className="mb-2 text-sm font-semibold uppercase tracking-wider text-secondary">
                About Us
              </span>
              <h2 className="mb-4 text-2xl font-bold text-foreground sm:mb-6 sm:text-3xl md:text-4xl">
                Leading the Way in Sustainable Agriculture
              </h2>
              <p className="mb-4 text-base leading-relaxed text-muted-foreground sm:mb-6 sm:text-lg">
                Rajdhani Polytech is a trusted manufacturer of drip irrigation components, 
                delivering strong, reliable, and farmer-friendly products for modern agriculture 
                with competitive pricing and fast delivery.
              </p>
              <ul className="mb-6 space-y-2 sm:mb-8 sm:space-y-3">
                {[
                  "High-quality materials for durability",
                  "Accurate performance in all conditions",
                  "Competitive pricing with fast delivery",
                  "Export quality materials for global markets",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-foreground sm:gap-3 sm:text-base">
                    <CheckCircle className="h-4 w-4 shrink-0 text-secondary sm:h-5 sm:w-5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Button variant="default" size="lg" className="w-full sm:w-auto" asChild>
                <Link to="/about">
                  Learn More About Us
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="relative mt-8 lg:mt-0">
              <img
                src={farmImage}
                alt="Aerial view of irrigated farmland"
                className="rounded-lg shadow-elevated"
              />
              <div className="absolute -bottom-4 -left-4 rounded-lg bg-secondary p-4 text-secondary-foreground shadow-lg sm:-bottom-6 sm:-left-6 sm:p-6">
                <div className="text-2xl font-bold sm:text-3xl">15+</div>
                <div className="text-xs sm:text-sm">Years of Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Strengths Section */}
      <section className="section-padding bg-muted">
        <div className="container-section">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="mb-2 text-sm font-semibold uppercase tracking-wider text-secondary">
              Why Choose Us
            </span>
            <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
              Built for Performance, Priced for Farmers
            </h2>
            <p className="text-lg text-muted-foreground">
              Our commitment to quality and affordability makes us the preferred choice for 
              irrigation solutions across India.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {strengths.map((strength, index) => (
              <motion.div
                key={strength.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full border-0 bg-card hover:shadow-elevated transition-shadow">
                  <CardContent className="p-6">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/10">
                      <strength.icon className="h-6 w-6 text-secondary" />
                    </div>
                    <h3 className="mb-2 text-lg font-semibold text-foreground">{strength.title}</h3>
                    <p className="text-sm text-muted-foreground">{strength.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="section-padding bg-background">
        <div className="container-section">
          <div className="mb-12 flex flex-col items-center justify-between gap-4 md:flex-row">
            <div>
              <span className="mb-2 text-sm font-semibold uppercase tracking-wider text-secondary">
                Our Products
              </span>
              <h2 className="text-3xl font-bold text-foreground md:text-4xl">
                Complete Range of Irrigation Solutions
              </h2>
            </div>
            <Button variant="outline" size="lg" asChild>
              <Link to="/products">
                View All Products
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Link to="/products" className="group block">
                  <Card className="overflow-hidden border-0 transition-all hover:shadow-elevated">
                    <div className="aspect-[4/3] overflow-hidden bg-muted">
                      <img
                        src={category.image}
                        alt={category.name}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <CardContent className="p-4">
                      <h3 className="mb-1 font-semibold text-foreground group-hover:text-primary">
                        {category.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">{category.count}</p>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pan-India Section */}
      <section className="section-padding gradient-hero text-primary-foreground">
        <div className="container-section">
          <div className="mx-auto max-w-3xl text-center">
            <MapPin className="mx-auto mb-4 h-12 w-12 text-secondary" />
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">
              Serving Farmers Across All 28 States
            </h2>
            <p className="mb-8 text-lg text-primary-foreground/80">
              From Kashmir to Kanyakumari, our products reach every corner of India through our 
              extensive distribution network. We also export to international markets.
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <Button variant="hero" size="lg" asChild>
                <Link to="/contact">Find a Dealer Near You</Link>
              </Button>
              <Button variant="heroOutline" size="lg" asChild>
                <Link to="/contact">Export Inquiries</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-background">
        <div className="container-section">
          <Card className="border-0 bg-secondary p-6 text-secondary-foreground sm:p-8 md:p-12">
            <div className="flex flex-col items-center justify-between gap-4 text-center sm:gap-6 md:flex-row md:text-left">
              <div>
                <h2 className="mb-2 text-xl font-bold sm:text-2xl md:text-3xl">
                  Ready to Upgrade Your Irrigation System?
                </h2>
                <p className="text-sm text-secondary-foreground/80 sm:text-base">
                  Get in touch for bulk orders, dealership inquiries, or technical support.
                </p>
              </div>
              <Button
                variant="default"
                size="lg"
                className="w-full shrink-0 bg-primary text-primary-foreground hover:bg-primary-light sm:w-auto md:px-8"
                asChild
              >
                <Link to="/contact">
                  Get a Quote
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </>
  );
}
