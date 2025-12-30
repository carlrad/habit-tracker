import { cn } from "../lib/utils";

export function Button({ children, variant = "primary", className, ...props }) {
  const baseStyles =
    "px-6 py-3 rounded-lg font-semibold transition-all duration-200";

  const variants = {
    primary:
      "bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg hover:shadow-xl",
    secondary:
      "bg-white text-indigo-600 border-2 border-indigo-600 hover:bg-indigo-50",
    ghost: "text-gray-600 hover:text-indigo-600 hover:bg-indigo-50",
  };

  return (
    <button className={cn(baseStyles, variants[variant], className)} {...props}>
      {children}
    </button>
  );
}
