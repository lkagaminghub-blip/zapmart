import { d as useCart, j as jsxRuntimeExports, a as cn, S as ShoppingCart } from "./index-xm2rmNX3.js";
import { B as Badge } from "./AppBadge-CzO7BstD.js";
import { Q as QuantitySelector } from "./QuantitySelector-Bfl6wYr4.js";
function ProductCard({
  product,
  onClick,
  className,
  compact
}) {
  const { items, addItem, updateQuantity } = useCart();
  const cartItem = items.find((i) => i.product.id === product.id);
  const qty = (cartItem == null ? void 0 : cartItem.quantity) ?? 0;
  const handleAdd = (e) => {
    e.stopPropagation();
    addItem(product, 1);
  };
  const handleIncrease = () => updateQuantity(product.id, qty + 1);
  const handleDecrease = () => updateQuantity(product.id, qty - 1);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "article",
    {
      className: cn(
        "bg-card rounded-2xl border border-border overflow-hidden cursor-pointer transition-all duration-200 hover:shadow-md hover:border-primary/20 active:scale-[0.98] relative group",
        className
      ),
      "data-ocid": `product.${product.id}.card`,
      children: [
        product.discountPercent && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-2 left-2 z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "hot-pink", children: [
          product.discountPercent,
          "% OFF"
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            className: cn(
              "relative overflow-hidden bg-muted w-full block focus:outline-none",
              compact ? "h-28" : "h-36"
            ),
            onClick,
            "aria-label": `View ${product.name} details`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: product.imageUrl,
                alt: product.name,
                className: "w-full h-full object-cover transition-transform duration-300 group-hover:scale-105",
                loading: "lazy"
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-2.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              className: cn(
                "font-semibold text-foreground leading-tight line-clamp-2 text-left w-full bg-transparent border-0 p-0 cursor-pointer",
                compact ? "text-xs" : "text-sm"
              ),
              onClick,
              children: product.name
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: product.unit }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "span",
                {
                  className: cn(
                    "font-bold text-foreground",
                    compact ? "text-sm" : "text-base"
                  ),
                  children: [
                    "$",
                    product.price.toFixed(2)
                  ]
                }
              ),
              product.originalPrice && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground line-through ml-1", children: [
                "$",
                product.originalPrice.toFixed(2)
              ] })
            ] }),
            qty === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                className: "flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground transition-all hover:scale-110 active:scale-95",
                onClick: handleAdd,
                "aria-label": `Add ${product.name} to cart`,
                "data-ocid": `product.${product.id}.add_button`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "w-4 h-4" })
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
              QuantitySelector,
              {
                quantity: qty,
                onIncrease: handleIncrease,
                onDecrease: handleDecrease,
                size: "sm"
              }
            )
          ] })
        ] })
      ]
    }
  );
}
const CATEGORIES = [
  { id: "vegetables", name: "Vegetables", emoji: "🥦", slug: "vegetables" },
  { id: "fruits", name: "Fruits", emoji: "🍎", slug: "fruits" },
  { id: "dairy", name: "Dairy", emoji: "🥛", slug: "dairy" },
  { id: "bakery", name: "Bakery", emoji: "🍞", slug: "bakery" },
  { id: "beverages", name: "Beverages", emoji: "🥤", slug: "beverages" },
  { id: "snacks", name: "Snacks", emoji: "🥨", slug: "snacks" },
  { id: "meat", name: "Meat", emoji: "🥩", slug: "meat" },
  { id: "frozen", name: "Frozen", emoji: "🧊", slug: "frozen" }
];
const PRODUCTS = [
  // Vegetables
  {
    id: "v1",
    name: "Organic Gala Apples",
    description: "Crisp, sweet red apples — perfect for snacking",
    price: 4.99,
    originalPrice: 6.49,
    discountPercent: 23,
    unit: "1 kg",
    imageUrl: "https://picsum.photos/seed/apple/300/300",
    category: "Fruits",
    categorySlug: "fruits",
    inStock: true,
    isPopular: true,
    isDealOfDay: true,
    rating: 4.7,
    reviewCount: 312
  },
  {
    id: "v2",
    name: "Broccoli Crown",
    description: "Fresh-cut, vibrant green florets",
    price: 2.49,
    originalPrice: 3.29,
    discountPercent: 24,
    unit: "500 g",
    imageUrl: "https://picsum.photos/seed/broccoli/300/300",
    category: "Vegetables",
    categorySlug: "vegetables",
    inStock: true,
    isDealOfDay: true,
    rating: 4.5,
    reviewCount: 178
  },
  {
    id: "v3",
    name: "Baby Spinach",
    description: "Tender baby spinach leaves, triple-washed",
    price: 3.29,
    unit: "200 g",
    imageUrl: "https://picsum.photos/seed/spinach/300/300",
    category: "Vegetables",
    categorySlug: "vegetables",
    inStock: true,
    rating: 4.6,
    reviewCount: 220
  },
  {
    id: "v4",
    name: "Cherry Tomatoes",
    description: "Sweet on-the-vine cherry tomatoes",
    price: 2.99,
    originalPrice: 3.99,
    discountPercent: 25,
    unit: "400 g",
    imageUrl: "https://picsum.photos/seed/tomato/300/300",
    category: "Vegetables",
    categorySlug: "vegetables",
    inStock: true,
    isPopular: true,
    isDealOfDay: true,
    rating: 4.8,
    reviewCount: 405
  },
  {
    id: "v5",
    name: "English Cucumber",
    description: "Seedless, crisp European cucumber",
    price: 1.79,
    unit: "each",
    imageUrl: "https://picsum.photos/seed/cucumber/300/300",
    category: "Vegetables",
    categorySlug: "vegetables",
    inStock: true,
    rating: 4.3,
    reviewCount: 134
  },
  {
    id: "v6",
    name: "Sweet Bell Peppers",
    description: "Colorful trio: red, yellow, orange",
    price: 3.49,
    originalPrice: 4.49,
    discountPercent: 22,
    unit: "3 pack",
    imageUrl: "https://picsum.photos/seed/peppers/300/300",
    category: "Vegetables",
    categorySlug: "vegetables",
    inStock: true,
    rating: 4.7,
    reviewCount: 289
  },
  // Fruits
  {
    id: "f1",
    name: "Cavendish Bananas",
    description: "Perfectly ripe, naturally sweet bananas",
    price: 1.49,
    originalPrice: 1.99,
    discountPercent: 25,
    unit: "bunch ~1.2 kg",
    imageUrl: "https://picsum.photos/seed/banana/300/300",
    category: "Fruits",
    categorySlug: "fruits",
    inStock: true,
    isPopular: true,
    rating: 4.9,
    reviewCount: 521
  },
  {
    id: "f2",
    name: "Seedless Red Grapes",
    description: "Plump, juicy California red grapes",
    price: 5.49,
    originalPrice: 6.99,
    discountPercent: 21,
    unit: "750 g",
    imageUrl: "https://picsum.photos/seed/grapes/300/300",
    category: "Fruits",
    categorySlug: "fruits",
    inStock: true,
    isDealOfDay: true,
    rating: 4.7,
    reviewCount: 267
  },
  {
    id: "f3",
    name: "Hass Avocados",
    description: "Ripe & ready to eat, creamy texture",
    price: 4.29,
    unit: "2 pack",
    imageUrl: "https://picsum.photos/seed/avocado/300/300",
    category: "Fruits",
    categorySlug: "fruits",
    inStock: true,
    isPopular: true,
    rating: 4.8,
    reviewCount: 344
  },
  {
    id: "f4",
    name: "Strawberries",
    description: "Locally sourced, vine-ripened berries",
    price: 3.99,
    originalPrice: 5.49,
    discountPercent: 27,
    unit: "450 g",
    imageUrl: "https://picsum.photos/seed/strawberry/300/300",
    category: "Fruits",
    categorySlug: "fruits",
    inStock: true,
    isDealOfDay: true,
    isPopular: true,
    rating: 4.9,
    reviewCount: 612
  },
  {
    id: "f5",
    name: "Navel Oranges",
    description: "Juicy, seedless California navel oranges",
    price: 3.79,
    unit: "4 pack",
    imageUrl: "https://picsum.photos/seed/orange/300/300",
    category: "Fruits",
    categorySlug: "fruits",
    inStock: true,
    rating: 4.5,
    reviewCount: 198
  },
  // Dairy
  {
    id: "d1",
    name: "Whole Milk",
    description: "Farm-fresh whole milk, Grade A",
    price: 3.49,
    unit: "1 gallon",
    imageUrl: "https://picsum.photos/seed/milk/300/300",
    category: "Dairy",
    categorySlug: "dairy",
    inStock: true,
    isPopular: true,
    rating: 4.6,
    reviewCount: 892
  },
  {
    id: "d2",
    name: "Greek Yogurt",
    description: "High-protein plain Greek yogurt",
    price: 5.99,
    originalPrice: 7.49,
    discountPercent: 20,
    unit: "907 g",
    imageUrl: "https://picsum.photos/seed/yogurt/300/300",
    category: "Dairy",
    categorySlug: "dairy",
    inStock: true,
    isDealOfDay: true,
    rating: 4.8,
    reviewCount: 445
  },
  {
    id: "d3",
    name: "Salted Butter",
    description: "Creamy cultured European-style butter",
    price: 4.49,
    unit: "227 g",
    imageUrl: "https://picsum.photos/seed/butter/300/300",
    category: "Dairy",
    categorySlug: "dairy",
    inStock: true,
    rating: 4.7,
    reviewCount: 301
  },
  {
    id: "d4",
    name: "Cheddar Cheese",
    description: "Sharp white cheddar, aged 6 months",
    price: 6.99,
    originalPrice: 8.99,
    discountPercent: 22,
    unit: "400 g block",
    imageUrl: "https://picsum.photos/seed/cheese/300/300",
    category: "Dairy",
    categorySlug: "dairy",
    inStock: true,
    isPopular: true,
    isDealOfDay: true,
    rating: 4.9,
    reviewCount: 567
  },
  {
    id: "d5",
    name: "Free Range Eggs",
    description: "Cage-free, antibiotic-free brown eggs",
    price: 5.29,
    unit: "12 count",
    imageUrl: "https://picsum.photos/seed/eggs/300/300",
    category: "Dairy",
    categorySlug: "dairy",
    inStock: true,
    isPopular: true,
    rating: 4.8,
    reviewCount: 723
  },
  // Bakery
  {
    id: "b1",
    name: "Sourdough Boule",
    description: "Artisan sourdough with crackling crust",
    price: 6.49,
    originalPrice: 7.99,
    discountPercent: 19,
    unit: "750 g loaf",
    imageUrl: "https://picsum.photos/seed/sourdough/300/300",
    category: "Bakery",
    categorySlug: "bakery",
    inStock: true,
    isPopular: true,
    isDealOfDay: true,
    rating: 4.9,
    reviewCount: 389
  },
  {
    id: "b2",
    name: "Whole Wheat Bread",
    description: "Nutty, fiber-rich whole grain loaf",
    price: 4.29,
    unit: "680 g",
    imageUrl: "https://picsum.photos/seed/wheatbread/300/300",
    category: "Bakery",
    categorySlug: "bakery",
    inStock: true,
    rating: 4.5,
    reviewCount: 211
  },
  {
    id: "b3",
    name: "Butter Croissants",
    description: "Flaky French-style all-butter croissants",
    price: 5.99,
    originalPrice: 7.49,
    discountPercent: 20,
    unit: "4 pack",
    imageUrl: "https://picsum.photos/seed/croissant/300/300",
    category: "Bakery",
    categorySlug: "bakery",
    inStock: true,
    isPopular: true,
    rating: 4.8,
    reviewCount: 476
  },
  {
    id: "b4",
    name: "Blueberry Muffins",
    description: "Moist muffins bursting with wild blueberries",
    price: 4.99,
    unit: "6 pack",
    imageUrl: "https://picsum.photos/seed/muffin/300/300",
    category: "Bakery",
    categorySlug: "bakery",
    inStock: true,
    rating: 4.6,
    reviewCount: 187
  },
  // Beverages
  {
    id: "bv1",
    name: "Coca-Cola Zero, Zero",
    description: "Zero sugar, full cola taste — 6 cans",
    price: 12.99,
    originalPrice: 15.99,
    discountPercent: 19,
    unit: "6 × 355 ml",
    imageUrl: "https://picsum.photos/seed/coke/300/300",
    category: "Beverages",
    categorySlug: "beverages",
    inStock: true,
    isPopular: true,
    isDealOfDay: true,
    rating: 4.7,
    reviewCount: 834
  },
  {
    id: "bv2",
    name: "Orange Juice",
    description: "100% squeezed, no added sugar",
    price: 5.49,
    unit: "1.75 L",
    imageUrl: "https://picsum.photos/seed/oj/300/300",
    category: "Beverages",
    categorySlug: "beverages",
    inStock: true,
    isPopular: true,
    rating: 4.6,
    reviewCount: 312
  },
  {
    id: "bv3",
    name: "Sparkling Water",
    description: "Natural mineral sparkling water, unflavored",
    price: 6.99,
    originalPrice: 8.99,
    discountPercent: 22,
    unit: "12 × 500 ml",
    imageUrl: "https://picsum.photos/seed/sparkling/300/300",
    category: "Beverages",
    categorySlug: "beverages",
    inStock: true,
    isDealOfDay: true,
    rating: 4.5,
    reviewCount: 201
  },
  {
    id: "bv4",
    name: "Cold Brew Coffee",
    description: "Smooth, low-acid cold brew concentrate",
    price: 8.99,
    unit: "946 ml",
    imageUrl: "https://picsum.photos/seed/coldbrew/300/300",
    category: "Beverages",
    categorySlug: "beverages",
    inStock: true,
    isPopular: true,
    rating: 4.8,
    reviewCount: 423
  },
  {
    id: "bv5",
    name: "Green Kombucha",
    description: "Live cultures, ginger-lemon flavor",
    price: 3.99,
    originalPrice: 4.99,
    discountPercent: 20,
    unit: "473 ml",
    imageUrl: "https://picsum.photos/seed/kombucha/300/300",
    category: "Beverages",
    categorySlug: "beverages",
    inStock: true,
    rating: 4.4,
    reviewCount: 156
  },
  // Snacks
  {
    id: "s1",
    name: "Organic Snacks",
    description: "Lightly salted, stone-ground tortilla chips",
    price: 12.99,
    originalPrice: 15.49,
    discountPercent: 16,
    unit: "340 g",
    imageUrl: "https://picsum.photos/seed/chips/300/300",
    category: "Snacks",
    categorySlug: "snacks",
    inStock: true,
    isPopular: true,
    isDealOfDay: true,
    rating: 4.6,
    reviewCount: 678
  },
  {
    id: "s2",
    name: "Mixed Nuts",
    description: "Premium blend: cashews, almonds, pistachios",
    price: 11.99,
    unit: "500 g",
    imageUrl: "https://picsum.photos/seed/nuts/300/300",
    category: "Snacks",
    categorySlug: "snacks",
    inStock: true,
    isPopular: true,
    rating: 4.8,
    reviewCount: 543
  },
  {
    id: "s3",
    name: "Dark Chocolate Bar",
    description: "72% cacao, single-origin Ecuador",
    price: 4.49,
    originalPrice: 5.99,
    discountPercent: 25,
    unit: "100 g",
    imageUrl: "https://picsum.photos/seed/chocolate/300/300",
    category: "Snacks",
    categorySlug: "snacks",
    inStock: true,
    isDealOfDay: true,
    rating: 4.9,
    reviewCount: 891
  },
  {
    id: "s4",
    name: "Rice Crackers",
    description: "Crispy sesame rice crackers, lightly salted",
    price: 3.29,
    unit: "150 g",
    imageUrl: "https://picsum.photos/seed/crackers/300/300",
    category: "Snacks",
    categorySlug: "snacks",
    inStock: true,
    rating: 4.4,
    reviewCount: 213
  },
  {
    id: "s5",
    name: "Protein Granola Bars",
    description: "20g protein, peanut butter chocolate flavor",
    price: 7.99,
    originalPrice: 9.99,
    discountPercent: 20,
    unit: "5 pack",
    imageUrl: "https://picsum.photos/seed/granola/300/300",
    category: "Snacks",
    categorySlug: "snacks",
    inStock: true,
    isDealOfDay: true,
    rating: 4.7,
    reviewCount: 389
  },
  // Meat
  {
    id: "m1",
    name: "Chicken Breast",
    description: "Boneless, skinless, air-chilled chicken",
    price: 9.99,
    originalPrice: 12.99,
    discountPercent: 23,
    unit: "1 kg",
    imageUrl: "https://picsum.photos/seed/chicken/300/300",
    category: "Meat",
    categorySlug: "meat",
    inStock: true,
    isPopular: true,
    isDealOfDay: true,
    rating: 4.7,
    reviewCount: 654
  },
  {
    id: "m2",
    name: "Ground Beef 80/20",
    description: "Fresh-ground beef, perfect for burgers",
    price: 8.49,
    unit: "500 g",
    imageUrl: "https://picsum.photos/seed/beef/300/300",
    category: "Meat",
    categorySlug: "meat",
    inStock: true,
    isPopular: true,
    rating: 4.6,
    reviewCount: 421
  },
  {
    id: "m3",
    name: "Salmon Fillet",
    description: "Atlantic salmon, skin-on, sustainably sourced",
    price: 14.99,
    originalPrice: 18.99,
    discountPercent: 21,
    unit: "400 g",
    imageUrl: "https://picsum.photos/seed/salmon/300/300",
    category: "Meat",
    categorySlug: "meat",
    inStock: true,
    isDealOfDay: true,
    rating: 4.9,
    reviewCount: 312
  },
  {
    id: "m4",
    name: "Turkey Deli Slices",
    description: "Oven-roasted turkey breast, low sodium",
    price: 6.99,
    unit: "200 g",
    imageUrl: "https://picsum.photos/seed/turkey/300/300",
    category: "Meat",
    categorySlug: "meat",
    inStock: true,
    rating: 4.5,
    reviewCount: 187
  },
  // Frozen
  {
    id: "fr1",
    name: "Frozen Pizza Margherita",
    description: "Thin-crust Italian-style pizza, wood-fired",
    price: 7.99,
    originalPrice: 9.99,
    discountPercent: 20,
    unit: "350 g",
    imageUrl: "https://picsum.photos/seed/pizza/300/300",
    category: "Frozen",
    categorySlug: "frozen",
    inStock: true,
    isPopular: true,
    isDealOfDay: true,
    rating: 4.5,
    reviewCount: 567
  },
  {
    id: "fr2",
    name: "Frozen Edamame",
    description: "Ready-to-steam shelled edamame",
    price: 3.99,
    unit: "400 g",
    imageUrl: "https://picsum.photos/seed/edamame/300/300",
    category: "Frozen",
    categorySlug: "frozen",
    inStock: true,
    rating: 4.6,
    reviewCount: 234
  },
  {
    id: "fr3",
    name: "Acai Smoothie Pack",
    description: "Unsweetened organic acai, frozen packs",
    price: 8.99,
    originalPrice: 10.99,
    discountPercent: 18,
    unit: "4 × 100 g",
    imageUrl: "https://picsum.photos/seed/acai/300/300",
    category: "Frozen",
    categorySlug: "frozen",
    inStock: true,
    isDealOfDay: true,
    rating: 4.8,
    reviewCount: 401
  }
];
function getProductsByCategory(slug) {
  return PRODUCTS.filter((p) => p.categorySlug === slug);
}
function getDealOfDayProducts() {
  return PRODUCTS.filter((p) => p.isDealOfDay);
}
function getPopularProducts() {
  return PRODUCTS.filter((p) => p.isPopular);
}
function getProductById(id) {
  return PRODUCTS.find((p) => p.id === id);
}
function searchProducts(query) {
  const q = query.toLowerCase();
  return PRODUCTS.filter(
    (p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
  );
}
export {
  CATEGORIES as C,
  ProductCard as P,
  getPopularProducts as a,
  PRODUCTS as b,
  getProductById as c,
  getProductsByCategory as d,
  getDealOfDayProducts as g,
  searchProducts as s
};
