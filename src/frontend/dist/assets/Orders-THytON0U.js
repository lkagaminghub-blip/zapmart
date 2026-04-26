import { u as useNavigate, d as useCart, j as jsxRuntimeExports, e as Layout, C as ClipboardList } from "./index-xm2rmNX3.js";
import { u as ue } from "./index-CftIL8Ti.js";
import { u as useOrders } from "./useOrders-CJx4x42y.js";
import { S as ShoppingBag } from "./shopping-bag-Dvk-UPWU.js";
import { C as ChevronRight } from "./chevron-right-Cp33MntU.js";
import { R as RefreshCw } from "./refresh-cw-CnEYY1bz.js";
const STATUS_CONFIG = {
  placed: {
    label: "Order Placed",
    bg: "bg-primary/10",
    text: "text-primary",
    dot: "bg-primary"
  },
  confirmed: {
    label: "Confirmed",
    bg: "bg-secondary/60",
    text: "text-secondary-foreground",
    dot: "bg-secondary-foreground"
  },
  packing: {
    label: "Preparing",
    bg: "bg-accent/60",
    text: "text-accent-foreground",
    dot: "bg-accent-foreground"
  },
  out_for_delivery: {
    label: "On the Way",
    bg: "bg-primary/15",
    text: "text-primary",
    dot: "bg-primary"
  },
  delivered: {
    label: "Delivered",
    bg: "bg-muted",
    text: "text-foreground",
    dot: "bg-foreground"
  },
  cancelled: {
    label: "Cancelled",
    bg: "bg-destructive/10",
    text: "text-destructive",
    dot: "bg-destructive"
  }
};
function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString(void 0, {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
}
function formatTime(iso) {
  const d = new Date(iso);
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}
function getItemNames(order) {
  const names = order.items.slice(0, 3).map((i) => i.product.name);
  const joined = names.join(", ");
  const extra = order.items.length - 3;
  return extra > 0 ? `${joined} +${extra} more` : joined;
}
function Orders() {
  const navigate = useNavigate();
  const { orders } = useOrders();
  const { addItem } = useCart();
  const sorted = [...orders].sort(
    (a, b) => new Date(b.placedAt).getTime() - new Date(a.placedAt).getTime()
  );
  function handleReorder(order) {
    for (const item of order.items) {
      addItem(item.product, item.quantity);
    }
    ue.success(
      `${order.items.length} item${order.items.length !== 1 ? "s" : ""} added to cart!`,
      {
        description: "Review your cart before checking out."
      }
    );
    navigate({ to: "/cart" });
  }
  if (sorted.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center min-h-[60vh] gap-5 px-6 text-center",
        "data-ocid": "orders.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 bg-muted rounded-full flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "w-10 h-10 text-muted-foreground/50" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold text-foreground", children: "No orders yet" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1.5", children: "Your order history will appear here after your first purchase." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              className: "cta-primary mt-1 inline-flex items-center gap-2",
              onClick: () => navigate({ to: "/" }),
              "data-ocid": "orders.start_shopping.button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-4 h-4" }),
                "Start Shopping"
              ]
            }
          )
        ]
      }
    ) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pt-4 pb-24", "data-ocid": "orders.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "section-header", children: "My Orders" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-muted-foreground font-medium", children: [
        sorted.length,
        " order",
        sorted.length !== 1 ? "s" : ""
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-3", children: sorted.map((order, i) => {
      const config = STATUS_CONFIG[order.status];
      const itemNames = getItemNames(order);
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/30 transition-all active:scale-[0.99]",
          "data-ocid": `orders.item.${i + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                className: "w-full p-4 text-left",
                onClick: () => navigate({ to: "/order/$id", params: { id: order.id } }),
                "data-ocid": `orders.view_order.${i + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2 mb-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono font-bold text-foreground text-sm", children: [
                        "Order #",
                        order.id.slice(0, 8).toUpperCase()
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
                        formatDate(order.placedAt),
                        " at",
                        " ",
                        formatTime(order.placedAt),
                        " ·",
                        " ",
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium", children: [
                          order.items.length,
                          " item",
                          order.items.length !== 1 ? "s" : ""
                        ] })
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "span",
                        {
                          className: `inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${config.bg} ${config.text}`,
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "span",
                              {
                                className: `w-1.5 h-1.5 rounded-full ${config.dot}`
                              }
                            ),
                            config.label
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4 text-muted-foreground" })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground line-clamp-1 mb-3", children: itemNames }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1.5", children: [
                    order.items.slice(0, 4).map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "img",
                      {
                        src: item.product.imageUrl,
                        alt: item.product.name,
                        className: "w-11 h-11 rounded-xl object-cover bg-muted"
                      },
                      item.product.id
                    )),
                    order.items.length > 4 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-11 h-11 rounded-xl bg-muted flex items-center justify-center text-xs font-bold text-muted-foreground", children: [
                      "+",
                      order.items.length - 4
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pb-4 flex items-center justify-between gap-3 border-t border-border pt-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-base font-bold text-foreground", children: [
                "$",
                order.totalPrice.toFixed(2)
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  className: "inline-flex items-center gap-1.5 bg-primary/10 text-primary font-semibold text-xs px-3.5 py-2 rounded-xl hover:bg-primary/20 active:scale-[0.97] transition-all",
                  onClick: (e) => {
                    e.stopPropagation();
                    handleReorder(order);
                  },
                  "data-ocid": `orders.reorder.${i + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "w-3.5 h-3.5" }),
                    "Reorder"
                  ]
                }
              )
            ] })
          ]
        },
        order.id
      );
    }) })
  ] }) });
}
export {
  Orders as default
};
