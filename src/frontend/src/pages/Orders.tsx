import { useNavigate } from "@tanstack/react-router";
import {
  ChevronRight,
  ClipboardList,
  RefreshCw,
  ShoppingBag,
} from "lucide-react";
import { toast } from "sonner";
import { Layout } from "../components/Layout";
import { useCart } from "../hooks/useCart";
import { useOrders } from "../hooks/useOrders";
import type { Order, OrderStatus } from "../types";

type StatusConfig = {
  label: string;
  bg: string;
  text: string;
  dot: string;
};

const STATUS_CONFIG: Record<OrderStatus, StatusConfig> = {
  placed: {
    label: "Order Placed",
    bg: "bg-primary/10",
    text: "text-primary",
    dot: "bg-primary",
  },
  confirmed: {
    label: "Confirmed",
    bg: "bg-secondary/60",
    text: "text-secondary-foreground",
    dot: "bg-secondary-foreground",
  },
  packing: {
    label: "Preparing",
    bg: "bg-accent/60",
    text: "text-accent-foreground",
    dot: "bg-accent-foreground",
  },
  out_for_delivery: {
    label: "On the Way",
    bg: "bg-primary/15",
    text: "text-primary",
    dot: "bg-primary",
  },
  delivered: {
    label: "Delivered",
    bg: "bg-muted",
    text: "text-foreground",
    dot: "bg-foreground",
  },
  cancelled: {
    label: "Cancelled",
    bg: "bg-destructive/10",
    text: "text-destructive",
    dot: "bg-destructive",
  },
};

function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function formatTime(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function getItemNames(order: Order): string {
  const names = order.items.slice(0, 3).map((i) => i.product.name);
  const joined = names.join(", ");
  const extra = order.items.length - 3;
  return extra > 0 ? `${joined} +${extra} more` : joined;
}

export default function Orders() {
  const navigate = useNavigate();
  const { orders } = useOrders();
  const { addItem } = useCart();

  // Sort latest-first (context already prepends, but sort explicitly for safety)
  const sorted = [...orders].sort(
    (a, b) => new Date(b.placedAt).getTime() - new Date(a.placedAt).getTime(),
  );

  function handleReorder(order: Order) {
    for (const item of order.items) {
      addItem(item.product, item.quantity);
    }
    toast.success(
      `${order.items.length} item${order.items.length !== 1 ? "s" : ""} added to cart!`,
      {
        description: "Review your cart before checking out.",
      },
    );
    navigate({ to: "/cart" });
  }

  if (sorted.length === 0) {
    return (
      <Layout>
        <div
          className="flex flex-col items-center justify-center min-h-[60vh] gap-5 px-6 text-center"
          data-ocid="orders.empty_state"
        >
          <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center">
            <ClipboardList className="w-10 h-10 text-muted-foreground/50" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-foreground">No orders yet</h2>
            <p className="text-sm text-muted-foreground mt-1.5">
              Your order history will appear here after your first purchase.
            </p>
          </div>
          <button
            type="button"
            className="cta-primary mt-1 inline-flex items-center gap-2"
            onClick={() => navigate({ to: "/" })}
            data-ocid="orders.start_shopping.button"
          >
            <ShoppingBag className="w-4 h-4" />
            Start Shopping
          </button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="px-4 pt-4 pb-24" data-ocid="orders.page">
        <div className="flex items-center justify-between mb-4">
          <h1 className="section-header">My Orders</h1>
          <span className="text-sm text-muted-foreground font-medium">
            {sorted.length} order{sorted.length !== 1 ? "s" : ""}
          </span>
        </div>

        <div className="flex flex-col gap-3">
          {sorted.map((order, i) => {
            const config = STATUS_CONFIG[order.status];
            const itemNames = getItemNames(order);

            return (
              <div
                key={order.id}
                className="bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/30 transition-all active:scale-[0.99]"
                data-ocid={`orders.item.${i + 1}`}
              >
                {/* Clickable main area */}
                <button
                  type="button"
                  className="w-full p-4 text-left"
                  onClick={() =>
                    navigate({ to: "/order/$id", params: { id: order.id } })
                  }
                  data-ocid={`orders.view_order.${i + 1}`}
                >
                  {/* Row 1: ID + status + chevron */}
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="min-w-0">
                      <p className="font-mono font-bold text-foreground text-sm">
                        Order #{order.id.slice(0, 8).toUpperCase()}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {formatDate(order.placedAt)} at{" "}
                        {formatTime(order.placedAt)} ·{" "}
                        <span className="font-medium">
                          {order.items.length} item
                          {order.items.length !== 1 ? "s" : ""}
                        </span>
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span
                        className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${config.bg} ${config.text}`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${config.dot}`}
                        />
                        {config.label}
                      </span>
                      <ChevronRight className="w-4 h-4 text-muted-foreground" />
                    </div>
                  </div>

                  {/* Item names */}
                  <p className="text-xs text-muted-foreground line-clamp-1 mb-3">
                    {itemNames}
                  </p>

                  {/* Thumbnails row */}
                  <div className="flex gap-1.5">
                    {order.items.slice(0, 4).map((item) => (
                      <img
                        key={item.product.id}
                        src={item.product.imageUrl}
                        alt={item.product.name}
                        className="w-11 h-11 rounded-xl object-cover bg-muted"
                      />
                    ))}
                    {order.items.length > 4 && (
                      <div className="w-11 h-11 rounded-xl bg-muted flex items-center justify-center text-xs font-bold text-muted-foreground">
                        +{order.items.length - 4}
                      </div>
                    )}
                  </div>
                </button>

                {/* Footer: total + reorder */}
                <div className="px-4 pb-4 flex items-center justify-between gap-3 border-t border-border pt-3">
                  <span className="text-base font-bold text-foreground">
                    ${order.totalPrice.toFixed(2)}
                  </span>
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 bg-primary/10 text-primary font-semibold text-xs px-3.5 py-2 rounded-xl hover:bg-primary/20 active:scale-[0.97] transition-all"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleReorder(order);
                    }}
                    data-ocid={`orders.reorder.${i + 1}`}
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Reorder
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Layout>
  );
}
