export function DashboardSkeleton() {
  return (
    <div className="animate-pulse space-y-6" aria-label="Loading dashboard">
      <div className="h-44 rounded-2xl bg-slate-200/70" />
      <div className="grid gap-4 md:grid-cols-3">
        <div className="h-40 rounded-2xl border border-slate-200/70 bg-white p-5">
          <div className="h-10 w-10 rounded-xl bg-slate-200/80" />
          <div className="mt-4 h-4 w-32 rounded bg-slate-200/80" />
          <div className="mt-2 h-3 w-full rounded bg-slate-100" />
          <div className="mt-1.5 h-3 w-2/3 rounded bg-slate-100" />
        </div>
        <div className="h-40 rounded-2xl border border-slate-200/70 bg-white p-5">
          <div className="h-10 w-10 rounded-xl bg-slate-200/80" />
          <div className="mt-4 h-4 w-36 rounded bg-slate-200/80" />
          <div className="mt-2 h-3 w-full rounded bg-slate-100" />
          <div className="mt-1.5 h-3 w-2/3 rounded bg-slate-100" />
        </div>
        <div className="h-40 rounded-2xl border border-slate-200/70 bg-white p-5">
          <div className="h-10 w-10 rounded-xl bg-slate-200/80" />
          <div className="mt-4 h-4 w-32 rounded bg-slate-200/80" />
          <div className="mt-2 h-3 w-full rounded bg-slate-100" />
          <div className="mt-1.5 h-3 w-2/3 rounded bg-slate-100" />
        </div>
      </div>
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="h-64 rounded-2xl border border-slate-200/70 bg-white p-5 lg:col-span-7" />
        <div className="h-64 rounded-2xl border border-slate-200/70 bg-white p-5 lg:col-span-5" />
      </div>
    </div>
  );
}

export function TicketListSkeleton() {
  return (
    <div className="animate-pulse space-y-3" aria-label="Loading tickets">
      {[1, 2, 3].map((idx) => (
        <div
          key={idx}
          className="rounded-2xl border border-slate-200/70 bg-white p-4 sm:p-5"
        >
          <div className="flex items-center justify-between">
            <div className="h-3.5 w-36 rounded bg-slate-200/80" />
            <div className="h-5 w-20 rounded-full bg-slate-200/80" />
          </div>
          <div className="mt-3 h-4 w-3/4 rounded bg-slate-200/80" />
          <div className="mt-2 h-3 w-full rounded bg-slate-100" />
          <div className="mt-4 flex justify-between border-t border-slate-100 pt-2.5">
            <div className="h-3 w-28 rounded bg-slate-100" />
            <div className="h-3 w-24 rounded bg-slate-100" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function CanteenGridSkeleton() {
  return (
    <div className="grid animate-pulse gap-4 sm:grid-cols-2" aria-label="Loading menu">
      {[1, 2, 3, 4].map((idx) => (
        <div
          key={idx}
          className="overflow-hidden rounded-2xl border border-slate-200/70 bg-white"
        >
          <div className="h-44 w-full bg-slate-200/80" />
          <div className="space-y-3 p-4">
            <div className="flex justify-between">
              <div className="h-4 w-40 rounded bg-slate-200/80" />
              <div className="h-4 w-12 rounded bg-slate-200/80" />
            </div>
            <div className="h-3 w-full rounded bg-slate-100" />
            <div className="h-3 w-2/3 rounded bg-slate-100" />
          </div>
        </div>
      ))}
    </div>
  );
}
