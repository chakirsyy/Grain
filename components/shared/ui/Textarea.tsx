import { forwardRef } from "react";
import { cn } from "@/lib/utils";

export type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>;

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, rows = 4, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        rows={rows}
        className={cn(
          "flex w-full rounded-lg border border-grain-300 bg-white px-3 py-2 text-sm text-grain-800 placeholder:text-grain-400 focus-visible:border-grain-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-grain-500/30 disabled:cursor-not-allowed disabled:opacity-50 dark:border-grain-700 dark:bg-grain-900 dark:text-grain-100",
          className,
        )}
        {...props}
      />
    );
  },
);
Textarea.displayName = "Textarea";

export default Textarea;
