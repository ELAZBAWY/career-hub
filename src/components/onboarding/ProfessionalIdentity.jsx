"use client";

import { useEffect, useState } from "react";

import { X, Plus } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { auth, onAuthStateChanged } from "@/lib/firebase/auth";

import { createUserProfile, getUserProfile } from "@/lib/firebase/firestore";
import { useOnboardingSection } from "@/components/onboarding/OnboardingContext";

const EXPERIENCE_LEVELS = [
  { label: "1-3 Yrs", value: "1-3" },
  { label: "4-6 Yrs", value: "4-6" },
  { label: "7-10+ Yrs", value: "7-10" },
  { label: "12+ Yrs / Exec", value: "12+" },
];

const RECOMMENDED = [
  "Design Tokens",
  "CI/CD Automation",
  "Web Performance Audit",
];

const DOMAINS = [
  "Engineering & Architecture",
  "Product & Design",
  "Data & ML",
  "DevOps & Infra",
  "Mobile Development",
];

export default function ProfessionalIdentity() {
  const [targetRole, setTargetRole] = useState("");
  const [domain, setDomain] = useState(DOMAINS[0]);
  const [activeExp, setActiveExp] = useState("7-10");
  const [skills, setSkills] = useState([]);
  const [skillInput, setSkillInput] = useState("");
  const [summary, setSummary] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  /* =========================
     LOAD DATA FROM FIRESTORE
  ========================= */

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setLoading(false);
        return;
      }

      try {
        const profile = await getUserProfile(user.uid);

        const professionalIdentity = profile?.professionalIdentity;

        if (professionalIdentity) {
          setTargetRole(professionalIdentity.targetRole || "");

          setDomain(professionalIdentity.domain || DOMAINS[0]);

          setActiveExp(professionalIdentity.experienceLevel || "7-10");

          setSkills(
            Array.isArray(professionalIdentity.skills)
              ? professionalIdentity.skills
              : [],
          );

          setSummary(professionalIdentity.summary || "");
        }
      } catch (error) {
        console.error("Failed to load professional identity:", error);

        setMessage("Failed to load your professional information.");

        setMessageType("error");
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  /* =========================
     REMOVE SKILL
  ========================= */

  const removeSkill = (skill) => {
    setSkills((currentSkills) =>
      currentSkills.filter((item) => item !== skill),
    );
  };

  /* =========================
     ADD SKILL
  ========================= */

  const addSkill = (skill) => {
    const trimmedSkill = skill.trim();

    if (
      trimmedSkill &&
      !skills.some((item) => item.toLowerCase() === trimmedSkill.toLowerCase())
    ) {
      setSkills((currentSkills) => [...currentSkills, trimmedSkill]);
    }

    setSkillInput("");
  };

  /* =========================
     SAVE
  ========================= */

  const handleSave = async () => {
    try {
      const user = auth.currentUser;

      if (!user) {
        setMessage("Please login first.");
        setMessageType("error");
        return;
      }

      setSaving(true);
      setMessage("");

      await createUserProfile(user.uid, {
        professionalIdentity: {
          targetRole,
          domain,
          experienceLevel: activeExp,
          skills,
          summary,
        },
      });

      setMessage("Professional information saved successfully.");
      setMessageType("success");
    } catch (error) {
      console.error("Failed to save professional information:", error);

      setMessage("Failed to save professional information.");
      setMessageType("error");
      throw error;
    } finally {
      setSaving(false);
    }
  };

  useOnboardingSection("professionalIdentity", handleSave);

  return (
    <div className="flex flex-col gap-6 rounded-2xl border border-gray-200 bg-white p-6">
      {/* Header */}

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50">
            <span className="text-sm font-bold text-button">2</span>
          </div>

          <h2 className="text-base font-bold text-heading">
            Professional Identity & Expertise
          </h2>
        </div>
      </div>

      {/* Loading */}

      {loading && (
        <div className="rounded-xl bg-gray-50 px-4 py-3 text-xs text-over">
          Loading your professional information...
        </div>
      )}

      {/* Message */}

      {message && (
        <div
          className={`rounded-xl border px-4 py-3 text-xs font-medium ${
            messageType === "success"
              ? "border-green-200 bg-green-50 text-green-700"
              : "border-red-200 bg-red-50 text-red-700"
          }`}
        >
          {message}
        </div>
      )}

      {/* Target Role + Domain */}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label className="text-xs font-medium text-heading">
            Target Role / Primary Title
          </Label>

          <Input
            value={targetRole}
            onChange={(e) => setTargetRole(e.target.value)}
            placeholder="Staff Frontend Architect / Design Systems Lead"
            className="rounded-xl border-gray-200 bg-gray-50 text-sm"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label className="text-xs font-medium text-heading">
            Primary Discipline Domain
          </Label>

          <Select value={domain} onValueChange={setDomain}>
            <SelectTrigger className="rounded-xl border-gray-200 bg-gray-50 text-sm">
              <SelectValue />
            </SelectTrigger>

            <SelectContent>
              {DOMAINS.map((item) => (
                <SelectItem key={item} value={item}>
                  {item}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Experience Level */}

      <div className="flex flex-col gap-2">
        <Label className="text-xs font-medium text-heading">
          Total Years of Commercial Tech Experience
        </Label>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {EXPERIENCE_LEVELS.map((exp) => (
            <button
              key={exp.value}
              type="button"
              onClick={() => setActiveExp(exp.value)}
              className={`rounded-xl border py-2.5 text-sm font-medium transition-all ${
                activeExp === exp.value
                  ? "border-button bg-button text-white"
                  : "border-gray-200 bg-gray-50 text-content hover:border-button/50"
              }`}
            >
              {exp.label}
            </button>
          ))}
        </div>
      </div>

      {/* Core Tech Stack */}

      <div className="flex flex-col gap-2">
        <Label className="text-xs font-medium text-heading">
          Core Tech Stack & Specializations{" "}
          <span className="font-normal text-over">(Drag or tap to remove)</span>
        </Label>

        <div className="flex min-h-[80px] flex-wrap gap-2 rounded-xl border border-gray-200 bg-gray-50 p-3">
          {skills.map((skill) => (
            <Badge
              key={skill}
              variant="secondary"
              className="flex cursor-pointer items-center gap-1.5 rounded-full border border-gray-200 bg-white px-3 py-1 text-xs font-medium text-heading transition-colors hover:border-red-300"
            >
              {skill}

              <button
                type="button"
                onClick={() => removeSkill(skill)}
                className="text-gray-400 transition-colors hover:text-red-500"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}

          <input
            value={skillInput}
            onChange={(e) => setSkillInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addSkill(skillInput);
              }
            }}
            placeholder="+ Add Skill (e.g. Rust, Go, Dex)"
            className="min-w-[180px] bg-transparent px-2 text-xs text-over placeholder:text-gray-400 focus:outline-none"
          />
        </div>

        {/* Recommended */}

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[10px] text-over">
            Recommended based on title:
          </span>

          {RECOMMENDED.map((skill) => (
            <button
              key={skill}
              type="button"
              onClick={() => addSkill(skill)}
              className="flex items-center gap-1 rounded-full border border-button/30 px-2.5 py-0.5 text-[10px] text-button transition-colors hover:bg-indigo-50"
            >
              <Plus className="h-2.5 w-2.5" />
              {skill}
            </button>
          ))}
        </div>
      </div>

      {/* Executive Summary */}

      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between">
          <Label className="text-xs font-medium text-heading">
            Executive Summary & Elevator Pitch
          </Label>

          <span className="text-xs text-over">
            {summary.length} / 600 chars
          </span>
        </div>

        <textarea
          rows={4}
          maxLength={600}
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm leading-relaxed text-heading transition focus:border-button focus:outline-none focus:ring-2 focus:ring-button/20"
        />
      </div>

    </div>
  );
}
