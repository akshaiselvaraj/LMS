export function SkeletonBlock({ className = "" }: { className?: string }) {
  return <span className={"skeleton block " + className} aria-hidden="true" />;
}

export function SkeletonCourseCard() {
  return (
    <div className="card overflow-hidden" aria-hidden="true">
      <SkeletonBlock className="h-28 w-full rounded-none" />
      <div className="p-5">
        <SkeletonBlock className="h-5 w-4/5" />
        <SkeletonBlock className="mt-2 h-4 w-full" />
        <SkeletonBlock className="mt-1 h-4 w-2/3" />
        <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
          <SkeletonBlock className="h-3 w-24" />
          <SkeletonBlock className="h-3 w-16" />
        </div>
      </div>
    </div>
  );
}

export function SkeletonCourseGrid({ count = 6 }: { count?: number }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" role="status" aria-label="Loading courses">
      {Array.from({ length: count }, (_, i) => <SkeletonCourseCard key={i} />)}
    </div>
  );
}

export function SkeletonRow() {
  return (
    <div className="card p-6" aria-hidden="true">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SkeletonBlock className="h-5 w-1/3" />
        <SkeletonBlock className="h-5 w-20" />
      </div>
      <SkeletonBlock className="mt-4 h-3 w-1/2" />
    </div>
  );
}

export function SkeletonRowList({ count = 3 }: { count?: number }) {
  return (
    <div className="space-y-4" role="status" aria-label="Loading">
      {Array.from({ length: count }, (_, i) => <SkeletonRow key={i} />)}
    </div>
  );
}

export function SkeletonTableRows({ count = 5 }: { count?: number }) {
  return (
    <>
      {Array.from({ length: count }, (_, i) => (
        <tr key={i} aria-hidden="true">
          <td className="px-4 py-3"><SkeletonBlock className="h-4 w-28" /></td>
          <td className="px-4 py-3"><SkeletonBlock className="h-4 w-36" /></td>
          <td className="px-4 py-3"><SkeletonBlock className="h-4 w-16" /></td>
          <td className="px-4 py-3"><SkeletonBlock className="h-4 w-8" /></td>
          <td className="px-4 py-3"><SkeletonBlock className="h-4 w-8" /></td>
        </tr>
      ))}
    </>
  );
}

export function SkeletonCourseDetail() {
  return (
    <div aria-hidden="true">
      <SkeletonBlock className="h-3 w-40" />
      <SkeletonBlock className="mt-3 h-10 w-3/4" />
      <SkeletonBlock className="mt-4 h-4 w-full" />
      <SkeletonBlock className="mt-1 h-4 w-2/3" />
      <SkeletonBlock className="mt-6 h-11 w-40" />
      <div className="card mt-10 divide-y divide-border">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="flex items-center gap-4 px-5 py-4">
            <SkeletonBlock className="h-4 w-4 shrink-0 rounded-full" />
            <SkeletonBlock className="h-4 w-1/3" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function SkeletonLesson() {
  return (
    <div aria-hidden="true">
      <SkeletonBlock className="h-3 w-32" />
      <div className="card mt-4 p-8">
        <SkeletonBlock className="h-3 w-24" />
        <SkeletonBlock className="mt-3 h-8 w-2/3" />
        <SkeletonBlock className="mt-6 h-4 w-full" />
        <SkeletonBlock className="mt-2 h-4 w-full" />
        <SkeletonBlock className="mt-2 h-4 w-5/6" />
        <SkeletonBlock className="mt-2 h-4 w-full" />
        <SkeletonBlock className="mt-2 h-4 w-3/4" />
      </div>
    </div>
  );
}

export function SkeletonCards({ count = 5 }: { count?: number }) {
  return (
    <div className="space-y-4" role="status" aria-label="Loading">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="card p-4" aria-hidden="true">
          <SkeletonBlock className="h-4 w-1/2" />
          <SkeletonBlock className="mt-2 h-3 w-2/3" />
          <div className="mt-3 flex gap-4">
            <SkeletonBlock className="h-5 w-16" />
            <SkeletonBlock className="h-5 w-12" />
          </div>
        </div>
      ))}
    </div>
  );
}
