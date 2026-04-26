import { useNavigate, useParams } from "@tanstack/react-router";
import {
  CheckCircle2,
  Clock,
  Copy,
  MapPin,
  Package,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Layout } from "../components/Layout";
import { useOrders } from "../hooks/useOrders";
import type { OrderStatus } from "../types";

type StepDef = {
  key: OrderStatus;
  label: string;
  icon: typeof CheckCircle2;
};

const STEPS: StepDef[] = [
  { key: "confirmed", label: "Confirmed", icon: CheckCircle2 },
  { key: "packing", label: "Preparing", icon: Package },
  { key: "out_for_delivery", label: "On the Way", icon: Truck },
  { key: "delivered", label: "Delivered", icon: ShoppingBag },
];

const STATUS_ORDER: OrderStatus[] = [
  "placed",
  "confirmed",
  "packing",
  "out_for_delivery",
  "delivered",
];

function getStepIndex(status: OrderStatus): number {
  // Map placed → 0 (same as confirmed for display), then confirmed=0, packing=1, out=2, delivered=3
  if (status === "placed") return 0;
  const map: Partial<Record<OrderStatus, number>> = {
    confirmed: 0,
    packing: 1,
    out_for_delivery: 2,
    delivered: 3,
  };
  return map[status] ?? 0;
}

