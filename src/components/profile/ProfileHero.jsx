"use client";

import { useEffect, useState } from "react";
import { Share2, Eye, Settings, MapPin, BriefcaseBusiness } from "lucide-react";
import { useRouter } from "next/navigation";
import { auth, onAuthStateChanged } from "@/lib/firebase/auth";
import { getUserProfile } from "@/lib/firebase/firestore";
import { supabase } from "@/lib/supabase/client";
import { Button } from "@base-ui/react";

export default function ProfileHero() {
  const router = useRouter();
  const [profile, setProfile] = useState(null);
  const [avatarUrl, setAvatarUrl] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setLoading(false);
        return;
      }

      try {
        const data = await getUserProfile(user.uid);

        if (data) {
          setProfile(data);

          // Get avatar signed URL from Supabase
          const photoPath = data.personalContact?.photoPath;

          if (photoPath) {
            const { data: signedUrlData, error } = await supabase.storage
              .from("avatars")
              .createSignedUrl(photoPath, 60 * 60);

            if (!error && signedUrlData?.signedUrl) {
              setAvatarUrl(signedUrlData.signedUrl);
            }
          }
        }
      } catch (error) {
        console.error("Failed to load profile:", error);
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const refreshAvatar = async () => {
      const user = auth.currentUser;
      if (!user) return;
      const data = await getUserProfile(user.uid);
      setProfile(data || null);
      const photoPath = data?.personalContact?.photoPath;
      if (!photoPath) {
        setAvatarUrl("");
        return;
      }
      const { data: signed } = await supabase.storage
        .from("avatars")
        .createSignedUrl(photoPath, 60 * 60);
      setAvatarUrl(signed?.signedUrl || "");
    };

    window.addEventListener("careerhub:profile-updated", refreshAvatar);
    return () => window.removeEventListener("careerhub:profile-updated", refreshAvatar);
  }, []);

  const personalContact = profile?.personalContact || {};
  const professionalIdentity = profile?.professionalIdentity || {};
  const workPreferences = profile?.workPreferences || {};

  const firstName = personalContact.firstName || "";
  const lastName = personalContact.lastName || "";

  const fullName = `${firstName} ${lastName}`.trim() || "Your Name";

  const targetRole =
    professionalIdentity.targetRole || "Your Professional Title";

  const location = personalContact.location || "Location not added";

  const experience =
    professionalIdentity.experienceLevel || "Experience not added";

  const workMode = workPreferences.workMode || "";

  const workModeLabel = {
    remote: "Remote",
    hybrid: "Hybrid",
    onsite: "On-site",
  };

  const selectedWorkMode = workModeLabel[workMode] || "Not specified";

  const engagements = workPreferences.engagements || {};

  const engagementLabels = [];

  if (engagements.fulltime) {
    engagementLabels.push("Full-time");
  }

  if (engagements.contract) {
    engagementLabels.push("Contract");
  }

  if (engagements.fractional) {
    engagementLabels.push("Advisory");
  }

  const engagementText =
    engagementLabels.length > 0
      ? engagementLabels.join(" & ")
      : "Not specified";

  const minimumSalary = Number(workPreferences.minimumSalary) || 0;

  const salaryText =
    minimumSalary > 0
      ? `$${minimumSalary.toLocaleString()}+ Target`
      : "Salary not specified";

  const experienceText =
    experience === "7-10"
      ? "7+ Years Experience"
      : experience === "4-6"
        ? "4+ Years Experience"
        : experience === "10+"
          ? "10+ Years Experience"
          : experience === "1-3"
            ? "1+ Years Experience"
            : experience;

  if (loading) {
    return (
      <section className="border-b border-gray-100 bg-white">
        <div className="mx-auto max-w-[1400px] px-4 py-5 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="h-[100px] animate-pulse rounded-lg bg-gray-100" />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="border-b border-gray-100 bg-white">
      <div className="mx-auto max-w-[1400px] px-4 py-5 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            {/* Profile Info */}
            <div className="flex min-w-0 items-start gap-4">
              {/* Avatar */}
              <div className="relative shrink-0">
                <img
                  src={avatarUrl || "/Images/user.png"}
                  alt={fullName}
                  onError={(event) => {
                    event.currentTarget.src = "/Images/user.png";
                    setAvatarUrl("");
                  }}
                  className="h-16 w-16 rounded-lg object-cover sm:h-[68px] sm:w-[68px]"
                />

                <span className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-white">
                  <span className="h-2.5 w-2.5 rounded-full bg-button" />
                </span>
              </div>

              {/* Details */}
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-xl font-semibold text-heading">
                    {fullName}
                  </h1>

                  <span className="rounded-full bg-[#dfe6ff] px-2 py-1 text-[8px] font-medium text-button">
                    <span className="mr-1">●</span>
                    Actively Interviewing • Responding in &lt;4h
                  </span>
                </div>

                <p className="mt-1 text-xs font-medium text-heading">
                  {targetRole}
                </p>

                {/* Meta */}
                <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[9px] text-over">
                  <span className="flex items-center gap-1">
                    <MapPin size={11} />
                    {location} ({selectedWorkMode})
                  </span>

                  <span className="flex items-center gap-1">
                    <BriefcaseBusiness size={11} />
                    {experienceText}
                  </span>
                </div>

                {/* Tags */}
                <div className="mt-2 flex flex-wrap gap-1.5">
                  <span className="rounded-md bg-gray-100 px-2 py-1 text-[8px] text-heading">
                    {experienceText}
                  </span>

                  <span className="rounded-md bg-gray-100 px-2 py-1 text-[8px] text-heading">
                    Preferences: {selectedWorkMode}
                  </span>

                  <span className="rounded-md bg-gray-100 px-2 py-1 text-[8px] text-heading">
                    {engagementText}
                  </span>

                  <span className="rounded-md bg-[#dfe6ff] px-2 py-1 text-[8px] font-medium text-button">
                    {salaryText}
                  </span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-2 lg:shrink-0">
              <Button
                type="button"
                aria-label="Profile settings"
                onClick={() => router.push("/onboarding")}
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-100 text-heading transition hover:bg-gray-200"
              >
                <Settings size={13} />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
