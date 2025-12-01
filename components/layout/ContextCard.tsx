export default function ContextCard({
  title,
  children,
}: {
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-surface border border-border rounded-md p-4">
      {title && (
        <h4 className="text-sm font-semibold text-text-primary mb-3">
          {title}
        </h4>
      )}
      <div className="text-sm text-text-secondary space-y-2">
        {children}
      </div>
    </div>
  );
}
