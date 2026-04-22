import { X, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart-store";
import { useNavigate } from "react-router-dom";
import { CartItemCard } from "./CartItemCard";
import { toast } from "sonner"; // ✅ added missing import

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { items, total, tax, grandTotal, updateQuantity, removeFromCart } = useCart();
  const navigate = useNavigate();

  const handleUpdateQuantity = (id: string, newQty: number) => {
    const result = updateQuantity(id, newQty);
    if (!result.success) {
      toast.error(result.message);
    }
  };

  const handleCheckout = () => {
    onClose();
    navigate("/checkout");
  };

  return (
    <>
      {open && (
        <div className="fixed inset-0 z-50 bg-foreground/20 backdrop-blur-sm" onClick={onClose} />
      )}
      <div
        className={`fixed top-0 right-0 z-50 h-full w-full sm:max-w-md border-l border-border bg-card shadow-xl transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border px-6 py-4">
            <h2 className="font-heading text-base font-bold tracking-tight text-foreground">
              Cart ({items.length} {items.length === 1 ? "item" : "items"})
            </h2>
            <button
              onClick={onClose}
              className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
              aria-label="Close cart"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto px-6 py-6">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center space-y-4 py-12">
                <div className="h-16 w-16 rounded-2xl bg-muted flex items-center justify-center">
                  <ShoppingBag className="h-8 w-8 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">Your cart is empty</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Browse our products and add items to get started.
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="text-sm font-medium text-primary hover:text-primary/80 transition-colors"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <CartItemCard
                    key={item.id}
                    item={item}
                    onUpdateQuantity={handleUpdateQuantity}
                    onRemove={removeFromCart}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Footer with totals */}
          {items.length > 0 && (
            <div className="border-t border-border px-6 py-6 space-y-4">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>${total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Tax (8%)</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                {total >= 500 && (
                  <div className="flex justify-between text-success text-xs font-medium">
                    <span>Shipping</span>
                    <span>Free</span>
                  </div>
                )}
                <div className="flex justify-between font-bold text-foreground pt-2 border-t border-border text-base">
                  <span>Total</span>
                  <span>${grandTotal.toFixed(2)}</span>
                </div>
              </div>
              <button
                onClick={handleCheckout}
                className="w-full bg-primary text-primary-foreground font-semibold py-3.5 rounded-xl hover:bg-primary/90 transition-colors text-sm"
              >
                Checkout — ${grandTotal.toFixed(2)}
              </button>
              {total < 500 && (
                <p className="text-[11px] text-muted-foreground text-center">
                  Add ${(500 - total).toLocaleString()} more for free shipping
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}