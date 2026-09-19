import { Zap } from "lucide-react";

export default function Newsletter() {
  return (
    <section className="flex justify-center w-full bg-background px-6 py-8">
      <div className="w-5xl">
        <div className="rounded-2xl bg-button px-8 py-7 text-background shadow-lg">
          {/* Label */}
          <div className="mb-4 flex items-center gap-1.5 text-[10px] font-semibold">
            <Zap className="h-3 w-3 fill-current" />
            <span>Instant Daily Digest</span>
          </div>

          {/* Heading */}
          <h2 className="mb-1 text-2xl font-bold tracking-tight">
            Be the First to Discover Fresh Unicorn Roles
          </h2>

          {/* Description */}
          <p className="mb-4 max-w-[620px] text-[11px] leading-4 opacity-90">
            Get personalized role alerts matched precisely to your desired
            salary threshold, stack preferences, and remote requirements.
          </p>

          {/* Form */}
          <div className="flex max-w-[455px] gap-1">
            <input
              type="email"
              placeholder="name@company.com"
              className="h-8 flex-1 rounded-lg bg-white px-3 text-[10px] text-heading outline-none placeholder:text-over focus:ring-2 focus:ring-white/40"
            />

            <button
              type="button"
              className="h-8 rounded-lg bg-cyan-700 px-6 text-[10px] font-semibold text-white transition-all duration-200 hover:opacity-90"
            >
              Join Alert List
            </button>
          </div>

          {/* Disclaimer */}
          <p className="mt-1.5 text-[8px] opacity-75">
            Free forever. One-click unsubscribe anytime. Zero promotional
            recruiter junk.
          </p>
        </div>
      </div>
    </section>
  );
}
