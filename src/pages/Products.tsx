import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, Filter, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

// Import product images - exact images from PDF catalog
import startConnector12mm from "@/assets/products/start-connector-12mm.jpg";
import startConnector16mm from "@/assets/products/start-connector-16mm.jpg";
import startConnector20mm from "@/assets/products/start-connector-20mm.jpg";
import nipple12x12 from "@/assets/products/nipple-12x12.jpg";
import nipple16x16 from "@/assets/products/nipple-16x16.jpg";
import nipple16x16Rpt from "@/assets/products/nipple-16x16-rpt.jpg";
import nipple17x17 from "@/assets/products/nipple-17x17.jpg";
import nipple20x20 from "@/assets/products/nipple-20x20.jpg";
import elbow16mm from "@/assets/products/elbow-16mm.jpg";
import elbow20mm from "@/assets/products/elbow-20mm.jpg";
import tee16mm from "@/assets/products/tee-16mm.jpg";
import tee20mm from "@/assets/products/tee-20mm.jpg";
import endPlug12mm from "@/assets/products/end-plug-12mm.jpg";
import endPlug16mm from "@/assets/products/end-plug-16mm.jpg";
import endPlug20mm from "@/assets/products/end-plug-20mm.jpg";
import endCap32mm from "@/assets/products/end-cap-32mm.jpg";
import mta32mm from "@/assets/products/mta-32mm.jpg";
import coupling32mm from "@/assets/products/coupling-32mm.jpg";
import threadElbow32mm from "@/assets/products/thread-elbow-32mm.jpg";
import threadTee32mm from "@/assets/products/thread-tee-32mm.jpg";
import serviceSaddle63mm from "@/assets/products/service-saddle-63mm.jpg";
import serviceSaddle75mm from "@/assets/products/service-saddle-75mm.jpg";
import serviceSaddle90mm from "@/assets/products/service-saddle-90mm.jpg";
import ballValve32mmMF from "@/assets/products/ball-valve-32mm.jpg";
import ballValve32mmFF from "@/assets/products/ball-valve-32mm-ff.jpg";

// Product data with exact images from catalog
const categories = [
  { id: "all", name: "All Products" },
  { id: "start-connectors", name: "Start Connectors" },
  { id: "nipples", name: "Nipples" },
  { id: "elbows", name: "Elbows" },
  { id: "tees", name: "Tees" },
  { id: "end-plugs", name: "End Plugs" },
  { id: "couplings", name: "Couplings & Fittings" },
  { id: "service-saddles", name: "Service Saddles" },
  { id: "ball-valves", name: "Ball Valves" },
];

const products = [
  // Start Connectors - exact images from PDF
  { id: 1, name: "Start Connector 12mm", category: "start-connectors", sizes: ["12mm"], image: startConnector12mm },
  { id: 2, name: "Start Connector 16mm", category: "start-connectors", sizes: ["16mm"], image: startConnector16mm },
  { id: 3, name: "Start Connector 20mm", category: "start-connectors", sizes: ["20mm"], image: startConnector20mm },
  
  // Nipples - exact images from PDF
  { id: 4, name: "Nipple 12×12", category: "nipples", sizes: ["12×12"], image: nipple12x12 },
  { id: 5, name: "Nipple 16×16", category: "nipples", sizes: ["16×16"], image: nipple16x16 },
  { id: 6, name: "Nipple 16×16 (RPT)", category: "nipples", sizes: ["16×16"], image: nipple16x16Rpt },
  { id: 7, name: "Nipple 17×17", category: "nipples", sizes: ["17×17"], image: nipple17x17 },
  { id: 8, name: "Nipple 20×20", category: "nipples", sizes: ["20×20"], image: nipple20x20 },
  
  // Elbows - exact images from PDF
  { id: 9, name: "Elbow 16mm", category: "elbows", sizes: ["16mm"], image: elbow16mm },
  { id: 10, name: "Elbow 20mm", category: "elbows", sizes: ["20mm"], image: elbow20mm },
  
  // Tees - exact images from PDF
  { id: 11, name: "Tee 16mm", category: "tees", sizes: ["16mm"], image: tee16mm },
  { id: 12, name: "Tee 20mm", category: "tees", sizes: ["20mm"], image: tee20mm },
  
  // End Plugs - exact images from PDF
  { id: 13, name: "End Plug 12mm", category: "end-plugs", sizes: ["12mm"], image: endPlug12mm },
  { id: 14, name: "End Plug 16mm", category: "end-plugs", sizes: ["16mm"], image: endPlug16mm },
  { id: 15, name: "End Plug 20mm", category: "end-plugs", sizes: ["20mm"], image: endPlug20mm },
  
  // Couplings & Fittings - exact images from PDF
  { id: 16, name: "32mm End Cap", category: "couplings", sizes: ["32mm"], image: endCap32mm },
  { id: 17, name: "32mm Coupling", category: "couplings", sizes: ["32mm"], image: coupling32mm },
  { id: 18, name: "32mm x 1\" Male Thread Adaptor", category: "couplings", sizes: ["32mm x 1\""], image: mta32mm },
  { id: 19, name: "32mm x 1\" Male Thread Elbow", category: "couplings", sizes: ["32mm x 1\""], image: threadElbow32mm },
  { id: 20, name: "32mm All Side Threaded Tee", category: "couplings", sizes: ["1\" x 1\" x 1\""], image: threadTee32mm },
  
  // Service Saddles - exact images from PDF
  { id: 21, name: "Service Saddle 63mm x 1\"", category: "service-saddles", sizes: ["63mm x 1\""], image: serviceSaddle63mm },
  { id: 22, name: "Service Saddle 75mm x 1\"", category: "service-saddles", sizes: ["75mm x 1\""], image: serviceSaddle75mm },
  { id: 23, name: "Service Saddle 90mm x 1\"", category: "service-saddles", sizes: ["90mm x 1\""], image: serviceSaddle90mm },
  
  // Ball Valves - exact images from PDF
  { id: 24, name: "32mm PP Single Union Ball Valve – F/F", category: "ball-valves", sizes: ["32mm"], image: ballValve32mmFF },
  { id: 25, name: "32mm PP Single Union Ball Valve – M/F", category: "ball-valves", sizes: ["32mm"], image: ballValve32mmMF },
];

