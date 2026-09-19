"use client";

import { useEffect, useState } from "react";
import { Check, Star, MessageCircle, TrendingUp } from "lucide-react";

import { auth, onAuthStateChanged } from "@/lib/firebase/auth";

import { getUserProfile } from "@/lib/firebase/firestore";

export default function ProfileSidebar() {
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setLoading(false);
        return;
      }

      try {
        const data = await getUserProfile(user.uid);
        setProfile(data);
      } catch (error) {
        console.error("Failed to load profile strength:", error);
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  /* =========================
     PROFILE DATA
  ========================= */

  const personalContact = profile?.personalContact || {};

  const professionalIdentity = profile?.professionalIdentity || {};

  const workPreferences = profile?.workPreferences || {};

  /* =========================
     CHECKLIST
  ========================= */

  const hasVerifiedIdentity = Boolean(
    personalContact.firstName &&
    personalContact.lastName &&
    personalContact.workEmail,
  );

  const hasCoreTechStack =
    Array.isArray(professionalIdentity.skills) &&
    professionalIdentity.skills.length > 0;

  const hasSalaryAndWorkModel = Boolean(
    workPreferences.workMode && workPreferences.minimumSalary,
  );

  const hasGithubOrPortfolio = Boolean(
    personalContact.github || personalContact.linkedin,
  );

  const checklist = [
    {
      label: "Verified Identity",
      done: hasVerifiedIdentity,
    },
    {
      label: "Core Tech Stack",
      done: hasCoreTechStack,
    },
    {
      label: "Salary & Work Model",
      done: hasSalaryAndWorkModel,
    },
    {
      label: "Connect GitHub/Repo Metrics",
      done: hasGithubOrPortfolio,
    },
  ];

  /* =========================
     PROFILE STRENGTH
  ========================= */

  const completedCount = checklist.filter((item) => item.done).length;

  const profileStrength = completedCount * 25;

  /* =========================
     PROFILE LEVEL
  ========================= */

  let profileLevel = "Level 1: Getting Started";

  if (profileStrength >= 100) {
    profileLevel = "Level 4: High";
  } else if (profileStrength >= 75) {
    profileLevel = "Level 3: Strong";
  } else if (profileStrength >= 50) {
    profileLevel = "Level 2: Growing";
  }

  /* =========================
     MESSAGE
  ========================= */

  let profileMessage = "Complete your profile to improve your visibility.";

  if (profileStrength >= 100) {
    profileMessage =
      "Your profile is fully completed and ready for visibility.";
  } else if (profileStrength >= 75) {
    profileMessage =
      "Your profile is almost complete. Finish the remaining details.";
  } else if (profileStrength >= 50) {
    profileMessage =
      "You have a strong start. Complete more sections to improve your profile.";
  }

  return (
    <div className="flex flex-col gap-4">
      {/* =========================
          PROFILE STRENGTH
      ========================= */}

      <div className="flex flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-5">
        {/* Header */}

        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-heading">Profile Strength</h3>

          <span className="rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-[10px] font-semibold text-button">
            {loading ? "Loading..." : profileLevel}
          </span>
        </div>

        {/* Circular Progress */}

        <div className="flex items-center gap-4">
          <div className="relative h-16 w-16 shrink-0">
            <svg viewBox="0 0 36 36" className="h-16 w-16 -rotate-90">
              {/* Background */}

              <circle
                cx="18"
                cy="18"
                r="15.9"
                fill="none"
                stroke="#e5e7eb"
                strokeWidth="3"
              />

              {/* Progress */}

              <circle
                cx="18"
                cy="18"
                r="15.9"
                fill="none"
                stroke="#3525cd"
                strokeWidth="3"
                strokeDasharray={`${profileStrength} ${100 - profileStrength}`}
                strokeLinecap="round"
                className="transition-all duration-500"
              />
            </svg>

            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-sm font-extrabold text-heading">
                {loading ? "..." : `${profileStrength}%`}
              </span>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-heading">
              Profile Completion
            </p>

            <p className="mt-1 text-xs leading-relaxed text-over">
              {loading ? "Loading your profile progress..." : profileMessage}
            </p>
          </div>
        </div>

        {/* Checklist */}

        <div className="flex flex-col gap-2">
          {checklist.map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between gap-2"
            >
              <div className="flex items-center gap-2">
                <div
                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                    item.done ? "bg-indigo-100" : "bg-gray-100"
                  }`}
                >
                  {item.done ? (
                    <Check className="h-2.5 w-2.5 text-button" />
                  ) : (
                    <div className="h-1.5 w-1.5 rounded-full bg-gray-300" />
                  )}
                </div>

                <span className="text-xs text-content">{item.label}</span>
              </div>

              <span
                className={`text-[10px] font-semibold ${
                  item.done ? "text-button" : "text-over"
                }`}
              >
                {item.done ? "DONE" : "+25%"}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* =========================
          CTA CARD
      ========================= */}

      <div className="flex flex-col gap-3 rounded-2xl bg-button p-5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/20">
          <TrendingUp className="h-4 w-4 text-white" />
        </div>

        <p className="text-base font-extrabold leading-snug text-white">
          {profileStrength >= 100
            ? "Your profile is ready"
            : "Complete Your Profile"}
        </p>

        <p className="text-xs leading-relaxed text-white/70">
          {profileStrength >= 100
            ? "All profile sections are complete. Your CareerHub profile is ready to be discovered."
            : `You have completed ${profileStrength}% of your profile. Complete the remaining sections to improve your profile visibility.`}
        </p>

        <div className="mt-1 flex items-center gap-1.5">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="h-3.5 w-3.5 text-white/60"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6-8 10-8 10z" />
          </svg>

          <span className="text-[10px] text-white/60">
            Profile progress is based on your saved data
          </span>
        </div>
      </div>

      {/* =========================
          TESTIMONIAL
      ========================= */}

      <div className="flex flex-col gap-3 rounded-2xl border border-gray-200 bg-white p-5">
        <div className="flex items-center gap-1">
          {[...Array(4)].map((_, i) => (
            <Star
              key={i}
              className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400"
            />
          ))}

          <Star className="h-3.5 w-3.5 fill-yellow-200 text-yellow-300" />
        </div>

        <p className="text-xs italic leading-relaxed text-over">
          "I submitted my profile with salary requirements upfront. Within three
          days, I had direct conversations with the Head of Engineering at
          Datadog and a Series B founder. No recruiters, no wasted cycles."
        </p>

        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-200 text-xs font-bold text-button">
            M
          </div>

          <div>
            <p className="text-xs font-semibold text-heading">Marcus Chen</p>

            <p className="text-[10px] text-over">
              Principal Architect at Scale
            </p>
          </div>
        </div>
      </div>

      {/* =========================
          CHAT CTA
      ========================= */}

      <div className="flex items-center justify-between rounded-2xl border border-gray-200 bg-gray-50 p-4">
        <div>
          <p className="text-xs font-semibold text-heading">
            Need profile review?
          </p>

          <p className="mt-0.5 text-[10px] text-over">
            Free 1-on-1 advice review available
          </p>
        </div>

        <button
          type="button"
          className="flex shrink-0 items-center gap-1.5 rounded-lg bg-button px-3 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          Chat Now
        </button>
      </div>
    </div>
  );
}
