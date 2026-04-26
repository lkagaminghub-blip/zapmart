import { cn } from "@/lib/utils";
import { Link, useRouterState } from "@tanstack/react-router";
import { MapPin, ShoppingCart, Zap } from "lucide-react";
import { useCart } from "../hooks/useCart";
import { useGeolocation } from "../hooks/useGeolocation";
import { BottomNav } from "./BottomNav";

interface LayoutProps {
  children: React.ReactNode;
  hideHeader?: boolean;
  noPadding?: boolean;
}

export function Layout({ children, hideHeader, noPadding }: LayoutProps) {
  const { totalItems } = useCart();
  const { address } = useGeolocation();
  const { location } = useRouterState();
  const isCart = location.pathname === "/cart";

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {!hideHeader && (
        <header className="sticky top-0 z-40 bg-card border-b border-border shadow-sm">
          <div className="max-w-lg mx-auto px-4 py-3 flex items-center justify-between gap-3">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center gap-1.5 shrink-0"
              data-ocid="header.logo.link"
            >
              <div className="w-7 h-7 bg-primary rounded-lg flex items-center justify-center">
                <Zap
                  className="w-4 h-4 text-primary-foreground"
                  fill="currentColor"
                />
              </div>
              <span className="font-display font-bold text-lg text-foreground tracking-tight leading-none">
                ZapMart
              </span>
            </Link>

            {/* Address */}
            <button
              type="button"
              className="flex-1 flex items-start gap-1 min-w-0 text-left"
              data-ocid="header.address.button"
            >
              <MapPin className="w-3.5 h-3.5 text-primary mt-0.5 shrink-0" />
              <div className="min-w-0">
                <p className="text-[10px] text-muted-foreground leading-none">
                  Deliver to
                </p>
                <p className="text-xs font-semibold text-foreground truncate leading-snug mt-0.5">
                  {address}
                </p>
              </div>
            </button>

            {/* Cart icon */}
            <Link
              to="/cart"
              className="relative flex items-center justify-center w-9 h-9 rounded-full bg-muted hover:bg-primary/10 transition-colors"
              data-ocid="header.cart.link"
            >
              <ShoppingCart
                className={cn(
                  "w-5 h-5",
                  isCart ? "text-primary" : "text-foreground",
                )}
              />
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-primary text-primary-foreground text-[10px] font-bold rounded-full w-4.5 h-4.5 min-w-[18px] min-h-[18px] flex items-center justify-center leading-none">
                  {totalItems > 9 ? "9+" : totalItems}
                </span>
              )}
            </Link>
          </div>
        </header>
      )}

      <main
        className={cn("flex-1 max-w-lg mx-auto w-full", !noPadding && "pb-24")}
      >
        {children}
      </main>

      <BottomNav />

      <footer className="bg-muted/40 border-t border-border py-3 pb-24 text-center">
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
