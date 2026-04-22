import { useQuery } from "@tanstack/react-query";
import { getProducts, type Product } from "@/lib/products";
import { addToCart } from "@/lib/cart-store";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

function handleAdd(product: Product) {
  const result = addToCart({ id: product.id, name: product.name, price: product.price, image: product.image });
  if (!result.success) toast.error(result.message);
  else toast.success(`${product.name} added to cart`);
}

export function SpecsSection() {
  const { data: products = [], isLoading } = useQuery<Product[]>({
    queryKey: ["products", "specs"],
    queryFn: () => getProducts(),
  });

  if (isLoading) {
    return (
      <section id="specs" className="border-b border-border py-12 sm:py-20">
        <div className="container px-4 sm:px-6 lg:px-8 flex justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      </section>
    );
  }

  if (products.length === 0) return null;

  return (
    <section id="specs" className="border-b border-border py-12 sm:py-20">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-12">
          <div>
            <span className="font-mono text-xs tracking-widest uppercase text-muted-foreground">Technical Data</span>
            <h2 className="font-mono text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mt-2 tracking-tight">Full Specifications</h2>
          </div>
          <span className="font-mono text-xs text-muted-foreground">{products.length} models • All prices in USD</span>
        </div>

        {/* Mobile cards */}
        <div className="space-y-3 sm:hidden">
          {products.map((product) => (
            <div key={product.id} className="border border-border bg-card p-4 space-y-3">
              <div className="flex items-center gap-3">
                <img src={product.image} alt={product.name} className="h-12 w-12 object-cover bg-muted" />
                <div className="flex-1 min-w-0">
                  <span className="font-mono text-sm font-medium text-foreground block truncate">{product.name}</span>
                  <span className="font-sans text-xs text-muted-foreground">{product.tagline}</span>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 text-xs">
                <div><span className="text-muted-foreground block">Parts</span><span className="text-foreground font-medium">{product.parts}</span></div>
                <div><span className="text-muted-foreground block">Ages</span><span className="text-foreground font-medium">{product.ageRange}</span></div>
                <div><span className="text-muted-foreground block">Rating</span><span className="text-foreground font-medium">{product.rating}★</span></div>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-border">
                <div>
                  <span className="font-mono text-sm font-bold text-foreground">${product.price}</span>
                  {product.oldPrice && <span className="text-xs text-muted-foreground line-through ml-2">${product.oldPrice}</span>}
                </div>
                <button
                  onClick={() => handleAdd(product)}
                  disabled={product.stock === 0 && !product.inStock}
                  className="bg-primary text-primary-foreground font-mono text-[10px] font-semibold px-3 py-1.5 hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Add
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop table */}
        <div className="overflow-x-auto hidden sm:block">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b-2 border-foreground">
                <th className="text-left font-mono text-xs font-semibold text-foreground uppercase tracking-wider px-3 sm:px-4 py-3">Model</th>
                <th className="text-left font-mono text-xs font-semibold text-foreground uppercase tracking-wider px-3 sm:px-4 py-3 hidden md:table-cell">Category</th>
                <th className="text-left font-mono text-xs font-semibold text-foreground uppercase tracking-wider px-3 sm:px-4 py-3">Parts</th>
                <th className="text-left font-mono text-xs font-semibold text-foreground uppercase tracking-wider px-3 sm:px-4 py-3 hidden lg:table-cell">Ages</th>
                <th className="text-left font-mono text-xs font-semibold text-foreground uppercase tracking-wider px-3 sm:px-4 py-3 hidden lg:table-cell">Rating</th>
                <th className="text-left font-mono text-xs font-semibold text-foreground uppercase tracking-wider px-3 sm:px-4 py-3 hidden xl:table-cell">Status</th>
                <th className="text-right font-mono text-xs font-semibold text-foreground uppercase tracking-wider px-3 sm:px-4 py-3">Price</th>
                <th className="px-3 sm:px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {products.map((product, i) => (
                <tr key={product.id} className={`border-b border-border hover:bg-muted/30 transition-colors ${i % 2 === 0 ? "" : "bg-muted/10"}`}>
                  <td className="px-3 sm:px-4 py-3 sm:py-4">
                    <div className="flex items-center gap-3">
                      <img src={product.image} alt={product.name} className="h-8 sm:h-10 w-8 sm:w-10 object-cover bg-muted hidden md:block" />
                      <div>
                        <span className="font-mono text-xs sm:text-sm font-medium text-foreground block">{product.name}</span>
                        <span className="font-sans text-[10px] sm:text-xs text-muted-foreground hidden md:inline">{product.tagline}</span>
                      </div>
                    </div>
                  </td>
                  <td className="font-mono text-xs text-muted-foreground uppercase px-3 sm:px-4 py-3 sm:py-4 hidden md:table-cell">{product.category}</td>
                  <td className="font-mono text-sm text-foreground px-3 sm:px-4 py-3 sm:py-4">{product.parts}</td>
                  <td className="font-mono text-sm text-foreground px-3 sm:px-4 py-3 sm:py-4 hidden lg:table-cell">{product.ageRange}</td>
                  <td className="font-mono text-sm text-foreground px-3 sm:px-4 py-3 sm:py-4 hidden lg:table-cell">{product.rating}</td>
                  <td className="px-3 sm:px-4 py-3 sm:py-4 hidden xl:table-cell">
                    <span className={`font-mono text-[10px] uppercase tracking-wider px-2 py-1 ${product.inStock ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"}`}>
                      {product.inStock ? "In Stock" : "Pre-order"}
                    </span>
                  </td>
                  <td className="font-mono text-sm font-bold text-foreground px-3 sm:px-4 py-3 sm:py-4 text-right">
                    <div>
                      ${product.price}
                      {product.oldPrice && <span className="block text-xs text-muted-foreground line-through font-normal">${product.oldPrice}</span>}
                    </div>
                  </td>
                  <td className="px-3 sm:px-4 py-3 sm:py-4">
                    <button
                      onClick={() => handleAdd(product)}
                      disabled={product.stock === 0 && !product.inStock}
                      className="bg-primary text-primary-foreground font-mono text-[10px] font-semibold px-3 py-1.5 hover:opacity-90 transition-opacity whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Add
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
