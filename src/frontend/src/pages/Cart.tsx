import { useNavigate } from "@tanstack/react-router";
import { ShoppingCart, Tag, Trash2 } from "lucide-react";
import { Layout } from "../components/Layout";
import { Button } from "../components/ui/AppButton";
import { QuantitySelector } from "../components/ui/QuantitySelector";
import { useCart } from "../hooks/useCart";

function formatCurrency(amount: number): string {
  return `$${amount.toFixed(2)}`;
}

export default function Cart() {
  const navigate = useNavigate();
  const { items, removeItem, updateQuantity, totalItems, totalPrice } =
    useCart();

  // Compute savings from discounts
  const totalSavings = items.reduce((sum, item) => {
    if (
      item.product.originalPrice &&
      item.product.originalPrice > item.product.price
    ) {
      return (
        sum + (item.product.originalPrice - item.product.price) * item.quantity
      );
    }
    return sum;
  }, 0);

  const deliveryFee = 0.99;
  const tax = totalPrice * 0.05;
  const grandTotal = totalPrice + deliveryFee + tax;

  if (items.length === 0) {
    return (
      <Layout>
        <div
          className="flex flex-col items-center justify-center min-h-[70vh] gap-5 px-6 pb-40"
          data-ocid="cart.empty_state"
        >
          <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center">
            <ShoppingCart className="w-12 h-12 text-muted-foreground/40" />
          </div>
          <div className="text-center space-y-1.5">
            <h2 className="text-2xl font-bold text-foreground font-display">
              Your cart is empty
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Looks like you haven't added anything yet.
              <br />
              Browse fresh groceries and snacks!
            </p>
          </div>
          <Button
            variant="primary"
            size="lg"
            onClick={() => navigate({ to: "/search" })}
            data-ocid="cart.start_shopping.button"
            className="mt-2 rounded-2xl px-8"
          >
            Start Shopping
          </Button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="px-4 pt-4 pb-40" data-ocid="cart.page">
        {/* Header */}
        <h1 className="section-header mb-1">Your Cart</h1>
        <p className="text-sm text-muted-foreground mb-4">
          {totalItems} item{totalItems !== 1 ? "s" : ""}
        </p>

        {/* Cart Items */}
        <div className="flex flex-col gap-3" data-ocid="cart.list">
          {items.map((item, i) => {
            const lineTotal = item.product.price * item.quantity;
            const hasDiscount =
              item.product.originalPrice &&
              item.product.originalPrice > item.product.price;

            return (
              <div
                key={item.product.id}
                className="card-elevated p-3 flex gap-3 items-start"
                data-ocid={`cart.item.${i + 1}`}
              >
                {/* Product Image */}
                <div className="w-18 h-18 shrink-0 rounded-xl overflow-hidden bg-muted border border-border w-[72px] h-[72px]">
                  <img
                    src={item.product.imageUrl}
                    alt={item.product.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src =
                        "/assets/images/placeholder.svg";
                    }}
                  />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-foreground line-clamp-2 leading-snug pr-1">
                    {item.product.name}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {item.product.unit}
                  </p>
                  <div className="flex items-baseline gap-1.5 mt-1">
                    <span className="text-sm font-bold text-foreground">
                      {formatCurrency(item.product.price)}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      / {item.product.unit}
                    </span>
                    {hasDiscount && (
                      <span className="text-xs line-through text-muted-foreground/60">
                        {formatCurrency(item.product.originalPrice!)}
                      </span>
                    )}
                  </div>

                  {/* Quantity + Line total row */}
                  <div className="flex items-center justify-between mt-2">
                    <QuantitySelector
                      quantity={item.quantity}
                      onIncrease={() =>
                        updateQuantity(item.product.id, item.quantity + 1)
                      }
                      onDecrease={() =>
                        updateQuantity(item.product.id, item.quantity - 1)
                      }
                      min={0}
                      size="sm"
                    />
                    <span className="text-sm font-bold text-foreground">
                      {formatCurrency(lineTotal)}
                    </span>
                  </div>
                </div>

                {/* Delete */}
                <button
                  type="button"
                  className="shrink-0 p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors mt-0.5"
                  onClick={() => removeItem(item.product.id)}
                  aria-label={`Remove ${item.product.name} from cart`}
                  data-ocid={`cart.delete_button.${i + 1}`}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Savings Badge */}
        {totalSavings > 0 && (
          <div
            className="mt-4 flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-2xl px-4 py-3"
            data-ocid="cart.savings.section"
          >
            <Tag className="w-4 h-4 text-primary shrink-0" />
            <span className="text-sm font-semibold text-primary">
              You save {formatCurrency(totalSavings)} on this order 🎉
            </span>
          </div>
        )}

        {/* Order Summary */}
        <div
          className="card-elevated p-4 mt-4"
          data-ocid="cart.summary.section"
        >
          <h3 className="font-bold text-foreground mb-3 font-display">
            Order Summary
          </h3>
          <div className="flex flex-col gap-2.5 text-sm">
            {/* Subtotal */}
            <div className="flex justify-between text-foreground">
              <span className="text-muted-foreground">
                Subtotal ({totalItems} item{totalItems !== 1 ? "s" : ""})
              </span>
              <span className="font-medium">{formatCurrency(totalPrice)}</span>
            </div>

            {/* Delivery Fee */}
            <div className="flex justify-between text-foreground">
              <span className="text-muted-foreground">Delivery Fee</span>
              <span className="font-medium">{formatCurrency(deliveryFee)}</span>
            </div>

            {/* Savings */}
            {totalSavings > 0 && (
              <div className="flex justify-between">
                <span className="text-primary">Savings</span>
                <span className="font-medium text-primary">
                  −{formatCurrency(totalSavings)}
                </span>
              </div>
            )}

            {/* Tax */}
            <div className="flex justify-between text-foreground">
              <span className="text-muted-foreground">Tax (5%)</span>
              <span className="font-medium">{formatCurrency(tax)}</span>
            </div>

            {/* Divider + Total */}
            <div className="border-t border-border pt-2.5 mt-0.5 flex justify-between items-center">
              <span className="font-bold text-foreground text-base">Total</span>
              <span className="font-bold text-foreground text-lg">
                {formatCurrency(grandTotal)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Checkout Button */}
      <div
        className="fixed bottom-16 left-0 right-0 z-30 px-4 pb-3 pt-2 bg-gradient-to-t from-background via-background/95 to-transparent"
        data-ocid="cart.checkout.section"
      >
        <Button
          variant="primary"
          size="lg"
          fullWidth
          disabled={items.length === 0}
          onClick={() => navigate({ to: "/checkout" })}
          data-ocid="cart.checkout.primary_button"
          className="rounded-2xl py-4 text-base shadow-lg shadow-primary/30"
        >
          Proceed to Checkout • {formatCurrency(grandTotal)}
        </Button>
      </div>
    </Layout>
  );
}
