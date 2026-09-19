import { Rocket, Users, Globe, TrendingUp, MapPin, Flag } from "lucide-react";

const MILESTONES = [
  {
    year: "2021",
    yearColor: "text-button",
    icon: Rocket,
    iconBg: "bg-gray-100",
    iconColor: "text-gray-500",
    title: "San Francisco Inception",
    description:
      "Founded in an apartment in SOMA with an algorithmic job scraper designed to eliminate ghost jobs and opaque salary bands.",
    footerIcon: MapPin,
    footerText: "San Francisco, CA",
    active: false,
  },
  {
    year: "2022",
    yearColor: "text-button",
    icon: Users,
    iconBg: "bg-gray-100",
    iconColor: "text-gray-500",
    title: "$4.2M Seed Round",
    description:
      "Backed by leading Silicon Valley angel investors to pioneer automated candidate credentialing and structured peer review tests.",
    footerIcon: Users,
    footerText: "Team expanded to 24",
    active: false,
  },
  {
    year: "2023",
    yearColor: "text-button",
    icon: Globe,
    iconBg: "bg-gray-100",
    iconColor: "text-gray-500",
    title: "Global Expansion",
    description:
      "Rolled out verified cross-border compliance tools, localized compensation calculators, and launched hubs across London and Tokyo.",
    footerIcon: Flag,
    footerText: "120+ Hiring Partners",
    active: false,
  },
  {
    year: "Present",
    yearColor: "text-button",
    icon: TrendingUp,
    iconBg: "bg-button",
    iconColor: "text-white",
    title: "Series B ($28M)",
    description:
      "Accelerating our generative career copilot, real-time interview matching, and sovereign contractor employment infrastructure.",
    footerIcon: TrendingUp,
    footerText: "Scale Stage",
    active: true,
  },
];

export default function Milestones() {
  return (
    <section className="w-full bg-[#f4f5f7] py-14 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-4 mb-12">
          <span className="border border-gray-300 rounded-full px-4 py-1.5 text-[10px] font-semibold tracking-widest uppercase text-content bg-white shadow-sm">
            Milestones
          </span>
          <h2 className="text-3xl font-bold text-heading">
            Our Trajectory So Far
          </h2>
          <p className="text-sm text-content max-w-md leading-relaxed">
            From a two-person prototype addressing broken tech resumes to an
            international platform powering high-growth engineering teams.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {MILESTONES.map((item) => {
            const Icon = item.icon;
            const FooterIcon = item.footerIcon;
            return (
              <div
                key={item.year}
                className="flex flex-col gap-4 border border-gray-200 rounded-2xl p-5 bg-white hover:shadow-md transition-shadow duration-200"
              >
                {/* Year + Icon */}
                <div className="flex items-center justify-between">
                  <span
                    className={`text-lg font-bold ${item.yearColor} ${
                      item.active ? "text-button" : ""
                    }`}
                  >
                    {item.year}
                  </span>
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center ${item.iconBg}`}
                  >
                    <Icon className={`w-4 h-4 ${item.iconColor}`} />
                  </div>
                </div>

                {/* Title + Description */}
                <div className="flex flex-col gap-2 flex-1">
                  <h3 className="font-bold text-heading text-[15px] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-over leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Footer */}
                <div className="flex items-center gap-1.5 text-xs text-over border-t border-gray-100 pt-3">
                  <FooterIcon className="w-3.5 h-3.5 shrink-0" />
                  <span>{item.footerText}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
