export default function Loading() {
  return (
    <div className="min-h-screen bg-neutral-50" role="status" aria-live="polite" aria-label="Loading">
      <div className="container-custom px-4 sm:px-6 lg:px-8 py-16 space-y-8 animate-pulse">
        {/* Page heading */}
        <div className="text-center space-y-4">
          <div className="h-10 w-2/3 max-w-lg mx-auto bg-neutral-200 rounded-lg" />
          <div className="h-4 w-1/2 max-w-md mx-auto bg-neutral-200 rounded" />
          <div className="h-4 w-1/3 max-w-sm mx-auto bg-neutral-200 rounded" />
        </div>

        {/* Content cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3].map((item) => (
            <div key={item} className="card">
              <div className="h-48 bg-neutral-200" />
              <div className="p-6 space-y-3">
                <div className="h-5 w-3/4 bg-neutral-200 rounded" />
                <div className="h-4 w-full bg-neutral-100 rounded" />
                <div className="h-4 w-5/6 bg-neutral-100 rounded" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
