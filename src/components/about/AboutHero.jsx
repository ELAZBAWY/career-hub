import Image from "next/image";
import Link from "next/link";
import { TrendingUp, BadgeCheck, ArrowRight } from "lucide-react";

const AVATAR_COLORS = [
  "bg-indigo-400",
  "bg-pink-400",
  "bg-amber-400",
  "bg-teal-400",
  "bg-purple-400",
];

const INITIALS = ["A", "B", "C", "D", "E"];

export default function Hero() {
  return (
    <section className="max-w-[1450px] justify-between my-10 mx-auto items-center px-6 ">
      <div className="grid grid-cols-1 w-full lg:grid-cols-6 gap-10 ">
        {/* ── Left Column ── */}
        <div className="flex flex-col col-span-3 gap-6">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 border border-gray-200 rounded-full px-4 py-1.5 w-fit bg-white shadow-sm">
            <span className="w-2 h-2 rounded-full bg-indigo-500 shrink-0" />
            <span className="text-sm text-content font-medium">
              Human-Centric Search
            </span>
          </div>

          {/* Heading */}
          <div>
            <h1 className="text-5xl font-extrabold text-heading leading-tight tracking-tight">
              Empowering Talent,
            </h1>
            <h1 className="text-5xl font-extrabold text-button leading-tight tracking-tight">
              Accelerating Careers
            </h1>
          </div>

          {/* Description */}
          <p className="text-base text-content leading-relaxed">
            We bridge world-class builders, designers, and innovators with
            high-growth organizations shaping tomorrow's tech frontier.
            Frictionless hiring crafted for purposeful velocity.
          </p>

          {/* CTA Buttons */}
          <div className="flex items-center gap-3 flex-wrap">
            <Link
              href="/jobs"
              className="inline-flex items-center gap-2 bg-button hover:opacity-90 text-white font-semibold text-sm px-5 py-3 rounded-xl transition-opacity"
            >
              Explore Roles
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 border border-gray-200 text-heading font-semibold text-sm px-5 py-3 rounded-xl hover:bg-gray-50 transition-colors bg-white"
            >
              Our Journey
            </Link>
          </div>

          {/* Trusted by */}
          <div className="flex items-center gap-3 border border-gray-200 rounded-xl px-4 py-3 w-fit bg-white shadow-sm">
            <div className="flex -space-x-2">
              {AVATAR_COLORS.map((color, i) => (
                <div
                  key={i}
                  className={`w-8 h-8 rounded-full ${color} border-2 border-white flex items-center justify-center text-white text-xs font-bold`}
                >
                  {INITIALS[i]}
                </div>
              ))}
            </div>
            <p className="text-sm text-content">
              Trusted by{" "}
              <span className="font-semibold text-heading">45,000+</span>{" "}
              engineers and leaders globally
            </p>
          </div>
        </div>

        {/* ── Right Column ── */}
        <div className="relative flex col-span-3 w-full justify-center">
          {/* Main Image Card */}
          <div className="relative rounded-2xl bg-white w-full p-2 shadow-lg">
            <Image
              width={500}
              height={500}
              alt="Hero Image"
              src="/Images/AboutHero.jpg"
              className="h-auto w-full  rounded-xl object-cover"
            />

            {/* Career Momentum Card */}
            <div className="absolute bottom-5 right-5 flex items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-lg">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#e5e2ff]">
                <TrendingUp className="h-5 w-5 text-button" />
              </div>
              <div>
                <p className="text-[10px] font-medium text-heading">
                  Career Momentum Index
                </p>
                <p className="text-[8px] text-over">
                  Real-time candidate mobility
                </p>
              </div>
              <span className="ml-4 text-lg font-bold text-button">+94.6%</span>
            </div>

            {/* Verified Employers Card */}
            <div className="absolute -bottom-4 left-[-25px] flex items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-lg">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#e5e2ff]">
                <BadgeCheck className="h-5 w-5 text-button" />
              </div>
              <div>
                <p className="text-[10px] font-semibold text-heading">
                  Verified Employers
                </p>
                <p className="text-[8px] text-over">
                  Vetted tech opportunities only
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
