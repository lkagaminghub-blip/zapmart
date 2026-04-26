import { c as createLucideIcon, f as useParams, u as useNavigate, d as useCart, r as reactExports, j as jsxRuntimeExports, S as ShoppingCart } from "./index-xm2rmNX3.js";
import { B as Badge } from "./AppBadge-CzO7BstD.js";
import { B as Button } from "./AppButton-5WLifLny.js";
import { c as getProductById, d as getProductsByCategory, P as ProductCard } from "./products-BZnE-LcS.js";
import { Q as QuantitySelector } from "./QuantitySelector-Bfl6wYr4.js";
import { S as Star } from "./star-6aOLq-xo.js";
import "./plus-BMXoLkZD.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
];
const ArrowLeft = createLucideIcon("arrow-left", __iconNode);
function ProductDetail() {
  const { id } = useParams({ from: "/product/$id" });
  const navigate = useNavigate();
  const { items, addItem, updateQuantity } = useCart();
  const product = getProductById(id);
  const cartItem = product ? items.find((i) => i.product.id === product.id) : void 0;
  const cartQty = (cartItem == null ? void 0 : cartItem.quantity) ?? 0;
  const [localQty, setLocalQty] = reactExports.useState(cartQty > 0 ? cartQty : 1);
  function handleBack() {
    if (window.history.length > 1) {
      navigate({ to: -1 });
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
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "min-h-screen bg-background flex flex-col items-center justify-center gap-6 px-6",
        "data-ocid": "product_detail.error_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-7xl", children: "🫙" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold text-foreground mb-2", children: "Product not found" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "We couldn't find this product. It may have been removed or the link is incorrect." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "primary",
              size: "lg",
              onClick: handleBack,
              "data-ocid": "product_detail.back_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
                "Go Back"
              ]
            }
          )
        ]
      }
    );
  }
  const savings = product.originalPrice ? (product.originalPrice - product.price).toFixed(2) : null;
  const ctaLabel = cartQty === 0 ? "Add to Cart" : `Update Cart (${localQty})`;
  const related = getProductsByCategory(product.categorySlug).filter((p) => p.id !== product.id).slice(0, 4);
  const goToProduct = (p) => navigate({ to: "/product/$id", params: { id: p.id } });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen bg-background pb-24",
      "data-ocid": "product_detail.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sticky top-0 z-20 bg-card border-b border-border px-4 h-14 flex items-center gap-3 shadow-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: handleBack,
              "aria-label": "Go back",
              className: "w-9 h-9 flex items-center justify-center rounded-full hover:bg-muted transition-colors flex-shrink-0",
              "data-ocid": "product_detail.back_button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-5 h-5 text-foreground" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-semibold text-foreground truncate text-base flex-1 min-w-0", children: product.name }),
          cartQty > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "span",
            {
              className: "text-xs font-bold bg-primary text-primary-foreground rounded-full px-2.5 py-1 flex-shrink-0",
              "data-ocid": "product_detail.cart_count",
              children: [
                cartQty,
                " in cart"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "relative w-full bg-muted/30 overflow-hidden",
            style: { aspectRatio: "1 / 1", maxHeight: "360px" },
            children: [
              product.imageUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: product.imageUrl,
                  alt: product.name,
                  className: "w-full h-full object-cover"
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-8xl opacity-20", children: "🛒" }) }),
              product.discountPercent && product.discountPercent > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "absolute top-3 left-3",
                  "data-ocid": "product_detail.discount_badge",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Badge,
                    {
                      variant: "hot-pink",
                      className: "text-sm font-extrabold px-3 py-1.5 rounded-full shadow-lg",
                      children: [
                        "-",
                        product.discountPercent,
                        "% OFF"
                      ]
                    }
                  )
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pt-5 space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "h2",
              {
                className: "text-xl font-bold text-foreground leading-tight",
                "data-ocid": "product_detail.name",
                children: product.name
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-0.5 font-medium", children: [
              product.category,
              " · ",
              product.unit
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-baseline gap-3 flex-wrap",
              "data-ocid": "product_detail.price",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-2xl font-extrabold text-primary", children: [
                  "$",
                  product.price.toFixed(2)
                ] }),
                product.originalPrice && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-base text-muted-foreground line-through", children: [
                  "$",
                  product.originalPrice.toFixed(2)
                ] }),
                savings && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full", children: [
                  "Save $",
                  savings
                ] })
              ]
            }
          ),
          product.rating && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1", children: [1, 2, 3, 4, 5].map((star) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              Star,
              {
                className: `w-4 h-4 ${star <= Math.round(product.rating) ? "text-primary fill-primary" : "text-muted-foreground"}`
              },
              star
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-foreground", children: product.rating }),
            product.reviewCount && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-muted-foreground", children: [
              "(",
              product.reviewCount.toLocaleString(),
              " reviews)"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center gap-2",
              "data-ocid": "product_detail.stock_status",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: `w-2.5 h-2.5 rounded-full flex-shrink-0 ${product.inStock ? "bg-primary" : "bg-destructive"}`
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: `text-sm font-medium ${product.inStock ? "text-primary" : "text-destructive"}`,
                    children: product.inStock ? "In Stock" : "Out of Stock"
                  }
                ),
                product.inStock && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "· Delivered in 10–30 min" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-border" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-bold text-foreground mb-1.5", children: "About this product" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-sm text-muted-foreground leading-relaxed",
                "data-ocid": "product_detail.description",
                children: product.description
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-border" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center justify-between py-1",
              "data-ocid": "product_detail.qty_row",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold text-foreground", children: "Quantity" }),
                  cartQty > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
                    cartQty,
                    " currently in cart"
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  QuantitySelector,
                  {
                    quantity: localQty,
                    onIncrease: handleIncrease,
                    onDecrease: handleDecrease,
                    min: 1,
                    max: 99,
                    size: "md"
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "hidden sm:block pb-4",
              "data-ocid": "product_detail.add_to_cart_button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "primary",
                  size: "lg",
                  fullWidth: true,
                  disabled: !product.inStock,
                  onClick: handleAddOrUpdate,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "w-5 h-5" }),
                    ctaLabel
                  ]
                }
              )
            }
          ),
          related.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "section",
            {
              className: "pt-2 pb-4",
              "data-ocid": "product_detail.related_section",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-lg font-bold text-foreground mb-3", children: [
                  "More from ",
                  product.category
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-3", children: related.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  ProductCard,
                  {
                    product: p,
                    onClick: () => goToProduct(p)
                  },
                  p.id
                )) })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "sm:hidden fixed bottom-0 left-0 right-0 z-30 bg-background border-t border-border px-4 py-3 shadow-[0_-4px_24px_rgba(0,0,0,0.10)]",
            "data-ocid": "product_detail.sticky_bar",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "primary",
                size: "lg",
                fullWidth: true,
                disabled: !product.inStock,
                onClick: handleAddOrUpdate,
                "data-ocid": "product_detail.sticky_add_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "w-5 h-5" }),
                  ctaLabel
                ]
              }
            )
          }
        )
      ]
    }
  );
}
export {
  ProductDetail as default
};
