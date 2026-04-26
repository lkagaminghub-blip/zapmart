import { cn } from "@/lib/utils";
import { ShoppingCart } from "lucide-react";
import type { MouseEvent } from "react";
import { useCart } from "../../hooks/useCart";
import type { Product } from "../../types";
import { Badge } from "./AppBadge";
import { QuantitySelector } from "./QuantitySelector";

interface ProductCardProps {
  product: Product;
  onClick?: () => void;
  className?: string;
  compact?: boolean;
}

export function ProductCard({
  product,
  onClick,
  className,
  compact,
}: ProductCardProps) {
  const { items, addItem, updateQuantity } = useCart();
  const cartItem = items.find((i) => i.product.id === product.id);
  const qty = cartItem?.quantity ?? 0;

  const handleAdd = (e: MouseEvent) => {
    e.stopPropagation();
    addItem(product, 1);
  };
  const handleIncrease = () => updateQuantity(product.id, qty + 1);
  const handleDecrease = () => updateQuantity(product.id, qty - 1);

  return (
    <article
      className={cn(
        "bg-card rounded-2xl border border-border overflow-hidden cursor-pointer transition-all duration-200 hover:shadow-md hover:border-primary/20 active:scale-[0.98] relative group",
        className,
      )}
      data-ocid={`product.${product.id}.card`}
    >
      {product.discountPercent && (
        <div className="absolute top-2 left-2 z-10">
          <Badge variant="hot-pink">{product.discountPercent}% OFF</Badge>
        </div>
      )}
      <button
        type="button"
        className={cn(
          "relative overflow-hidden bg-muted w-full block focus:outline-none",
          compact ? "h-28" : "h-36",
        )}
        onClick={onClick}
        aria-label={`View ${product.name} details`}
      >
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
      </button>

      <div className="p-2.5">
        <button
          type="button"
          className={cn(
            "font-semibold text-foreground leading-tight line-clamp-2 text-left w-full bg-transparent border-0 p-0 cursor-pointer",
            compact ? "text-xs" : "text-sm",
          )}
          onClick={onClick}
        >
          {product.name}
        </button>
        <p className="text-xs text-muted-foreground mt-0.5">{product.unit}</p>

        <div className="flex items-center justify-between mt-2">
          <div>
            <span
              className={cn(
                "font-bold text-foreground",
                compact ? "text-sm" : "text-base",
              )}
            >
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-muted-foreground line-through ml-1">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          {qty === 0 ? (
            <button
              type="button"
              className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground transition-all hover:scale-110 active:scale-95"
              onClick={handleAdd}
              aria-label={`Add ${product.name} to cart`}
              data-ocid={`product.${product.id}.add_button`}
            >
              <ShoppingCart className="w-4 h-4" />
            </button>
          ) : (
            <QuantitySelector
              quantity={qty}
              onIncrease={handleIncrease}
              onDecrease={handleDecrease}
              size="sm"
            />
          )}
        </div>
      </div>
    </article>
  );
}
