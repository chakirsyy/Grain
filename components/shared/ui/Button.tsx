import { forwardRef } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const baseClasses =
  "inline-flex items-center justify-center rounded-lg font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 dark:focus-visible:ring-offset-grain-900";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-grain-600 text-white hover:bg-grain-700 focus-visible:ring-grain-500",
  secondary:
    "border border-grain-300 text-grain-700 hover:bg-grain-50 focus-visible:ring-grain-400 dark:border-grain-700 dark:text-grain-200 dark:hover:bg-grain-800",
  ghost:
    "text-grain-700 hover:bg-grain-100 focus-visible:ring-grain-400 dark:text-grain-200 dark:hover:bg-grain-800",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-sm",
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-6 text-base",
};

/**
 * Shared button styling. Use on a real <Button> or apply to a <Link> that
 * should look like a button (e.g. a navigation CTA), so both stay in sync.
 */
export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}) {
  return cn(baseClasses, variantClasses[variant], sizeClasses[size], className);
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", type, ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type ?? "button"}
        className={buttonClasses({ variant, size, className })}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export default Button;
