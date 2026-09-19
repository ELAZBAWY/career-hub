import Link from "next/link";
import { Search, Bell, ChevronDown, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const NAV_LINKS = ["Home", "Jobs", "Companies", "Salaries"];
const NAV_RIGHT = ["Candidate Profile", "About", "Contact"];

const STEPS = [
  { num: 1, label: "STEP 01", title: "Personal & Contact", done: true },
  { num: 2, label: "STEP 02", title: "Role & Core Stack", done: true },
  { num: 3, label: "CURRENT STEP", title: "Work Preferences", current: true },
  { num: 4, label: "STEP 04", title: "Resume & Verification", done: false },
];

export default function OnboardingHeader() {
  return (
    <div className="w-full flex justify-center ">
      <div className="w-7xl rounded-2xl pt-10 pb-5 bg-white mt-5 top-0 z-50 border-b border-gray-100">
        {/* Navbar */}

        {/* Page Header */}
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-start justify-between gap-4 flex-wrap">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2 h-2 rounded-full bg-button shrink-0" />
              <span className="text-[10px] font-semibold tracking-widest uppercase text-button">
                Verified Tech Talent Pathway
              </span>
            </div>
            <h1 className="text-2xl font-extrabold text-heading">
              Candidate Onboarding & Career Profile Setup
            </h1>
            <p className="text-sm text-over mt-1 max-w-xl leading-relaxed">
              Complete your verified candidate profile to get matched directly
              with high-growth engineering and product teams without recruiter
              spam.
            </p>
          </div>
          <div className="flex items-center gap-2 border border-gray-200 rounded-full px-4 py-2 bg-gray-50 shrink-0">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="w-4 h-4 text-green-500"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
            <span className="text-xs font-semibold text-content">
              SOC-2 Type II Certified
            </span>
          </div>
        </div>

        {/* Progress Steps */}
        <div className="max-w-7xl mx-auto px-6 pb-4">
          <div className="grid grid-cols-4 gap-2">
            {STEPS.map((step) => (
              <div
                key={step.num}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 border transition-all ${
                  step.current
                    ? "bg-button border-button"
                    : step.done
                      ? "bg-indigo-50 border-indigo-200"
                      : "bg-gray-50 border-gray-200"
                }`}
              >
                {/* Circle */}
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 text-xs font-bold ${
                    step.current
                      ? "bg-white text-button"
                      : step.done
                        ? "bg-button text-white"
                        : "bg-gray-200 text-over"
                  }`}
                >
                  {step.done && !step.current ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    step.num
                  )}
                </div>
                <div>
                  <p
                    className={`text-[9px] font-semibold tracking-widest uppercase ${
                      step.current ? "text-white/70" : "text-over"
                    }`}
                  >
                    {step.label}
                  </p>
                  <p
                    className={`text-xs font-semibold ${
                      step.current
                        ? "text-white"
                        : step.done
                          ? "text-button"
                          : "text-content"
                    }`}
                  >
                    {step.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
