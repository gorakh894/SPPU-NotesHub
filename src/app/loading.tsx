import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="container mx-auto flex-1 px-4 py-8 md:px-6 md:py-12">
      <div className="text-center mb-12 md:mb-16">
        <Skeleton className="h-12 md:h-16 w-3/4 mx-auto mb-4" />
        <Skeleton className="h-6 md:h-7 w-1/2 mx-auto" />
      </div>

      <div className="flex justify-center mb-8">
        <div className="flex gap-2">
          <Skeleton className="h-10 w-24" />
          <Skeleton className="h-10 w-24" />
          <Skeleton className="h-10 w-24" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="flex flex-col space-y-3">
            <Skeleton className="h-[250px] w-full rounded-xl" />
          </div>
        ))}
      </div>
    </div>
  );
}
