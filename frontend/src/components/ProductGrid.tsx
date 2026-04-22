import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getProducts, categories, type Category } from "@/lib/products";
import { ProductCard } from "./ProductCard";
import { Link } from "react-router-dom";
import { ArrowRight, Loader2 } from "lucide-react";

export function ProductGrid() {
  const [activeCategory, setActiveCategory] = useState<Category>("all");

  const { data: products = [], isLoading } = useQuery({
    queryKey: ["products", "grid", activeCategory],
    queryFn: () => getProducts({ category: activeCategory }),
  });

  if (isLoading) {
    return (
      <section id="products" className="py-12 sm:py-20">
        <div className="container px-4 sm:px-6 lg:px-8 flex justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      </section>
    );
  }

  if (products.length === 0) return null;

  return (
    <section id="products" className="py-12 sm:py-20">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-10">
          <div>
            <span className="text-sm font-semibold text-primary">Our Products</span>
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold text-foreground mt-2">
              Modular Robotics Systems
            </h2>
            <p className="text-muted-foreground mt-2 sm:mt-3 max-w-lg text-sm sm:text-base">
              Each kit is a complete system — sensors, actuators, compute modules,
              and structural elements designed to work together.
            </p>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
          >
            View All Products
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap gap-2 mb-6 sm:mb-8 overflow-x-auto pb-1">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              className={`text-xs sm:text-sm font-medium px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border transition-all whitespace-nowrap ${
                activeCategory === cat.value
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card text-muted-foreground border-border hover:border-primary/50 hover:text-foreground"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}