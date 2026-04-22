import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getProducts, type Product } from "@/lib/products";
import { Check, X, Loader2 } from "lucide-react";

export function CompareSection() {
  const { data: products = [], isLoading } = useQuery<Product[]>({
    queryKey: ["products", "compare"],
    queryFn: () => getProducts(),
  });

  const [selected, setSelected] = useState<string[]>([]);

  // Wait for products to load before setting initial selection
  if (!isLoading && selected.length === 0 && products.length >= 2) {
    setSelected([products[0].id, products[1].id]);
  }

  const toggleProduct = (id: string) => {
    if (selected.includes(id)) {
      if (selected.length > 1) setSelected(selected.filter((s) => s !== id));
    } else {
      if (selected.length < 3) setSelected([...selected, id]);
    }
  };

  const compareProducts = products.filter((p) => selected.includes(p.id));
  const allSpecs = Array.from(
    new Set(
      products.flatMap((p) =>
        p.specs && Array.isArray(p.specs) ? p.specs.map((s) => s.label) : []
      )
    )
  );

  if (isLoading) {
    return (
      <section id="compare" className="border-b border-border py-12 sm:py-20 bg-card">
        <div className="container px-4 sm:px-6 lg:px-8 flex justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      </section>
    );
  }

  if (products.length === 0) return null;

  return (
    <section id="compare" className="border-b border-border py-12 sm:py-20 bg-card">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="mb-8 sm:mb-10">
          <span className="font-mono text-xs tracking-widest uppercase text-muted-foreground">Side by Side</span>
          <h2 className="font-mono text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mt-2 tracking-tight">Compare Models</h2>
          <p className="font-sans text-sm sm:text-base text-muted-foreground mt-2">Select up to 3 models to compare.</p>
        </div>

        <div className="flex flex-wrap gap-2 mb-6 sm:mb-8">
          {products.map((p) => (
            <button
              key={p.id}
              onClick={() => toggleProduct(p.id)}
              className={`font-mono text-xs px-3 sm:px-4 py-1.5 sm:py-2 border transition-all flex items-center gap-2 ${
                selected.includes(p.id)
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card text-muted-foreground border-border hover:border-foreground"
              }`}
            >
              {selected.includes(p.id) && <Check className="h-3 w-3" />}
              {p.name}
            </button>
          ))}
        </div>

        {/* Mobile card view */}
        <div className="space-y-4 sm:hidden">
          {compareProducts.map((p) => (
            <div key={p.id} className="border border-border bg-card p-4 space-y-3">
              <div className="flex items-center gap-3">
                <img src={p.image} alt={p.name} className="h-14 w-14 object-cover bg-muted" />
                <div>
                  <span className="font-mono text-sm font-semibold text-foreground block">{p.name}</span>
                  <span className="font-mono text-sm font-bold text-primary">${p.price}</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div><span className="text-muted-foreground block">Category</span><span className="text-foreground capitalize">{p.category}</span></div>
                <div><span className="text-muted-foreground block">Parts</span><span className="text-foreground">{p.parts}</span></div>
                <div><span className="text-muted-foreground block">Ages</span><span className="text-foreground">{p.ageRange}</span></div>
                <div><span className="text-muted-foreground block">Rating</span><span className="text-foreground">{p.rating}★</span></div>
                {p.specs && Array.isArray(p.specs) && p.specs.map((s) => (
                  <div key={s.label}><span className="text-muted-foreground block">{s.label}</span><span className="text-foreground">{s.value}</span></div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Desktop table */}
        <div className="overflow-x-auto hidden sm:block">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left font-mono text-xs font-semibold text-muted-foreground uppercase tracking-wider px-3 sm:px-4 py-3 w-32 sm:w-40">Specification</th>
                {compareProducts.map((p) => (
                  <th key={p.id} className="text-center px-3 sm:px-4 py-3 min-w-[140px] sm:min-w-[180px]">
                    <img src={p.image} alt={p.name} className="h-16 sm:h-20 w-16 sm:w-20 object-cover mx-auto mb-2 bg-muted" />
                    <span className="font-mono text-xs font-semibold text-foreground block">{p.name}</span>
                    <span className="font-mono text-sm font-bold text-primary block mt-1">${p.price}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                { label: "Category", getValue: (p: typeof products[0]) => p.category },
                { label: "Parts", getValue: (p: typeof products[0]) => String(p.parts) },
                { label: "Ages", getValue: (p: typeof products[0]) => p.ageRange },
                { label: "Rating", getValue: (p: typeof products[0]) => `${p.rating} (${p.reviews})` },
              ].map((row) => (
                <tr key={row.label} className="border-b border-border">
                  <td className="font-mono text-xs text-muted-foreground uppercase px-3 sm:px-4 py-3">{row.label}</td>
                  {compareProducts.map((p) => (
                    <td key={p.id} className="font-mono text-sm text-foreground text-center px-3 sm:px-4 py-3 capitalize">{row.getValue(p)}</td>
                  ))}
                </tr>
              ))}
              <tr className="border-b border-border">
                <td className="font-mono text-xs text-muted-foreground uppercase px-3 sm:px-4 py-3">In Stock</td>
                {compareProducts.map((p) => (
                  <td key={p.id} className="text-center px-3 sm:px-4 py-3">
                    {p.inStock ? <Check className="h-4 w-4 text-primary mx-auto" /> : <X className="h-4 w-4 text-muted-foreground mx-auto" />}
                  </td>
                ))}
              </tr>
              {allSpecs.map((specLabel) => (
                <tr key={specLabel} className="border-b border-border">
                  <td className="font-mono text-xs text-muted-foreground uppercase px-3 sm:px-4 py-3">{specLabel}</td>
                  {compareProducts.map((p) => (
                    <td key={p.id} className="font-mono text-sm text-foreground text-center px-3 sm:px-4 py-3">
                      {p.specs && Array.isArray(p.specs) ? p.specs.find((s) => s.label === specLabel)?.value || "—" : "—"}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}