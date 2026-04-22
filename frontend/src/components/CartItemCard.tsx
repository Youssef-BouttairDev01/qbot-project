import { Minus, Plus, Trash2 } from "lucide-react";
import { CartItem } from "@/lib/cart-store";

interface CartItemCardProps {
  item: CartItem;
  stock?: number; // optional, defaults to 99 if not provided
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemove: (id: string) => void;
}

export function CartItemCard({ item, stock = 99, onUpdateQuantity, onRemove }: CartItemCardProps) {
  const maxQuantity = stock > 0 ? stock : 99;

  return (
    <div className="flex gap-4 py-3 border-b border-border">
      <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-md" />
      <div className="flex-1">
        <h4 className="font-medium">{item.name}</h4>
        <p className="text-sm text-muted-foreground">${item.price}</p>
        <div className="flex items-center gap-2 mt-2">
          <button
            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
            disabled={item.quantity <= 1}
            className="p-1 rounded border disabled:opacity-50"
          >
            <Minus className="h-3 w-3" />
          </button>
          <span className="text-sm">{item.quantity}</span>
          <button
            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
            disabled={item.quantity >= maxQuantity}
            className="p-1 rounded border disabled:opacity-50"
          >
            <Plus className="h-3 w-3" />
          </button>
          <button onClick={() => onRemove(item.id)} className="ml-2 text-destructive">
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
      <div className="text-right">
        <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
      </div>
    </div>
  );
}