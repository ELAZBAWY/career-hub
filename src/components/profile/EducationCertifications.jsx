"use client";

import { useEffect, useState } from "react";
import { GraduationCap, Award, Pencil, Plus } from "lucide-react";

import { auth, onAuthStateChanged } from "@/lib/firebase/auth";

import { getUserProfile } from "@/lib/firebase/firestore";

export default function EducationCertifications() {
  const [education, setEducation] = useState(null);
  const [certification, setCertification] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setLoading(false);
        return;
      }

      try {
        const profile = await getUserProfile(user.uid);

        const experienceQualifications =
          profile?.experienceQualifications || {};

        setEducation(experienceQualifications.education || null);

        setCertification(experienceQualifications.certification || null);
      } catch (error) {
        console.error("Failed to load education and certifications:", error);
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
        <h2 className="text-sm font-medium text-heading">
          Education & Certifications
        </h2>
      </div>

      {loading ? (
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <div className="h-24 animate-pulse rounded-lg bg-gray-100" />
          <div className="h-24 animate-pulse rounded-lg bg-gray-100" />
        </div>
      ) : (
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {/* Education */}
          <div>
            <div className="mb-3 flex items-center gap-2">
              <GraduationCap size={15} className="text-button" />

              <h3 className="text-[10px] font-medium text-heading">
                Education
              </h3>
            </div>

            {education ? (
              <div className="rounded-lg bg-gray-50 p-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-medium text-heading">
                      {education.degree || "Degree not specified"}
                    </p>

                    <p className="mt-1 text-[9px] text-button">
                      {education.university || "University not specified"}
                    </p>

                    <p className="mt-1 text-[8px] text-over">
                      {education.year || "Year not specified"}
                    </p>
                  </div>

                  <button
                    type="button"
                    className="text-over transition hover:text-button"
                    aria-label="Edit education"
                  >
                    <Pencil size={11} />
                  </button>
                </div>
              </div>
            ) : (
              <div className="rounded-lg bg-gray-50 p-3">
                <p className="text-[9px] text-over">No education added yet.</p>
              </div>
            )}
          </div>

          {/* Certifications */}
          <div>
            <div className="mb-3 flex items-center gap-2">
              <Award size={15} className="text-button" />

              <h3 className="text-[10px] font-medium text-heading">
                Certifications
              </h3>
            </div>

            {certification ? (
              <div className="rounded-lg bg-gray-50 p-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-medium text-heading">
                      {certification.name || "Certification not specified"}
                    </p>

                    <p className="mt-1 text-[9px] text-button">
                      {certification.id || "Credential ID not specified"}
                    </p>

                    <p className="mt-1 text-[8px] text-over">
                      Issued {certification.expiry || "Year not specified"}
                    </p>
                  </div>

                  <button
                    type="button"
                    className="text-over transition hover:text-button"
                    aria-label="Edit certification"
                  >
                    <Pencil size={11} />
                  </button>
                </div>
              </div>
            ) : (
              <div className="rounded-lg bg-gray-50 p-3">
                <p className="text-[9px] text-over">
                  No certifications added yet.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
