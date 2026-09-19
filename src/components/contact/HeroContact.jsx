import {
  Mail,
  MessageSquareText,
  Building2,
  ArrowRight,
  ExternalLink,
  ArrowDown,
} from "lucide-react";

const CHANNELS = [
  {
    icon: Mail,
    iconBg: "bg-indigo-100",
    iconColor: "text-button",
    label: "DIRECT EMAIL",
    badge: null,
    title: "Email Support",
    description: "For general questions, billing inquiries, and feedback.",
    link: {
      text: "support@careerhub.io",
      href: "mailto:support@careerhub.io",
      icon: ArrowRight,
    },
    footer: { dot: "bg-button", text: "Avg. response: < 2 hours" },
  },
  {
    icon: MessageSquareText,
    iconBg: "bg-indigo-100",
    iconColor: "text-button",
    label: "REAL-TIME HELP",
    badge: "ONLINE",
    title: "Live Instant Chat",
    description:
      "Direct real-time assistance for active candidates and recruiting teams.",
    link: { text: "Start Live Session", href: "#", icon: ExternalLink },
    footer: { dot: "bg-button", text: "Operational 24/7 Mon – Sun" },
  },
  {
    icon: Building2,
    iconBg: "bg-teal-100",
    iconColor: "text-teal-600",
    label: "GLOBAL CAMPUS",
    badge: null,
    title: "Office Headquarters",
    description: "350 Mission Street, Suite 1800, San Francisco, CA 94105.",
    link: { text: "View on Map", href: "#", icon: ArrowDown },
    footer: { dot: "bg-button", text: "Pacific Time (PST / PDT)" },
  },
];

export default function ContactChannels() {
  return (
    <section className="w-full bg-[#eef1f8] py-16 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-4 mb-12">
          <div className="inline-flex items-center gap-2 border border-gray-300 rounded-full px-4 py-1.5 bg-white shadow-sm w-fit">
            <span className="w-2 h-2 rounded-full bg-button shrink-0" />
            <span className="text-[10px] font-semibold tracking-widest uppercase text-content">
              Direct Support Channels
            </span>
          </div>
          <h2 className="text-5xl font-extrabold text-heading leading-tight">
            Get in Touch
          </h2>
          <p className="text-base text-content max-w-lg leading-relaxed">
            Have questions, feedback, or need support? Our dedicated team
            typically responds in under 2 hours.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {CHANNELS.map((ch) => {
            const Icon = ch.icon;
            const LinkIcon = ch.link.icon;
            return (
              <div
                key={ch.title}
                className="flex flex-col gap-5 bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-md transition-shadow duration-200"
              >
                {/* Icon */}
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center ${ch.iconBg}`}
                >
                  <Icon className={`w-6 h-6 ${ch.iconColor}`} />
                </div>

                {/* Label + badge */}
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-semibold tracking-widest uppercase text-over">
                    {ch.label}
                  </span>
                  {ch.badge && (
                    <span className="text-[10px] font-semibold bg-indigo-100 text-button px-2 py-0.5 rounded-full">
                      {ch.badge}
                    </span>
                  )}
                </div>

                {/* Title + Description */}
                <div className="flex flex-col gap-2 flex-1">
                  <h3 className="font-bold text-heading text-xl leading-snug">
                    {ch.title}
                  </h3>
                  <p className="text-sm text-content leading-relaxed">
                    {ch.description}
                  </p>
                </div>

                {/* Link */}
                <a
                  href={ch.link.href}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-button hover:opacity-75 transition-opacity"
                >
                  {ch.link.text}
                  <LinkIcon className="w-3.5 h-3.5" />
                </a>

                {/* Footer */}
                <div className="flex items-center gap-2 border-t border-gray-100 pt-4">
                  <span
                    className={`w-2 h-2 rounded-full ${ch.footer.dot} shrink-0`}
                  />
                  <span className="text-xs text-over">{ch.footer.text}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
