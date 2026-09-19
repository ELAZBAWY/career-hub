import {
  Terminal,
  Palette,
  Network,
  TrendingUp,
  Shield,
  Handshake,
  Database,
  Headphones,
  ArrowRight,
} from "lucide-react";
import { Button } from "../ui/button";

const disciplines = [
  {
    title: "Engineering & DevOps",
    description: "Frontend, Backend, SRE, Cloud Infrastructure",
    roles: "3,420 roles",
    icon: Terminal,
    iconBg: "bg-[#e5e2ff]",
    iconColor: "text-button",
  },
  {
    title: "Product & Design",
    description: "UI/UX, Product Strategy, Systems Architecture",
    roles: "1,180 roles",
    icon: Palette,
    iconBg: "bg-[#bceffc]",
    iconColor: "text-cyan-700",
  },
  {
    title: "AI & Data Science",
    description: "MLOps, Deep Learning, Quantitative Analytics",
    roles: "2,150 roles",
    icon: Network,
    iconBg: "bg-[#dbe5fa]",
    iconColor: "text-slate-500",
  },
  {
    title: "Growth & Marketing",
    description: "Demand Gen, Product Marketing, SEO Specialists",
    roles: "940 roles",
    icon: TrendingUp,
    iconBg: "bg-[#e5e6e8]",
    iconColor: "text-slate-600",
  },
  {
    title: "Cybersecurity",
    description: "AppSec, Threat Hunting, Compliance, IAM",
    roles: "680 roles",
    icon: Shield,
    iconBg: "bg-[#e5e6e8]",
    iconColor: "text-slate-600",
  },
  {
    title: "Enterprise Sales",
    description: "Account Execs, Solution Architects, SDRs",
    roles: "820 roles",
    icon: Handshake,
    iconBg: "bg-[#e5e2ff]",
    iconColor: "text-button",
  },
  {
    title: "Data Engineering",
    description: "Snowflake, Spark, ETL Pipelines, Kafka",
    roles: "1,410 roles",
    icon: Database,
    iconBg: "bg-[#bceffc]",
    iconColor: "text-cyan-700",
  },
  {
    title: "Customer Success",
    description: "Technical Support, Implementation Managers",
    roles: "530 roles",
    icon: Headphones,
    iconBg: "bg-[#dbe5fa]",
    iconColor: "text-slate-500",
  },
];

export default function DisciplineExplorer() {
  return (
    <section className="w-full px-6 py-12">
      <div className="">
        {/* Section Header */}
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-button">
              Taxonomy Explorer
            </p>

            <h2 className="text-3xl font-bold tracking-tight text-heading">
              Explore by Discipline
            </h2>
          </div>

          <Button className="mb-1 flex items-center gap-1 text-xs font-medium text-button">
            View all 32 categories
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {disciplines.map((discipline) => {
            const Icon = discipline.icon;

            return (
              <div
                key={discipline.title}
                className="group relative flex h-[162px] flex-col justify-between rounded-xl border border-transparent bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-button/10 hover:shadow-md"
              >
                {/* Top */}
                <div className="flex items-start justify-between">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-lg ${discipline.iconBg}`}
                  >
                    <Icon
                      className={`h-5 w-5 ${discipline.iconColor}`}
                      strokeWidth={1.8}
                    />
                  </div>

                  <span className="rounded-full bg-[#eef0f2] px-2 py-1 text-[9px] font-medium text-content">
                    {discipline.roles}
                  </span>
                </div>

                {/* Bottom */}
                <div>
                  <h3 className="mb-1 text-[15px] font-semibold text-heading">
                    {discipline.title}
                  </h3>

                  <p className="text-[10px] leading-[14px] text-content">
                    {discipline.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
