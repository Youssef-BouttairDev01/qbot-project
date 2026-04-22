import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getProducts, categories, type Category } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Link } from "react-router-dom";
import { Search, Grid3X3, List } from "lucide-react";

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState<Category>("all");
  const [sortBy, setSortBy] = useState<
    "default" | "price-asc" | "price-desc" | "rating"
  >("default");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchQuery, setSearchQuery] = useState("");

  const { data: products = [], isLoading } = useQuery({
    queryKey: ["products", activeCategory, searchQuery, sortBy],
    queryFn: () =>
      getProducts({
        category: activeCategory,
        search: searchQuery,
        sort: sortBy,
      }),
  });

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-20 sm:pt-24 pb-16 sm:pb-20">
        <div className="container px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 mb-6 sm:mb-8 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-foreground">
              Home
            </Link>
            <span>/</span>
            <span className="text-foreground font-medium">
              All Products
            </span>
          </div>

          <div className="mb-6 sm:mb-8">
            <h1 className="font-heading text-3xl font-extrabold">
              All Products
            </h1>
          </div>

          {/* Toolbar */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-6 bg-card p-4 rounded-2xl border">
            <div className="flex items-center gap-3 bg-muted rounded-xl px-4 py-2 w-full sm:max-w-md">
              <Search className="h-4 w-4" />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search..."
                className="bg-transparent w-full outline-none"
              />
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === "grid" ? "bg-primary text-white" : "hover:bg-muted"
                }`}
              >
                <Grid3X3 className="h-5 w-5" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === "list" ? "bg-primary text-white" : "hover:bg-muted"
                }`}
              >
                <List className="h-5 w-5" />
              </button>

              <select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value as typeof sortBy)
                }
                className="ml-2 bg-muted rounded-lg px-3 py-2 text-sm outline-none"
              >
                <option value="default">Featured</option>
                <option value="price-asc">Price ↑</option>
                <option value="price-desc">Price ↓</option>
                <option value="rating">Rating</option>
              </select>
            </div>
          </div>

          {/* Categories */}
          <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className={`px-4 py-2 rounded-full border transition-colors ${
                  activeCategory === cat.value
                    ? "bg-primary text-white border-primary"
                    : "bg-background hover:bg-muted"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Loading */}
          {isLoading && (
            <div className="text-center py-20 text-muted-foreground">
              Loading products...
            </div>
          )}

          {/* No products */}
          {!isLoading && products.length === 0 && (
            <div className="text-center py-20 text-muted-foreground">
              No products found.
            </div>
          )}

          {/* Grid view */}
          {!isLoading && viewMode === "grid" && products.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          {/* List view */}
          {!isLoading && viewMode === "list" && products.length > 0 && (
            <div className="space-y-4">
              {products.map((product) => (
                <Link
                  key={product.id}
                  to={`/product/${product.id}`}
                  className="flex items-center justify-between border p-4 rounded-xl hover:bg-muted transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-16 h-16 object-cover rounded-md"
                    />
                    <div>
                      <h3 className="font-semibold">{product.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {product.tagline}
                      </p>
                    </div>
                  </div>
                  <span className="text-lg font-bold">${product.price}</span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}