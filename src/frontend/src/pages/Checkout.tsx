import { Button } from "@/components/ui/AppButton";
import { useNavigate } from "@tanstack/react-router";
import { CheckCircle, MapPin, RefreshCw, ShoppingBag } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type React from "react";
import { Layout } from "../components/Layout";
import { useCart } from "../hooks/useCart";
import { useGeolocation } from "../hooks/useGeolocation";
import { useOrders } from "../hooks/useOrders";
import type { Address, Order, PaymentMethod } from "../types";

// ────────────────────────────────────────────────────────────────────────────
// Constants & helpers
// ────────────────────────────────────────────────────────────────────────────
const DELIVERY_FEE = 0.99;
const TAX_RATE = 0.05;

function generateOrderId(): string {
  return `ORD-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
}

function fmt(n: number) {
  return `$${n.toFixed(2)}`;
}

/** Best-effort parse of "Street, City, State" strings from Nominatim */
function parseGeoAddress(raw: string): {
  line1: string;
  city: string;
  pincode: string;
} {
  const parts = raw.split(",").map((s) => s.trim());
  return {
    line1: parts[0] ?? "",
    city: parts[1] ?? "",
    pincode: parts[2] ?? "",
  };
}

// ────────────────────────────────────────────────────────────────────────────
// Payment option definitions
// ────────────────────────────────────────────────────────────────────────────
interface PayOption {
  id: PaymentMethod;
  label: string;
  sublabel: string;
  badge: React.ReactNode;
}

const PAY_OPTIONS: PayOption[] = [
  {
    id: "upi",
    label: "UPI",
    sublabel: "Pay instantly with any UPI app",
    badge: (
      <span className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-extrabold text-xs tracking-tight">
        UPI
      </span>
    ),
  },
  {
    id: "card",
    label: "Credit / Debit Card",
    sublabel: "Visa, Mastercard, Amex accepted",
    badge: (
      <span className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
        <svg
          viewBox="0 0 32 22"
          className="w-7 h-5"
          fill="none"
          aria-label="Credit card"
        >
          <title>Credit card</title>
          <rect width="32" height="22" rx="3" fill="#1A56DB" />
          <rect y="5" width="32" height="5" fill="#FBBF24" />
          <rect x="4" y="14" width="8" height="2" rx="1" fill="white" />
        </svg>
      </span>
    ),
  },
  {
    id: "cod",
    label: "Cash on Delivery",
    sublabel: "Pay when your order arrives",
    badge: (
      <span className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 font-extrabold text-xs">
        COD
      </span>
    ),
  },
];

// ────────────────────────────────────────────────────────────────────────────
// Component
// ────────────────────────────────────────────────────────────────────────────
export default function Checkout() {
  const navigate = useNavigate();
  const { items, totalPrice, clearCart } = useCart();
  const { addOrder } = useOrders();
  const {
    address: geoAddress,
    loading: geoLoading,
    refresh,
  } = useGeolocation();

  // Address form — pre-filled from geolocation
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [pincode, setPincode] = useState("");
  const [landmark, setLandmark] = useState("");
  const geoApplied = useRef(false);

  // Sync address from geo once (when geo resolves)
  useEffect(() => {
    if (!geoLoading && !geoApplied.current && geoAddress) {
      const parsed = parseGeoAddress(geoAddress);
      setStreet(parsed.line1);
      setCity(parsed.city);
      setPincode(parsed.pincode);
      geoApplied.current = true;
    }
  }, [geoAddress, geoLoading]);

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod | null>(
    null,
  );
  const [placing, setPlacing] = useState(false);

  const subtotal = totalPrice;
  const tax = subtotal * TAX_RATE;
  const total = subtotal + DELIVERY_FEE + tax;

  const addressFilled =
    street.trim().length > 0 &&
    city.trim().length > 0 &&
    pincode.trim().length > 0;

  const canPlace = addressFilled && paymentMethod !== null && items.length > 0;

  async function handlePlaceOrder() {
    if (!canPlace || !paymentMethod) return;
    setPlacing(true);
    await new Promise<void>((r) => setTimeout(r, 1200));

    const now = new Date();
    const estDelivery = new Date(now.getTime() + 10 * 60 * 1000);
    const orderId = generateOrderId();

    const deliveryAddress: Address = {
      id: "addr-checkout",
      label: "Home",
      line1: street,
      line2: landmark || undefined,
      city,
      state: "",
      zip: pincode,
    };

    const order: Order = {
      id: orderId,
      items: items.map((ci) => ({
        product: ci.product,
        quantity: ci.quantity,
        priceAtOrder: ci.product.price,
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
          label: "Order Confirmed",
        },
      ],
    };

    addOrder(order);
    clearCart();
    setPlacing(false);
    void navigate({ to: "/order/$id", params: { id: orderId } });
  }

  // Empty cart guard
  if (items.length === 0 && !placing) {
    return (
      <Layout>
        <div
          className="flex flex-col items-center justify-center min-h-[60vh] gap-4 px-4 text-center"
          data-ocid="checkout.empty_state"
        >
          <ShoppingBag
            className="w-14 h-14 text-muted-foreground"
            strokeWidth={1.5}
          />
          <p className="text-lg font-semibold text-foreground">
            Your cart is empty
          </p>
          <p className="text-sm text-muted-foreground">
            Add items to get started
          </p>
          <Button
            variant="primary"
            size="md"
            onClick={() => void navigate({ to: "/" })}
            data-ocid="checkout.shop_now_button"
          >
            Shop Now
          </Button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div
        className="max-w-lg mx-auto px-4 pt-4 pb-24 space-y-5"
        data-ocid="checkout.page"
      >
        <h1 className="text-2xl font-bold text-foreground font-display">
          Checkout
        </h1>

        {/* ── Delivery Address ── */}
        <section
          className="card-elevated p-5 space-y-4"
          data-ocid="checkout.address.section"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-primary" />
              <h2 className="text-base font-semibold text-foreground">
                Delivery Address
              </h2>
            </div>
            <button
              type="button"
              onClick={refresh}
              disabled={geoLoading}
              aria-label="Detect location"
              className="flex items-center gap-1 text-xs text-primary font-medium disabled:opacity-50 hover:opacity-75 transition-smooth"
              data-ocid="checkout.address.detect_button"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${geoLoading ? "animate-spin" : ""}`}
              />
              {geoLoading ? "Detecting…" : "Detect"}
            </button>
          </div>

          <div className="space-y-3">
            <FormField
              id="street"
              label="Street / House No."
              required
              value={street}
              onChange={setStreet}
              placeholder="e.g. 42B Elm Street"
              ocid="checkout.address.street_input"
            />

            <div className="grid grid-cols-2 gap-3">
              <FormField
                id="city"
                label="City"
                required
                value={city}
                onChange={setCity}
                placeholder="New York"
                ocid="checkout.address.city_input"
              />
              <FormField
                id="pincode"
                label="Pincode / ZIP"
                required
                value={pincode}
                onChange={setPincode}
                placeholder="10001"
                ocid="checkout.address.pincode_input"
              />
            </div>

            <FormField
              id="landmark"
              label="Landmark"
              value={landmark}
              onChange={setLandmark}
              placeholder="Near Central Park"
              ocid="checkout.address.landmark_input"
            />
          </div>
        </section>

        {/* ── Order Summary ── */}
        <section
          className="card-elevated p-5 space-y-4"
          data-ocid="checkout.order_summary.section"
        >
          <h2 className="text-base font-semibold text-foreground">
            Order Summary
          </h2>

          <ul className="space-y-2.5">
            {items.map((ci, idx) => (
              <li
                key={ci.product.id}
                className="flex items-center justify-between"
                data-ocid={`checkout.order_summary.item.${idx + 1}`}
              >
                <span className="text-sm text-foreground truncate max-w-[65%]">
                  {ci.product.name}
                  <span className="text-muted-foreground">
                    {" "}
                    × {ci.quantity}
                  </span>
                </span>
                <span className="text-sm font-semibold text-foreground shrink-0">
                  {fmt(ci.product.price * ci.quantity)}
                </span>
              </li>
            ))}
          </ul>

          <div className="border-t border-border pt-3 space-y-2">
            <PriceLine label="Subtotal" value={fmt(subtotal)} />
            <PriceLine label="Delivery fee" value={fmt(DELIVERY_FEE)} />
            <PriceLine label="Tax (5%)" value={fmt(tax)} />
            <div className="flex justify-between items-center pt-2 border-t border-border">
              <span className="text-base font-bold text-foreground">Total</span>
              <span className="text-base font-extrabold text-primary">
                {fmt(total)}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-primary/5 border border-primary/20 rounded-xl px-3 py-2.5">
            <CheckCircle className="w-4 h-4 text-primary shrink-0" />
            <p className="text-xs text-primary font-medium">
              Estimated delivery in <strong>10 minutes</strong> 🚀
            </p>
          </div>
        </section>

        {/* ── Payment Method ── */}
        <section
          className="card-elevated p-5 space-y-3"
          data-ocid="checkout.payment.section"
        >
          <h2 className="text-base font-semibold text-foreground">
            Payment Method
          </h2>

          <fieldset className="border-0 p-0 m-0 space-y-2.5">
            <legend className="sr-only">Select payment method</legend>
            {PAY_OPTIONS.map((opt) => {
              const selected = paymentMethod === opt.id;
              return (
                <label
                  key={opt.id}
                  htmlFor={`pay-${opt.id}`}
                  className={[
                    "flex items-center gap-3 rounded-2xl border-2 px-4 py-3 cursor-pointer transition-smooth",
                    selected
                      ? "border-primary bg-primary/5 shadow-sm"
                      : "border-border bg-background hover:border-primary/40",
                  ].join(" ")}
                  data-ocid={`checkout.payment.${opt.id}_option`}
                >
                  <input
                    id={`pay-${opt.id}`}
                    type="radio"
                    name="paymentMethod"
                    value={opt.id}
                    checked={selected}
                    onChange={() => setPaymentMethod(opt.id)}
                    className="sr-only"
                  />
                  {opt.badge}
                  <div className="flex-1 min-w-0">
                    <p
                      className={`text-sm font-semibold ${
                        selected ? "text-primary" : "text-foreground"
                      }`}
                    >
                      {opt.label}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      {opt.sublabel}
                    </p>
                  </div>
                  {/* Visual radio dot */}
                  <span
                    className={[
                      "w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0",
                      selected
                        ? "border-primary"
                        : "border-muted-foreground/40",
                    ].join(" ")}
                    aria-hidden="true"
                  >
                    {selected && (
                      <span className="w-2.5 h-2.5 rounded-full bg-primary" />
                    )}
                  </span>
                </label>
              );
            })}
          </fieldset>
        </section>

        {/* ── Place Order CTA ── */}
        <div className="space-y-2 pt-1">
          {!canPlace && (
            <p
              className="text-xs text-center text-muted-foreground"
              data-ocid="checkout.validation_hint"
            >
              {!addressFilled
                ? "Fill in your full delivery address to continue."
                : !paymentMethod
                  ? "Select a payment method to continue."
                  : ""}
            </p>
          )}
          <Button
            variant="primary"
            size="lg"
            fullWidth
            disabled={!canPlace}
            loading={placing}
            onClick={() => void handlePlaceOrder()}
            data-ocid="checkout.place_order_button"
          >
            {placing ? "Placing your order…" : `Place Order · ${fmt(total)}`}
          </Button>
        </div>
      </div>
    </Layout>
  );
}

// ── Small helpers to keep JSX clean ──────────────────────────────────────────

interface FormFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  required?: boolean;
  ocid: string;
}

function FormField({
  id,
  label,
  value,
  onChange,
  placeholder,
  required,
  ocid,
}: FormFieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-xs font-medium text-muted-foreground mb-1"
      >
        {label}
        {required && <span className="text-primary ml-0.5">*</span>}
      </label>
      <input
        id={id}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-smooth"
        data-ocid={ocid}
      />
    </div>
  );
}

function PriceLine({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="text-foreground">{value}</span>
    </div>
  );
}
