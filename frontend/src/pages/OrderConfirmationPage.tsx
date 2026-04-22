import { useParams, Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CheckCircle } from "lucide-react";

export default function OrderConfirmationPage() {
  const { id } = useParams();

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="container py-20 text-center">
        <div className="max-w-md mx-auto">
          <CheckCircle className="h-16 w-16 text-success mx-auto mb-4" />
          <h1 className="text-2xl font-bold mb-2">Order Confirmed!</h1>
          <p className="text-muted-foreground mb-6">
            Your order #{id} has been placed successfully. We'll send you an email with tracking information.
          </p>
          <div className="space-x-4">
            <button
              onClick={() => window.location.href = "/dashboard"}
              className="bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:bg-primary/90"
            >
              View Orders
            </button>
            <button
              onClick={() => window.location.href = "/products"}
              className="border border-border px-6 py-2 rounded-lg hover:bg-muted"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}