function TemplateSkeletonGrid() {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="animate-pulse overflow-hidden rounded-[30px] border border-slate-200 bg-white shadow-[0_18px_38px_rgba(15,23,42,0.05)]"
        >
          <div className="border-b border-slate-100 bg-slate-50 p-4">
            <div className="flex items-center justify-between">
              <div className="h-6 w-24 rounded-full bg-slate-200" />
              <div className="h-6 w-20 rounded-full bg-slate-200" />
            </div>
            <div className="mt-4 h-56 rounded-[24px] bg-slate-100" />
          </div>
          <div className="space-y-3 p-5">
            <div className="h-5 w-2/3 rounded-full bg-slate-200" />
            <div className="h-4 w-full rounded-full bg-slate-100" />
            <div className="h-4 w-5/6 rounded-full bg-slate-100" />
            <div className="flex gap-2 pt-2">
              <div className="h-8 w-28 rounded-full bg-slate-100" />
              <div className="h-8 w-28 rounded-full bg-slate-100" />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default TemplateSkeletonGrid
