import { Skeleton, SkeletonText } from '@/components/ui/skeleton'

export default function ResolucionLoading() {
  return (
    <div className="container-app py-8">
      <Skeleton className="h-8 w-96 mb-2" />
      <Skeleton className="h-5 w-64 mb-6" />

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1">
          <div className="bg-white rounded-xl border border-neutral-200 p-6">
            <div className="flex gap-4 mb-6 border-b border-neutral-200 pb-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <Skeleton key={i} className="h-8 w-24" />
              ))}
            </div>
            <SkeletonText lines={12} />
          </div>
        </div>
        <div className="lg:w-80">
          <div className="bg-white rounded-xl border border-neutral-200 p-5 space-y-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i}>
                <Skeleton className="h-3 w-16 mb-1" />
                <Skeleton className="h-5 w-full" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
