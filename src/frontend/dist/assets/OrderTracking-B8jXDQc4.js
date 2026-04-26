import { c as createLucideIcon, f as useParams, u as useNavigate, r as reactExports, j as jsxRuntimeExports, e as Layout, M as MapPin } from "./index-xm2rmNX3.js";
import { u as ue } from "./index-CftIL8Ti.js";
import { u as useOrders } from "./useOrders-CJx4x42y.js";
import { P as Package } from "./package-B8qlCjUp.js";
import { S as ShoppingBag } from "./shopping-bag-Dvk-UPWU.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const CircleCheck = createLucideIcon("circle-check", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
];
const Clock = createLucideIcon("clock", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
];
const Copy = createLucideIcon("copy", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2", key: "wrbu53" }],
  ["path", { d: "M15 18H9", key: "1lyqi6" }],
  [
    "path",
    {
      d: "M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14",
      key: "lysw3i"
    }
  ],
  ["circle", { cx: "17", cy: "18", r: "2", key: "332jqn" }],
  ["circle", { cx: "7", cy: "18", r: "2", key: "19iecd" }]
];
const Truck = createLucideIcon("truck", __iconNode);
const STEPS = [
  { key: "confirmed", label: "Confirmed", icon: CircleCheck },
  { key: "packing", label: "Preparing", icon: Package },
  { key: "out_for_delivery", label: "On the Way", icon: Truck },
  { key: "delivered", label: "Delivered", icon: ShoppingBag }
];
const STATUS_ORDER = [
  "placed",
  "confirmed",
  "packing",
  "out_for_delivery",
  "delivered"
];
function getStepIndex(status) {
  if (status === "placed") return 0;
  const map = {
    confirmed: 0,
    packing: 1,
    out_for_delivery: 2,
    delivered: 3
  };
  return map[status] ?? 0;
}
function OrderTracking() {
  const { id } = useParams({ from: "/order/$id" });
  const navigate = useNavigate();
  const { getOrderById } = useOrders();
  const order = getOrderById(id);
  const [copied, setCopied] = reactExports.useState(false);
  if (!order) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center min-h-[60vh] gap-4 px-4",
        "data-ocid": "order_tracking.not_found.error_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-6xl", children: "📦" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold text-foreground", children: "Order not found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground text-center", children: "We couldn't find this order in your history." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              className: "cta-primary mt-2",
              onClick: () => navigate({ to: "/orders" }),
              "data-ocid": "order_tracking.back_to_orders.button",
              children: "← Back to Orders"
            }
          )
        ]
      }
    ) });
  }
  const currentStep = getStepIndex(order.status);
  const isDelivered = order.status === "delivered";
  const isCancelled = order.status === "cancelled";
  const showCountdown = !isDelivered && !isCancelled && STATUS_ORDER.indexOf(order.status) < STATUS_ORDER.indexOf("delivered");
  const subtotal = order.items.reduce(
    (sum, item) => sum + item.priceAtOrder * item.quantity,
    0
  );
  const total = order.totalPrice;
  const deliveryAndTax = Math.max(0, total - subtotal);
  function handleCopyId() {
    navigator.clipboard.writeText(order.id).then(() => {
      setCopied(true);
      ue.success("Order ID copied!");
      setTimeout(() => setCopied(false), 2e3);
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pt-4 pb-8", "data-ocid": "order_tracking.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-primary/8 border border-primary/20 rounded-2xl p-5 mb-4 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 bg-primary/15 rounded-full flex items-center justify-center mx-auto mb-3", children: isDelivered ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-7 h-7 text-primary" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Truck, { className: "w-7 h-7 text-primary" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-bold text-foreground text-lg mb-1", children: isDelivered ? "Order Delivered!" : "Order in Progress" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: handleCopyId,
          className: "inline-flex items-center gap-1.5 bg-muted rounded-lg px-3 py-1.5 mt-1 mb-3 hover:bg-muted/80 transition-colors group",
          "aria-label": "Copy order ID",
          "data-ocid": "order_tracking.copy_id.button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-sm font-semibold text-foreground", children: [
              "Order #",
              order.id.slice(0, 8).toUpperCase()
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Copy,
              {
                className: `w-3.5 h-3.5 ${copied ? "text-primary" : "text-muted-foreground group-hover:text-foreground"} transition-colors`
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 text-primary shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-foreground", children: isDelivered ? "Delivered!" : "~10 minutes" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card border border-border rounded-2xl p-5 mb-4",
        "data-ocid": "order_tracking.status.section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-bold text-foreground mb-5", children: "Tracking" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-5 left-5 right-5 h-0.5 bg-border" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "absolute top-5 left-5 h-0.5 bg-primary transition-all duration-700",
                style: {
                  width: currentStep === 0 ? "0%" : `${currentStep / (STEPS.length - 1) * 100}%`
                }
              }
            ),
            STEPS.map((step, i) => {
              const Icon = step.icon;
              const isCompleted = i < currentStep;
              const isCurrent = i === currentStep && !isCancelled;
              const isFuture = i > currentStep;
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex flex-col items-center gap-2 z-10 flex-1",
                  "data-ocid": `order_tracking.step.${i + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: `w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${isCompleted ? "bg-primary text-primary-foreground shadow-md" : isCurrent ? "bg-primary text-primary-foreground shadow-lg ring-4 ring-primary/25 animate-pulse" : "bg-muted text-muted-foreground"}`,
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4.5 h-4.5 w-[18px] h-[18px]" })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: `text-[11px] font-semibold text-center leading-tight ${isFuture ? "text-muted-foreground" : "text-foreground"}`,
                        children: step.label
                      }
                    )
                  ]
                },
                step.key
              );
            })
          ] }),
          showCountdown && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5 pt-4 border-t border-border flex items-center gap-2 text-sm text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 text-primary shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              "Estimated arrival:",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-foreground", children: "~10 minutes" })
            ] })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card border border-border rounded-2xl p-4 mb-4",
        "data-ocid": "order_tracking.items.section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-bold text-foreground mb-3", children: [
            "Items (",
            order.items.length,
            ")"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col divide-y divide-border", children: order.items.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center gap-3 py-3 first:pt-0 last:pb-0",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: item.product.imageUrl,
                    alt: item.product.name,
                    className: "w-14 h-14 rounded-xl object-cover bg-muted shrink-0"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground line-clamp-2 leading-snug", children: item.product.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
                    item.product.unit,
                    " · Qty ",
                    item.quantity
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-bold text-foreground shrink-0", children: [
                  "$",
                  (item.priceAtOrder * item.quantity).toFixed(2)
                ] })
              ]
            },
            item.product.id
          )) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "bg-card border border-border rounded-2xl p-4 mb-4",
        "data-ocid": "order_tracking.address.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center shrink-0 mt-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-4 h-4 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1", children: "Delivering to" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: order.deliveryAddress.label }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
              order.deliveryAddress.line1,
              order.deliveryAddress.line2 ? `, ${order.deliveryAddress.line2}` : ""
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
              order.deliveryAddress.city,
              ", ",
              order.deliveryAddress.state,
              " ",
              order.deliveryAddress.zip
            ] })
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card border border-border rounded-2xl p-4 mb-5",
        "data-ocid": "order_tracking.total.section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-bold text-foreground mb-3", children: "Order Total" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-foreground/80", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Subtotal" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                "$",
                subtotal.toFixed(2)
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-foreground/80", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Delivery & Taxes" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                "$",
                deliveryAndTax.toFixed(2)
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border pt-2.5 mt-1 flex justify-between font-bold text-foreground text-base", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Total Paid" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-primary", children: [
                "$",
                total.toFixed(2)
              ] })
            ] })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        className: "w-full border-2 border-primary text-primary font-bold py-3.5 rounded-2xl text-sm hover:bg-primary/5 active:scale-[0.98] transition-all",
        onClick: () => navigate({ to: "/orders" }),
        "data-ocid": "order_tracking.back_to_orders.button",
        children: "← Back to Orders"
      }
    )
  ] }) });
}
export {
  OrderTracking as default
};
