import { ClipboardCheck, MonitorPlay, Zap } from "lucide-react";

const FEATURES = [
  {
    icon: ClipboardCheck,
    iconBg: "bg-indigo-100",
    iconColor: "text-indigo-500",
    title: "100% Verified Employers",
    description:
      "Every company is vetted against corporate registries and live funding databases. Ghost postings and recruiter spam bots are strictly prohibited.",
    link: "Learn our audit process",
  },
  {
    icon: MonitorPlay,
    iconBg: "bg-teal-100",
    iconColor: "text-teal-500",
    title: "Compensation-First Transparency",
    description:
      "No guessing games or late-stage salary shock. Every posting displays confirmed base salary brackets, equity ranges, and verified employee benefits.",
    link: "Inspect market salary index",
  },
  {
    icon: Zap,
    iconBg: "bg-gray-100",
    iconColor: "text-gray-500",
    title: "Direct Hiring Manager Routing",
    description:
      "Bypass automated keyword filters. Qualified candidate applications land directly into verified hiring managers' internal pipeline queues.",
    link: "Candidate SLA timeline",
  },
];

export default function WhyUs() {
  return (
    <section className="w-full bg-[#f4f5f7] py-16 px-4">
      <div className="mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-button text-xs font-semibold tracking-widest uppercase mb-3">
            The CareerHub Edge
          </p>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Recruiting Rebuilt for Transparency
          </h2>
          <p className="text-gray-500 text-sm max-w-md mx-auto leading-relaxed">
            We eliminate the black hole of legacy job portals with verified
            listings and guaranteed communication standards.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="bg-white border border-gray-200 rounded-2xl p-6 flex flex-col gap-4 hover:shadow-md transition-shadow duration-200"
              >
                {/* Icon */}
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center ${feature.iconBg}`}
                >
                  <Icon className={`w-6 h-6 ${feature.iconColor}`} />
                </div>

                {/* Text */}
                <div className="flex flex-col gap-2 flex-1">
                  <h3 className="font-bold text-gray-900 text-[15px] leading-snug">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                {/* Link */}
                <a
                  href="#"
                  className="flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-800 transition-colors mt-auto"
                >
                  {feature.link}
                  <span className="text-base">→</span>
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
