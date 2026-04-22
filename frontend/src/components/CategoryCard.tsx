import { Link } from "react-router-dom";
import { Cpu, Rocket, GraduationCap, Zap } from "lucide-react";

const categoryData = [
  { icon: GraduationCap, title: "Starter Kits", description: "Perfect for beginners and young builders ages 8+", color: "bg-success/10 text-success", link: "/products?category=starter" },
  { icon: Cpu, title: "Advanced Systems", description: "Multi-sensor fusion and servo articulation for intermediate builders", color: "bg-primary/10 text-primary", link: "/products?category=advanced" },
  { icon: Rocket, title: "Professional", description: "Full humanoid platforms and autonomous vehicles for advanced users", color: "bg-warning/10 text-warning", link: "/products?category=professional" },
  { icon: Zap, title: "Accessories", description: "Sensors, modules, and expansion packs for all QBOT systems", color: "bg-destructive/10 text-destructive", link: "/products" },
];

export function CategoryCards() {
  return (
    <section className="py-12 sm:py-20">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12">
          <span className="text-sm font-semibold text-primary">Categories</span>
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold text-foreground mt-2">Find Your Perfect Kit</h2>
          <p className="text-muted-foreground mt-3 max-w-lg mx-auto text-sm sm:text-base">
            Whether you're just starting or building autonomous systems, we have the right platform for you.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {categoryData.map((cat) => (
            <Link
              key={cat.title}
              to={cat.link}
              className="group bg-card rounded-2xl border border-border p-5 sm:p-6 hover:shadow-card-hover hover:border-primary/20 transition-all duration-300"
            >
              <div className={`h-11 w-11 sm:h-12 sm:w-12 rounded-xl ${cat.color} flex items-center justify-center mb-4`}>
                <cat.icon className="h-5 sm:h-6 w-5 sm:w-6" />
              </div>
              <h3 className="font-heading text-base sm:text-lg font-bold text-foreground group-hover:text-primary transition-colors">{cat.title}</h3>
              <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{cat.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
