import { forwardRef } from "react";
import { cn } from "@/lib/utils";

export type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement>;

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <select
        ref={ref}
        className={cn(
          "flex h-10 w-full rounded-lg border border-grain-300 bg-white px-3 text-sm text-grain-800 focus-visible:border-grain-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-grain-500/30 disabled:cursor-not-allowed disabled:opacity-50 dark:border-grain-700 dark:bg-grain-900 dark:text-grain-100",
          className,
        )}
        {...props}
      >
        {children}
      </select>
    );
  },
);
Select.displayName = "Select";

export default Select;
