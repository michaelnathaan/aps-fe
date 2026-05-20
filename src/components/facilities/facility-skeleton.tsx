export default function FacilityCardSkeleton() {
  return (
    <div
      className="relative overflow-hidden rounded-2xl w-[480px] md:w-full aspect-[3/2] flex-shrink-0 snap-center bg-muted animate-pulse"
    >
      {/* IMAGE */}
      <div className="absolute inset-0 bg-muted-foreground/10" />

      {/* GRADIENT */}
      <div
        className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/40 to-transparent"
      />

      {/* CONTENT */}
      <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
        <div className="h-7 w-40 rounded bg-white/20" />

        <div className="mt-3 h-4 w-64 rounded bg-white/10" />

        <div className="mt-4 h-10 w-36 rounded-lg bg-white/20" />
      </div>
    </div>
  );
}