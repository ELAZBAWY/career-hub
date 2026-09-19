"use client";

import { useState } from "react";
import { HelpCircle, ChevronDown } from "lucide-react";

const FAQS = [
  "How fast do recruiters respond?",
  "Is CareerHub free for job seekers?",
  "How do I edit my job alerts?",
  "Do you offer API integrations for ATS?",
];

export default function ContactFAQ() {
  const [open, setOpen] = useState(null);

  return (
    <div className="flex flex-col gap-4 border border-gray-200 rounded-2xl p-6 bg-white">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-0.5">
          <span className="text-[10px] font-semibold tracking-widest uppercase text-button">
            Instant Answers
          </span>
          <h3 className="text-xl font-bold text-heading">Frequently Asked</h3>
        </div>
        <HelpCircle className="w-5 h-5 text-gray-300" />
      </div>

      {/* Accordion */}
      <div className="flex flex-col gap-2">
        {FAQS.map((q, i) => (
          <div
            key={i}
            className="border border-gray-200 rounded-xl overflow-hidden"
          >
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium text-heading hover:bg-gray-50 transition-colors text-left gap-2"
            >
              {q}
              <ChevronDown
                className={`w-4 h-4 text-gray-400 shrink-0 transition-transform duration-200 ${
                  open === i ? "rotate-180" : ""
                }`}
              />
            </button>
            {open === i && (
              <div className="px-4 pb-3 text-sm text-over leading-relaxed border-t border-gray-100">
                Our team typically responds within 1–2 business hours during
                operational periods. Premium accounts receive priority queue
                routing with guaranteed 15-minute SLA.
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
