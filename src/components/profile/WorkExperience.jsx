"use client";

import { useEffect, useState } from "react";
import { Plus } from "lucide-react";

import { auth, onAuthStateChanged } from "@/lib/firebase/auth";
import { getUserProfile } from "@/lib/firebase/firestore";

export default function WorkExperience() {
  const [experiences, setExperiences] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setLoading(false);
        return;
      }

      try {
        const profile = await getUserProfile(user.uid);

        const savedExperiences =
          profile?.experienceQualifications?.experience || [];

        setExperiences(savedExperiences);
      } catch (error) {
        console.error("Failed to load work experience:", error);
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <section className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-sm font-medium text-heading">
          <span className="text-button">⌁</span>
          Work Experience & Track Record
        </h2>
      </div>

      {/* Loading */}
      {loading && (
        <div className="mt-5 space-y-4">
          <div className="h-20 animate-pulse rounded-lg bg-gray-100" />
          <div className="h-20 animate-pulse rounded-lg bg-gray-100" />
        </div>
      )}

      {/* Empty */}
      {!loading && experiences.length === 0 && (
        <div className="mt-5 rounded-lg bg-gray-50 p-5 text-center">
          <p className="text-[10px] text-over">No work experience added yet.</p>
        </div>
      )}

      {/* Experience List */}
      {!loading && experiences.length > 0 && (
        <div className="mt-5 space-y-5">
          {experiences.map((experience, index) => (
            <div
              key={
                experience.id ||
                `${experience.company}-${experience.period}-${index}`
              }
              className="relative pl-5"
            >
              {/* Timeline */}
              <div className="absolute left-0 top-1 flex flex-col items-center">
                <span
                  className={`h-2.5 w-2.5 rounded-full border-2 ${
                    index === 0
                      ? "border-button bg-white"
                      : "border-gray-300 bg-white"
                  }`}
                />

                {index !== experiences.length - 1 && (
                  <span className="mt-1 h-full min-h-16 w-px bg-gray-200" />
                )}
              </div>

              {/* Position Header */}
              <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-xs font-medium text-heading">
                    {experience.title || "Untitled Position"}
                  </h3>

                  <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[9px]">
                    <span className="font-medium text-button">
                      {experience.company || "Company not specified"}
                    </span>

                    {experience.location && (
                      <>
                        <span className="text-over">•</span>

                        <span className="text-over">{experience.location}</span>
                      </>
                    )}
                  </div>
                </div>

                {experience.period && (
                  <span className="w-fit rounded-full bg-gray-100 px-2 py-1 text-[8px] text-heading">
                    {experience.period}
                  </span>
                )}
              </div>

              {/* Description */}
              {experience.description && (
                <p className="mt-2 text-[9px] leading-4 text-content">
                  {experience.description}
                </p>
              )}

              {/* Achievements */}
              {Array.isArray(experience.achievements) &&
                experience.achievements.length > 0 && (
                  <ul className="mt-1.5 list-disc space-y-1 pl-3 text-[9px] leading-4 text-content">
                    {experience.achievements.map(
                      (achievement, achievementIndex) => (
                        <li key={`${achievement}-${achievementIndex}`}>
                          {achievement}
                        </li>
                      ),
                    )}
                  </ul>
                )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
