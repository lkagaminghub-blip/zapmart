import { u as useNavigate, d as useCart, b as useGeolocation, r as reactExports, j as jsxRuntimeExports, e as Layout, M as MapPin } from "./index-xm2rmNX3.js";
import { B as Button } from "./AppButton-5WLifLny.js";
import { u as useOrders } from "./useOrders-CJx4x42y.js";
import { S as ShoppingBag } from "./shopping-bag-Dvk-UPWU.js";
import { R as RefreshCw } from "./refresh-cw-CnEYY1bz.js";
import { C as CircleCheckBig } from "./circle-check-big-ZzbAwblF.js";
const DELIVERY_FEE = 0.99;
const TAX_RATE = 0.05;
function generateOrderId() {
  return `ORD-${Date.now()}-${Math.floor(Math.random() * 1e4)}`;
}
function fmt(n) {
  return `$${n.toFixed(2)}`;
}
function parseGeoAddress(raw) {
  const parts = raw.split(",").map((s) => s.trim());
  return {
    line1: parts[0] ?? "",
    city: parts[1] ?? "",
    pincode: parts[2] ?? ""
  };
}
const PAY_OPTIONS = [
  {
    id: "upi",
    label: "UPI",
    sublabel: "Pay instantly with any UPI app",
    badge: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-extrabold text-xs tracking-tight", children: "UPI" })
  },
  {
    id: "card",
    label: "Credit / Debit Card",
    sublabel: "Visa, Mastercard, Amex accepted",
    badge: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "svg",
      {
        viewBox: "0 0 32 22",
        className: "w-7 h-5",
        fill: "none",
        "aria-label": "Credit card",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("title", { children: "Credit card" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { width: "32", height: "22", rx: "3", fill: "#1A56DB" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { y: "5", width: "32", height: "5", fill: "#FBBF24" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "4", y: "14", width: "8", height: "2", rx: "1", fill: "white" })
        ]
      }
    ) })
  },
  {
    id: "cod",
    label: "Cash on Delivery",
    sublabel: "Pay when your order arrives",
    badge: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 font-extrabold text-xs", children: "COD" })
  }
];
function Checkout() {
  const navigate = useNavigate();
  const { items, totalPrice, clearCart } = useCart();
  const { addOrder } = useOrders();
  const {
    address: geoAddress,
    loading: geoLoading,
    refresh
  } = useGeolocation();
  const [street, setStreet] = reactExports.useState("");
  const [city, setCity] = reactExports.useState("");
  const [pincode, setPincode] = reactExports.useState("");
  const [landmark, setLandmark] = reactExports.useState("");
  const geoApplied = reactExports.useRef(false);
  reactExports.useEffect(() => {
    if (!geoLoading && !geoApplied.current && geoAddress) {
      const parsed = parseGeoAddress(geoAddress);
      setStreet(parsed.line1);
      setCity(parsed.city);
      setPincode(parsed.pincode);
      geoApplied.current = true;
    }
  }, [geoAddress, geoLoading]);
  const [paymentMethod, setPaymentMethod] = reactExports.useState(
    null
  );
  const [placing, setPlacing] = reactExports.useState(false);
  const subtotal = totalPrice;
  const tax = subtotal * TAX_RATE;
  const total = subtotal + DELIVERY_FEE + tax;
  const addressFilled = street.trim().length > 0 && city.trim().length > 0 && pincode.trim().length > 0;
  const canPlace = addressFilled && paymentMethod !== null && items.length > 0;
  async function handlePlaceOrder() {
    if (!canPlace || !paymentMethod) return;
    setPlacing(true);
    await new Promise((r) => setTimeout(r, 1200));
    const now = /* @__PURE__ */ new Date();
    const estDelivery = new Date(now.getTime() + 10 * 60 * 1e3);
    const orderId = generateOrderId();
    const deliveryAddress = {
      id: "addr-checkout",
      label: "Home",
      line1: street,
      line2: landmark || void 0,
      city,
      state: "",
      zip: pincode
    };
    const order = {
      id: orderId,
      items: items.map((ci) => ({
        product: ci.product,
        quantity: ci.quantity,
        priceAtOrder: ci.product.price
      })),
      status: "confirmed",
      totalPrice: total,
      deliveryAddress,
      paymentMethod,
      placedAt: now.toISOString(),
      estimatedDelivery: estDelivery.toISOString(),
      statusUpdates: [
        {
          status: "confirmed",
          time: now.toISOString(),
          label: "Order Confirmed"
        }
      ]
    };
    addOrder(order);
    clearCart();
    setPlacing(false);
    void navigate({ to: "/order/$id", params: { id: orderId } });
  }
  if (items.length === 0 && !placing) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center min-h-[60vh] gap-4 px-4 text-center",
        "data-ocid": "checkout.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ShoppingBag,
            {
              className: "w-14 h-14 text-muted-foreground",
              strokeWidth: 1.5
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-semibold text-foreground", children: "Your cart is empty" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Add items to get started" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "primary",
              size: "md",
              onClick: () => void navigate({ to: "/" }),
              "data-ocid": "checkout.shop_now_button",
              children: "Shop Now"
            }
          )
        ]
      }
    ) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "max-w-lg mx-auto px-4 pt-4 pb-24 space-y-5",
      "data-ocid": "checkout.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-foreground font-display", children: "Checkout" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "section",
          {
            className: "card-elevated p-5 space-y-4",
            "data-ocid": "checkout.address.section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-5 h-5 text-primary" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-base font-semibold text-foreground", children: "Delivery Address" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: refresh,
                    disabled: geoLoading,
                    "aria-label": "Detect location",
                    className: "flex items-center gap-1 text-xs text-primary font-medium disabled:opacity-50 hover:opacity-75 transition-smooth",
                    "data-ocid": "checkout.address.detect_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        RefreshCw,
                        {
                          className: `w-3.5 h-3.5 ${geoLoading ? "animate-spin" : ""}`
                        }
                      ),
                      geoLoading ? "Detecting…" : "Detect"
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  FormField,
                  {
                    id: "street",
                    label: "Street / House No.",
                    required: true,
                    value: street,
                    onChange: setStreet,
                    placeholder: "e.g. 42B Elm Street",
                    ocid: "checkout.address.street_input"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    FormField,
                    {
                      id: "city",
                      label: "City",
                      required: true,
                      value: city,
                      onChange: setCity,
                      placeholder: "New York",
                      ocid: "checkout.address.city_input"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    FormField,
                    {
                      id: "pincode",
                      label: "Pincode / ZIP",
                      required: true,
                      value: pincode,
                      onChange: setPincode,
                      placeholder: "10001",
                      ocid: "checkout.address.pincode_input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  FormField,
                  {
                    id: "landmark",
                    label: "Landmark",
                    value: landmark,
                    onChange: setLandmark,
                    placeholder: "Near Central Park",
                    ocid: "checkout.address.landmark_input"
                  }
                )
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "section",
          {
            className: "card-elevated p-5 space-y-4",
            "data-ocid": "checkout.order_summary.section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-base font-semibold text-foreground", children: "Order Summary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2.5", children: items.map((ci, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "li",
                {
                  className: "flex items-center justify-between",
                  "data-ocid": `checkout.order_summary.item.${idx + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-foreground truncate max-w-[65%]", children: [
                      ci.product.name,
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
                        " ",
                        "× ",
                        ci.quantity
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-foreground shrink-0", children: fmt(ci.product.price * ci.quantity) })
                  ]
                },
                ci.product.id
              )) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border pt-3 space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(PriceLine, { label: "Subtotal", value: fmt(subtotal) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(PriceLine, { label: "Delivery fee", value: fmt(DELIVERY_FEE) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(PriceLine, { label: "Tax (5%)", value: fmt(tax) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center pt-2 border-t border-border", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base font-bold text-foreground", children: "Total" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base font-extrabold text-primary", children: fmt(total) })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 bg-primary/5 border border-primary/20 rounded-xl px-3 py-2.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-4 h-4 text-primary shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-primary font-medium", children: [
                  "Estimated delivery in ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "10 minutes" }),
                  " 🚀"
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "section",
          {
            className: "card-elevated p-5 space-y-3",
            "data-ocid": "checkout.payment.section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-base font-semibold text-foreground", children: "Payment Method" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("fieldset", { className: "border-0 p-0 m-0 space-y-2.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("legend", { className: "sr-only", children: "Select payment method" }),
                PAY_OPTIONS.map((opt) => {
                  const selected = paymentMethod === opt.id;
                  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "label",
                    {
                      htmlFor: `pay-${opt.id}`,
                      className: [
                        "flex items-center gap-3 rounded-2xl border-2 px-4 py-3 cursor-pointer transition-smooth",
                        selected ? "border-primary bg-primary/5 shadow-sm" : "border-border bg-background hover:border-primary/40"
                      ].join(" "),
                      "data-ocid": `checkout.payment.${opt.id}_option`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "input",
                          {
                            id: `pay-${opt.id}`,
                            type: "radio",
                            name: "paymentMethod",
                            value: opt.id,
                            checked: selected,
                            onChange: () => setPaymentMethod(opt.id),
                            className: "sr-only"
                          }
                        ),
                        opt.badge,
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "p",
                            {
                              className: `text-sm font-semibold ${selected ? "text-primary" : "text-foreground"}`,
                              children: opt.label
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: opt.sublabel })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            className: [
                              "w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0",
                              selected ? "border-primary" : "border-muted-foreground/40"
                            ].join(" "),
                            "aria-hidden": "true",
                            children: selected && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2.5 h-2.5 rounded-full bg-primary" })
                          }
                        )
                      ]
                    },
                    opt.id
                  );
                })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 pt-1", children: [
          !canPlace && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-xs text-center text-muted-foreground",
              "data-ocid": "checkout.validation_hint",
              children: !addressFilled ? "Fill in your full delivery address to continue." : !paymentMethod ? "Select a payment method to continue." : ""
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "primary",
              size: "lg",
              fullWidth: true,
              disabled: !canPlace,
              loading: placing,
              onClick: () => void handlePlaceOrder(),
              "data-ocid": "checkout.place_order_button",
              children: placing ? "Placing your order…" : `Place Order · ${fmt(total)}`
            }
          )
        ] })
      ]
    }
  ) });
}
function FormField({
  id,
  label,
  value,
  onChange,
  placeholder,
  required,
  ocid
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "label",
      {
        htmlFor: id,
        className: "block text-xs font-medium text-muted-foreground mb-1",
        children: [
          label,
          required && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary ml-0.5", children: "*" })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        id,
        type: "text",
        value,
        onChange: (e) => onChange(e.target.value),
        placeholder,
        className: "w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-smooth",
        "data-ocid": ocid
      }
    )
  ] });
}
function PriceLine({ label, value }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: value })
  ] });
}
export {
  Checkout as default
};
