import { formatUSD } from "@/lib/products";
import { useCart } from "./cart-context";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Minus, Plus, Trash2 } from "lucide-react";

export function CartItemRow({ item }: { item: { product: any; quantity: number } }) {
  const { updateQuantity, removeItem } = useCart();

  return (
    <div className="grid gap-4 p-4">
      <div className="grid gap-2 sm:grid-cols-[1fr_auto]">
        <div>
          <h3 className="font-medium text-slate-900">{item.product.name}</h3>
          <p className="text-sm text-slate-600">{formatUSD(item.product.price)}</p>
          <Badge variant="secondary" className="mt-1">
            {item.product.category}
          </Badge>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="flex items-center rounded-lg border border-slate-200">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 rounded-none"
              onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
              disabled={item.quantity <= 1}
            >
              <Minus className="h-4 w-4" />
            </Button>
            <span className="w-12 text-center text-sm font-medium">
              {item.quantity}
            </span>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 rounded-none"
              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-slate-500 hover:text-red-600"
            onClick={() => removeItem(item.product.id)}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>
      
      <div className="flex justify-between text-sm">
        <span className="text-slate-600">Subtotal:</span>
        <span className="font-medium text-slate-900">
          {formatUSD(item.product.price * item.quantity)}
        </span>
      </div>
    </div>
  );
}