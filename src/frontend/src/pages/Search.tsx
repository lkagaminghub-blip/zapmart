import { useNavigate } from "@tanstack/react-router";
import { Search as SearchIcon, SlidersHorizontal, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Layout } from "../components/Layout";
import { ProductCard } from "../components/ui/ProductCard";
import { CATEGORIES, PRODUCTS, searchProducts } from "../data/products";
import type { Product } from "../types";

// ─── Types ──────────────────────────────────────────────────────────────────

type SortKey = "relevance" | "price_asc" | "price_desc";

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "relevance", label: "Relevance" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────

function getSearchParam(key: string): string {
  if (typeof window === "undefined") return "";
  return new URLSearchParams(window.location.search).get(key) ?? "";
}

function pushSearchParams(q: string, category: string) {
  const params = new URLSearchParams();
  if (q) params.set("q", q);
  if (category) params.set("category", category);
  const search = params.toString();
  const url = search ? `/search?${search}` : "/search";
  window.history.replaceState(null, "", url);
}

function applySort(products: Product[], sort: SortKey): Product[] {
  if (sort === "price_asc")
    return [...products].sort((a, b) => a.price - b.price);
  if (sort === "price_desc")
    return [...products].sort((a, b) => b.price - a.price);
  return products;
}

// ─── Component ───────────────────────────────────────────────────────────────

