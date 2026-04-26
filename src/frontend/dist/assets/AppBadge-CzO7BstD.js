import { j as jsxRuntimeExports, a as cn } from "./index-xm2rmNX3.js";
const variantClasses = {
  "hot-pink": "bg-primary text-primary-foreground",
  muted: "bg-muted text-muted-foreground",
  success: "bg-primary/15 text-primary",
  warning: "bg-accent/60 text-accent-foreground"
};
function Badge({
  children,
  variant = "hot-pink",
  className
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: cn(
        "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold leading-none",
        variantClasses[variant],
        className
      ),
      children
    }
  );
}
export {
  Badge as B
};
