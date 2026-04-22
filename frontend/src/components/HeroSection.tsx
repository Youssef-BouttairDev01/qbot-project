import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getProducts, type Product } from "@/lib/products";
import heroRobot from "@/assets/hero-robot.png";
import { ArrowRight, Play, Star, Loader2, X } from "lucide-react";
import { Link } from "react-router-dom";

// Modal component for video
function VideoModal({ isOpen, onClose, videoId }: { isOpen: boolean; onClose: () => void; videoId: string }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm transition-opacity">
      <div className="relative w-full max-w-4xl bg-card rounded-xl shadow-xl overflow-hidden">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-10 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
          aria-label="Close video"
        >
          <X className="h-5 w-5" />
        </button>
        <div className="aspect-video">
          <iframe
            width="100%"
            height="100%"
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  );
}

export function HeroSection() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const videoId = "pSgeQBtDIgY";

  // Fetch all products and find the first featured one
  const { data: products = [], isLoading } = useQuery({
    queryKey: ["featured-product"],
    queryFn: () => getProducts(),
  });

  const featuredProduct = products.find((p) => p.featured === true);

  return (
    <section className="relative min-h-[80vh] lg:min-h-[90vh] flex items-center gradient-hero overflow-hidden">
      <div className="absolute top-20 right-10 w-48 sm:w-72 h-48 sm:h-72 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-64 sm:w-96 h-64 sm:h-96 bg-primary/3 rounded-full blur-3xl" />

      <div className="container px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center py-20 sm:py-24 lg:py-0">
        <div className="space-y-6 sm:space-y-8 z-10">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary rounded-full px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-medium">
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            New: QBOT Titan Now Shipping
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground leading-[1.1] tracking-tight">
            Build the Future with{" "}
            <span className="text-primary">Modular Robotics</span>
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground max-w-lg leading-relaxed">
            Professional-grade robotics kits for educators, institutions, and builders.
            From block coding to ROS2 — designed for every skill level.
          </p>
          <div className="flex flex-col xs:flex-row flex-wrap gap-3 sm:gap-4">
            <Link
              to="/products"
              className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground font-semibold px-5 sm:px-6 py-3 sm:py-3.5 rounded-xl hover:bg-primary/90 transition-colors shadow-soft text-sm"
            >
              Explore Products
              <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              onClick={() => setIsVideoOpen(true)}
              className="inline-flex items-center justify-center gap-2 bg-card text-foreground font-semibold px-5 sm:px-6 py-3 sm:py-3.5 rounded-xl border border-border hover:bg-muted transition-colors text-sm shadow-card"
            >
              <Play className="h-4 w-4" />
              Watch Demo
            </button>
          </div>
          <div className="flex items-center gap-4 sm:gap-6 pt-4 sm:pt-6 mt-2">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="h-7 w-7 sm:h-8 sm:w-8 rounded-full bg-muted border-2 border-card flex items-center justify-center text-[10px] font-bold text-muted-foreground"
                >
                  {String.fromCharCode(64 + i)}
                </div>
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star
                    key={i}
                    className="h-3 sm:h-3.5 w-3 sm:w-3.5 fill-warning text-warning"
                  />
                ))}
              </div>
              <p className="text-[10px] sm:text-xs text-muted-foreground mt-0.5">
                Loved by 5,200+ educators
              </p>
            </div>
          </div>
        </div>

        <div className="relative mt-4 lg:mt-0">
          <div className="relative bg-gradient-to-br from-primary/5 to-primary/10 rounded-2xl sm:rounded-3xl p-4 sm:p-8 overflow-hidden">
            {/* Product Image - dynamic or fallback */}
            <img
              src={featuredProduct?.image || heroRobot}
              alt={featuredProduct?.name || "QBOT modular robotics kit"}
              className="w-full max-w-sm sm:max-w-lg mx-auto animate-fade-in-up relative z-10 object-contain"
            />
            <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 bg-card/95 backdrop-blur-sm rounded-xl sm:rounded-2xl p-3 sm:p-4 shadow-soft z-20 border border-border">
              {isLoading ? (
                <div className="flex items-center justify-center py-2">
                  <Loader2 className="h-5 w-5 animate-spin text-primary" />
                </div>
              ) : featuredProduct ? (
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <span className="text-[10px] sm:text-xs text-muted-foreground font-medium">
                      Featured Product
                    </span>
                    <h3 className="text-xs sm:text-sm font-bold text-foreground font-heading truncate">
                      {featuredProduct.name} — ${featuredProduct.price}
                    </h3>
                  </div>
                  <Link
                    to={`/product/${featuredProduct.id}`}
                    className="bg-primary text-primary-foreground text-[10px] sm:text-xs font-semibold px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg hover:bg-primary/90 transition-colors whitespace-nowrap flex-shrink-0"
                  >
                    View Details
                  </Link>
                </div>
              ) : (
                <div className="text-center text-xs text-muted-foreground">
                  No featured product available
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <VideoModal
        isOpen={isVideoOpen}
        onClose={() => setIsVideoOpen(false)}
        videoId={videoId}
      />
    </section>
  );
}