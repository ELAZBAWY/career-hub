"use client";

import { useEffect, useState } from "react";

import { auth, onAuthStateChanged } from "@/lib/firebase/auth";

import { getUserProfile } from "@/lib/firebase/firestore";

const tabs = [
  "Overview & Experience",
  "Skills & Architecture",
  "Preferences & Compensation",
  "Uploaded Documents & Resumes",
  "Application Activity",
];

export default function ProfileTabs() {
  const [completedTabs, setCompletedTabs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setLoading(false);
        return;
      }

      try {
        const profile = await getUserProfile(user.uid);

        const completed = [];

        const personalContact = profile?.personalContact;

        const professionalIdentity = profile?.professionalIdentity;

        const experienceQualifications = profile?.experienceQualifications;

        const workPreferences = profile?.workPreferences;

        const resume = profile?.resume;

        /*
         * Overview & Experience
         */
        const hasPersonalContact =
          personalContact &&
          (personalContact.firstName ||
            personalContact.lastName ||
            personalContact.workEmail ||
            personalContact.phone ||
            personalContact.location);

        const hasProfessionalIdentity =
          professionalIdentity &&
          (professionalIdentity.targetRole || professionalIdentity.summary);

        const hasExperience = experienceQualifications?.experience?.some(
          (item) => item.title || item.company || item.description,
        );

        if (hasPersonalContact && hasProfessionalIdentity && hasExperience) {
          completed.push("Overview & Experience");
        }

        /*
         * Skills & Architecture
         */
        if (professionalIdentity?.skills?.length > 0) {
          completed.push("Skills & Architecture");
        }

        /*
         * Preferences & Compensation
         */
        const hasWorkPreferences =
          workPreferences &&
          (workPreferences.workMode ||
            workPreferences.minimumSalary ||
            workPreferences.engagements);

        if (hasWorkPreferences) {
          completed.push("Preferences & Compensation");
        }

        /*
         * Uploaded Documents & Resumes
         */
        if (resume?.filePath) {
          completed.push("Uploaded Documents & Resumes");
        }

        /*
         * Application Activity
         *
         * لسه مفيش Application data
         * في Firestore، لذلك تفضل غير مكتملة.
         */

        setCompletedTabs(completed);
      } catch (error) {
        console.error("Failed to load profile completion:", error);
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="border-b border-gray-100 bg-[#f7f8fb]">
      <div className="mx-auto max-w-[1400px] overflow-x-auto px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-max items-center gap-1 py-3">
          {tabs.map((tab) => {
            const completed = completedTabs.includes(tab);

            return (
              <button
                key={tab}
                type="button"
                className={`rounded-md px-3 py-2 text-[9px] font-medium transition ${
                  completed
                    ? "bg-button text-white"
                    : "text-heading hover:bg-white"
                }`}
              >
                {tab}

                {tab === "Application Activity" && (
                  <span
                    className={`ml-1.5 rounded-full px-1.5 py-0.5 text-[8px] ${
                      completed
                        ? "bg-white/20 text-white"
                        : "bg-[#dfe6ff] text-button"
                    }`}
                  >
                    3
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
