import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, Filter, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import productsImage from "@/assets/products-fittings.jpg";

// Placeholder product data - will be replaced with database
const categories = [
  { id: "all", name: "All Products" },
  { id: "start-connectors", name: "Start Connectors" },
  { id: "nipples", name: "Nipples" },
  { id: "elbows", name: "Elbows" },
  { id: "tees", name: "Tees" },
  { id: "end-plugs", name: "End Plugs" },
  { id: "couplings", name: "Couplings" },
  { id: "service-saddles", name: "Service Saddles" },
  { id: "ball-valves", name: "Ball Valves" },
];

const products = [
  { id: 1, name: "Start Connector 16mm", category: "start-connectors", sizes: ["16mm"], image: productsImage },
  { id: 2, name: "Start Connector 20mm", category: "start-connectors", sizes: ["20mm"], image: productsImage },
  { id: 3, name: "Nipple 16mm x ½\"", category: "nipples", sizes: ["16mm x ½\"", "16mm x ¾\""], image: productsImage },
  { id: 4, name: "Nipple 20mm x ¾\"", category: "nipples", sizes: ["20mm x ¾\"", "20mm x 1\""], image: productsImage },
  { id: 5, name: "Elbow 16mm", category: "elbows", sizes: ["16mm"], image: productsImage },
  { id: 6, name: "Elbow 20mm", category: "elbows", sizes: ["20mm"], image: productsImage },
  { id: 7, name: "Tee 16mm", category: "tees", sizes: ["16mm"], image: productsImage },
  { id: 8, name: "Tee 20mm", category: "tees", sizes: ["20mm"], image: productsImage },
  { id: 9, name: "End Plug 16mm", category: "end-plugs", sizes: ["16mm"], image: productsImage },
  { id: 10, name: "End Plug 20mm", category: "end-plugs", sizes: ["20mm"], image: productsImage },
  { id: 11, name: "Coupling 16mm", category: "couplings", sizes: ["16mm"], image: productsImage },
  { id: 12, name: "Coupling 20mm", category: "couplings", sizes: ["20mm", "25mm"], image: productsImage },
  { id: 13, name: "Service Saddle 32mm x ½\"", category: "service-saddles", sizes: ["32mm x ½\"", "32mm x ¾\""], image: productsImage },
  { id: 14, name: "Service Saddle 40mm x ¾\"", category: "service-saddles", sizes: ["40mm x ¾\"", "40mm x 1\""], image: productsImage },
  { id: 15, name: "Ball Valve 16mm", category: "ball-valves", sizes: ["16mm", "20mm"], image: productsImage },
  { id: 16, name: "Ball Valve 25mm", category: "ball-valves", sizes: ["25mm", "32mm"], image: productsImage },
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
          <div className="mb-8 flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={activeCategory === category.id ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveCategory(category.id)}
              >
                {category.name}
              </Button>
            ))}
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
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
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