export default function Products() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = products.filter((product) => {
    const matchesCategory = activeCategory === "all" || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <title>Products - Drip Irrigation Fittings | Rajdhani Poly Tech</title>
      <meta
        name="description"
        content="Browse our complete range of drip irrigation products - start connectors, nipples, elbows, tees, ball valves, and more. High-quality poly fittings for all irrigation needs."
      />

      {/* Hero Section */}
      <section className="gradient-hero py-16 text-primary-foreground md:py-20">
        <div className="container-section">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto max-w-3xl text-center"
          >
            <h1 className="mb-4 text-4xl font-bold md:text-5xl">Our Products</h1>
            <p className="text-lg text-primary-foreground/80">
              Complete range of high-quality drip irrigation fittings and accessories
            </p>
          </motion.div>
        </div>
      </section>

      {/* Products Section */}
      <section className="section-padding bg-background">
        <div className="container-section">
          {/* Filters */}
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="relative max-w-md flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Filter className="h-4 w-4" />
              <span>{filteredProducts.length} products</span>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="-mx-4 mb-6 overflow-x-auto px-4 sm:mx-0 sm:mb-8 sm:px-0">
            <div className="flex gap-2 pb-2 sm:flex-wrap sm:pb-0">
              {categories.map((category) => (
                <Button
                  key={category.id}
                  variant={activeCategory === category.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setActiveCategory(category.id)}
                  className="shrink-0 whitespace-nowrap text-xs sm:text-sm"
                >
                  {category.name}
                </Button>
              ))}
            </div>
          </div>

          {/* Products Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className="group h-full overflow-hidden border transition-all hover:shadow-elevated">
                    <div className="aspect-square overflow-hidden bg-muted">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-contain p-4 transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <CardContent className="p-4">
                      <Badge variant="muted" className="mb-2">
                        {categories.find((c) => c.id === product.category)?.name}
                      </Badge>
                      <h3 className="mb-2 font-semibold text-foreground group-hover:text-primary">
                        {product.name}
                      </h3>
                      <div className="mb-4 flex flex-wrap gap-1">
                        {product.sizes.map((size) => (
                          <span
                            key={size}
                            className="rounded bg-muted px-2 py-0.5 text-xs text-muted-foreground"
                          >
                            {size}
                          </span>
                        ))}
                      </div>
                      <Button variant="outline" size="sm" className="w-full" asChild>
                        <Link to="/contact">
                          Inquire Now
                          <ArrowRight className="ml-2 h-3 w-3" />
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="py-16 text-center">
              <p className="text-lg text-muted-foreground">No products found matching your criteria.</p>
              <Button
                variant="outline"
                className="mt-4"
                onClick={() => {
                  setActiveCategory("all");
                  setSearchQuery("");
                }}
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-muted">
        <div className="container-section">
          <Card className="border-0 bg-secondary p-8 text-secondary-foreground md:p-12">
            <div className="flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
              <div>
                <h2 className="mb-2 text-2xl font-bold md:text-3xl">
                  Need Custom Specifications?
                </h2>
                <p className="text-secondary-foreground/80">
                  We offer custom solutions for bulk orders and special requirements.
                </p>
              </div>
              <Button
                variant="default"
                size="xl"
                className="shrink-0 bg-primary text-primary-foreground hover:bg-primary-light"
                asChild
              >
                <Link to="/contact">Request Quote</Link>
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </>
  );
}
