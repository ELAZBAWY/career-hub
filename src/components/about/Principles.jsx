import { Eye, UserSearch, Zap, Scale } from "lucide-react";

const PRINCIPLES = [
  {
    icon: Eye,
    title: "Radical Transparency",
    description:
      "Upfront compensation ranges, exact role requirements, and clear interview step definitions on every verified listing. Zero guesswork.",
    link: "Learn disclosure policy",
  },
  {
    icon: UserSearch,
    title: "Candidate-First Mentality",
    description:
      "Job seekers are creators, not metrics. We enforce structured interview formats, guaranteed feedback timelines, and strict recruiter etiquette.",
    link: "Candidate Charter",
  },
  {
    icon: Zap,
    title: "Bias for Speed",
    description:
      "Direct routing to engineering leads cuts sourcing turnaround from months to hours, accelerating meaningful careers without bureaucracy.",
    link: "Our SLA standards",
  },
  {
    icon: Scale,
    title: "Equitable Access",
    description:
      "Leveling access through merit-based portfolio evaluations, blind resume filtering tools, and border-agnostic remote opportunity feeds.",
    link: "Diversity initiatives",
  },
];

export default function Principles() {
  return (
    <section className="w-full  mx-auto px-6 py-14">
      {/* Header */}
      <div className="flex flex-col items-center text-center gap-4 mb-12">
        <span className="border border-gray-200 rounded-full px-4 py-1.5 text-xs font-semibold text-content tracking-widest uppercase bg-white shadow-sm">
          Our Foundation
        </span>
        <h2 className="text-3xl font-bold text-heading">
          Principles Shaping Every Match
        </h2>
        <p className="text-sm text-content max-w-lg leading-relaxed">
          Hiring systems have been broken by bloated processes and resume black
          holes. We hold ourselves to deliberate standards that honor human
          agency.
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {PRINCIPLES.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="flex flex-col gap-4 border border-gray-200 rounded-2xl p-6 bg-white hover:shadow-md transition-shadow duration-200"
            >
              {/* Icon */}
              <div className="w-11 h-11 rounded-xl bg-indigo-50 flex items-center justify-center">
                <Icon className="w-5 h-5 text-button" />
              </div>

              {/* Title + Description */}
              <div className="flex flex-col gap-2 flex-1">
                <h3 className="font-bold text-heading text-xl leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm text-over leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Link */}
              <a
                href="#"
                className="mt-10 text-sm font-medium text-button hover:opacity-75 transition-opacity"
              >
                {item.link} &rsaquo;
              </a>
            </div>
          );
        })}
      </div>
    </section>
  );
}
