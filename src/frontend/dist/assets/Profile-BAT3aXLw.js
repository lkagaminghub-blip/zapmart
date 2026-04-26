import { c as createLucideIcon, u as useNavigate, b as useGeolocation, r as reactExports, j as jsxRuntimeExports, e as Layout, M as MapPin, C as ClipboardList } from "./index-xm2rmNX3.js";
import { B as Badge } from "./AppBadge-CzO7BstD.js";
import { B as Button } from "./AppButton-5WLifLny.js";
import { u as useOrders } from "./useOrders-CJx4x42y.js";
import { C as CircleCheckBig } from "./circle-check-big-ZzbAwblF.js";
import { P as Package } from "./package-B8qlCjUp.js";
import { S as Star } from "./star-6aOLq-xo.js";
import { P as Plus } from "./plus-BMXoLkZD.js";
import { T as Trash2 } from "./trash-2-B0mukevP.js";
import { C as ChevronRight } from "./chevron-right-Cp33MntU.js";
import { X } from "./x-BmBPJPFD.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$5 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3", key: "1u773s" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
];
const CircleHelp = createLucideIcon("circle-help", __iconNode$5);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 16v-4", key: "1dtifu" }],
  ["path", { d: "M12 8h.01", key: "e9boi3" }]
];
const Info = createLucideIcon("info", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]];
const LoaderCircle = createLucideIcon("loader-circle", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z", key: "a7tn18" }]
];
const Moon = createLucideIcon("moon", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["polygon", { points: "3 11 22 2 13 21 11 13 3 11", key: "1ltx0t" }]
];
const Navigation = createLucideIcon("navigation", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ]
];
const Pen = createLucideIcon("pen", __iconNode);
const PROFILE_KEY = "zapmart_profile";
const ADDRESSES_KEY = "zapmart_addresses";
function loadProfile() {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    return raw ? JSON.parse(raw) : { name: "Guest User", phone: "" };
  } catch {
    return { name: "Guest User", phone: "" };
  }
}
function saveProfile(p) {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(p));
}
function loadAddresses() {
  try {
    const raw = localStorage.getItem(ADDRESSES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}
function saveAddresses(list) {
  localStorage.setItem(ADDRESSES_KEY, JSON.stringify(list));
}
function AddressForm({
  initial,
  onSave,
  onCancel,
  geoLoading,
  onAutoFill
}) {
  const [street, setStreet] = reactExports.useState((initial == null ? void 0 : initial.street) ?? "");
  const [city, setCity] = reactExports.useState((initial == null ? void 0 : initial.city) ?? "");
  const [pincode, setPincode] = reactExports.useState((initial == null ? void 0 : initial.pincode) ?? "");
  const [landmark, setLandmark] = reactExports.useState((initial == null ? void 0 : initial.landmark) ?? "");
  function handleAutoFill() {
    onAutoFill((resolved) => {
      const parts = resolved.split(",").map((s) => s.trim());
      setStreet(parts[0] ?? "");
      setCity(parts[1] ?? "");
    });
  }
  function handleSubmit(e) {
    e.preventDefault();
    if (!street.trim() || !city.trim() || !pincode.trim()) return;
    onSave({
      id: (initial == null ? void 0 : initial.id) ?? `addr-${Date.now()}`,
      street: street.trim(),
      city: city.trim(),
      pincode: pincode.trim(),
      landmark: landmark.trim(),
      isDefault: (initial == null ? void 0 : initial.isDefault) ?? false
    });
  }
  const inputCls = "w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "form",
    {
      onSubmit: handleSubmit,
      className: "space-y-3 pt-1",
      "data-ocid": "address.form",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "flex items-center gap-1.5 text-xs font-semibold text-primary hover:opacity-80 transition-opacity",
            onClick: handleAutoFill,
            disabled: geoLoading,
            "data-ocid": "address.autofill.button",
            children: [
              geoLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Navigation, { className: "w-3.5 h-3.5" }),
              "Use current location"
            ]
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            className: inputCls,
            placeholder: "Street / Area",
            value: street,
            onChange: (e) => setStreet(e.target.value),
            required: true,
            "data-ocid": "address.street.input"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              className: inputCls,
              placeholder: "City",
              value: city,
              onChange: (e) => setCity(e.target.value),
              required: true,
              "data-ocid": "address.city.input"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              className: inputCls,
              placeholder: "Pincode",
              value: pincode,
              onChange: (e) => setPincode(e.target.value),
              required: true,
              inputMode: "numeric",
              maxLength: 10,
              "data-ocid": "address.pincode.input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            className: inputCls,
            placeholder: "Landmark (optional)",
            value: landmark,
            onChange: (e) => setLandmark(e.target.value),
            "data-ocid": "address.landmark.input"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "submit",
              variant: "primary",
              size: "sm",
              className: "flex-1",
              "data-ocid": "address.save.submit_button",
              children: "Save Address"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              variant: "outline",
              size: "sm",
              onClick: onCancel,
              "data-ocid": "address.cancel.cancel_button",
              children: "Cancel"
            }
          )
        ] })
      ]
    }
  );
}
function ConfirmDialog({ message, onConfirm, onCancel }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-sm",
      "data-ocid": "confirm.dialog",
      onClick: onCancel,
      onKeyDown: (e) => e.key === "Escape" && onCancel(),
      role: "presentation",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "w-full max-w-md bg-card rounded-t-3xl p-6 shadow-2xl",
          onClick: (e) => e.stopPropagation(),
          onKeyDown: (e) => e.stopPropagation(),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-1 bg-border rounded-full mx-auto mb-5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base font-semibold text-foreground text-center mb-6", children: message }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "outline",
                  size: "md",
                  fullWidth: true,
                  onClick: onCancel,
                  "data-ocid": "confirm.cancel_button",
                  children: "Cancel"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "primary",
                  size: "md",
                  fullWidth: true,
                  onClick: onConfirm,
                  "data-ocid": "confirm.confirm_button",
                  className: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
                  children: "Confirm"
                }
              )
            ] })
          ]
        }
      )
    }
  );
}
function Profile() {
  const navigate = useNavigate();
  const { orders } = useOrders();
  const {
    address: geoAddress,
    refresh: geoRefresh,
    loading: geoLoading
  } = useGeolocation();
  const [profile, setProfile] = reactExports.useState(loadProfile);
  const [editingName, setEditingName] = reactExports.useState(false);
  const [nameInput, setNameInput] = reactExports.useState(profile.name);
  const nameInputRef = reactExports.useRef(null);
  const [addresses, setAddresses] = reactExports.useState(loadAddresses);
  const [showAddForm, setShowAddForm] = reactExports.useState(false);
  const [editingAddr, setEditingAddr] = reactExports.useState(null);
  const [showClearConfirm, setShowClearConfirm] = reactExports.useState(false);
  const [clearSuccess, setClearSuccess] = reactExports.useState(false);
  reactExports.useEffect(() => {
    saveProfile(profile);
  }, [profile]);
  reactExports.useEffect(() => {
    saveAddresses(addresses);
  }, [addresses]);
  reactExports.useEffect(() => {
    var _a;
    if (editingName) (_a = nameInputRef.current) == null ? void 0 : _a.focus();
  }, [editingName]);
  const commitName = reactExports.useCallback(() => {
    const trimmed = nameInput.trim();
    if (trimmed) setProfile((p) => ({ ...p, name: trimmed }));
    else setNameInput(profile.name);
    setEditingName(false);
  }, [nameInput, profile.name]);
  const handleSaveAddress = reactExports.useCallback((addr) => {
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
  const handleDeleteAddress = reactExports.useCallback((id) => {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
  }, []);
  const handleSetDefault = reactExports.useCallback((id) => {
    setAddresses((prev) => prev.map((a) => ({ ...a, isDefault: a.id === id })));
  }, []);
  const handleAutoFill = reactExports.useCallback(
    (cb) => {
      geoRefresh();
      setTimeout(() => cb(geoAddress), 1200);
    },
    [geoRefresh, geoAddress]
  );
  const handleClearData = reactExports.useCallback(() => {
    localStorage.clear();
    setProfile({ name: "Guest User", phone: "" });
    setNameInput("Guest User");
    setAddresses([]);
    setShowClearConfirm(false);
    setClearSuccess(true);
    setTimeout(() => setClearSuccess(false), 3e3);
  }, []);
  const initials = profile.name.split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2);
  const defaultAddr = addresses.find((a) => a.isDefault);
  const totalSpent = orders.reduce((s, o) => s + o.totalPrice, 0);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pt-4 pb-24", "data-ocid": "profile.page", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card border border-border rounded-2xl p-5 mb-4 flex items-center gap-4",
          "data-ocid": "profile.header.section",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 bg-muted rounded-full flex items-center justify-center text-xl font-bold text-foreground shrink-0 border-2 border-border", children: initials || "G" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              editingName ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    ref: nameInputRef,
                    className: "flex-1 min-w-0 bg-background border border-input rounded-lg px-2.5 py-1.5 text-sm font-semibold text-foreground focus:outline-none focus:ring-2 focus:ring-ring",
                    value: nameInput,
                    onChange: (e) => setNameInput(e.target.value),
                    onBlur: commitName,
                    onKeyDown: (e) => {
                      if (e.key === "Enter") commitName();
                      if (e.key === "Escape") {
                        setNameInput(profile.name);
                        setEditingName(false);
                      }
                    },
                    maxLength: 40,
                    "data-ocid": "profile.name.input"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: commitName,
                    className: "text-primary shrink-0",
                    "aria-label": "Save name",
                    "data-ocid": "profile.name.save_button",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-5 h-5" })
                  }
                )
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  className: "flex items-center gap-1.5 group",
                  onClick: () => {
                    setNameInput(profile.name);
                    setEditingName(true);
                  },
                  "data-ocid": "profile.name.edit_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-lg text-foreground truncate", children: profile.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { className: "w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors" })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Tap name to edit" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                size: "sm",
                onClick: () => {
                  setNameInput(profile.name);
                  setEditingName(true);
                },
                "data-ocid": "profile.edit_profile.button",
                children: "Edit Profile"
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3 mb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "bg-card border border-border rounded-2xl p-4 text-center",
            "data-ocid": "profile.orders_stat.card",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center gap-1.5 mb-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-4 h-4 text-primary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-3xl font-bold text-primary", children: orders.length }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Total Orders" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "bg-card border border-border rounded-2xl p-4 text-center",
            "data-ocid": "profile.spent_stat.card",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center gap-1.5 mb-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-4 h-4 text-primary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-3xl font-bold text-primary", children: [
                "$",
                totalSpent.toFixed(0)
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Total Spent" })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "section",
        {
          className: "bg-card border border-border rounded-2xl mb-4 overflow-hidden",
          "data-ocid": "profile.addresses.section",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 py-3.5 border-b border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-4 h-4 text-primary" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-sm text-foreground", children: "Saved Addresses" })
              ] }),
              !showAddForm && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  className: "flex items-center gap-1 text-xs text-primary font-semibold hover:opacity-80 transition-opacity",
                  onClick: () => {
                    setShowAddForm(true);
                    setEditingAddr(null);
                  },
                  "data-ocid": "profile.add_address.button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3.5 h-3.5" }),
                    "Add New"
                  ]
                }
              )
            ] }),
            (showAddForm || editingAddr) && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-3.5 border-b border-border bg-muted/30", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              AddressForm,
              {
                initial: editingAddr ?? void 0,
                onSave: handleSaveAddress,
                onCancel: () => {
                  setShowAddForm(false);
                  setEditingAddr(null);
                },
                geoLoading,
                onAutoFill: handleAutoFill
              }
            ) }),
            addresses.length === 0 && !showAddForm && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex flex-col items-center py-8 gap-2",
                "data-ocid": "profile.addresses.empty_state",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-8 h-8 text-muted-foreground/40" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No saved addresses yet" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      className: "text-xs text-primary font-semibold hover:opacity-80 mt-1",
                      onClick: () => setShowAddForm(true),
                      "data-ocid": "profile.addresses.add_first.button",
                      children: "+ Add your first address"
                    }
                  )
                ]
              }
            ),
            addresses.map((addr, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: `px-4 py-3.5 border-b border-border last:border-0 ${(editingAddr == null ? void 0 : editingAddr.id) === addr.id ? "hidden" : ""}`,
                "data-ocid": `profile.address.item.${i + 1}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-0.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground truncate", children: addr.street }),
                      addr.isDefault && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "hot-pink", children: "Default" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                      addr.city,
                      " — ",
                      addr.pincode,
                      addr.landmark ? ` • ${addr.landmark}` : ""
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 shrink-0", children: [
                    !addr.isDefault && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        className: "text-xs text-primary font-semibold hover:opacity-80 px-2 py-1 rounded-lg border border-primary/30 transition-opacity",
                        onClick: () => handleSetDefault(addr.id),
                        "data-ocid": `profile.set_default.button.${i + 1}`,
                        children: "Set default"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        className: "p-1.5 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground",
                        onClick: () => {
                          setEditingAddr(addr);
                          setShowAddForm(false);
                        },
                        "aria-label": "Edit address",
                        "data-ocid": `profile.edit_address.button.${i + 1}`,
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { className: "w-3.5 h-3.5" })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        className: "p-1.5 rounded-lg hover:bg-destructive/10 transition-colors text-muted-foreground hover:text-destructive",
                        onClick: () => handleDeleteAddress(addr.id),
                        "aria-label": "Delete address",
                        "data-ocid": `profile.delete_address.button.${i + 1}`,
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" })
                      }
                    )
                  ] })
                ] })
              },
              addr.id
            )),
            defaultAddr === void 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-3 border-t border-border bg-muted/20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-1 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Navigation, { className: "w-3.5 h-3.5 text-primary shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: geoAddress })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  className: "text-xs text-primary font-semibold hover:opacity-80 shrink-0",
                  onClick: geoRefresh,
                  disabled: geoLoading,
                  "data-ocid": "profile.refresh_location.button",
                  children: geoLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin" }) : "Refresh"
                }
              )
            ] }) })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "section",
        {
          className: "bg-card border border-border rounded-2xl mb-4 overflow-hidden",
          "data-ocid": "profile.settings.section",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-3.5 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-sm text-foreground", children: "Account Settings" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-center gap-3 px-4 py-3.5 border-b border-border",
                "data-ocid": "profile.dark_mode.toggle",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Moon, { className: "w-4 h-4 text-primary" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "Dark Mode" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Toggle appearance" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      role: "switch",
                      "aria-checked": "false",
                      className: "w-10 h-6 rounded-full bg-muted border border-input relative transition-colors",
                      "data-ocid": "profile.dark_mode.switch",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute left-0.5 top-0.5 w-5 h-5 rounded-full bg-card shadow-sm border border-border transition-transform" })
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                className: "w-full flex items-center gap-3 px-4 py-3.5 hover:bg-muted/50 transition-colors border-b border-border text-left",
                onClick: () => navigate({ to: "/orders" }),
                "data-ocid": "profile.my_orders.button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "w-4 h-4 text-primary" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "My Orders" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "View order history" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4 text-muted-foreground shrink-0" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                className: "w-full flex items-center gap-3 px-4 py-3.5 hover:bg-muted/50 transition-colors border-b border-border text-left",
                "data-ocid": "profile.help.button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleHelp, { className: "w-4 h-4 text-primary" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "Help & Support" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "FAQs and contact us" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4 text-muted-foreground shrink-0" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-center gap-3 px-4 py-3.5",
                "data-ocid": "profile.about.section",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { className: "w-4 h-4 text-primary" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "About ZapMart" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Version 1.0.0" })
                  ] })
                ]
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "section",
        {
          className: "bg-card border border-destructive/20 rounded-2xl mb-4 overflow-hidden",
          "data-ocid": "profile.danger.section",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-3.5 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-sm text-destructive", children: "Data & Privacy" }) }),
            clearSuccess && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-center gap-2 px-4 py-3 bg-green-50 border-b border-border",
                "data-ocid": "profile.clear_success.success_state",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-4 h-4 text-green-600 shrink-0" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-green-700", children: "All app data cleared successfully." })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                className: "w-full flex items-center gap-3 px-4 py-4 hover:bg-destructive/5 transition-colors text-left",
                onClick: () => setShowClearConfirm(true),
                "data-ocid": "profile.clear_data.delete_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 bg-destructive/10 rounded-full flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4 text-destructive" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-destructive", children: "Clear App Data" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Removes orders, addresses & profile" })
                  ] })
                ]
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          variant: "primary",
          size: "lg",
          fullWidth: true,
          onClick: () => navigate({ to: "/" }),
          "data-ocid": "profile.shop_now.primary_button",
          children: "Start Shopping"
        }
      )
    ] }),
    showClearConfirm && /* @__PURE__ */ jsxRuntimeExports.jsx(
      ConfirmDialog,
      {
        message: "This will permanently delete all your orders, addresses, and profile data. Are you sure?",
        onConfirm: handleClearData,
        onCancel: () => setShowClearConfirm(false)
      }
    )
  ] });
}
export {
  Profile as default
};
