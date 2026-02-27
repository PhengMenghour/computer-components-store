import { Plus } from "lucide-react";
import { useCart } from "./cart-context";
import { Button } from "@/components/ui/button";
import { Product } from "@/lib/products";

interface AddToCartButtonProps {
  product: Product;
}

export function AddToCartButton({ product }: AddToCartButtonProps) {
  const { addItem } = useCart();

  const handleAddToCart = () => {
    addItem(product);
  };

  return (
    <Button
      onClick={handleAddToCart}
      className="w-full"
      disabled={product.stock === 0}
    >
      <Plus className="mr-2 h-4 w-4" />
      Add to Cart
    </Button>
  );
}