export default function Search() {
  const navigate = useNavigate();

  const [query, setQuery] = useState(() => getSearchParam("q"));
  const [activeCategory, setActiveCategory] = useState(() =>
    getSearchParam("category"),
  );
  const [sort, setSort] = useState<SortKey>("relevance");
  const [inputValue, setInputValue] = useState(() => getSearchParam("q"));
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const suggestionsRef = useRef<HTMLDivElement>(null);

  // Auto-focus on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Debounced query update — 200ms
  const handleInputChange = useCallback(
    (value: string) => {
      setInputValue(value);
      setShowSuggestions(value.length > 0);
      if (debounceRef.current) clearTimeout(debounceRef.current);
      debounceRef.current = setTimeout(() => {
        setQuery(value);
        pushSearchParams(value, activeCategory);
      }, 200);
    },
    [activeCategory],
  );

  const handleCategoryChange = useCallback(
    (slug: string) => {
      setActiveCategory(slug);
      pushSearchParams(query, slug);
    },
    [query],
  );

  // Close suggestions on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (
        suggestionsRef.current &&
        !suggestionsRef.current.contains(e.target as Node) &&
        !inputRef.current?.contains(e.target as Node)
      ) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  // Up to 5 matching suggestions
  const suggestions = useMemo<Product[]>(() => {
    if (inputValue.length < 1) return [];
    const q = inputValue.toLowerCase();
    return PRODUCTS.filter((p) => p.name.toLowerCase().includes(q)).slice(0, 5);
  }, [inputValue]);

  // Filtered + sorted results
  const filteredProducts = useMemo(() => {
    let results = query.trim() ? searchProducts(query) : [...PRODUCTS];
    if (activeCategory) {
      results = results.filter((p) => p.categorySlug === activeCategory);
    }
    return applySort(results, sort);
  }, [query, activeCategory, sort]);

  const handleClear = () => {
    setInputValue("");
    setQuery("");
    setShowSuggestions(false);
    pushSearchParams("", activeCategory);
    inputRef.current?.focus();
  };

  const handleSelectSuggestion = (product: Product) => {
    setInputValue(product.name);
    setQuery(product.name);
    setShowSuggestions(false);
    pushSearchParams(product.name, activeCategory);
  };

  const handleProductClick = (id: string) => {
    navigate({ to: "/product/$id", params: { id } });
  };

  const activeSortLabel =
    SORT_OPTIONS.find((o) => o.value === sort)?.label ?? "Relevance";

  return (
    <Layout noPadding>
      <div className="flex flex-col min-h-screen pb-24">
        {/* ── Sticky search bar ── */}
        <div className="sticky top-0 z-30 bg-card border-b border-border px-4 pt-4 pb-3 shadow-sm">
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none">
              <SearchIcon className="w-5 h-5" />
            </span>
            <input
              ref={inputRef}
              type="search"
              aria-label="Search for groceries"
              placeholder="Search for groceries, snacks, etc."
              value={inputValue}
              onChange={(e) => handleInputChange(e.target.value)}
              onFocus={() => inputValue.length > 0 && setShowSuggestions(true)}
              className="w-full h-12 pl-11 pr-10 rounded-xl bg-muted text-foreground placeholder:text-muted-foreground text-base focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all"
              data-ocid="search.search_input"
            />
            {inputValue && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={handleClear}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors p-1"
                data-ocid="search.clear_button"
              >
                <X className="w-4 h-4" />
              </button>
            )}

            {/* Smart suggestions dropdown */}
            <AnimatePresence>
              {showSuggestions && suggestions.length > 0 && (
                <motion.div
                  ref={suggestionsRef}
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.15 }}
                  className="absolute left-0 right-0 top-[calc(100%+6px)] bg-popover border border-border rounded-xl shadow-lg z-50 overflow-hidden"
                  data-ocid="search.suggestions.popover"
                >
                  {suggestions.map((product, i) => (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => handleSelectSuggestion(product)}
                      className="flex items-center gap-3 w-full px-4 py-2.5 text-left hover:bg-muted transition-colors"
                      data-ocid={`search.suggestion.item.${i + 1}`}
                    >
                      <img
                        src={product.imageUrl}
                        alt=""
                        className="w-9 h-9 rounded-lg object-cover flex-shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">
                          {product.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {product.category} · ${product.price.toFixed(2)}
                        </p>
                      </div>
                      {product.discountPercent && (
                        <span className="ml-auto flex-shrink-0 text-xs font-bold text-primary bg-primary/10 px-1.5 py-0.5 rounded-full">
                          {product.discountPercent}% OFF
                        </span>
                      )}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* ── Category filter chips ── */}
        <div className="bg-background border-b border-border px-4 py-3">
          <div
            className="flex gap-2 overflow-x-auto pb-0.5 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
            aria-label="Filter by category"
            data-ocid="search.category_filters"
          >
            <button
              type="button"
              onClick={() => handleCategoryChange("")}
              className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-semibold border transition-all ${
                activeCategory === ""
                  ? "bg-primary text-primary-foreground border-primary shadow-sm"
                  : "bg-background text-muted-foreground border-border hover:border-primary/40 hover:text-foreground"
              }`}
              data-ocid="search.category.all"
            >
              All
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryChange(cat.slug)}
                className={`flex-shrink-0 flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-semibold border transition-all ${
                  activeCategory === cat.slug
                    ? "bg-primary text-primary-foreground border-primary shadow-sm"
                    : "bg-background text-muted-foreground border-border hover:border-primary/40 hover:text-foreground"
                }`}
                data-ocid={`search.category.${cat.slug}`}
              >
                <span aria-hidden="true">{cat.emoji}</span>
                <span>{cat.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* ── Results header + sort ── */}
        <div className="flex items-center justify-between px-4 pt-4 pb-2 bg-background">
          <p
            className="text-sm text-muted-foreground font-medium"
            data-ocid="search.result_count"
          >
            <span className="text-foreground font-bold">
              {filteredProducts.length}
            </span>{" "}
            {filteredProducts.length === 1 ? "product" : "products"} found
          </p>

          {/* Sort dropdown */}
          <div className="relative" data-ocid="search.sort_dropdown">
            <button
              type="button"
              onClick={() => setSortOpen((prev) => !prev)}
              className="flex items-center gap-1.5 text-sm font-semibold text-foreground bg-card border border-border rounded-lg px-3 py-1.5 hover:border-primary/40 transition-colors"
              data-ocid="search.sort_button"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-muted-foreground" />
              {activeSortLabel}
            </button>
            <AnimatePresence>
              {sortOpen && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: -4 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -4 }}
                  transition={{ duration: 0.12 }}
                  className="absolute right-0 top-[calc(100%+6px)] bg-popover border border-border rounded-xl shadow-lg z-50 min-w-[190px] overflow-hidden"
                  data-ocid="search.sort.popover"
                >
                  {SORT_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => {
                        setSort(opt.value);
                        setSortOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
                        sort === opt.value
                          ? "bg-primary/10 text-primary font-semibold"
                          : "text-foreground hover:bg-muted"
                      }`}
                      data-ocid={`search.sort.${opt.value}`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* ── Product grid / empty state ── */}
        <div className="flex-1 px-4 pb-4 bg-background">
          {filteredProducts.length > 0 ? (
            <motion.div
              key={`${query}-${activeCategory}-${sort}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-2 gap-3"
              data-ocid="search.product_grid"
            >
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: Math.min(index * 0.04, 0.3),
                    duration: 0.2,
                  }}
                  data-ocid={`search.product.item.${index + 1}`}
                >
                  <ProductCard
                    product={product}
                    onClick={() => handleProductClick(product.id)}
                  />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="flex flex-col items-center justify-center py-20 text-center"
              data-ocid="search.empty_state"
            >
              <div className="text-5xl mb-4" aria-hidden="true">
                🔍
              </div>
              <h2 className="text-xl font-bold text-foreground mb-2 font-display">
                No results found
              </h2>
              <p className="text-muted-foreground text-sm mb-6 max-w-xs">
                {query ? (
                  <>
                    We couldn&apos;t find anything matching &ldquo;
                    <span className="font-semibold text-foreground">
                      {query}
                    </span>
                    &rdquo;. Try a different term.
                  </>
                ) : (
                  "No products in this category yet. Try another one."
                )}
              </p>
              <button
                type="button"
                onClick={() => {
                  setInputValue("");
                  setQuery("");
                  setActiveCategory("");
                  pushSearchParams("", "");
                }}
                className="px-6 py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 active:scale-95 transition-all"
                data-ocid="search.browse_all_button"
              >
                Browse all products
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </Layout>
  );
}
