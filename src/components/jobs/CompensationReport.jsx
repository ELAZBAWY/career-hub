import { TrendingUp } from "lucide-react";

export default function CompensationReport() {
  return (
    <section className="mt-8 rounded-2xl border border-gray-100 bg-white p-4 sm:p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#e9edff] text-button">
            <TrendingUp size={18} />
          </div>

          <div>
            <h3 className="text-sm font-medium text-heading">
              2025 Engineering Compensation Report
            </h3>

            <p className="text-[10px] text-over">
              Discover real verified base + equity benchmarks across 4,200 tech
              companies worldwide.
            </p>
          </div>
        </div>

        <button className="w-full rounded-lg bg-gray-100 px-4 py-2.5 text-[10px] font-medium text-heading transition hover:bg-gray-200 sm:w-auto">
          Explore Transparency Data
        </button>
      </div>
    </section>
  );
}
