import { useNavigate } from "@tanstack/react-router";
import {
  CheckCircle,
  ChevronRight,
  ClipboardList,
  Edit2,
  HelpCircle,
  Info,
  Loader2,
  MapPin,
  Moon,
  Navigation,
  Package,
  Plus,
  Star,
  Trash2,
  X,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Layout } from "../components/Layout";
import { Badge } from "../components/ui/AppBadge";
import { Button } from "../components/ui/AppButton";
import { useGeolocation } from "../hooks/useGeolocation";
import { useOrders } from "../hooks/useOrders";

// ─── Types ───────────────────────────────────────────────────────────────────
interface ProfileData {
  name: string;
  phone: string;
}

interface SavedAddress {
  id: string;
  street: string;
  city: string;
  pincode: string;
  landmark: string;
  isDefault: boolean;
}

// ─── Storage helpers ──────────────────────────────────────────────────────────
const PROFILE_KEY = "zapmart_profile";
const ADDRESSES_KEY = "zapmart_addresses";

function loadProfile(): ProfileData {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    return raw
      ? (JSON.parse(raw) as ProfileData)
      : { name: "Guest User", phone: "" };
  } catch {
    return { name: "Guest User", phone: "" };
  }
}

function saveProfile(p: ProfileData) {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(p));
}

function loadAddresses(): SavedAddress[] {
  try {
    const raw = localStorage.getItem(ADDRESSES_KEY);
    return raw ? (JSON.parse(raw) as SavedAddress[]) : [];
  } catch {
    return [];
  }
}

function saveAddresses(list: SavedAddress[]) {
  localStorage.setItem(ADDRESSES_KEY, JSON.stringify(list));
}

// ─── Address Form ─────────────────────────────────────────────────────────────
interface AddressFormProps {
  initial?: SavedAddress;
  onSave: (addr: SavedAddress) => void;
  onCancel: () => void;
  geoLoading: boolean;
  onAutoFill: (cb: (street: string) => void) => void;
}

function AddressForm({
  initial,
  onSave,
  onCancel,
  geoLoading,
  onAutoFill,
}: AddressFormProps) {
  const [street, setStreet] = useState(initial?.street ?? "");
  const [city, setCity] = useState(initial?.city ?? "");
  const [pincode, setPincode] = useState(initial?.pincode ?? "");
  const [landmark, setLandmark] = useState(initial?.landmark ?? "");

  function handleAutoFill() {
    onAutoFill((resolved) => {
      const parts = resolved.split(",").map((s) => s.trim());
      setStreet(parts[0] ?? "");
      setCity(parts[1] ?? "");
    });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!street.trim() || !city.trim() || !pincode.trim()) return;
    onSave({
      id: initial?.id ?? `addr-${Date.now()}`,
      street: street.trim(),
      city: city.trim(),
      pincode: pincode.trim(),
      landmark: landmark.trim(),
      isDefault: initial?.isDefault ?? false,
    });
  }

  const inputCls =
    "w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all";

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-3 pt-1"
      data-ocid="address.form"
    >
      <div className="flex items-center justify-between">
        <button
          type="button"
          className="flex items-center gap-1.5 text-xs font-semibold text-primary hover:opacity-80 transition-opacity"
          onClick={handleAutoFill}
          disabled={geoLoading}
          data-ocid="address.autofill.button"
        >
          {geoLoading ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <Navigation className="w-3.5 h-3.5" />
          )}
          Use current location
        </button>
      </div>
      <input
        className={inputCls}
        placeholder="Street / Area"
        value={street}
        onChange={(e) => setStreet(e.target.value)}
        required
        data-ocid="address.street.input"
      />
      <div className="grid grid-cols-2 gap-2">
        <input
          className={inputCls}
          placeholder="City"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          required
          data-ocid="address.city.input"
        />
        <input
          className={inputCls}
          placeholder="Pincode"
          value={pincode}
          onChange={(e) => setPincode(e.target.value)}
          required
          inputMode="numeric"
          maxLength={10}
          data-ocid="address.pincode.input"
        />
      </div>
      <input
        className={inputCls}
        placeholder="Landmark (optional)"
        value={landmark}
        onChange={(e) => setLandmark(e.target.value)}
        data-ocid="address.landmark.input"
      />
      <div className="flex gap-2 pt-1">
        <Button
          type="submit"
          variant="primary"
          size="sm"
          className="flex-1"
          data-ocid="address.save.submit_button"
        >
          Save Address
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onCancel}
          data-ocid="address.cancel.cancel_button"
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}

