export function LoadingSkeleton() {
  return (
    <div className="space-y-4">
      {[...Array(3)].map((_, i) => (
        <div key={i} className="bg-secondary rounded-lg p-4 border border-border animate-pulse">
          <div className="h-4 bg-muted rounded w-3/4 mb-3" />
          <div className="h-3 bg-muted rounded w-full mb-2" />
          <div className="h-3 bg-muted rounded w-5/6" />
        </div>
      ))}
    </div>
  )
}

export function StatCardSkeleton() {
  return (
    <div className="bg-card border border-border rounded-lg p-6 animate-pulse">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="h-4 bg-muted rounded w-32 mb-3" />
          <div className="h-8 bg-muted rounded w-24 mb-2" />
          <div className="h-3 bg-muted rounded w-20" />
        </div>
        <div className="w-12 h-12 bg-muted rounded-lg" />
      </div>
    </div>
  )
}
