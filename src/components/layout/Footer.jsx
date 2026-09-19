"use client";

import { useState } from "react";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe, Code2, MessageSquare, Share2 } from "lucide-react";

const LINKS = {
  "For Candidates": [
    { label: "Explore Jobs", href: "/jobs" },
    { label: "Browse Companies", href: "/companies" },
    { label: "Salary Explorer", href: "/salary" },
    { label: "Career Advice", href: "/advice" },
  ],
  "For Employers": [
    { label: "Post a Job", href: "/post-job" },
    { label: "Talent Search", href: "/talent" },
    { label: "Pricing Plans", href: "/pricing" },
    { label: "Enterprise Solutions", href: "/enterprise" },
  ],
  Company: [
    { label: "About Us", href: "/about" },
    { label: "Contact Support", href: "/contact" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ],
};

const SOCIAL_ICONS = [
  { icon: Globe, label: "Website" },
  { icon: Code2, label: "GitHub" },
  { icon: MessageSquare, label: "Chat" },
  { icon: Share2, label: "Share" },
];

export default function Footer() {
  const pathname = usePathname();

  if (["/login", "/register", "/onboarding"].includes(pathname)) {
    return null;
  }

  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    setEmail("");
  };

  return (
    <footer className="w-full flex flex-col justify-center items-center bg-background border-t border-gray-100">
      {/* Main footer content */}
      <div className=" mx-auto px-6 py-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand + Subscribe */}
          <div className="flex flex-col gap-5">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 bg-button rounded-xl flex items-center justify-center shrink-0">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="w-5 h-5 text-white"
                  stroke="currentColor"
                  strokeWidth={2.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 12l4-4 4 4 4-8 4 4" />
                </svg>
              </div>
              <span className="font-bold text-heading text-lg tracking-tight">
                CareerHub
              </span>
            </div>

            {/* Description */}
            <p className="text-sm text-content leading-relaxed">
              The premier employment destination for technology talent,
              engineering leads, and ambitious digital ventures worldwide.
            </p>

            {/* Subscribe form */}
            <form
              onSubmit={handleSubscribe}
              className="flex items-center gap-2"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 min-w-0 border border-gray-200 rounded-lg px-3 py-2 text-sm text-heading placeholder:text-over focus:outline-none focus:ring-2 focus:ring-button/30 focus:border-button transition"
              />
              <button
                type="submit"
                className="bg-button hover:opacity-90 text-white text-sm font-semibold px-4 py-2 rounded-lg shrink-0 transition-opacity"
              >
                Subscribe
              </button>
            </form>
          </div>

          {/* Nav columns */}
          {Object.entries(LINKS).map(([category, links]) => (
            <div key={category} className="flex flex-col gap-4">
              <h4 className="font-bold text-heading text-[15px]">{category}</h4>
              <ul className="flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-content hover:text-button transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
          <p className="text-xs text-over">
            © 2025 CareerHub Technologies Inc. All rights reserved.
          </p>

          {/* Social icons */}
          <div className="flex items-center gap-4">
            {SOCIAL_ICONS.map(({ icon: Icon, label }) => (
              <button
                key={label}
                aria-label={label}
                className="text-over hover:text-button transition-colors"
              >
                <Icon className="w-4 h-4" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
