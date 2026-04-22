import { useState, useEffect, useCallback } from "react";
import { useQuery } from "@tanstack/react-query";
import { getProducts, type Product } from "@/lib/products";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, Star, ArrowRight, Loader2 } from "lucide-react";
import { addToCart } from "@/lib/cart-store";
import { toast } from "sonner";

export function ProductSlider() {
  const { data: products = [], isLoading } = useQuery<Product[]>({
    queryKey: ["products", "slider"],
    queryFn: () => getProducts(),
  });

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const next = useCallback(() => {
    if (products.length === 0) return;
    setCurrentIndex((prev) => (prev + 1) % products.length);
  }, [products.length]);

  const prev = useCallback(() => {
    if (products.length === 0) return;
    setCurrentIndex((prev) => (prev - 1 + products.length) % products.length);
  }, [products.length]);

  useEffect(() => {
    if (isPaused || products.length === 0) return;
    const interval = setInterval(next, 4000);
    return () => clearInterval(interval);
  }, [isPaused, next, products.length]);

  if (isLoading) {
    return (
      <section className="py-12 sm:py-20 bg-muted/50">
        <div className="container px-4 sm:px-6 lg:px-8 flex justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      </section>
    );
  }

  if (products.length === 0) return null;

  const product = products[currentIndex];

  return (
    <section className="py-12 sm:py-20 bg-muted/50">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-10">
          <div>
            <span className="text-sm font-semibold text-primary">Featured</span>
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold text-foreground mt-2">
              Spotlight
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => { prev(); setIsPaused(true); }}
              className="p-2 sm:p-2.5 rounded-xl border border-border bg-card text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors"
              aria-label="Previous"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="flex gap-1.5">
              {products.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setCurrentIndex(i); setIsPaused(true); }}
                  className={`h-2 rounded-full transition-all ${
                    i === currentIndex ? "w-6 sm:w-8 bg-primary" : "w-2 bg-border hover:bg-muted-foreground"
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={() => { next(); setIsPaused(true); }}
              className="p-2 sm:p-2.5 rounded-xl border border-border bg-card text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors"
              aria-label="Next"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div
          className="grid md:grid-cols-2 gap-0 bg-card rounded-2xl border border-border overflow-hidden shadow-soft"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <Link to={`/product/${product.id}`} className="relative aspect-[4/3] md:aspect-square bg-muted overflow-hidden group">
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute top-3 sm:top-4 left-3 sm:left-4 flex gap-2">
              <span className="text-xs font-medium bg-card/90 backdrop-blur-sm px-3 py-1 rounded-full text-muted-foreground capitalize">
                {product.category}
              </span>
            </div>
          </Link>

          <div className="p-5 sm:p-8 md:p-10 lg:p-12 flex flex-col justify-center">
            <span className="text-xs font-semibold text-primary">
              {String(currentIndex + 1).padStart(2, "0")} / {String(products.length).padStart(2, "0")}
            </span>
            <Link to={`/product/${product.id}`}>
              <h3 className="font-heading text-xl sm:text-2xl md:text-3xl font-extrabold text-foreground tracking-tight mt-2 hover:text-primary transition-colors">
                {product.name}
              </h3>
            </Link>
            <p className="text-sm text-muted-foreground mt-2 sm:mt-3 leading-relaxed line-clamp-3">
              {product.description}
            </p>

            <div className="flex items-center gap-3 mt-3 sm:mt-4">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`h-3.5 w-3.5 ${i < Math.floor(product.rating) ? "fill-warning text-warning" : "text-border"}`} />
                ))}
              </div>
              <span className="text-xs text-muted-foreground">
                {product.rating} ({product.reviews} reviews)
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 sm:gap-3 mt-4 sm:mt-6">
              {product.specs && Array.isArray(product.specs) && product.specs.slice(0, 3).map((spec) => (
                <div key={spec.label} className="bg-muted rounded-lg sm:rounded-xl px-2 sm:px-3 py-2 sm:py-2.5">
                  <span className="text-[9px] sm:text-[10px] text-muted-foreground uppercase font-medium block">{spec.label}</span>
                  <span className="text-xs sm:text-sm text-foreground font-semibold">{spec.value}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4 mt-5 sm:mt-8">
              <div className="flex items-baseline gap-2">
                <span className="text-xl sm:text-2xl font-extrabold text-foreground font-heading">${product.price}</span>
                {product.oldPrice && (
                  <span className="text-sm text-muted-foreground line-through">${product.oldPrice}</span>
                )}
              </div>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  const result = addToCart({ id: product.id, name: product.name, price: product.price, image: product.image });
                  if (!result.success) toast.error(result.message);
                  else toast.success(`${product.name} added to cart`);
                }}
                disabled={product.stock === 0 && !product.inStock}
                className="bg-primary text-primary-foreground text-sm font-semibold px-4 sm:px-5 py-2.5 rounded-xl hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {product.stock === 0 && !product.inStock ? "Sold Out" : product.inStock ? "Add to Cart" : "Pre-order"}
              </button>
              <Link
                to={`/product/${product.id}`}
                className="flex items-center gap-1 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
              >
                Details <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}