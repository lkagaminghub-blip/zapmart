import { cn } from "@/lib/utils";
import type { Category } from "../../types";

interface CategoryTileProps {
  category: Category;
  onClick?: () => void;
  active?: boolean;
  className?: string;
}

export function CategoryTile({
  category,
  onClick,
  active,
  className,
}: CategoryTileProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex flex-col items-center gap-1.5 p-3 rounded-2xl border transition-all duration-200 min-w-[76px] active:scale-95",
        active
          ? "bg-primary/10 border-primary text-primary"
          : "bg-card border-border text-foreground hover:border-primary/40 hover:bg-primary/5",
        className,
      )}
      data-ocid={`category.${category.slug}.button`}
    >
      <span className="text-2xl leading-none">{category.emoji}</span>
      <span className="text-xs font-semibold truncate w-full text-center">
        {category.name}
      </span>
    </button>
  );
}
