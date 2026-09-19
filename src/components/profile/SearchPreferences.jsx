"use client";

import { useEffect, useState } from "react";
import { Pencil } from "lucide-react";

import { auth, onAuthStateChanged } from "@/lib/firebase/auth";

import { getUserProfile } from "@/lib/firebase/firestore";

export default function SearchPreferences() {
  const [preferences, setPreferences] = useState(null);
  const [targetRole, setTargetRole] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setLoading(false);
        return;
      }

      try {
        const profile = await getUserProfile(user.uid);

        setPreferences(profile?.workPreferences || null);

        setTargetRole(profile?.professionalIdentity?.targetRole || "");
      } catch (error) {
        console.error("Failed to load search preferences:", error);
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const formatWorkMode = (workMode) => {
    if (!workMode) return "Not specified";

    const modes = {
      remote: "Remote",
      hybrid: "Hybrid",
      onsite: "On-site",
    };

    return modes[workMode] || workMode;
  };

  const formatEngagements = (engagements) => {
    if (!engagements) return "Not specified";

    const labels = {
      fulltime: "Full-Time Permanent",
      contract: "Contract",
      fractional: "Fractional",
    };

    const selected = Object.entries(engagements)
      .filter(([, value]) => value === true)
      .map(([key]) => labels[key] || key);

    return selected.length > 0 ? selected.join(", ") : "Not specified";
  };

  const formatSalary = (salary) => {
    if (!salary) return "Not specified";

    return `$${Number(salary).toLocaleString()}+`;
  };

  if (loading) {
    return (
      <section className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
        <div className="h-5 w-36 animate-pulse rounded bg-gray-100" />

        <div className="mt-5 space-y-4">
          <div className="h-10 animate-pulse rounded bg-gray-100" />
          <div className="h-10 animate-pulse rounded bg-gray-100" />
          <div className="h-10 animate-pulse rounded bg-gray-100" />
          <div className="h-10 animate-pulse rounded bg-gray-100" />
        </div>
      </section>
    );
  }

  return (
    <section className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-sm font-medium text-heading">
          <span className="text-button">☷</span>
          Search Preferences
        </h2>

      </div>

      {/* Preferred Work Model */}
      <div className="mt-4">
        <p className="text-[8px] uppercase tracking-wide text-over">
          Preferred Work Model
        </p>

        <p className="mt-1 text-[9px] text-content">
          {formatWorkMode(preferences?.workMode)}
        </p>
      </div>

      {/* Employment Types */}
      <div className="mt-3">
        <p className="text-[8px] uppercase tracking-wide text-over">
          Employment Types
        </p>

        <p className="mt-1 text-[9px] text-content">
          {formatEngagements(preferences?.engagements)}
        </p>
      </div>

      {/* Salary */}
      <div className="mt-3">
        <p className="text-[8px] uppercase tracking-wide text-over">
          Target Base Compensation
        </p>

        <div className="mt-1 flex flex-wrap items-center gap-1">
          <span className="text-sm font-semibold text-button">
            {formatSalary(preferences?.minimumSalary)}
          </span>

          {preferences?.requiresEquity && (
            <span className="text-[8px] text-over">
              Base + Meaningful Equity
            </span>
          )}
        </div>
      </div>

      {/* Target Roles */}
      <div className="mt-3">
        <p className="text-[8px] uppercase tracking-wide text-over">
          Target Roles
        </p>

        <div className="mt-1 flex flex-wrap gap-1">
          {targetRole ? (
            <span className="rounded bg-gray-100 px-2 py-1 text-[8px] text-heading">
              {targetRole}
            </span>
          ) : (
            <span className="text-[9px] text-over">
              No target role specified
            </span>
          )}
        </div>
      </div>

      {/* Notice Period */}
      <div className="mt-3 flex items-center justify-between">
        <p className="text-[8px] uppercase tracking-wide text-over">
          Notice Period
        </p>

        <span className="rounded-full bg-gray-100 px-2 py-1 text-[8px] text-over">
          Not specified
        </span>
      </div>
    </section>
  );
}
