import { BriefcaseBusiness, BadgeCheck, TrendingUp, Gauge } from "lucide-react";

const stats = [
  {
    value: "14,240+",
    label: "Verified Active Jobs",
    icon: BriefcaseBusiness,
    iconBg: "bg-[#e5e2ff]",
    iconColor: "text-button",
  },
  {
    value: "850+",
    label: "Vetted Tech Companies",
    icon: BadgeCheck,
    iconBg: "bg-[#dfe8f8]",
    iconColor: "text-heading",
  },
  {
    value: "98.4%",
    label: "Interview Response Rate",
    icon: TrendingUp,
    iconBg: "bg-[#c9f4fc]",
    iconColor: "text-cyan-700",
  },
  {
    value: "4.2x",
    label: "Faster Candidate Placement",
    icon: Gauge,
    iconBg: "bg-[#e5e2ff]",
    iconColor: "text-button",
  },
];

export default function Stats() {
  return (
    <section className="m-10 w-full bg-background px-6 py-4">
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.value}
              className="flex h-[70px] items-center gap-3 rounded-lg bg-[#f1f2f4] px-3"
            >
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg ${stat.iconBg}`}
              >
                <Icon
                  className={`h-[30px] w-[30px] ${stat.iconColor}`}
                  strokeWidth={1.8}
                />
              </div>

              <div className="min-w-0 flex items-center gap-5">
                <p className=" font-bold leading-[18px] text-heading">
                  {stat.value}
                </p>

                <p className="  font-medium  text-content">
                  {stat.label}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
