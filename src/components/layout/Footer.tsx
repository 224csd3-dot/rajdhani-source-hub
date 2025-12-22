import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const footerLinks = {
  company: [
    { name: "About Us", path: "/about" },
    { name: "Why Choose Us", path: "/why-us" },
    { name: "Contact", path: "/contact" },
  ],
  products: [
    { name: "Start Connectors", path: "/products?category=start-connectors" },
    { name: "Drip Fittings", path: "/products?category=drip-fittings" },
    { name: "Ball Valves", path: "/products?category=ball-valves" },
    { name: "All Products", path: "/products" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t bg-primary text-primary-foreground">
      <div className="container-section">
        {/* Main Footer Content */}
        <div className="grid gap-8 py-12 md:grid-cols-2 lg:grid-cols-4 lg:py-16">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                <span className="text-lg font-bold text-secondary-foreground">R</span>
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold">Rajdhani Poly Tech</span>
                <span className="text-xs text-primary-foreground/70">Drip Irrigation & Poly Fittings</span>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-primary-foreground/80">
              Leading manufacturer of high-quality drip irrigation systems and poly fittings, 
              committed to sustainable agriculture across India and beyond.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-primary-foreground/80 transition-colors hover:text-primary-foreground"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider">Products</h3>
            <ul className="space-y-3">
              {footerLinks.products.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-primary-foreground/80 transition-colors hover:text-primary-foreground"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
                <span className="text-sm text-primary-foreground/80">
                  C-1-B/1915, G.I.D.C., Halol 389350,<br />Dist. Panchmahal, Gujarat, India
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-secondary" />
                <a href="tel:+918140499728" className="text-sm text-primary-foreground/80 hover:text-primary-foreground">
                  +91 81404 99728
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-secondary" />
                <a href="mailto:info@rajdhanipolytech.com" className="text-sm text-primary-foreground/80 hover:text-primary-foreground">
                  info@rajdhanipolytech.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-4 w-4 shrink-0 text-secondary" />
                <span className="text-sm text-primary-foreground/80">Mon - Sat: 9:00 AM - 6:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/10 py-6">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-sm text-primary-foreground/70">
              © {new Date().getFullYear()} Rajdhani Poly Tech. All rights reserved.
            </p>
            <p className="text-sm text-primary-foreground/70">
              Made in India 🇮🇳
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
