"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Pencil, X, Plus, Check } from "lucide-react";

import { auth, onAuthStateChanged } from "@/lib/firebase/auth";

import { createUserProfile, getUserProfile } from "@/lib/firebase/firestore";

export default function VerifiedSkills() {
  const [skills, setSkills] = useState([]);
  const [editSkills, setEditSkills] = useState([]);
  const [skillInput, setSkillInput] = useState("");

  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setLoading(false);
        return;
      }

      try {
        const profile = await getUserProfile(user.uid);

        const savedSkills = profile?.professionalIdentity?.skills || [];

        setSkills(savedSkills);
        setEditSkills(savedSkills);
      } catch (error) {
        console.error("Failed to load skills:", error);
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const handleEdit = () => {
    setEditSkills([...skills]);
    setSkillInput("");
    setMessage("");
    setEditing(true);
  };

  const handleCancel = () => {
    setEditSkills([...skills]);
    setSkillInput("");
    setMessage("");
    setEditing(false);
  };

  const handleAddSkill = () => {
    const newSkill = skillInput.trim();

    if (!newSkill) return;

    const alreadyExists = editSkills.some(
      (skill) => skill.toLowerCase() === newSkill.toLowerCase(),
    );

    if (alreadyExists) {
      setMessage("This skill already exists.");
      setMessageType("error");
      return;
    }

    setEditSkills((currentSkills) => [...currentSkills, newSkill]);

    setSkillInput("");
    setMessage("");
  };

  const handleDeleteSkill = (skillToDelete) => {
    setEditSkills((currentSkills) =>
      currentSkills.filter((skill) => skill !== skillToDelete),
    );
  };

  const handleSave = async () => {
    const user = auth.currentUser;

    if (!user) {
      setMessage("Please login first.");
      setMessageType("error");
      return;
    }

    try {
      setSaving(true);
      setMessage("");

      await createUserProfile(user.uid, {
        professionalIdentity: {
          skills: editSkills,
        },
      });

      setSkills(editSkills);
      setEditing(false);

      setMessage("Skills updated successfully.");
      setMessageType("success");
    } catch (error) {
      console.error("Failed to save skills:", error);

      setMessage("Failed to update skills.");
      setMessageType("error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <CheckCircle2 size={15} className="text-button" />

          <h2 className="text-sm font-medium text-heading">
            Verified Skills & Technical Matrix
          </h2>
        </div>

        {!editing ? (
          <button
            type="button"
            onClick={handleEdit}
            className="flex items-center gap-1 text-[8px] text-button transition hover:opacity-70"
          >
            <Pencil size={11} />
            Edit Skills
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCancel}
              disabled={saving}
              className="text-over transition hover:text-red-500 disabled:opacity-50"
              aria-label="Cancel editing"
            >
              <X size={13} />
            </button>

            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="text-button transition hover:opacity-70 disabled:opacity-50"
              aria-label="Save skills"
            >
              <Check size={13} />
            </button>
          </div>
        )}
      </div>

      {/* Message */}
      {message && (
        <div
          className={`mt-3 rounded-lg border px-3 py-2 text-[9px] font-medium ${
            messageType === "success"
              ? "border-green-200 bg-green-50 text-green-700"
              : "border-red-200 bg-red-50 text-red-600"
          }`}
        >
          {message}
        </div>
      )}

      {/* Skills */}
      {loading ? (
        <div className="mt-5 flex flex-wrap gap-1.5">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <span
              key={item}
              className="h-7 w-20 animate-pulse rounded-md bg-gray-100"
            />
          ))}
        </div>
      ) : (
        <div className="mt-5">
          <h3 className="mb-3 text-[9px] font-medium uppercase tracking-wide text-over">
            Technical Skills
          </h3>

          {/* Add Skill */}
          {editing && (
            <div className="mb-3 flex gap-2">
              <input
                type="text"
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAddSkill();
                  }
                }}
                placeholder="Add a skill..."
                className="min-w-0 flex-1 rounded-md border border-gray-200 bg-gray-50 px-3 py-2 text-[9px] text-heading outline-none transition focus:border-button focus:bg-white"
              />

              <button
                type="button"
                onClick={handleAddSkill}
                className="flex items-center gap-1 rounded-md bg-button px-3 py-2 text-[9px] font-medium text-white transition hover:opacity-90"
              >
                <Plus size={11} />
                Add
              </button>
            </div>
          )}

          {(editing ? editSkills : skills).length === 0 ? (
            <div className="rounded-lg bg-gray-50 p-4 text-center">
              <p className="text-[9px] text-over">No skills added yet.</p>
            </div>
          ) : (
            <div className="flex flex-wrap gap-1.5">
              {(editing ? editSkills : skills).map((skill) => (
                <span
                  key={skill}
                  className="group flex items-center gap-1 rounded-md bg-gray-100 px-2.5 py-1.5 text-[9px] font-medium text-heading transition hover:bg-[#eeedff] hover:text-button"
                >
                  {skill}

                  {editing && (
                    <button
                      type="button"
                      onClick={() => handleDeleteSkill(skill)}
                      className="ml-0.5 rounded-full text-gray-400 transition hover:text-red-500"
                      aria-label={`Delete ${skill}`}
                    >
                      <X size={10} />
                    </button>
                  )}
                </span>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