// ─── Confirm Dialog ────────────────────────────────────────────────────────────
interface ConfirmDialogProps {
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

function ConfirmDialog({ message, onConfirm, onCancel }: ConfirmDialogProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-sm"
      data-ocid="confirm.dialog"
      onClick={onCancel}
      onKeyDown={(e) => e.key === "Escape" && onCancel()}
      role="presentation"
    >
      <div
        className="w-full max-w-md bg-card rounded-t-3xl p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.stopPropagation()}
      >
        <div className="w-10 h-1 bg-border rounded-full mx-auto mb-5" />
        <p className="text-base font-semibold text-foreground text-center mb-6">
          {message}
        </p>
        <div className="grid grid-cols-2 gap-3">
          <Button
            variant="outline"
            size="md"
            fullWidth
            onClick={onCancel}
            data-ocid="confirm.cancel_button"
          >
            Cancel
          </Button>
          <Button
            variant="primary"
            size="md"
            fullWidth
            onClick={onConfirm}
            data-ocid="confirm.confirm_button"
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
          >
            Confirm
          </Button>
        </div>
      </div>
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────
export default function Profile() {
  const navigate = useNavigate();
  const { orders } = useOrders();
  const {
    address: geoAddress,
    refresh: geoRefresh,
    loading: geoLoading,
  } = useGeolocation();

  const [profile, setProfile] = useState<ProfileData>(loadProfile);
  const [editingName, setEditingName] = useState(false);
  const [nameInput, setNameInput] = useState(profile.name);
  const nameInputRef = useRef<HTMLInputElement>(null);

  const [addresses, setAddresses] = useState<SavedAddress[]>(loadAddresses);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingAddr, setEditingAddr] = useState<SavedAddress | null>(null);

  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [clearSuccess, setClearSuccess] = useState(false);

  // Persist profile
  useEffect(() => {
    saveProfile(profile);
  }, [profile]);
  // Persist addresses
  useEffect(() => {
    saveAddresses(addresses);
  }, [addresses]);

  // Focus name input when editing
  useEffect(() => {
    if (editingName) nameInputRef.current?.focus();
  }, [editingName]);

  const commitName = useCallback(() => {
    const trimmed = nameInput.trim();
    if (trimmed) setProfile((p) => ({ ...p, name: trimmed }));
    else setNameInput(profile.name);
    setEditingName(false);
  }, [nameInput, profile.name]);

  // Address handlers
  const handleSaveAddress = useCallback((addr: SavedAddress) => {
    setAddresses((prev) => {
      const existing = prev.findIndex((a) => a.id === addr.id);
      if (existing >= 0) {
        const next = [...prev];
        next[existing] = addr;
        return next;
      }
      return [...prev, addr];
    });
    setShowAddForm(false);
    setEditingAddr(null);
  }, []);

  const handleDeleteAddress = useCallback((id: string) => {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
  }, []);

  const handleSetDefault = useCallback((id: string) => {
    setAddresses((prev) => prev.map((a) => ({ ...a, isDefault: a.id === id })));
  }, []);

  // Auto-fill address from geolocation
  const handleAutoFill = useCallback(
    (cb: (street: string) => void) => {
      geoRefresh();
      // Slight delay to let state update propagate
      setTimeout(() => cb(geoAddress), 1200);
    },
    [geoRefresh, geoAddress],
  );

  // Clear all data
  const handleClearData = useCallback(() => {
    localStorage.clear();
    setProfile({ name: "Guest User", phone: "" });
    setNameInput("Guest User");
    setAddresses([]);
    setShowClearConfirm(false);
    setClearSuccess(true);
    setTimeout(() => setClearSuccess(false), 3000);
  }, []);

  const initials = profile.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const defaultAddr = addresses.find((a) => a.isDefault);
  const totalSpent = orders.reduce((s, o) => s + o.totalPrice, 0);

  return (
    <Layout>
      <div className="px-4 pt-4 pb-24" data-ocid="profile.page">
        {/* ── Profile Header ───────────────────────────────────── */}
        <div
          className="bg-card border border-border rounded-2xl p-5 mb-4 flex items-center gap-4"
          data-ocid="profile.header.section"
        >
          {/* Avatar */}
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center text-xl font-bold text-foreground shrink-0 border-2 border-border">
            {initials || "G"}
          </div>

          {/* Name + edit */}
          <div className="flex-1 min-w-0">
            {editingName ? (
              <div className="flex items-center gap-2">
                <input
                  ref={nameInputRef}
                  className="flex-1 min-w-0 bg-background border border-input rounded-lg px-2.5 py-1.5 text-sm font-semibold text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  onBlur={commitName}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") commitName();
                    if (e.key === "Escape") {
                      setNameInput(profile.name);
                      setEditingName(false);
                    }
                  }}
                  maxLength={40}
                  data-ocid="profile.name.input"
                />
                <button
                  type="button"
                  onClick={commitName}
                  className="text-primary shrink-0"
                  aria-label="Save name"
                  data-ocid="profile.name.save_button"
                >
                  <CheckCircle className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                className="flex items-center gap-1.5 group"
                onClick={() => {
                  setNameInput(profile.name);
                  setEditingName(true);
                }}
                data-ocid="profile.name.edit_button"
              >
                <span className="font-bold text-lg text-foreground truncate">
                  {profile.name}
                </span>
                <Edit2 className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
              </button>
            )}
            <p className="text-xs text-muted-foreground mt-0.5">
              Tap name to edit
            </p>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setNameInput(profile.name);
              setEditingName(true);
            }}
            data-ocid="profile.edit_profile.button"
          >
            Edit Profile
          </Button>
        </div>

        {/* ── Stats ──────────────────────────────────────────────── */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div
            className="bg-card border border-border rounded-2xl p-4 text-center"
            data-ocid="profile.orders_stat.card"
          >
            <div className="flex items-center justify-center gap-1.5 mb-1">
              <Package className="w-4 h-4 text-primary" />
            </div>
            <p className="text-3xl font-bold text-primary">{orders.length}</p>
            <p className="text-xs text-muted-foreground mt-0.5">Total Orders</p>
          </div>
          <div
            className="bg-card border border-border rounded-2xl p-4 text-center"
            data-ocid="profile.spent_stat.card"
          >
            <div className="flex items-center justify-center gap-1.5 mb-1">
              <Star className="w-4 h-4 text-primary" />
            </div>
            <p className="text-3xl font-bold text-primary">
              ${totalSpent.toFixed(0)}
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">Total Spent</p>
          </div>
        </div>

        {/* ── Saved Addresses ─────────────────────────────────────── */}
        <section
          className="bg-card border border-border rounded-2xl mb-4 overflow-hidden"
          data-ocid="profile.addresses.section"
        >
          <div className="flex items-center justify-between px-4 py-3.5 border-b border-border">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" />
              <span className="font-bold text-sm text-foreground">
                Saved Addresses
              </span>
            </div>
            {!showAddForm && (
              <button
                type="button"
                className="flex items-center gap-1 text-xs text-primary font-semibold hover:opacity-80 transition-opacity"
                onClick={() => {
                  setShowAddForm(true);
                  setEditingAddr(null);
                }}
                data-ocid="profile.add_address.button"
              >
                <Plus className="w-3.5 h-3.5" />
                Add New
              </button>
            )}
          </div>

          {/* Add form */}
          {(showAddForm || editingAddr) && (
            <div className="px-4 py-3.5 border-b border-border bg-muted/30">
              <AddressForm
                initial={editingAddr ?? undefined}
                onSave={handleSaveAddress}
                onCancel={() => {
                  setShowAddForm(false);
                  setEditingAddr(null);
                }}
                geoLoading={geoLoading}
                onAutoFill={handleAutoFill}
              />
            </div>
          )}

          {/* Address list */}
          {addresses.length === 0 && !showAddForm && (
            <div
              className="flex flex-col items-center py-8 gap-2"
              data-ocid="profile.addresses.empty_state"
            >
              <MapPin className="w-8 h-8 text-muted-foreground/40" />
              <p className="text-sm text-muted-foreground">
                No saved addresses yet
              </p>
              <button
                type="button"
                className="text-xs text-primary font-semibold hover:opacity-80 mt-1"
                onClick={() => setShowAddForm(true)}
                data-ocid="profile.addresses.add_first.button"
              >
                + Add your first address
              </button>
            </div>
          )}

          {addresses.map((addr, i) => (
            <div
              key={addr.id}
              className={`px-4 py-3.5 border-b border-border last:border-0 ${editingAddr?.id === addr.id ? "hidden" : ""}`}
              data-ocid={`profile.address.item.${i + 1}`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <p className="text-sm font-semibold text-foreground truncate">
                      {addr.street}
                    </p>
                    {addr.isDefault && (
                      <Badge variant="hot-pink">Default</Badge>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {addr.city} — {addr.pincode}
                    {addr.landmark ? ` • ${addr.landmark}` : ""}
                  </p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  {!addr.isDefault && (
                    <button
                      type="button"
                      className="text-xs text-primary font-semibold hover:opacity-80 px-2 py-1 rounded-lg border border-primary/30 transition-opacity"
                      onClick={() => handleSetDefault(addr.id)}
                      data-ocid={`profile.set_default.button.${i + 1}`}
                    >
                      Set default
                    </button>
                  )}
                  <button
                    type="button"
                    className="p-1.5 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
                    onClick={() => {
                      setEditingAddr(addr);
                      setShowAddForm(false);
                    }}
                    aria-label="Edit address"
                    data-ocid={`profile.edit_address.button.${i + 1}`}
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    className="p-1.5 rounded-lg hover:bg-destructive/10 transition-colors text-muted-foreground hover:text-destructive"
                    onClick={() => handleDeleteAddress(addr.id)}
                    aria-label="Delete address"
                    data-ocid={`profile.delete_address.button.${i + 1}`}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}

          {/* Current geolocation address */}
          {defaultAddr === undefined && (
            <div className="px-4 py-3 border-t border-border bg-muted/20">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  <Navigation className="w-3.5 h-3.5 text-primary shrink-0" />
                  <p className="text-xs text-muted-foreground truncate">
                    {geoAddress}
                  </p>
                </div>
                <button
                  type="button"
                  className="text-xs text-primary font-semibold hover:opacity-80 shrink-0"
                  onClick={geoRefresh}
                  disabled={geoLoading}
                  data-ocid="profile.refresh_location.button"
                >
                  {geoLoading ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    "Refresh"
                  )}
                </button>
              </div>
            </div>
          )}
        </section>

        {/* ── Account Settings ─────────────────────────────────────── */}
        <section
          className="bg-card border border-border rounded-2xl mb-4 overflow-hidden"
          data-ocid="profile.settings.section"
        >
          <div className="px-4 py-3.5 border-b border-border">
            <span className="font-bold text-sm text-foreground">
              Account Settings
            </span>
          </div>

          {/* Dark Mode toggle (visual only) */}
          <div
            className="flex items-center gap-3 px-4 py-3.5 border-b border-border"
            data-ocid="profile.dark_mode.toggle"
          >
            <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
              <Moon className="w-4 h-4 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-foreground">Dark Mode</p>
              <p className="text-xs text-muted-foreground">Toggle appearance</p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked="false"
              className="w-10 h-6 rounded-full bg-muted border border-input relative transition-colors"
              data-ocid="profile.dark_mode.switch"
            >
              <span className="absolute left-0.5 top-0.5 w-5 h-5 rounded-full bg-card shadow-sm border border-border transition-transform" />
            </button>
          </div>

          {/* Orders */}
          <button
            type="button"
            className="w-full flex items-center gap-3 px-4 py-3.5 hover:bg-muted/50 transition-colors border-b border-border text-left"
            onClick={() => navigate({ to: "/orders" })}
            data-ocid="profile.my_orders.button"
          >
            <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
              <ClipboardList className="w-4 h-4 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-foreground">My Orders</p>
              <p className="text-xs text-muted-foreground">
                View order history
              </p>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0" />
          </button>

          {/* Help & Support */}
          <button
            type="button"
            className="w-full flex items-center gap-3 px-4 py-3.5 hover:bg-muted/50 transition-colors border-b border-border text-left"
            data-ocid="profile.help.button"
          >
            <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
              <HelpCircle className="w-4 h-4 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-foreground">
                Help & Support
              </p>
              <p className="text-xs text-muted-foreground">
                FAQs and contact us
              </p>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0" />
          </button>

          {/* About */}
          <div
            className="flex items-center gap-3 px-4 py-3.5"
            data-ocid="profile.about.section"
          >
            <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
              <Info className="w-4 h-4 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-foreground">
                About ZapMart
              </p>
              <p className="text-xs text-muted-foreground">Version 1.0.0</p>
            </div>
          </div>
        </section>

        {/* ── Danger Zone ─────────────────────────────────────────── */}
        <section
          className="bg-card border border-destructive/20 rounded-2xl mb-4 overflow-hidden"
          data-ocid="profile.danger.section"
        >
          <div className="px-4 py-3.5 border-b border-border">
            <span className="font-bold text-sm text-destructive">
              Data & Privacy
            </span>
          </div>
          {clearSuccess && (
            <div
              className="flex items-center gap-2 px-4 py-3 bg-green-50 border-b border-border"
              data-ocid="profile.clear_success.success_state"
            >
              <CheckCircle className="w-4 h-4 text-green-600 shrink-0" />
              <p className="text-xs font-semibold text-green-700">
                All app data cleared successfully.
              </p>
            </div>
          )}
          <button
            type="button"
            className="w-full flex items-center gap-3 px-4 py-4 hover:bg-destructive/5 transition-colors text-left"
            onClick={() => setShowClearConfirm(true)}
            data-ocid="profile.clear_data.delete_button"
          >
            <div className="w-8 h-8 bg-destructive/10 rounded-full flex items-center justify-center shrink-0">
              <X className="w-4 h-4 text-destructive" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-destructive">
                Clear App Data
              </p>
              <p className="text-xs text-muted-foreground">
                Removes orders, addresses & profile
              </p>
            </div>
          </button>
        </section>

        {/* ── CTA ──────────────────────────────────────────────────── */}
        <Button
          variant="primary"
          size="lg"
          fullWidth
          onClick={() => navigate({ to: "/" })}
          data-ocid="profile.shop_now.primary_button"
        >
          Start Shopping
        </Button>
      </div>

      {/* ── Confirm Dialog ─────────────────────────────────────────── */}
      {showClearConfirm && (
        <ConfirmDialog
          message="This will permanently delete all your orders, addresses, and profile data. Are you sure?"
          onConfirm={handleClearData}
          onCancel={() => setShowClearConfirm(false)}
        />
      )}
    </Layout>
  );
}
