export function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full bg-grain-100 px-2.5 py-0.5 text-xs font-medium text-grain-700 dark:bg-grain-800 dark:text-grain-200">
      {children}
    </span>
  );
}

export default Badge;
