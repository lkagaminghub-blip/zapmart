import { c as createLucideIcon, a as cn, j as jsxRuntimeExports } from "./index-xm2rmNX3.js";
import { P as Plus } from "./plus-BMXoLkZD.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["path", { d: "M5 12h14", key: "1ays0h" }]];
const Minus = createLucideIcon("minus", __iconNode);
function QuantitySelector({
  quantity,
  onIncrease,
  onDecrease,
  min = 0,
  max = 99,
  size = "md",
  className
}) {
  const btnClass = cn(
    "flex items-center justify-center rounded-full border border-primary text-primary transition-colors hover:bg-primary hover:text-primary-foreground active:scale-95",
    size === "sm" ? "w-6 h-6" : "w-8 h-8"
  );
  const numClass = cn(
    "font-bold text-foreground select-none",
    size === "sm" ? "text-sm w-6 text-center" : "text-base w-8 text-center"
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cn("flex items-center gap-1", className), children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        className: btnClass,
        onClick: (e) => {
          e.stopPropagation();
          e.preventDefault();
          onDecrease();
        },
        disabled: quantity <= min,
        "aria-label": "Decrease quantity",
        "data-ocid": "qty.decrease_button",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: size === "sm" ? "w-3 h-3" : "w-4 h-4" })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: numClass, children: quantity }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        className: btnClass,
        onClick: (e) => {
          e.stopPropagation();
          e.preventDefault();
          onIncrease();
        },
        disabled: quantity >= max,
        "aria-label": "Increase quantity",
        "data-ocid": "qty.increase_button",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: size === "sm" ? "w-3 h-3" : "w-4 h-4" })
      }
    )
  ] });
}
export {
  QuantitySelector as Q
};
