import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle, Target, Award, Users, Factory, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import farmImage from "@/assets/farm-aerial.jpg";
import productsImage from "@/assets/products-fittings.jpg";

const values = [
  {
    icon: Target,
    title: "Our Goal",
    description:
      "To support sustainable farming with efficient water-saving solutions that help farmers conserve water and increase crop yields.",
  },
  {
    icon: Award,
    title: "Quality First",
    description:
      "Every product uses high-quality materials with accurate performance, meeting export-quality standards for global markets.",
  },
  {
    icon: Users,
    title: "Farmer Focused",
    description:
      "Competitive pricing, fast delivery, and farmer-friendly products designed for modern agriculture needs.",
  },
];

const highlights = [
  "High-quality materials for durability",
  "Accurate performance in all conditions",
  "Competitive pricing for all farm sizes",
  "Fast delivery across India",
  "Export quality materials & standards",
  "All-India supply & international exports",
  "Strong & reliable farmer-friendly products",
  "Complete range of Polyfittings & Mini Sprinklers",
];

const milestones = [
  { year: "2010", event: "Company Founded", description: "Started operations in Gujarat (GIDC Halol)" },
  { year: "2014", event: "Pan-India Expansion", description: "Expanded to 15+ states" },
  { year: "2018", event: "Export Certification", description: "Achieved export-quality standards" },
  { year: "2021", event: "10,000+ Farmers", description: "Reached landmark customer milestone" },
  { year: "2024", event: "Full India Coverage", description: "Present in all 28 states with international exports" },
];

export default function About() {
  return (
    <>
      <title>About Us - Rajdhani Poly Tech | Drip Irrigation Manufacturers</title>
      <meta
        name="description"
        content="Learn about Rajdhani Poly Tech - a leading manufacturer of drip irrigation and poly fittings with 15+ years of experience serving farmers across India."
      />

      {/* Hero Section */}
      <section className="gradient-hero section-padding text-primary-foreground">
        <div className="container-section">
          <div className="mx-auto max-w-3xl text-center">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-4 inline-block text-sm font-semibold uppercase tracking-wider text-secondary"
            >
              About Rajdhani Poly Tech
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mb-6 text-4xl font-bold md:text-5xl"
            >
              Building India's Agricultural Future
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg text-primary-foreground/80"
            >
              For over 15 years, we've been committed to providing farmers with reliable, 
              affordable irrigation solutions that make a real difference.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="section-padding bg-background">
        <div className="container-section">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="mb-6 text-3xl font-bold text-foreground md:text-4xl">
                Our Story
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Rajdhani Polytech is a trusted manufacturer of drip irrigation components, 
                  delivering strong, reliable, and farmer-friendly products for modern agriculture. 
                  Based in GIDC Halol, Gujarat, we have grown to become one of the leading producers 
                  of drip irrigation systems and poly fittings in India.
                </p>
                <p>
                  Our product range includes high-quality Polyfittings and Mini Sprinkler Fittings, 
                  designed to meet the demanding needs of Indian agriculture. We serve farmers 
                  across all 28 states and export internationally, helping them conserve water 
                  while improving crop yields.
                </p>
                <p>
                  As a proud "Make in India" company, we combine international quality standards 
                  with local manufacturing excellence, creating products that are built to last 
                  in Indian conditions.
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src={farmImage}
                alt="Irrigated farmland"
                className="rounded-lg shadow-elevated"
              />
              <div className="absolute -bottom-6 -right-6 hidden rounded-lg bg-primary p-6 text-primary-foreground shadow-lg md:block">
                <Factory className="mb-2 h-8 w-8" />
                <div className="text-2xl font-bold">Made in India</div>
                <div className="text-sm text-primary-foreground/70">Serving Indian Farmers</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-muted">
        <div className="container-section">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
              What Drives Us
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Our core values guide everything we do, from product design to customer service.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full border-0 bg-card">
                  <CardContent className="p-8 text-center">
                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-secondary/10">
                      <value.icon className="h-7 w-7 text-secondary" />
                    </div>
                    <h3 className="mb-3 text-xl font-semibold text-foreground">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-background">
        <div className="container-section">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="order-2 lg:order-1">
              <img
                src={productsImage}
                alt="Poly fittings products"
                className="rounded-lg shadow-elevated"
              />
            </div>
            <div className="order-1 lg:order-2">
              <span className="mb-2 text-sm font-semibold uppercase tracking-wider text-secondary">
                Why Rajdhani Poly Tech
              </span>
              <h2 className="mb-6 text-3xl font-bold text-foreground md:text-4xl">
                The Rajdhani Advantage
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {highlights.map((item, index) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-start gap-2"
                  >
                    <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-secondary" />
                    <span className="text-sm text-foreground">{item}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-muted">
        <div className="container-section">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
              Our Journey
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Key milestones in our growth story
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 top-0 hidden h-full w-0.5 -translate-x-1/2 bg-border md:block" />
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex items-center gap-8 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div className="flex-1 md:text-right">
                    {index % 2 === 0 && (
                      <Card className="border-0 bg-card">
                        <CardContent className="p-6">
                          <div className="mb-1 text-2xl font-bold text-secondary">{milestone.year}</div>
                          <div className="mb-1 font-semibold text-foreground">{milestone.event}</div>
                          <div className="text-sm text-muted-foreground">{milestone.description}</div>
                        </CardContent>
                      </Card>
                    )}
                  </div>
                  <div className="relative z-10 hidden h-4 w-4 rounded-full bg-secondary md:block" />
                  <div className="flex-1">
                    {index % 2 !== 0 && (
                      <Card className="border-0 bg-card">
                        <CardContent className="p-6">
                          <div className="mb-1 text-2xl font-bold text-secondary">{milestone.year}</div>
                          <div className="mb-1 font-semibold text-foreground">{milestone.event}</div>
                          <div className="text-sm text-muted-foreground">{milestone.description}</div>
                        </CardContent>
                      </Card>
                    )}
                  </div>
                  {/* Mobile view */}
                  <Card className="flex-1 border-0 bg-card md:hidden">
                    <CardContent className="p-6">
                      <div className="mb-1 text-2xl font-bold text-secondary">{milestone.year}</div>
                      <div className="mb-1 font-semibold text-foreground">{milestone.event}</div>
                      <div className="text-sm text-muted-foreground">{milestone.description}</div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-background">
        <div className="container-section">
          <Card className="border-0 bg-primary p-8 text-primary-foreground md:p-12">
            <div className="flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
              <div>
                <Globe className="mx-auto mb-4 h-10 w-10 text-secondary md:mx-0" />
                <h2 className="mb-2 text-2xl font-bold md:text-3xl">
                  Partner With Us
                </h2>
                <p className="text-primary-foreground/80">
                  Interested in becoming a dealer or distributor? Let's grow together.
                </p>
              </div>
              <Button variant="hero" size="xl" asChild>
                <Link to="/contact">Contact Us Today</Link>
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </>
  );
}
