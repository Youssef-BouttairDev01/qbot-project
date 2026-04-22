import { useParams, Link } from "react-router-dom";
import { getProductBySlug, getProducts } from "@/lib/products";
import { addToCart } from "@/lib/cart-store";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Star, Truck, Shield, RotateCcw, Heart, Share2, Package } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { ProductCard } from "@/components/ProductCard";
import { QuantityInput } from "@/components/QuantityInput";
import { useQuery } from "@tanstack/react-query";

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();

  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<
    "specs" | "highlights" | "shipping" | "reviews"
  >("specs");
  const [activeImage, setActiveImage] = useState(0);

  // Fetch single product
  const { data: product, isLoading } = useQuery({
    queryKey: ["product", slug],
    queryFn: () => getProductBySlug(slug!),
    enabled: !!slug,
  });

  // Fetch related products
  const { data: allProducts = [] } = useQuery({
    queryKey: ["products"],
    queryFn: () => getProducts(),
  });

  if (isLoading) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="flex items-center justify-center pt-32">
          <div className="text-center text-muted-foreground">Loading product...</div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <main className="pt-32 pb-20 text-center">
          <h1 className="text-2xl font-bold">Product not found</h1>
          <Link to="/products" className="text-primary mt-4 inline-block">
            ← Back to products
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  // Correct stock logic
  const isOutOfStock = !product.inStock || product.stock === 0;
  const maxQuantity = product.stock && product.stock > 0 ? product.stock : 99;

  // Build array of images: main image + gallery (if any)
  const productImages = [product.image, ...(product.gallery || [])];

  const relatedProducts = allProducts
    .filter((p) => p.id !== product.id)
    .slice(0, 3);

  const handleAddToCart = () => {
    if (isOutOfStock) {
      toast.error("Out of stock");
      return;
    }

    for (let i = 0; i < quantity; i++) {
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
      });
    }

    toast.success(`${quantity}× ${product.name} added to cart`);
  };

  const fakeReviews = [
    { name: "Alex Johnson", rating: 5, date: "March 2026", text: "Absolutely incredible! My students love it." },
    { name: "Kim Lee", rating: 5, date: "February 2026", text: "Perfect for my robotics club. Highly recommended." },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-20 pb-20">
        <div className="container">
          {/* Breadcrumb */}
          <div className="flex flex-wrap gap-2 mb-6 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-foreground">Home</Link>
            <span>/</span>
            <Link to="/products" className="hover:text-foreground">Products</Link>
            <span>/</span>
            <span className="text-foreground font-medium">{product.name}</span>
          </div>

          <div className="grid lg:grid-cols-2 gap-10">
            {/* Images */}
            <div>
              <div className="bg-muted rounded-xl overflow-hidden">
                <img
                  src={productImages[activeImage]}
                  alt={product.name}
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="flex gap-2 mt-3 overflow-x-auto pb-2">
                {productImages.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                      activeImage === i ? "border-primary" : "border-border"
                    }`}
                  >
                    <img src={img} alt={`Thumb ${i + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Details */}
            <div>
              <h1 className="text-3xl font-bold">{product.name}</h1>
              <p className="text-muted-foreground mt-2">{product.tagline}</p>

              <div className="flex items-center gap-2 mt-2">
                <div className="flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < Math.floor(product.rating)
                          ? "fill-warning text-warning"
                          : "text-border"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">
                  {product.rating} ({product.reviews} reviews)
                </span>
              </div>

              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-3xl font-bold">${product.price}</span>
                {product.oldPrice && (
                  <span className="text-muted-foreground line-through">
                    ${product.oldPrice}
                  </span>
                )}
              </div>

              <p className="mt-4 text-muted-foreground">{product.description}</p>

              {/* Stock status */}
              <div className="mt-4">
                {isOutOfStock ? (
                  <span className="text-destructive font-medium">Out of stock</span>
                ) : (
                  <span className="text-success font-medium">In stock</span>
                )}
              </div>

              {/* Quantity and Add to Cart */}
              {!isOutOfStock && (
                <div className="mt-4 flex flex-wrap items-center gap-4">
                  <QuantityInput
                    value={quantity}
                    min={1}
                    max={maxQuantity}
                    onChange={setQuantity}
                  />
                  <button
                    onClick={handleAddToCart}
                    className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                  >
                    Add to Cart
                  </button>
                </div>
              )}

              {/* Features icons */}
              <div className="mt-6 grid grid-cols-2 gap-3 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Truck className="h-4 w-4" /> Free Shipping
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4" /> 2-Year Warranty
                </div>
                <div className="flex items-center gap-2">
                  <RotateCcw className="h-4 w-4" /> 30-Day Returns
                </div>
                <div className="flex items-center gap-2">
                  <Package className="h-4 w-4" /> Ships in 2–3 Days
                </div>
              </div>

              {/* Action buttons */}
              <div className="mt-6 flex gap-3">
                <button className="flex items-center gap-2 border border-border px-4 py-2 rounded-lg hover:bg-muted transition-colors">
                  <Heart className="h-4 w-4" /> Save
                </button>
                <button className="flex items-center gap-2 border border-border px-4 py-2 rounded-lg hover:bg-muted transition-colors">
                  <Share2 className="h-4 w-4" /> Share
                </button>
              </div>

              {/* Tabs */}
              <div className="mt-8">
                <div className="flex gap-4 border-b border-border">
                  <button
                    onClick={() => setActiveTab("specs")}
                    className={`pb-2 px-1 font-medium ${
                      activeTab === "specs"
                        ? "text-primary border-b-2 border-primary"
                        : "text-muted-foreground"
                    }`}
                  >
                    Specifications
                  </button>
                  <button
                    onClick={() => setActiveTab("highlights")}
                    className={`pb-2 px-1 font-medium ${
                      activeTab === "highlights"
                        ? "text-primary border-b-2 border-primary"
                        : "text-muted-foreground"
                    }`}
                  >
                    Highlights
                  </button>
                  <button
                    onClick={() => setActiveTab("shipping")}
                    className={`pb-2 px-1 font-medium ${
                      activeTab === "shipping"
                        ? "text-primary border-b-2 border-primary"
                        : "text-muted-foreground"
                    }`}
                  >
                    Shipping
                  </button>
                  <button
                    onClick={() => setActiveTab("reviews")}
                    className={`pb-2 px-1 font-medium ${
                      activeTab === "reviews"
                        ? "text-primary border-b-2 border-primary"
                        : "text-muted-foreground"
                    }`}
                  >
                    Reviews
                  </button>
                </div>

                <div className="mt-6">
                  {activeTab === "specs" && (
                    <div className="space-y-3">
                      {product.specs && product.specs.length > 0 ? (
                        product.specs.map((spec) => (
                          <div key={spec.label} className="flex border-b border-border pb-2">
                            <span className="w-1/3 font-medium">{spec.label}</span>
                            <span className="w-2/3 text-muted-foreground">{spec.value}</span>
                          </div>
                        ))
                      ) : (
                        <p className="text-muted-foreground">No specifications available.</p>
                      )}
                    </div>
                  )}

                  {activeTab === "highlights" && (
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                      {product.highlights && product.highlights.length > 0 ? (
                        product.highlights.map((h, i) => <li key={i}>{h}</li>)
                      ) : (
                        <li>No highlights available.</li>
                      )}
                    </ul>
                  )}

                  {activeTab === "shipping" && (
                    <div className="space-y-2 text-muted-foreground">
                      <p><strong>Free shipping</strong> on all orders over $100.</p>
                      <p>Standard delivery: 3–5 business days.</p>
                      <p>Express delivery: 1–2 business days (additional cost).</p>
                      <p>30-day hassle-free returns.</p>
                    </div>
                  )}

                  {activeTab === "reviews" && (
                    <div className="space-y-4">
                      {fakeReviews.map((review, i) => (
                        <div key={i} className="border-b border-border pb-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                                {review.name.charAt(0)}
                              </div>
                              <span className="font-medium">{review.name}</span>
                            </div>
                            <span className="text-sm text-muted-foreground">{review.date}</span>
                          </div>
                          <div className="flex mt-1">
                            {Array.from({ length: 5 }).map((_, j) => (
                              <Star
                                key={j}
                                className={`h-3 w-3 ${
                                  j < review.rating
                                    ? "fill-warning text-warning"
                                    : "text-border"
                                }`}
                              />
                            ))}
                          </div>
                          <p className="mt-2 text-muted-foreground">{review.text}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div className="mt-20">
              <h2 className="text-2xl font-bold mb-6">You might also like</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}