import { Link, useNavigate } from "@tanstack/react-router";
import { Bell, MapPin, Search, ShoppingCart, Zap } from "lucide-react";
import { CategoryTile } from "../components/ui/CategoryTile";
import { ProductCard } from "../components/ui/ProductCard";
import { getDealOfDayProducts, getPopularProducts } from "../data/products";
import { useCart } from "../hooks/useCart";
import { useGeolocation } from "../hooks/useGeolocation";
import type { Category, Product } from "../types";

const HOME_CATEGORIES: Category[] = [
  { id: "fruits", name: "Fruits & Veggies", emoji: "🥦", slug: "fruits" },
  { id: "dairy", name: "Dairy", emoji: "🥛", slug: "dairy" },
  { id: "snacks", name: "Snacks", emoji: "🍿", slug: "snacks" },
  { id: "beverages", name: "Beverages", emoji: "🧃", slug: "beverages" },
  {
    id: "personal-care",
    name: "Personal Care",
    emoji: "🧴",
    slug: "personal-care",
  },
  { id: "other", name: "Other", emoji: "🛒", slug: "other" },
];

export default function Home() {
  const navigate = useNavigate();
  const { address, loading: locationLoading } = useGeolocation();
  const { totalItems, totalPrice } = useCart();

  const dealProducts: Product[] = getDealOfDayProducts().slice(0, 6);
  const popularProducts: Product[] = getPopularProducts().slice(0, 8);

  const goToSearch = () => void navigate({ to: "/search" });
  const goToCategory = (slug: string) =>
    void navigate({ to: "/search", search: { category: slug } });
  const goToProduct = (id: string) =>
    void navigate({ to: "/product/$id", params: { id } });

  return (
    <div className="flex flex-col min-h-screen bg-background pb-24">
      {/* ── Sticky Header ───────────────────────────────────────── */}
      <header
        className="sticky top-0 z-40 bg-card border-b border-border shadow-sm px-4 pt-3 pb-3"
        data-ocid="home.header"
      >
        {/* Brand + icons row */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-2xl font-display font-extrabold tracking-tight text-primary">
            ZapMart
          </span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label="Notifications"
              className="relative p-2 rounded-full hover:bg-muted transition-colors"
              data-ocid="home.notifications_button"
            >
              <Bell className="w-5 h-5 text-foreground" />
            </button>
            <Link
              to="/cart"
              className="relative p-2 rounded-full hover:bg-muted transition-colors"
              aria-label={`Cart — ${totalItems} items`}
              data-ocid="home.cart_button"
            >
              <ShoppingCart className="w-5 h-5 text-foreground" />
              {totalItems > 0 && (
                <span
                  className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] flex items-center justify-center rounded-full bg-primary text-primary-foreground text-[10px] font-bold px-1"
                  data-ocid="home.cart_count_badge"
                >
                  {totalItems}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* Delivery address */}
        <button
          type="button"
          className="flex items-center gap-1.5 text-left mb-3"
          aria-label="Change delivery address"
          data-ocid="home.address_button"
        >
          <MapPin className="w-3.5 h-3.5 shrink-0 text-primary" />
          <div className="leading-tight">
            <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold">
              Deliver to
            </p>
            <p className="text-sm font-semibold text-foreground truncate max-w-[240px]">
              {locationLoading ? "Detecting location…" : address}
            </p>
          </div>
        </button>

        {/* Search bar */}
        <button
          type="button"
          onClick={goToSearch}
          className="w-full flex items-center gap-3 bg-muted rounded-2xl px-4 py-3 border border-border hover:border-primary/30 transition-colors text-left"
          data-ocid="home.search_input"
          aria-label="Search for groceries"
        >
          <Search className="w-4 h-4 text-muted-foreground shrink-0" />
          <span className="text-sm text-muted-foreground">
            Search for groceries, snacks, etc.
          </span>
        </button>
      </header>

      {/* ── Page Body ───────────────────────────────────────────── */}
      <main className="flex-1">
        {/* Category Tiles */}
        <section className="px-4 pt-4" data-ocid="home.categories_section">
          <div
            className="flex gap-3 overflow-x-auto pb-1"
            style={{ scrollbarWidth: "none" }}
          >
            {HOME_CATEGORIES.map((cat) => (
              <CategoryTile
                key={cat.id}
                category={cat}
                onClick={() => goToCategory(cat.slug)}
              />
            ))}
          </div>
        </section>

        {/* Promo Banner */}
        <section className="px-4 pt-4" data-ocid="home.promo_banner">
          <div
            className="relative rounded-3xl overflow-hidden p-6 flex flex-col gap-1"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.58 0.26 325) 0%, oklch(0.46 0.24 300) 100%)",
            }}
          >
            <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-15 pointer-events-none">
              <Zap className="w-28 h-28 text-white" strokeWidth={1.2} />
            </div>
            <span className="inline-flex items-center gap-1.5 text-white/80 text-[10px] font-bold uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              Lightning Fast
            </span>
            <h2 className="text-[26px] font-display font-extrabold text-white leading-tight">
              10 MINUTE
              <br />
              DELIVERY
            </h2>
            <p className="text-white/75 text-sm">
              Groceries at your door, faster than ever.
            </p>
            <button
              type="button"
              onClick={goToSearch}
              className="mt-3 self-start bg-white rounded-xl px-5 py-2 text-sm font-bold text-primary transition-all hover:scale-105 active:scale-95"
              data-ocid="home.promo_shop_button"
            >
              Shop Now →
            </button>
          </div>
        </section>

        {/* Featured Deals */}
        <section className="pt-6" data-ocid="home.deals_section">
          <div className="flex items-center justify-between px-4 mb-3">
            <h2 className="section-header">⚡ Featured Deals</h2>
            <Link
              to="/search"
              className="text-xs font-semibold text-primary hover:underline"
              data-ocid="home.deals_view_all_link"
            >
              View all
            </Link>
          </div>
          <div
            className="flex gap-3 overflow-x-auto px-4 pb-2"
            style={{ scrollbarWidth: "none" }}
            data-ocid="home.deals_list"
          >
            {dealProducts.map((product, i) => (
              <div key={product.id} className="shrink-0 w-44">
                <ProductCard
                  product={product}
                  onClick={() => goToProduct(product.id)}
                  data-ocid={`home.deals.item.${i + 1}`}
                />
              </div>
            ))}
          </div>
        </section>

        {/* Popular Picks */}
        <section
          className="pt-6 pb-6 mt-2 bg-muted/30"
          data-ocid="home.popular_section"
        >
          <div className="flex items-center justify-between px-4 mb-3">
            <h2 className="section-header">🔥 Popular Picks</h2>
            <Link
              to="/search"
              className="text-xs font-semibold text-primary hover:underline"
              data-ocid="home.popular_view_all_link"
            >
              View all
            </Link>
          </div>
          <div
            className="grid grid-cols-2 gap-3 px-4"
            data-ocid="home.popular_list"
          >
            {popularProducts.map((product, i) => (
              <ProductCard
                key={product.id}
                product={product}
                onClick={() => goToProduct(product.id)}
                data-ocid={`home.popular.item.${i + 1}`}
              />
            ))}
          </div>
        </section>
      </main>

      {/* Floating cart bar */}
      {totalItems > 0 && (
        <div className="fixed bottom-20 left-0 right-0 z-40 px-4 max-w-lg mx-auto">
          <button
            type="button"
            className="w-full bg-primary text-primary-foreground flex items-center justify-between px-4 py-3.5 rounded-2xl shadow-lg font-semibold text-sm active:scale-[0.98] transition-all"
            onClick={() => void navigate({ to: "/cart" })}
            data-ocid="home.view_cart_button"
          >
            <div className="flex items-center gap-2">
              <ShoppingCart className="w-5 h-5" />
              <span>View Cart</span>
            </div>
            <span>
              ${totalPrice.toFixed(2)} • {totalItems} item
              {totalItems !== 1 ? "s" : ""}
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
