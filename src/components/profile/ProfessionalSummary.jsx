"use client";

import { useEffect, useState } from "react";
import { Pencil, Check, X } from "lucide-react";

import { auth, onAuthStateChanged } from "@/lib/firebase/auth";

import { createUserProfile, getUserProfile } from "@/lib/firebase/firestore";

export default function ProfessionalSummary() {
  const [summary, setSummary] = useState("");
  const [editSummary, setEditSummary] = useState("");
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

        const savedSummary = profile?.professionalIdentity?.summary || "";

        setSummary(savedSummary);
        setEditSummary(savedSummary);
      } catch (error) {
        console.error("Failed to load professional summary:", error);
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const handleEdit = () => {
    setEditSummary(summary);
    setMessage("");
    setEditing(true);
  };

  const handleCancel = () => {
    setEditSummary(summary);
    setMessage("");
    setEditing(false);
  };

  const handleSave = async () => {
    const user = auth.currentUser;

    if (!user) {
      setMessage("Please login first.");
      setMessageType("error");
      return;
    }

    if (!editSummary.trim()) {
      setMessage("Please enter your professional summary.");
      setMessageType("error");
      return;
    }

    try {
      setSaving(true);
      setMessage("");

      await createUserProfile(user.uid, {
        professionalIdentity: {
          summary: editSummary.trim(),
        },
      });

      setSummary(editSummary.trim());
      setEditSummary(editSummary.trim());

      setMessage("Professional summary updated successfully.");
      setMessageType("success");
      setEditing(false);
    } catch (error) {
      console.error("Failed to save professional summary:", error);

      setMessage("Failed to update professional summary.");
      setMessageType("error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-sm font-medium text-heading">
          <span className="text-button">▣</span>
          Professional Summary
        </h2>

        {!editing ? (
          <button
            type="button"
            onClick={handleEdit}
            className="text-heading transition hover:text-button"
            aria-label="Edit professional summary"
          >
            <Pencil size={13} />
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
              aria-label="Save professional summary"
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

      {/* Description */}
      {loading ? (
        <div className="mt-3 h-20 animate-pulse rounded-md bg-gray-100" />
      ) : editing ? (
        <textarea
          value={editSummary}
          onChange={(e) => setEditSummary(e.target.value)}
          rows={5}
          className="mt-3 w-full resize-none rounded-lg border border-gray-200 bg-gray-50 p-3 text-[10px] leading-5 text-content outline-none transition focus:border-button focus:bg-white"
          placeholder="Write your professional summary..."
        />
      ) : (
        <p className="mt-3 text-[10px] leading-5 text-content">
          {summary || "No professional summary added yet."}
        </p>
      )}


    </section>
  );
}
