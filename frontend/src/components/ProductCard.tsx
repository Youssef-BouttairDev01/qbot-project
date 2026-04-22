import { addToCart } from "@/lib/cart-store";
import { Link } from "react-router-dom";
import { Star, ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import type { Product } from "@/lib/products";

interface ProductCardProps {
  product: Product;
  size?: "normal" | "large";
}

export function ProductCard({ product, size = "normal" }: ProductCardProps) {
  // Corrected stock logic: out if not inStock or stock === 0
  const isOutOfStock = !product.inStock || product.stock === 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isOutOfStock) {
      toast.error("Out of stock");
      return;
    }

    const result = addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    });

    if (!result.success) {
      toast.error(result.message);
    } else {
      toast.success(`${product.name} added to cart`);
    }
  };

  return (
    <div className="group bg-card rounded-2xl border border-border overflow-hidden transition-all duration-300 hover:shadow-card-hover hover:border-primary/20">
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative overflow-hidden bg-muted aspect-[4/3]">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute top-3 left-3 flex gap-2">
            <span className="text-[11px] font-medium bg-card/90 backdrop-blur-sm px-2.5 py-1 rounded-full text-muted-foreground capitalize">
              {product.category}
            </span>
            {isOutOfStock && (
              <span className="text-[11px] font-medium bg-destructive/90 px-2.5 py-1 rounded-full text-destructive-foreground">
                Out of Stock
              </span>
            )}
            {!product.inStock && !isOutOfStock && (
              <span className="text-[11px] font-medium bg-foreground/90 px-2.5 py-1 rounded-full text-card">
                Pre-order
              </span>
            )}
          </div>
          {product.oldPrice && (
            <div className="absolute top-3 right-3">
              <span className="text-[11px] font-bold bg-destructive px-2.5 py-1 rounded-full text-destructive-foreground">
                Save ${product.oldPrice - product.price}
              </span>
            </div>
          )}
        </div>
      </Link>

      <div className="p-5 space-y-3">
        <Link to={`/product/${product.id}`}>
          <h3 className="font-heading text-base font-bold text-foreground tracking-tight group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          <p className="text-sm text-muted-foreground mt-1.5 line-clamp-1">
            {product.tagline}
          </p>
        </Link>

        <div className="flex items-center gap-2">
          <div className="flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`h-3.5 w-3.5 ${
                  i < Math.floor(product.rating)
                    ? "fill-warning text-warning"
                    : "text-border"
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-muted-foreground">
            {product.rating} ({product.reviews})
          </span>
        </div>

        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span>Ages {product.ageRange}</span>
          <span className="h-1 w-1 rounded-full bg-border" />
          <span>{product.parts} parts</span>
        </div>

        {/* Stock indicator */}
        <div className="text-xs font-medium">
          {isOutOfStock ? (
            <span className="text-destructive">Out of stock</span>
          ) : product.stock && product.stock <= 5 ? (
            <span className="text-warning">Only {product.stock} left in stock</span>
          ) : (
            <span className="text-success">In stock</span>
          )}
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-border">
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-bold text-foreground font-heading">
              ${product.price}
            </span>
            {product.oldPrice && (
              <span className="text-sm text-muted-foreground line-through">
                ${product.oldPrice}
              </span>
            )}
          </div>
          <button
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            className="flex items-center gap-2 bg-primary text-primary-foreground text-xs font-semibold px-4 py-2.5 rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ShoppingCart className="h-3.5 w-3.5" />
            {isOutOfStock ? "Sold Out" : product.inStock ? "Add" : "Pre-order"}
          </button>
        </div>
      </div>
    </div>
  );
}