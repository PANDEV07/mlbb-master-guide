export default function GlobalLoading() {
  return (
    <div
      className="space-y-6 animate-pulse"
      aria-busy="true"
      aria-label="Memuat halaman"
    >
      {/* Top progress accent bar */}
      <div className="h-1 w-full overflow-hidden bg-[#101830]">
        <div className="h-full w-1/2 bg-gradient-to-r from-[#22D3EE] via-[#F5B83D] to-[#22D3EE]" />
      </div>

      {/* Header skeleton */}
      <div className="border border-[#22D3EE]/20 bg-[#101830]/80 p-5 sm:p-6">
        <div className="h-3 w-36 bg-[#1B2644]" />
        <div className="mt-3 h-8 w-72 max-w-full bg-[#1F2D52]" />
        <div className="mt-2.5 h-3.5 w-full max-w-xl bg-[#16203B]" />
      </div>

      {/* Content cards skeleton */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2, 3, 4, 5].map((idx) => (
          <div
            key={idx}
            className="h-36 border border-white/10 bg-[#101830]/70 p-4"
          >
            <div className="flex items-center gap-3">
              <div className="h-14 w-12 bg-[#1B2644]" />
              <div className="flex-1 space-y-2">
                <div className="h-4 w-3/4 bg-[#1F2D52]" />
                <div className="h-3 w-1/2 bg-[#16203B]" />
              </div>
            </div>
            <div className="mt-6 h-3 w-full bg-[#16203B]" />
          </div>
        ))}
      </div>
    </div>
  );
}
