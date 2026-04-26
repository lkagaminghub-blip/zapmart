import { cn } from "@/lib/utils";
import { Minus, Plus } from "lucide-react";

interface QuantitySelectorProps {
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
  min?: number;
  max?: number;
  size?: "sm" | "md";
  className?: string;
}

export function QuantitySelector({
  quantity,
  onIncrease,
  onDecrease,
  min = 0,
  max = 99,
  size = "md",
  className,
}: QuantitySelectorProps) {
  const btnClass = cn(
    "flex items-center justify-center rounded-full border border-primary text-primary transition-colors hover:bg-primary hover:text-primary-foreground active:scale-95",
    size === "sm" ? "w-6 h-6" : "w-8 h-8",
  );
  const numClass = cn(
    "font-bold text-foreground select-none",
    size === "sm" ? "text-sm w-6 text-center" : "text-base w-8 text-center",
  );

  return (
    <div className={cn("flex items-center gap-1", className)}>
      <button
        type="button"
        className={btnClass}
        onClick={(e) => {
          e.stopPropagation();
          e.preventDefault();
          onDecrease();
        }}
        disabled={quantity <= min}
        aria-label="Decrease quantity"
        data-ocid="qty.decrease_button"
      >
        <Minus className={size === "sm" ? "w-3 h-3" : "w-4 h-4"} />
      </button>
      <span className={numClass}>{quantity}</span>
      <button
        type="button"
        className={btnClass}
        onClick={(e) => {
          e.stopPropagation();
          e.preventDefault();
          onIncrease();
        }}
        disabled={quantity >= max}
        aria-label="Increase quantity"
        data-ocid="qty.increase_button"
      >
        <Plus className={size === "sm" ? "w-3 h-3" : "w-4 h-4"} />
      </button>
    </div>
  );
}
