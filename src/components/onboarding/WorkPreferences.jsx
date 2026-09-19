"use client";

import { useEffect, useState } from "react";

import { Home, Users, Building2 } from "lucide-react";

import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";

import { auth, onAuthStateChanged } from "@/lib/firebase/auth";

import { createUserProfile, getUserProfile } from "@/lib/firebase/firestore";
import { useOnboardingSection } from "@/components/onboarding/OnboardingContext";

const WORK_MODES = [
  {
    value: "remote",
    icon: Home,
    label: "Remote Only",
    desc: "100% remote asynchronous or timezone-aligned distributed collaboration.",
  },
  {
    value: "hybrid",
    icon: Users,
    label: "Hybrid Flexible",
    desc: "1-2 days/week co-located sprint days in SF Bay Area or NYC metro hub.",
  },
  {
    value: "onsite",
    icon: Building2,
    label: "On-site Campus",
    desc: "Dedicated in-person desk presence with standard facility perks.",
  },
];

const ENGAGEMENT_TYPES = [
  {
    id: "fulltime",
    label: "Full-time Permanent (W2)",
    checked: false,
  },
  {
    id: "contract",
    label: "Contract-to-Hire / C2C",
    checked: false,
  },
  {
    id: "fractional",
    label: "Fractional / Advisory (10h/wk)",
    checked: false,
  },
];

