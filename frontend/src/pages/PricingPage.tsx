import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Check } from "lucide-react";
import { Link } from "react-router-dom";

const plans = [
  {
    name: "Starter",
    price: 149,
    description: "Perfect for individual builders and beginners",
    features: ["1 QBOT Scout Kit", "Block-based programming", "Free companion app", "Community support", "30-day returns"],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Education",
    price: 499,
    period: "/classroom",
    description: "For schools and educational institutions",
    features: ["5 QBOT Builder Kits", "Teacher dashboard", "127 curriculum modules", "Priority support", "Teacher training included", "Bulk pricing available"],
    cta: "Contact Sales",
    popular: true,
  },
  {
    name: "Research",
    price: 1299,
    period: "/lab",
    description: "For universities and research labs",
    features: ["2 QBOT Pro + 1 Titan", "Full ROS2 integration", "API access & SDK", "Dedicated support", "Custom firmware", "Research partnership"],
    cta: "Contact Sales",
    popular: false,
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-20 sm:pt-24 pb-16 sm:pb-20">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <span className="text-sm font-semibold text-primary">Pricing</span>
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground mt-2">
              Simple, Transparent Pricing
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground mt-4 max-w-lg mx-auto">
              Choose the plan that fits your needs. All plans include free shipping and a 2-year warranty.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto items-start">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative bg-card rounded-2xl border p-6 sm:p-8 transition-all ${
                  plan.popular ? "border-primary shadow-soft md:scale-105" : "border-border shadow-card"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-primary text-primary-foreground text-xs font-bold px-4 py-1 rounded-full">Most Popular</span>
                  </div>
                )}
                <h3 className="font-heading text-lg sm:text-xl font-bold text-foreground">{plan.name}</h3>
                <p className="text-sm text-muted-foreground mt-1">{plan.description}</p>
                <div className="mt-5 sm:mt-6 mb-5 sm:mb-6">
                  <span className="text-3xl sm:text-4xl font-extrabold text-foreground font-heading">${plan.price}</span>
                  <span className="text-muted-foreground text-sm">{plan.period || ""}</span>
                </div>
                <ul className="space-y-3 mb-6 sm:mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-foreground">{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to={plan.popular ? "/contact" : "/products"}
                  className={`block text-center font-semibold py-3 rounded-xl text-sm transition-colors ${
                    plan.popular
                      ? "bg-primary text-primary-foreground hover:bg-primary/90"
                      : "bg-muted text-foreground hover:bg-muted/80"
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center mt-10 sm:mt-12">
            <p className="text-muted-foreground text-sm sm:text-base">
              Need a custom plan?{" "}
              <Link to="/contact" className="text-primary font-semibold hover:text-primary/80">Contact our sales team</Link>
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
