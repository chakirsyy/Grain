export function PageHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-8 space-y-2">
      <h1 className="text-3xl font-bold tracking-tight text-grain-800 dark:text-grain-100">
        {title}
      </h1>
      {subtitle ? (
        <p className="text-grain-600 dark:text-grain-300">{subtitle}</p>
      ) : null}
    </div>
  );
}

export default PageHeader;
