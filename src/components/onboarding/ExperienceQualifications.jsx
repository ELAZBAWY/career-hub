"use client";

import { useEffect, useState } from "react";

import {
  BriefcaseBusiness,
  GraduationCap,
  Award,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import { auth, onAuthStateChanged } from "@/lib/firebase/auth";

import { createUserProfile, getUserProfile } from "@/lib/firebase/firestore";
import { useOnboardingSection } from "@/components/onboarding/OnboardingContext";

export default function ExperienceQualifications() {
const [experience, setExperience] = useState([
  {
    id: 1,
    title: "",
    company: "",
    type: "Full-time",
    location: "",
    period: "",
    description: "",
  },
]);

const [education, setEducation] = useState({
  degree: "",
  university: "",
  year: "",
});

const [certification, setCertification] = useState({
  name: "",
  id: "",
  expiry: "",
});

  const [saving, setSaving] = useState(false);

  // Load profile data from Firestore
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) return;

      try {
        const profile = await getUserProfile(user.uid);

        if (!profile?.experienceQualifications) return;

        const data = profile.experienceQualifications;

        setExperience(data.experience || []);

        setEducation(
          data.education || {
            degree: "",
            university: "",
            year: "",
          },
        );

        setCertification(
          data.certification || {
            name: "",
            id: "",
            expiry: "",
          },
        );
      } catch (error) {
        console.error("Failed to load profile:", error);
      }
    });

    return () => unsubscribe();
  }, []);

  // Update experience field
  const updateExperience = (id, field, value) => {
    setExperience((current) =>
      current.map((item) =>
        item.id === id ? { ...item, [field]: value } : item,
      ),
    );
  };

  // Add new role
  const addRole = () => {
    setExperience((current) => [
      ...current,
      {
        id: Date.now(),
        title: "",
        company: "",
        type: "Full-time",
        location: "",
        period: "",
        description: "",
      },
    ]);
  };

  // Remove role
  const removeRole = (id) => {
    setExperience((current) => current.filter((item) => item.id !== id));
  };

  // Save data to Firestore
  const handleSave = async () => {
    try {
      const user = auth.currentUser;

      if (!user) {
        alert("Please login first.");
        return;
      }

      setSaving(true);

      await createUserProfile(user.uid, {
        experienceQualifications: {
          experience,
          education,
          certification,
        },
      });

      // alert("Experience & qualifications saved successfully.");
    } catch (error) {
      console.error(error);
      alert("Failed to save experience & qualifications.");
      throw error;
    } finally {
      setSaving(false);
    }
  };

  useOnboardingSection("experienceQualifications", handleSave);

  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-heading">
            Experience & Qualifications
          </h2>

          <p className="mt-1 text-sm text-over">
            Add your professional experience, education and certifications.
          </p>
        </div>

        <Button
          type="button"
          onClick={addRole}
          className="rounded-xl bg-button text-white"
        >
          <Plus className="mr-2 h-4 w-4" />
          Add Role
        </Button>
      </div>

      {/* Experience */}
      <div className="mb-8">
        <div className="mb-4 flex items-center gap-2">
          <BriefcaseBusiness className="h-5 w-5 text-button" />

          <h3 className="font-semibold text-heading">Work Experience</h3>
        </div>

        <div className="space-y-5">
          {experience.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-gray-200 p-5"
            >
              <div className="mb-4 flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <Pencil className="h-4 w-4 text-over" />

                  <span className="text-sm font-medium text-over">
                    Experience
                  </span>
                </div>

                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => removeRole(item.id)}
                  className="text-red-500 hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {/* Job Title */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-heading">
                    Job Title
                  </label>

                  <input
                    type="text"
                    value={item.title}
                    onChange={(e) =>
                      updateExperience(item.id, "title", e.target.value)
                    }
                    placeholder="e.g. Frontend Developer"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-button"
                  />
                </div>

                {/* Company */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-heading">
                    Company
                  </label>

                  <input
                    type="text"
                    value={item.company}
                    onChange={(e) =>
                      updateExperience(item.id, "company", e.target.value)
                    }
                    placeholder="Company name"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-button"
                  />
                </div>

                {/* Employment Type */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-heading">
                    Employment Type
                  </label>

                  <select
                    value={item.type}
                    onChange={(e) =>
                      updateExperience(item.id, "type", e.target.value)
                    }
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-button"
                  >
                    <option value="Full-time">Full-time</option>
                    <option value="Part-time">Part-time</option>
                    <option value="Contract">Contract</option>
                    <option value="Freelance">Freelance</option>
                    <option value="Internship">Internship</option>
                  </select>
                </div>

                {/* Location */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-heading">
                    Location
                  </label>

                  <input
                    type="text"
                    value={item.location}
                    onChange={(e) =>
                      updateExperience(item.id, "location", e.target.value)
                    }
                    placeholder="e.g. Remote (US)"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-button"
                  />
                </div>

                {/* Period */}
                <div className="md:col-span-2">
                  <label className="mb-2 block text-sm font-medium text-heading">
                    Period
                  </label>

                  <input
                    type="text"
                    value={item.period}
                    onChange={(e) =>
                      updateExperience(item.id, "period", e.target.value)
                    }
                    placeholder="e.g. 2021 – Present"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-button"
                  />
                </div>

                {/* Description */}
                <div className="md:col-span-2">
                  <label className="mb-2 block text-sm font-medium text-heading">
                    Description
                  </label>

                  <textarea
                    value={item.description}
                    onChange={(e) =>
                      updateExperience(item.id, "description", e.target.value)
                    }
                    rows={4}
                    placeholder="Describe your responsibilities and achievements..."
                    className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-button"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Education */}
      <div className="mb-8 border-t border-gray-100 pt-8">
        <div className="mb-4 flex items-center gap-2">
          <GraduationCap className="h-5 w-5 text-button" />

          <h3 className="font-semibold text-heading">Education</h3>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div>
            <label className="mb-2 block text-sm font-medium text-heading">
              Degree
            </label>

            <input
              type="text"
              value={education.degree}
              onChange={(e) =>
                setEducation((current) => ({
                  ...current,
                  degree: e.target.value,
                }))
              }
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-button"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-heading">
              University
            </label>

            <input
              type="text"
              value={education.university}
              onChange={(e) =>
                setEducation((current) => ({
                  ...current,
                  university: e.target.value,
                }))
              }
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-button"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-heading">
              Graduation Year
            </label>

            <input
              type="text"
              value={education.year}
              onChange={(e) =>
                setEducation((current) => ({
                  ...current,
                  year: e.target.value,
                }))
              }
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-button"
            />
          </div>
        </div>
      </div>

      {/* Certification */}
      <div className="border-t border-gray-100 pt-8">
        <div className="mb-4 flex items-center gap-2">
          <Award className="h-5 w-5 text-button" />

          <h3 className="font-semibold text-heading">Certification</h3>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div>
            <label className="mb-2 block text-sm font-medium text-heading">
              Certification Name
            </label>

            <input
              type="text"
              value={certification.name}
              onChange={(e) =>
                setCertification((current) => ({
                  ...current,
                  name: e.target.value,
                }))
              }
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-button"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-heading">
              Credential ID
            </label>

            <input
              type="text"
              value={certification.id}
              onChange={(e) =>
                setCertification((current) => ({
                  ...current,
                  id: e.target.value,
                }))
              }
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-button"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-heading">
              Expiry Year
            </label>

            <input
              type="text"
              value={certification.expiry}
              onChange={(e) =>
                setCertification((current) => ({
                  ...current,
                  expiry: e.target.value,
                }))
              }
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-button"
            />
          </div>
        </div>
      </div>

    </section>
  );
}
