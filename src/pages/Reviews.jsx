import React from "react";

function Reviews() {
  return (
    <main className="content">
      <div className="hidden grid-cols-[250px_minmax(0,1fr)] items-start gap-5 md:grid">
        <div className="font-inter rounded-xl border border-(--border-color) bg-(--white) p-2.5 leading-5">
          <h2 className="mb-2.5 text-2xl font-bold text-(--dark)">5.3</h2>
          <span className="text-[13px] text-(--dark)">3,312 Reviews</span>
          <p className="text-sm text-(--muted)">Up 1.4 over the last 30 day. Two reviews waiting for a reply.</p>
        </div>

        <div className="flex flex-col gap-2.5">
          <div className="font-inter flex items-start justify-between gap-4 rounded-xl border border-(--border-color) bg-(--white) p-2.5">
            <div className="flex flex-col items-start">
              <div className="flex flex-wrap items-center gap-1.5">
                <h4 className="font-semibold text-(--dark)">Rahmanullah Sh.</h4>
                <span>⭐ ⭐ ⭐ ⭐ ⭐</span>
                <span className="text-xs text-(--muted)">#SF-2933</span>
              </div>
              <p className="text-[13px] text-(--muted)">Chapli Kabab was still hot and naan was fresh. Courier called before arriving.</p>
              <button className="mt-1.5 border-0 text-xs text-(--muted) py-1 px-2 bg-(--border-color) rounded-full">Replied</button>
            </div>
            <span className="shrink-0 text-[13px] text-(--muted)">Yesterday</span>
          </div>

          <div className="font-inter flex items-start justify-between gap-4 rounded-xl border border-(--border-color) bg-(--white) p-2.5">
            <div className="flex flex-col items-start">
              <div className="flex flex-wrap items-center gap-1.5">
                <h4 className="font-semibold text-(--dark)">Ahmad A.</h4>
                <span>⭐ ⭐ ⭐ ⭐ ⭐</span>
                <span className="text-xs text-(--muted)">#SF-1031</span>
              </div>
              <p className="text-[13px] text-(--muted)">Palaw was excellent but the order took 1 hour instead of 40 minutes.</p>
              <button className="mt-1.5 border-0 text-xs text-(--muted) bg-(--border-color) py-1 px-2 rounded-full">Replied</button>
            </div>
            <span className="shrink-0 text-[13px] text-slate-500">1 Jun</span>
          </div>

          <div className="font-inter flex items-start justify-between gap-4 rounded-xl border border-(--border-color) bg-(--white) p-2.5">
            <div className="flex flex-col items-start">
              <div className="flex flex-wrap items-center gap-1.5">
                <h4 className="font-semibold text-slate-800">Salman h.</h4>
                <span>⭐ ⭐ ⭐ ⭐ ⭐</span>
                <span className="text-xs text-(--muted)">#SF-5137</span>
              </div>
              <p className="text-[13px] text-(--muted)">Kufta was missing from the bag.</p>
              <button className="mt-1.5 border-0 text-xs text-(--brand) bg-(--brand-soft) py-1 px-2 rounded-full">Reply</button>
            </div>
            <span className="shrink-0 text-[13px] text-(--muted)">Today</span>
          </div>
        </div>
      </div>

      {/* MOBILE REVIEW PAGE */}
      <div className="font-inter flex flex-col gap-4 md:hidden">
        <div className="flex gap-5 items-center rounded-xl border border-(--border-color) bg-(--white) py-4 px-2">
          <h2 className="text-2xl font-bold text-(--dark)">5.3</h2>
          <p className="mt-1 text-sm text-(--muted)"><span>1,805 reviews</span> • Two waiting for a reply.</p>
        </div>

        <div className="font-inter flex flex-col gap-2.5">
          <div className="flex items-start justify-between gap-3 rounded-xl border border-(--border-color) bg-(--white) p-3">
            <div className="flex min-w-0 flex-col items-start">
              <div className="flex flex-wrap items-center gap-1">
                <h4 className="font-semibold text-(--dark)">Shahid Sh.</h4>
                <span>⭐ ⭐ ⭐ ⭐ ⭐</span>
              </div>
              <p className="mt-1 text-[13px] text-(--muted)">Chapli Kabab was still hot and naan was fresh. Courier called before arriving.</p>
              <button className="mt-1.5 border-0 text-xs text-(--muted) bg-(--border-color) py-1 px-2 rounded-full ">Replied</button>
            </div>
            <span className="shrink-0 text-[13px] text-(--muted)">Yesterday</span>
          </div>

          <div className="font-inter flex items-start justify-between gap-3 rounded-xl border border-(--border-color) bg-(--white) p-3">
            <div className="flex min-w-0 flex-col items-start">
              <div className="flex flex-wrap items-center gap-1">
                <h4 className="font-semibold text-(--dark)">Ahmad A.</h4>
                <span>⭐ ⭐ ⭐ ⭐ ⭐</span>
              </div>
              <p className="mt-1 text-[13px] text-(--muted)">
                Palaw was excellent but the order took 1 hour instead of 40 minutes.
              </p>
              <button className="mt-1.5 border-0 text-xs text-(--muted) bg-(--border-color) py-1 px-2 rounded-full ">Replied</button>
            </div>
            <span className="shrink-0 text-[13px] text-(--muted)">1 Jun</span>
          </div>

          <div className="font-inter flex items-start justify-between gap-3 rounded-xl border border-(--border-color) bg-(--white) p-3">
            <div className="flex min-w-0 flex-col items-start">
              <div className="flex flex-wrap items-center gap-1">
                <h4 className="font-semibold text-(--dark)">Salman h.</h4>
                <span>⭐ ⭐ ⭐ ⭐ ⭐</span>
              </div>
              <p className="mt-1 text-[13px] text-(--muted)">Kufta was missing from the bag.</p>
              <button className="mt-1.5 border-0 text-xs text-(--brand) bg-(--brand-soft) py-1 px-2 rounded-full">Reply</button>
            </div>
            <span className="shrink-0 text-[13px] text-(--muted)">Today</span>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Reviews;