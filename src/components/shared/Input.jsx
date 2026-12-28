export function Input({ label, id, error, ...props }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="text-xs font-semibold uppercase tracking-wider text-muted">
          {label}
        </label>
      )}
      <input
        id={id}
        {...props}
        className={`h-11 rounded-button border bg-surface px-4 text-sm text-foreground placeholder:text-muted/60 transition-colors focus:outline-none focus:ring-2 focus:ring-brand/60 ${
          error ? "border-red-500/60" : "border-border hover:border-border/80"
        }`}
      />
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
}

export function Textarea({ label, id, error, rows = 5, ...props }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="text-xs font-semibold uppercase tracking-wider text-muted">
          {label}
        </label>
      )}
      <textarea
        id={id}
        rows={rows}
        {...props}
        className={`rounded-button border bg-surface px-4 py-3 text-sm text-foreground placeholder:text-muted/60 transition-colors focus:outline-none focus:ring-2 focus:ring-brand/60 ${
          error ? "border-red-500/60" : "border-border hover:border-border/80"
        }`}
      />
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
}