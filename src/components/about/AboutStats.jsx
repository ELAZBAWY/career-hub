import { FileText, CheckCircle, Star, Globe } from "lucide-react";

const STATS = [
  {
    label: "SCALE",
    icon: FileText,
    iconColor: "text-gray-400",
    value: "500k+",
    valueColor: "text-heading",
    title: "Applications Processed",
    description: "Direct algorithmic routing to technical hiring managers.",
  },
  {
    label: "OUTCOMES",
    icon: CheckCircle,
    iconColor: "text-gray-400",
    value: "12,000+",
    valueColor: "text-button",
    title: "Successful Placements",
    description: "Across fast-scaling startups and established enterprises.",
  },
  {
    label: "DELIGHT",
    icon: null,
    iconColor: "text-button",
    value: "4.9/5",
    valueColor: "text-heading",
    title: "Satisfaction Score",
    description: "Rated by placed talent within their first 90 days.",
  },
  {
    label: "FOOTPRINT",
    icon: Globe,
    iconColor: "text-gray-400",
    value: "45+",
    valueColor: "text-heading",
    title: "Countries Represented",
    description: "Decentralized talent pipelines connecting without borders.",
  },
];

function StarsIcon() {
  return (
    <div className="flex items-center gap-0.5">
      {[...Array(3)].map((_, i) => (
        <Star key={i} className="w-4 h-4 fill-button text-button" />
      ))}
    </div>
  );
}

export default function Stats() {
  return (
    <section className=" w-full  px-6 py-8 mt-20">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {STATS.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="flex flex-col gap-3 border border-gray-200 rounded-2xl p-5 bg-white hover:shadow-md transition-shadow duration-200"
            >
              {/* Top row — label + icon */}
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold tracking-widest text-over uppercase">
                  {stat.label}
                </span>
                {stat.icon ? (
                  <Icon className={`w-4 h-4 ${stat.iconColor}`} />
                ) : (
                  <StarsIcon />
                )}
              </div>

              {/* Value */}
              <p
                className={`text-5xl font-extrabold leading-none ${stat.valueColor}`}
              >
                {stat.value}
              </p>

              {/* Title + description */}
              <div className="flex flex-col gap-1">
                <p className="text-sm font-semibold text-heading">
                  {stat.title}
                </p>
                <p className="text-xs text-over leading-relaxed">
                  {stat.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
