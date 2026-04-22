import { Link } from "react-router-dom";
import { Github, Youtube, Linkedin, Twitter, Mail, MapPin, Phone } from "lucide-react";

const footerLinks = {
  products: [
    { label: "All Products", href: "/products" },
    { label: "QBOT Scout", href: "/product/scout-01" },
    { label: "QBOT Builder", href: "/product/builder-02" },
    { label: "QBOT Pro", href: "/product/pro-03" },
    { label: "QBOT Titan", href: "/product/titan-04" },
    { label: "Pricing", href: "/pricing" },
  ],
  resources: [
    { label: "Articles", href: "/articles" },
    { label: "Documentation", href: "#" },
    { label: "API Reference", href: "#" },
    { label: "Video Tutorials", href: "#" },
    { label: "GitHub", href: "#" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Careers", href: "#" },
    { label: "Press Kit", href: "#" },
    { label: "Partners", href: "#" },
  ],
  legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Cookie Policy", href: "#" },
    { label: "Warranty", href: "#" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="py-12 sm:py-16">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 mb-12">
            {/* Brand */}
            <div className="col-span-2 sm:col-span-3 lg:col-span-2">
              <span className="font-heading text-xl font-extrabold">QBOT<span className="text-primary">.</span></span>
              <p className="text-sm text-background/60 mt-4 leading-relaxed max-w-xs">
                Professional modular robotics for education, research, and creative exploration.
              </p>
              <div className="mt-6 space-y-2">
                <a href="mailto:hello@qbot.dev" className="flex items-center gap-2 text-background/60 hover:text-primary transition-colors text-sm">
                  <Mail className="h-4 w-4 flex-shrink-0" /> hello@qbot.dev
                </a>
                <div className="flex items-center gap-2 text-background/60 text-sm">
                  <Phone className="h-4 w-4 flex-shrink-0" /> +1 (555) 123-4567
                </div>
                <div className="flex items-center gap-2 text-background/60 text-sm">
                  <MapPin className="h-4 w-4 flex-shrink-0" /> San Francisco, CA
                </div>
              </div>
              <div className="mt-6 flex gap-2">
                {[Github, Youtube, Twitter, Linkedin].map((Icon, i) => (
                  <a key={i} href="#" className="h-9 w-9 sm:h-10 sm:w-10 rounded-xl bg-background/5 flex items-center justify-center text-background/60 hover:text-primary hover:bg-background/10 transition-colors">
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>

            {Object.entries(footerLinks).map(([key, links]) => (
              <div key={key}>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-background/40 mb-4 capitalize">{key}</h4>
                <ul className="space-y-2.5">
                  {links.map((link) => (
                    <li key={link.label}>
                      <Link to={link.href} className="text-sm text-background/70 hover:text-primary transition-colors">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-background/10">
        <div className="container px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <span className="text-xs text-background/40">
              © 2026 QBOT Robotics Inc. All rights reserved.
            </span>
            <div className="flex gap-6">
              {["Privacy", "Terms", "Cookies"].map((item) => (
                <a key={item} href="#" className="text-xs text-background/40 hover:text-background/70 transition-colors">
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
