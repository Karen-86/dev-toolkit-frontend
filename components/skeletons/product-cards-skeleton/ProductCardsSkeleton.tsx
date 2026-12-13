import { Skeleton } from "@/components/ui/skeleton";

export function ProductCardsSkeleton() {
  return (
    <div className="products-card-group grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-2.5 gap-y-10">
      {[...Array(8)].map((_, index) => {
        return (
          <div key={index} className="flex flex-col space-y-3">
            <Skeleton className="min-h-[300px] min-w-[250px] rounded-xl" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-[250px]" />
              <Skeleton className="h-4 w-[200px]" />
            </div>
          </div>
        );
      })}
    </div>
  );
}
