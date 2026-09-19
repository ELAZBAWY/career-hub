import Image from "next/image";
import { Share2 } from "lucide-react";

const TEAM = [
  {
    id: 1,
    name: "Elena Vance",
    role: "CEO & Co-Founder",
    tag: "Founder",
    focus: "Strategic Vision",
    description:
      "Former VP of Talent at CloudScale. Over 14 years architecting talent ecosystems, scaling distributed tech squads from 50 to 1,500+.",
    image: "/Images/team-1.jpg",
  },
  {
    id: 2,
    name: "Marcus Sterling",
    role: "Head of Product",
    tag: "Product",
    focus: "Platform Architecture",
    description:
      "Previously led candidate search UX at NextHire. Passionate about machine-learning match scoring, zero-latency workflows, and intuitive interaction paradigms.",
    image: "/Images/team-2.jpg",
  },
  {
    id: 3,
    name: "Siddharth Nair",
    role: "VP of People & Culture",
    tag: "Culture",
    focus: "Equity & Governance",
    description:
      "Pioneered equitable global pay indexes and remote organizational frameworks across three unicorn tech expansions across EMEA and APAC.",
    image: "/Images/team-new-3.jpg",
  },
];

export default function Team() {
  return (
    <section className="w-full bg-[#f4f5f7] py-14 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-start justify-between mb-10 gap-6 flex-wrap">
          <div className="flex flex-col gap-2 max-w-md">
            <span className="border border-gray-300 rounded-full px-3 py-1 text-[10px] font-semibold tracking-widest uppercase text-content w-fit bg-white">
              The Team
            </span>
            <h2 className="text-3xl font-bold text-heading">
              Stewards of the Mission
            </h2>
            <p className="text-sm text-over leading-relaxed">
              Engineered by veterans from leading tech firms and talent
              platforms who saw a systemic need for dignity, velocity, and
              clarity in recruitment.
            </p>
          </div>

          {/* Right label */}
          <div className="flex items-center gap-3 self-end pb-1">
            <span className="text-sm font-medium text-heading">
              Executive Leadership
            </span>
            <div className="w-10 h-[2px] bg-button" />
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TEAM.map((member) => (
            <div
              key={member.id}
              className="bg-white rounded-2xl overflow-hidden border border-gray-200 hover:shadow-md transition-shadow duration-200"
            >
              {/* Image with tag overlay */}
              <div className="relative w-full h-56">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover object-top"
                />
                {/* Tag badge */}
                <span className="absolute bottom-3 left-3 bg-white text-heading text-[10px] font-semibold px-3 py-1 rounded-full shadow-sm">
                  {member.tag}
                </span>
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col gap-3">
                {/* Name + Share */}
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-bold text-heading text-base">
                      {member.name}
                    </h3>
                    <p className="text-sm font-medium text-button">
                      {member.role}
                    </p>
                  </div>
                  <button
                    aria-label="Share"
                    className="text-gray-400 hover:text-button transition-colors mt-0.5 shrink-0"
                  >
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Description */}
                <p className="text-sm text-over leading-relaxed">
                  {member.description}
                </p>

                {/* Divider + Footer */}
                <div className="border-t border-gray-100 pt-3 flex items-center justify-between gap-2">
                  <span className="text-xs text-over">
                    Focus: {member.focus}
                  </span>
                  <a
                    href="#"
                    className="text-xs font-semibold text-button hover:opacity-75 transition-opacity"
                  >
                    View Profile
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
