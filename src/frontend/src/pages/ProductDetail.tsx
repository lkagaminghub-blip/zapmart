import { useNavigate, useParams } from "@tanstack/react-router";
import { ArrowLeft, ShoppingCart, Star } from "lucide-react";
import { useState } from "react";
import { Badge } from "../components/ui/AppBadge";
import { Button } from "../components/ui/AppButton";
import { ProductCard } from "../components/ui/ProductCard";
import { QuantitySelector } from "../components/ui/QuantitySelector";
import { getProductById, getProductsByCategory } from "../data/products";
import { useCart } from "../hooks/useCart";
import type { Product } from "../types";

export default function ProductDetail() {
  const { id } = useParams({ from: "/product/$id" });
  const navigate = useNavigate();
  const { items, addItem, updateQuantity } = useCart();
  const product = getProductById(id);

  const cartItem = product
    ? items.find((i) => i.product.id === product.id)
    : undefined;
  const cartQty = cartItem?.quantity ?? 0;
  const [localQty, setLocalQty] = useState<number>(cartQty > 0 ? cartQty : 1);

  function handleBack() {
    if (window.history.length > 1) {
      navigate({ to: -1 as never });
    } else {
      navigate({ to: "/search" });
    }
  }

  function handleIncrease() {
    setLocalQty((q) => Math.min(q + 1, 99));
  }

  function handleDecrease() {
    setLocalQty((q) => Math.max(q - 1, 1));
  }

  function handleAddOrUpdate() {
    if (!product) return;
    if (cartQty === 0) {
      addItem(product, localQty);
    } else {
      updateQuantity(product.id, localQty);
    }
  }

  if (!product) {
    return (
      <div
        className="min-h-screen bg-background flex flex-col items-center justify-center gap-6 px-6"
        data-ocid="product_detail.error_state"
      >
        <div className="text-7xl">🫙</div>
        <div className="text-center">
          <h2 className="text-xl font-bold text-foreground mb-2">
            Product not found
          </h2>
          <p className="text-sm text-muted-foreground">
            We couldn't find this product. It may have been removed or the link
            is incorrect.
          </p>
        </div>
        <Button
          variant="primary"
          size="lg"
          onClick={handleBack}
          data-ocid="product_detail.back_button"
        >
          <ArrowLeft className="w-4 h-4" />
          Go Back
        </Button>
      </div>
    );
  }

  const savings = product.originalPrice
    ? (product.originalPrice - product.price).toFixed(2)
    : null;

  const ctaLabel = cartQty === 0 ? "Add to Cart" : `Update Cart (${localQty})`;

  const related = getProductsByCategory(product.categorySlug)
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  const goToProduct = (p: Product) =>
    navigate({ to: "/product/$id", params: { id: p.id } });

  return (
    <div
      className="min-h-screen bg-background pb-24"
      data-ocid="product_detail.page"
    >
      {/* Sticky header */}
      <div className="sticky top-0 z-20 bg-card border-b border-border px-4 h-14 flex items-center gap-3 shadow-sm">
        <button
          type="button"
          onClick={handleBack}
          aria-label="Go back"
          className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-muted transition-colors flex-shrink-0"
          data-ocid="product_detail.back_button"
        >
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
        <h1 className="font-semibold text-foreground truncate text-base flex-1 min-w-0">
          {product.name}
        </h1>
        {cartQty > 0 && (
          <span
            className="text-xs font-bold bg-primary text-primary-foreground rounded-full px-2.5 py-1 flex-shrink-0"
            data-ocid="product_detail.cart_count"
          >
            {cartQty} in cart
          </span>
        )}
      </div>

      {/* Hero image */}
      <div
        className="relative w-full bg-muted/30 overflow-hidden"
        style={{ aspectRatio: "1 / 1", maxHeight: "360px" }}
      >
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-8xl opacity-20">🛒</span>
          </div>
        )}

        {/* Discount badge */}
        {product.discountPercent && product.discountPercent > 0 && (
          <div
            className="absolute top-3 left-3"
            data-ocid="product_detail.discount_badge"
          >
            <Badge
              variant="hot-pink"
              className="text-sm font-extrabold px-3 py-1.5 rounded-full shadow-lg"
            >
              -{product.discountPercent}% OFF
            </Badge>
          </div>
        )}
      </div>

      {/* Product info */}
      <div className="px-4 pt-5 space-y-4">
        {/* Name + unit */}
        <div>
          <h2
            className="text-xl font-bold text-foreground leading-tight"
            data-ocid="product_detail.name"
          >
            {product.name}
          </h2>
          <p className="text-sm text-muted-foreground mt-0.5 font-medium">
            {product.category} · {product.unit}
          </p>
        </div>

        {/* Pricing */}
        <div
          className="flex items-baseline gap-3 flex-wrap"
          data-ocid="product_detail.price"
        >
          <span className="text-2xl font-extrabold text-primary">
            ${product.price.toFixed(2)}
          </span>
          {product.originalPrice && (
            <span className="text-base text-muted-foreground line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
          {savings && (
            <span className="text-sm font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full">
              Save ${savings}
            </span>
          )}
        </div>

        {/* Rating */}
        {product.rating && (
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`w-4 h-4 ${star <= Math.round(product.rating!) ? "text-primary fill-primary" : "text-muted-foreground"}`}
                />
              ))}
            </div>
            <span className="text-sm font-semibold text-foreground">
              {product.rating}
            </span>
            {product.reviewCount && (
              <span className="text-sm text-muted-foreground">
                ({product.reviewCount.toLocaleString()} reviews)
              </span>
            )}
          </div>
        )}

        {/* Stock indicator */}
        <div
          className="flex items-center gap-2"
          data-ocid="product_detail.stock_status"
        >
          <span
            className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${product.inStock ? "bg-primary" : "bg-destructive"}`}
          />
          <span
            className={`text-sm font-medium ${product.inStock ? "text-primary" : "text-destructive"}`}
          >
            {product.inStock ? "In Stock" : "Out of Stock"}
          </span>
          {product.inStock && (
            <span className="text-xs text-muted-foreground">
              · Delivered in 10–30 min
            </span>
          )}
        </div>

        {/* Divider */}
        <div className="border-t border-border" />

        {/* Description */}
        <div>
          <h3 className="text-sm font-bold text-foreground mb-1.5">
            About this product
          </h3>
          <p
            className="text-sm text-muted-foreground leading-relaxed"
            data-ocid="product_detail.description"
          >
            {product.description}
          </p>
        </div>

        {/* Divider */}
        <div className="border-t border-border" />

        {/* Quantity selector row */}
        <div
          className="flex items-center justify-between py-1"
          data-ocid="product_detail.qty_row"
        >
          <div>
            <p className="text-sm font-bold text-foreground">Quantity</p>
            {cartQty > 0 && (
              <p className="text-xs text-muted-foreground mt-0.5">
                {cartQty} currently in cart
              </p>
            )}
          </div>
          <QuantitySelector
            quantity={localQty}
            onIncrease={handleIncrease}
            onDecrease={handleDecrease}
            min={1}
            max={99}
            size="md"
          />
        </div>

        {/* Add to Cart button — desktop */}
        <div
          className="hidden sm:block pb-4"
          data-ocid="product_detail.add_to_cart_button"
        >
          <Button
            variant="primary"
            size="lg"
            fullWidth
            disabled={!product.inStock}
            onClick={handleAddOrUpdate}
          >
            <ShoppingCart className="w-5 h-5" />
            {ctaLabel}
          </Button>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <section
            className="pt-2 pb-4"
            data-ocid="product_detail.related_section"
          >
            <h2 className="text-lg font-bold text-foreground mb-3">
              More from {product.category}
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {related.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  onClick={() => goToProduct(p)}
                />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Sticky bottom bar — mobile only */}
      <div
        className="sm:hidden fixed bottom-0 left-0 right-0 z-30 bg-background border-t border-border px-4 py-3 shadow-[0_-4px_24px_rgba(0,0,0,0.10)]"
        data-ocid="product_detail.sticky_bar"
      >
        <Button
          variant="primary"
          size="lg"
          fullWidth
          disabled={!product.inStock}
          onClick={handleAddOrUpdate}
          data-ocid="product_detail.sticky_add_button"
        >
          <ShoppingCart className="w-5 h-5" />
          {ctaLabel}
        </Button>
      </div>
    </div>
  );
}