export default function OrderTracking() {
  const { id } = useParams({ from: "/order/$id" });
  const navigate = useNavigate();
  const { getOrderById } = useOrders();
  const order = getOrderById(id);
  const [copied, setCopied] = useState(false);

  if (!order) {
    return (
      <Layout>
        <div
          className="flex flex-col items-center justify-center min-h-[60vh] gap-4 px-4"
          data-ocid="order_tracking.not_found.error_state"
        >
          <span className="text-6xl">📦</span>
          <h2 className="text-xl font-bold text-foreground">Order not found</h2>
          <p className="text-sm text-muted-foreground text-center">
            We couldn't find this order in your history.
          </p>
          <button
            type="button"
            className="cta-primary mt-2"
            onClick={() => navigate({ to: "/orders" })}
            data-ocid="order_tracking.back_to_orders.button"
          >
            ← Back to Orders
          </button>
        </div>
      </Layout>
    );
  }

  const currentStep = getStepIndex(order.status);
  const isDelivered = order.status === "delivered";
  const isCancelled = order.status === "cancelled";
  const showCountdown =
    !isDelivered &&
    !isCancelled &&
    STATUS_ORDER.indexOf(order.status) < STATUS_ORDER.indexOf("delivered");

  const subtotal = order.items.reduce(
    (sum, item) => sum + item.priceAtOrder * item.quantity,
    0,
  );
  const total = order.totalPrice;
  const deliveryAndTax = Math.max(0, total - subtotal);

  function handleCopyId() {
    navigator.clipboard.writeText(order!.id).then(() => {
      setCopied(true);
      toast.success("Order ID copied!");
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <Layout>
      <div className="px-4 pt-4 pb-8" data-ocid="order_tracking.page">
        {/* Hero status banner */}
        <div className="bg-primary/8 border border-primary/20 rounded-2xl p-5 mb-4 text-center">
          <div className="w-14 h-14 bg-primary/15 rounded-full flex items-center justify-center mx-auto mb-3">
            {isDelivered ? (
              <CheckCircle2 className="w-7 h-7 text-primary" />
            ) : (
              <Truck className="w-7 h-7 text-primary" />
            )}
          </div>
          <h1 className="font-bold text-foreground text-lg mb-1">
            {isDelivered ? "Order Delivered!" : "Order in Progress"}
          </h1>

          {/* Copyable order ID */}
          <button
            type="button"
            onClick={handleCopyId}
            className="inline-flex items-center gap-1.5 bg-muted rounded-lg px-3 py-1.5 mt-1 mb-3 hover:bg-muted/80 transition-colors group"
            aria-label="Copy order ID"
            data-ocid="order_tracking.copy_id.button"
          >
            <span className="font-mono text-sm font-semibold text-foreground">
              Order #{order.id.slice(0, 8).toUpperCase()}
            </span>
            <Copy
              className={`w-3.5 h-3.5 ${copied ? "text-primary" : "text-muted-foreground group-hover:text-foreground"} transition-colors`}
            />
          </button>

          {/* ETA */}
          <div className="flex items-center justify-center gap-1.5">
            <Clock className="w-4 h-4 text-primary shrink-0" />
            <span className="text-sm font-semibold text-foreground">
              {isDelivered ? "Delivered!" : "~10 minutes"}
            </span>
          </div>
        </div>

        {/* Progress Tracker */}
        <div
          className="bg-card border border-border rounded-2xl p-5 mb-4"
          data-ocid="order_tracking.status.section"
        >
          <h3 className="font-bold text-foreground mb-5">Tracking</h3>
          <div className="flex items-start justify-between relative">
            {/* Connecting line */}
            <div className="absolute top-5 left-5 right-5 h-0.5 bg-border" />
            <div
              className="absolute top-5 left-5 h-0.5 bg-primary transition-all duration-700"
              style={{
                width:
                  currentStep === 0
                    ? "0%"
                    : `${(currentStep / (STEPS.length - 1)) * 100}%`,
              }}
            />

            {STEPS.map((step, i) => {
              const Icon = step.icon;
              const isCompleted = i < currentStep;
              const isCurrent = i === currentStep && !isCancelled;
              const isFuture = i > currentStep;

              return (
                <div
                  key={step.key}
                  className="flex flex-col items-center gap-2 z-10 flex-1"
                  data-ocid={`order_tracking.step.${i + 1}`}
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isCompleted
                        ? "bg-primary text-primary-foreground shadow-md"
                        : isCurrent
                          ? "bg-primary text-primary-foreground shadow-lg ring-4 ring-primary/25 animate-pulse"
                          : "bg-muted text-muted-foreground"
                    }`}
                  >
                    <Icon className="w-4.5 h-4.5 w-[18px] h-[18px]" />
                  </div>
                  <span
                    className={`text-[11px] font-semibold text-center leading-tight ${
                      isFuture ? "text-muted-foreground" : "text-foreground"
                    }`}
                  >
                    {step.label}
                  </span>
                </div>
              );
            })}
          </div>

          {showCountdown && (
            <div className="mt-5 pt-4 border-t border-border flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="w-4 h-4 text-primary shrink-0" />
              <span>
                Estimated arrival:{" "}
                <strong className="text-foreground">~10 minutes</strong>
              </span>
            </div>
          )}
        </div>

        {/* Ordered Items */}
        <div
          className="bg-card border border-border rounded-2xl p-4 mb-4"
          data-ocid="order_tracking.items.section"
        >
          <h3 className="font-bold text-foreground mb-3">
            Items ({order.items.length})
          </h3>
          <div className="flex flex-col divide-y divide-border">
            {order.items.map((item) => (
              <div
                key={item.product.id}
                className="flex items-center gap-3 py-3 first:pt-0 last:pb-0"
              >
                <img
                  src={item.product.imageUrl}
                  alt={item.product.name}
                  className="w-14 h-14 rounded-xl object-cover bg-muted shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-foreground line-clamp-2 leading-snug">
                    {item.product.name}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {item.product.unit} · Qty {item.quantity}
                  </p>
                </div>
                <p className="text-sm font-bold text-foreground shrink-0">
                  ${(item.priceAtOrder * item.quantity).toFixed(2)}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Delivery Address */}
        <div
          className="bg-card border border-border rounded-2xl p-4 mb-4"
          data-ocid="order_tracking.address.section"
        >
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center shrink-0 mt-0.5">
              <MapPin className="w-4 h-4 text-primary" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">
                Delivering to
              </p>
              <p className="text-sm font-semibold text-foreground">
                {order.deliveryAddress.label}
              </p>
              <p className="text-sm text-muted-foreground">
                {order.deliveryAddress.line1}
                {order.deliveryAddress.line2
                  ? `, ${order.deliveryAddress.line2}`
                  : ""}
              </p>
              <p className="text-sm text-muted-foreground">
                {order.deliveryAddress.city}, {order.deliveryAddress.state}{" "}
                {order.deliveryAddress.zip}
              </p>
            </div>
          </div>
        </div>

        {/* Order Total */}
        <div
          className="bg-card border border-border rounded-2xl p-4 mb-5"
          data-ocid="order_tracking.total.section"
        >
          <h3 className="font-bold text-foreground mb-3">Order Total</h3>
          <div className="flex flex-col gap-2 text-sm">
            <div className="flex justify-between text-foreground/80">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-foreground/80">
              <span>Delivery &amp; Taxes</span>
              <span>${deliveryAndTax.toFixed(2)}</span>
            </div>
            <div className="border-t border-border pt-2.5 mt-1 flex justify-between font-bold text-foreground text-base">
              <span>Total Paid</span>
              <span className="text-primary">${total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Back to Orders */}
        <button
          type="button"
          className="w-full border-2 border-primary text-primary font-bold py-3.5 rounded-2xl text-sm hover:bg-primary/5 active:scale-[0.98] transition-all"
          onClick={() => navigate({ to: "/orders" })}
          data-ocid="order_tracking.back_to_orders.button"
        >
          ← Back to Orders
        </button>
      </div>
    </Layout>
  );
}
