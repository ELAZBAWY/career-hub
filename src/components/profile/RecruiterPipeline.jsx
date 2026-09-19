import { Users, Eye, Bell, ArrowRight, TrendingUp } from "lucide-react";

export default function RecruiterPipeline() {
  return (
    <section className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-sm font-medium text-heading">
          <Users size={15} className="text-button" />
          Recruiter Pipeline
        </h2>

        <span className="text-[8px] text-over">Last 30 days</span>
      </div>

      {/* Stats */}
      <div className="mt-4 grid grid-cols-2 gap-2">
        <div className="rounded-lg bg-gray-50 p-3">
          <div className="flex items-center gap-1.5 text-over">
            <Eye size={11} />
            <span className="text-[8px]">Profile Views Today</span>
          </div>

          <div className="mt-1 flex items-end gap-1">
            <span className="text-lg font-semibold text-heading">2</span>

            <span className="mb-1 flex items-center gap-0.5 text-[8px] text-green-600">
              <TrendingUp size={9} />
              +1
            </span>
          </div>
        </div>

        <div className="rounded-lg bg-gray-50 p-3">
          <div className="flex items-center gap-1.5 text-over">
            <Bell size={11} />
            <span className="text-[8px]">Top Match Alert</span>
          </div>

          <div className="mt-1">
            <span className="text-[11px] font-semibold text-heading">
              98% Match
            </span>

            <p className="mt-0.5 truncate text-[8px] text-over">
              Lead Product Engineer
            </p>
          </div>
        </div>
      </div>

      {/* Match */}
      <div className="mt-3 rounded-lg border border-[#e4e1ff] bg-[#f8f7ff] p-3">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[8px] font-medium uppercase tracking-wide text-button">
              New Opportunity
            </p>

            <p className="mt-1 text-[10px] font-medium text-heading">
              Lead Product Engineer
            </p>

            <p className="mt-0.5 text-[8px] text-over">Remote • Full-Time</p>
          </div>

          <span className="rounded-full bg-button px-2 py-1 text-[8px] font-medium text-white">
            98%
          </span>
        </div>
      </div>

      {/* CTA */}
      <button
        type="button"
        className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg bg-button py-2.5 text-[9px] font-medium text-white transition hover:opacity-90"
      >
        Browse Matching Roles
        <ArrowRight size={11} />
      </button>
    </section>
  );
}
