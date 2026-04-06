import { Skeleton, SkeletonCard } from '@/components/ui/skeleton'

export default function BuscarLoading() {
  return (
    <div className="container-app py-8">
      <div className="max-w-4xl mx-auto">
        <Skeleton className="h-8 w-64 mb-6" />
        <Skeleton className="h-14 w-full rounded-xl mb-6" />
        <Skeleton className="h-5 w-32 mb-4" />
        <div className="space-y-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      </div>
    </div>
  )
}
