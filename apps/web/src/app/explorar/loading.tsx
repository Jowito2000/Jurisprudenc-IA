import { Skeleton } from '@/components/ui/skeleton'

export default function ExplorarLoading() {
  return (
    <div className="container-app py-8">
      <Skeleton className="h-8 w-64 mb-2" />
      <Skeleton className="h-5 w-96 mb-8" />
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="lg:w-96 space-y-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-16 w-full rounded-xl" />
          ))}
        </div>
        <div className="flex-1">
          <Skeleton className="h-64 w-full rounded-xl" />
        </div>
      </div>
    </div>
  )
}
