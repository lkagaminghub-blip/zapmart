import { cn } from "@/lib/utils";
import { Link, useRouterState } from "@tanstack/react-router";
import { ClipboardList, Grid2x2, Home, ShoppingCart, User } from "lucide-react";
import type React from "react";
import { useCart } from "../hooks/useCart";

const NAV_ITEMS: {
  to: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  exact: boolean;
}[] = [
  { to: "/", label: "Home", icon: Home, exact: true },
  { to: "/search", label: "Search", icon: Grid2x2, exact: false },
  { to: "/cart", label: "Cart", icon: ShoppingCart, exact: false },
  { to: "/orders", label: "Orders", icon: ClipboardList, exact: false },
  { to: "/profile", label: "Profile", icon: User, exact: false },
];

export function BottomNav() {
  const { totalItems } = useCart();
  const { location } = useRouterState();
  const pathname = location.pathname;

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border safe-area-bottom"
      data-ocid="bottom_nav"
    >
      <div className="flex items-center justify-around px-2 pt-2 pb-3 max-w-lg mx-auto">
        {NAV_ITEMS.map(({ to, label, icon: Icon, exact }) => {
          const active = exact
            ? pathname === to
            : pathname.startsWith(to) && to !== "/";

          return (
            <Link
              key={to}
              to={to as "/"}
              className="relative flex flex-col items-center gap-1 py-1 px-3 min-w-[52px]"
              data-ocid={`bottom_nav.${label.toLowerCase()}.link`}
            >
              <div className="relative">
                <Icon
                  className={cn(
                    "w-6 h-6 transition-colors duration-200",
                    active ? "text-primary" : "text-muted-foreground",
                  )}
                />
                {label === "Cart" && totalItems > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-primary text-primary-foreground text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center leading-none">
                    {totalItems > 9 ? "9+" : totalItems}
                  </span>
                )}
              </div>
              <span
                className={cn(
                  "text-[10px] font-semibold transition-colors duration-200",
                  active ? "text-primary" : "text-muted-foreground",
                )}
              >
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
