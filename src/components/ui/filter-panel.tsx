export function FilterPanel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-2 py-3">
      {children}
    </div>
  );
}