export default function WorkPreferences() {
  const [activeMode, setActiveMode] = useState("remote");

  const [salary, setSalary] = useState([185000]);

  const [relocate, setRelocate] = useState(true);
  const [visa, setVisa] = useState(false);
  const [equity, setEquity] = useState(false);
  const [earlyStage, setEarlyStage] = useState(false);

  const [engagements, setEngagements] = useState(
    Object.fromEntries(ENGAGEMENT_TYPES.map((item) => [item.id, item.checked])),
  );

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  // -----------------------------
  // Show message
  // -----------------------------
  const showMessage = (text, type = "success") => {
    setMessage(text);
    setMessageType(type);

    setTimeout(() => {
      setMessage("");
      setMessageType("");
    }, 4000);
  };

  // -----------------------------
  // Format salary
  // -----------------------------
  const formatSalary = (value) => {
    const number = Array.isArray(value) ? value[0] : value;

    if (!number || Number.isNaN(Number(number))) {
      return "$185,000";
    }

    if (Number(number) >= 350000) {
      return "$350,000+";
    }

    return `$${Number(number).toLocaleString()}`;
  };

  // -----------------------------
  // Load saved data from Firestore
  // -----------------------------
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setLoading(false);
        return;
      }

      try {
        const profile = await getUserProfile(user.uid);

        if (!profile?.workPreferences) {
          setLoading(false);
          return;
        }

        const data = profile.workPreferences;

        setActiveMode(data.workMode || "remote");

        setSalary([Number(data.minimumSalary) || 185000]);

        setEngagements(
          data.engagements || {
            fulltime: true,
            contract: true,
            fractional: false,
          },
        );

        setEquity(data.requiresEquity ?? true);

        setEarlyStage(data.openToEarlyStage ?? true);

        setRelocate(data.willingToRelocate ?? true);

        setVisa(data.requiresVisaSponsorship ?? false);
      } catch (error) {
        console.error("Failed to load work preferences:", error);

        showMessage("Failed to load your work preferences.", "error");
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  // -----------------------------
  // Save data to Firestore
  // -----------------------------
  const handleSave = async () => {
    try {
      const user = auth.currentUser;

      if (!user) {
        showMessage("Please login first.", "error");
        return;
      }

      setSaving(true);
      setMessage("");

      const selectedSalary =
        Array.isArray(salary) && salary.length > 0 ? salary[0] : 185000;

      const data = {
        workPreferences: {
          workMode: activeMode,

          engagements: {
            fulltime: Boolean(engagements.fulltime),
            contract: Boolean(engagements.contract),
            fractional: Boolean(engagements.fractional),
          },

          minimumSalary: selectedSalary,

          requiresEquity: Boolean(equity),

          openToEarlyStage: Boolean(earlyStage),

          willingToRelocate: Boolean(relocate),

          requiresVisaSponsorship: Boolean(visa),
        },
      };

      await createUserProfile(user.uid, data);

      showMessage("Work preferences saved successfully.", "success");
    } catch (error) {
      console.error("Failed to save work preferences:", error);

      showMessage(
        error?.message || "Failed to save work preferences.",
        "error",
      );
      throw error;
    } finally {
      setSaving(false);
    }
  };

  useOnboardingSection("workPreferences", handleSave);

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-6 flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-button flex items-center justify-center">
            <span className="text-white font-bold text-sm">3</span>
          </div>

          <div>
            <h2 className="text-base font-bold text-heading">
              Work & Employment Preferences
            </h2>

            <p className="text-xs text-over mt-0.5">
              We use these hard constraints to filter out irrelevant employer
              requests.
            </p>
          </div>
        </div>

        <span className="text-[10px] font-semibold text-button border border-button/30 bg-indigo-50 rounded-full px-3 py-1">
          Strict Gatekeeper
        </span>
      </div>

      {/* Work Mode */}
      <div className="flex flex-col gap-2">
        <Label className="text-xs font-medium text-heading">
          Preferred Work Dynamic & Office Policy{" "}
          <span className="text-red-500">*</span>
        </Label>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {WORK_MODES.map((mode) => {
            const Icon = mode.icon;
            const active = activeMode === mode.value;

            return (
              <button
                key={mode.value}
                type="button"
                onClick={() => setActiveMode(mode.value)}
                className={`relative flex flex-col gap-2 p-4 rounded-xl border text-left transition-all ${
                  active
                    ? "border-button bg-indigo-50"
                    : "border-gray-200 bg-gray-50 hover:border-button/40"
                }`}
              >
                {active && (
                  <div className="absolute top-3 right-3 w-5 h-5 rounded-full bg-button flex items-center justify-center">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="w-3 h-3 text-white"
                      stroke="currentColor"
                      strokeWidth={3}
                    >
                      <path
                        d="M5 13l4 4L19 7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                )}

                <Icon
                  className={`w-5 h-5 ${
                    active ? "text-button" : "text-gray-400"
                  }`}
                />

                <p
                  className={`text-sm font-semibold ${
                    active ? "text-button" : "text-heading"
                  }`}
                >
                  {mode.label}
                </p>

                <p className="text-xs text-over leading-relaxed">{mode.desc}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Engagement Types */}
      <div className="flex flex-col gap-2">
        <Label className="text-xs font-medium text-heading">
          Engagement Types Accepted (Multi-select)
        </Label>

        <div className="flex flex-wrap gap-4">
          {ENGAGEMENT_TYPES.map((item) => (
            <label
              key={item.id}
              className="flex items-center gap-2 cursor-pointer"
            >
              <Checkbox
                checked={Boolean(engagements[item.id])}
                onCheckedChange={(value) =>
                  setEngagements((current) => ({
                    ...current,
                    [item.id]: value === true,
                  }))
                }
                className="data-[state=checked]:bg-button data-[state=checked]:border-button"
              />

              <span className="text-sm text-content">{item.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Salary Preferences */}
      <div className="flex flex-col gap-4 rounded-xl bg-[#f1f2f4] p-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-heading">
              Target Minimum Base Salary
            </p>

            <p className="mt-0.5 text-xs text-over">
              Exclude equity, bonuses, and signing grants
            </p>
          </div>

          <span className="shrink-0 text-2xl font-extrabold text-button">
            {formatSalary(salary)}

            <span className="ml-1 text-xs font-medium text-over">USD / yr</span>
          </span>
        </div>

        <div className="flex flex-col gap-2">
          <Slider
            min={90000}
            max={350000}
            step={5000}
            value={salary}
            onValueChange={(value) => {
              if (value?.length) {
                setSalary(value);
              }
            }}
            className="w-full"
          />

        </div>

        <div className="h-px w-full bg-gray-200" />

        {/* Extra Checkboxes */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <label className="flex cursor-pointer items-center gap-2">
            <Checkbox
              checked={equity}
              onCheckedChange={(value) => setEquity(value === true)}
              className="border-button data-[state=checked]:border-button data-[state=checked]:bg-button data-[state=checked]:text-white"
            />

            <span className="text-sm text-content">
              Requires equity grant (options / RSUs)
            </span>
          </label>

          <label className="flex cursor-pointer items-center gap-2">
            <Checkbox
              checked={earlyStage}
              onCheckedChange={(value) => setEarlyStage(value === true)}
              className="border-button data-[state=checked]:border-button data-[state=checked]:bg-button data-[state=checked]:text-white"
            />

            <span className="text-sm text-content">
              Open to early-stage venture stage (Seed - Series B)
            </span>
          </label>
        </div>
      </div>

      {/* Relocate + Visa */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex items-center justify-between border border-gray-200 rounded-xl px-4 py-3 bg-gray-50">
          <div>
            <p className="text-sm font-semibold text-heading">
              Willing to Relocate
            </p>

            <p className="text-xs text-over mt-0.5">
              For key hubs (NYC, London, Zurich)
            </p>
          </div>

          <Switch
            checked={relocate}
            onCheckedChange={setRelocate}
            className="data-[state=checked]:bg-button"
          />
        </div>

        <div className="flex items-center justify-between border border-gray-200 rounded-xl px-4 py-3 bg-gray-50">
          <div>
            <p className="text-sm font-semibold text-heading">
              Requires Visa Sponsorship
            </p>

            <p className="text-xs text-over mt-0.5">
              e.g. H-1B/Transfer, O-1, or Global Talent
            </p>
          </div>

          <Switch
            checked={visa}
            onCheckedChange={setVisa}
            className="data-[state=checked]:bg-button"
          />
        </div>
      </div>

      {/* Success / Error Message */}
      {message && (
        <div
          className={`rounded-xl border px-4 py-3 text-sm font-medium ${
            messageType === "success"
              ? "border-green-200 bg-green-50 text-green-700"
              : "border-red-200 bg-red-50 text-red-700"
          }`}
        >
          {message}
        </div>
      )}

    </div>
  );
}
