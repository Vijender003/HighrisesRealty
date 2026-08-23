export default function Loading() {
  return (
    <div className="container-x pb-40 pt-44 md:pt-56" aria-busy="true" aria-label="Loading">
      <div className="skeleton-line h-2 w-24" />
      <div className="mt-8 space-y-4">
        <div className="skeleton-line h-16 w-full max-w-3xl" />
        <div className="skeleton-line h-16 w-2/3 max-w-xl" />
      </div>
      <div className="mt-14 grid gap-8 md:grid-cols-12">
        {[7, 5, 4, 8].map((span, i) => (
          <div key={i} className={`md:col-span-${span}`}>
            <div className="skeleton-line aspect-[4/3] w-full" />
            <div className="skeleton-line mt-5 h-2.5 w-1/2" />
            <div className="skeleton-line mt-2.5 h-3 w-2/3" />
          </div>
        ))}
      </div>
    </div>
  );
}
