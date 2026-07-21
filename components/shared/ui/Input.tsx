import { forwardRef } from "react";
import { cn } from "@/lib/utils";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = "text", ...props }, ref) => {
    return (
      <input
        ref={ref}
        type={type}
        className={cn(
          "flex h-10 w-full rounded-lg border border-grain-300 bg-white px-3 text-sm text-grain-800 placeholder:text-grain-400 focus-visible:border-grain-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-grain-500/30 disabled:cursor-not-allowed disabled:opacity-50 dark:border-grain-700 dark:bg-grain-900 dark:text-grain-100",
          className,
        )}
        {...props}
      />
    );
  },
);
Input.displayName = "Input";

export default Input;
