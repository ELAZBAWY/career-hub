import Link from "next/link";
import { ExternalLink } from "lucide-react";

export default function HiringCTA() {
  return (
    <section className="w-full max-w-6xl mx-auto px-6 py-10">
      <div className="w-full bg-button rounded-2xl px-8 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        {/* Left */}
        <div className="flex flex-col gap-3 max-w-md">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 border border-white/30 rounded-full px-3 py-1 w-fit">
            <span className="w-1.5 h-1.5 rounded-full bg-white shrink-0" />
            <span className="text-[10px] font-semibold tracking-widest uppercase text-white">
              Join The Crew
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-2xl font-bold text-white leading-snug">
            We are hiring internally too!
          </h2>

          {/* Description */}
          <p className="text-sm text-white/70 leading-relaxed">
            Help us craft the future of career mobility. We are distributed
            first, offer equity compensation packages, and believe in radical
            autonomy.
          </p>
        </div>

        {/* Right — Buttons */}
        <div className="flex items-center gap-3 flex-wrap shrink-0">
          <Link
            href="/jobs"
            className="inline-flex items-center gap-2 bg-white text-heading font-semibold text-sm px-5 py-2.5 rounded-xl hover:bg-gray-100 transition-colors"
          >
            View Internal Openings
            <ExternalLink className="w-4 h-4 text-gray-400" />
          </Link>
          <Link
            href="/contact"
            className="text-sm font-semibold text-white hover:text-white/75 transition-colors"
          >
            Contact Team
          </Link>
        </div>
      </div>
    </section>
  );
}
