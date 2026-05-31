export default function ProductSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="aspect-[3/4] bg-[#111] shimmer mb-4" />
      <div className="h-4 bg-[#1a1a1a] shimmer w-3/4 mb-2" />
      <div className="h-3 bg-[#151515] shimmer w-1/3" />
    </div>
  );
}
