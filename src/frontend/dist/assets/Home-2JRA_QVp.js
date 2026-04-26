import { c as createLucideIcon, j as jsxRuntimeExports, a as cn, u as useNavigate, b as useGeolocation, d as useCart, L as Link, S as ShoppingCart, M as MapPin, Z as Zap } from "./index-xm2rmNX3.js";
import { g as getDealOfDayProducts, a as getPopularProducts, P as ProductCard } from "./products-BZnE-LcS.js";
import { S as Search } from "./search-CFnUbW7y.js";
import "./AppBadge-CzO7BstD.js";
import "./QuantitySelector-Bfl6wYr4.js";
import "./plus-BMXoLkZD.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0", key: "vwvbt9" }],
  [
    "path",
    {
      d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
      key: "11g9vi"
    }
  ]
];
const Bell = createLucideIcon("bell", __iconNode);
function CategoryTile({
  category,
  onClick,
  active,
  className
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      onClick,
      className: cn(
        "flex flex-col items-center gap-1.5 p-3 rounded-2xl border transition-all duration-200 min-w-[76px] active:scale-95",
        active ? "bg-primary/10 border-primary text-primary" : "bg-card border-border text-foreground hover:border-primary/40 hover:bg-primary/5",
        className
      ),
      "data-ocid": `category.${category.slug}.button`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl leading-none", children: category.emoji }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold truncate w-full text-center", children: category.name })
      ]
    }
  );
}
const HOME_CATEGORIES = [
  { id: "fruits", name: "Fruits & Veggies", emoji: "🥦", slug: "fruits" },
  { id: "dairy", name: "Dairy", emoji: "🥛", slug: "dairy" },
  { id: "snacks", name: "Snacks", emoji: "🍿", slug: "snacks" },
  { id: "beverages", name: "Beverages", emoji: "🧃", slug: "beverages" },
  {
    id: "personal-care",
    name: "Personal Care",
    emoji: "🧴",
    slug: "personal-care"
  },
  { id: "other", name: "Other", emoji: "🛒", slug: "other" }
];
function Home() {
  const navigate = useNavigate();
  const { address, loading: locationLoading } = useGeolocation();
  const { totalItems, totalPrice } = useCart();
  const dealProducts = getDealOfDayProducts().slice(0, 6);
  const popularProducts = getPopularProducts().slice(0, 8);
  const goToSearch = () => void navigate({ to: "/search" });
  const goToCategory = (slug) => void navigate({ to: "/search", search: { category: slug } });
  const goToProduct = (id) => void navigate({ to: "/product/$id", params: { id } });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col min-h-screen bg-background pb-24", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "header",
      {
        className: "sticky top-0 z-40 bg-card border-b border-border shadow-sm px-4 pt-3 pb-3",
        "data-ocid": "home.header",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl font-display font-extrabold tracking-tight text-primary", children: "ZapMart" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "aria-label": "Notifications",
                  className: "relative p-2 rounded-full hover:bg-muted transition-colors",
                  "data-ocid": "home.notifications_button",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "w-5 h-5 text-foreground" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Link,
                {
                  to: "/cart",
                  className: "relative p-2 rounded-full hover:bg-muted transition-colors",
                  "aria-label": `Cart — ${totalItems} items`,
                  "data-ocid": "home.cart_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "w-5 h-5 text-foreground" }),
                    totalItems > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] flex items-center justify-center rounded-full bg-primary text-primary-foreground text-[10px] font-bold px-1",
                        "data-ocid": "home.cart_count_badge",
                        children: totalItems
                      }
                    )
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              className: "flex items-center gap-1.5 text-left mb-3",
              "aria-label": "Change delivery address",
              "data-ocid": "home.address_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-3.5 h-3.5 shrink-0 text-primary" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "leading-tight", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground uppercase tracking-wider font-semibold", children: "Deliver to" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground truncate max-w-[240px]", children: locationLoading ? "Detecting location…" : address })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: goToSearch,
              className: "w-full flex items-center gap-3 bg-muted rounded-2xl px-4 py-3 border border-border hover:border-primary/30 transition-colors text-left",
              "data-ocid": "home.search_input",
              "aria-label": "Search for groceries",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-4 h-4 text-muted-foreground shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: "Search for groceries, snacks, etc." })
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "flex-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "px-4 pt-4", "data-ocid": "home.categories_section", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "flex gap-3 overflow-x-auto pb-1",
          style: { scrollbarWidth: "none" },
          children: HOME_CATEGORIES.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            CategoryTile,
            {
              category: cat,
              onClick: () => goToCategory(cat.slug)
            },
            cat.id
          ))
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "px-4 pt-4", "data-ocid": "home.promo_banner", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "relative rounded-3xl overflow-hidden p-6 flex flex-col gap-1",
          style: {
            background: "linear-gradient(135deg, oklch(0.58 0.26 325) 0%, oklch(0.46 0.24 300) 100%)"
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute right-4 top-1/2 -translate-y-1/2 opacity-15 pointer-events-none", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-28 h-28 text-white", strokeWidth: 1.2 }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5 text-white/80 text-[10px] font-bold uppercase tracking-widest", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-white animate-pulse" }),
              "Lightning Fast"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-[26px] font-display font-extrabold text-white leading-tight", children: [
              "10 MINUTE",
              /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
              "DELIVERY"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/75 text-sm", children: "Groceries at your door, faster than ever." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: goToSearch,
                className: "mt-3 self-start bg-white rounded-xl px-5 py-2 text-sm font-bold text-primary transition-all hover:scale-105 active:scale-95",
                "data-ocid": "home.promo_shop_button",
                children: "Shop Now →"
              }
            )
          ]
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "pt-6", "data-ocid": "home.deals_section", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "section-header", children: "⚡ Featured Deals" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/search",
              className: "text-xs font-semibold text-primary hover:underline",
              "data-ocid": "home.deals_view_all_link",
              children: "View all"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "flex gap-3 overflow-x-auto px-4 pb-2",
            style: { scrollbarWidth: "none" },
            "data-ocid": "home.deals_list",
            children: dealProducts.map((product, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shrink-0 w-44", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              ProductCard,
              {
                product,
                onClick: () => goToProduct(product.id),
                "data-ocid": `home.deals.item.${i + 1}`
              }
            ) }, product.id))
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "section",
        {
          className: "pt-6 pb-6 mt-2 bg-muted/30",
          "data-ocid": "home.popular_section",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 mb-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "section-header", children: "🔥 Popular Picks" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: "/search",
                  className: "text-xs font-semibold text-primary hover:underline",
                  "data-ocid": "home.popular_view_all_link",
                  children: "View all"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "grid grid-cols-2 gap-3 px-4",
                "data-ocid": "home.popular_list",
                children: popularProducts.map((product, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  ProductCard,
                  {
                    product,
                    onClick: () => goToProduct(product.id),
                    "data-ocid": `home.popular.item.${i + 1}`
                  },
                  product.id
                ))
              }
            )
          ]
        }
      )
    ] }),
    totalItems > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed bottom-20 left-0 right-0 z-40 px-4 max-w-lg mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        className: "w-full bg-primary text-primary-foreground flex items-center justify-between px-4 py-3.5 rounded-2xl shadow-lg font-semibold text-sm active:scale-[0.98] transition-all",
        onClick: () => void navigate({ to: "/cart" }),
        "data-ocid": "home.view_cart_button",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "w-5 h-5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "View Cart" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            "$",
            totalPrice.toFixed(2),
            " • ",
            totalItems,
            " item",
            totalItems !== 1 ? "s" : ""
          ] })
        ]
      }
    ) })
  ] });
}
export {
  Home as default
};
