"use client";

import { useEffect, useRef, useState } from "react";

import {
  UploadCloud,
  FileText,
  RefreshCw,
  ArrowRight,
  Shield,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import { auth, onAuthStateChanged } from "@/lib/firebase/auth";
import { createUserProfile, getUserProfile } from "@/lib/firebase/firestore";

import { supabase } from "@/lib/supabase/client";
import { useOnboarding, useOnboardingSection } from "@/components/onboarding/OnboardingContext";

export default function ResumeShowcase() {
  const { submitProfile, submitting, submitError } = useOnboarding();
  const [dragging, setDragging] = useState(false);
  const [resume, setResume] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [loadingResume, setLoadingResume] = useState(true);

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const fileInputRef = useRef(null);

  // -----------------------------
  // Load saved resume from Firestore
  // -----------------------------
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setLoadingResume(false);
        return;
      }

      try {
        const profile = await getUserProfile(user.uid);

        if (!profile?.resume) {
          setLoadingResume(false);
          return;
        }

        const savedResume = profile.resume;

        let signedUrl = "";

        if (savedResume.filePath) {
          const { data, error } = await supabase.storage
            .from("resumes")
            .createSignedUrl(savedResume.filePath, 60 * 60);

          if (error) {
            throw error;
          }

          signedUrl = data.signedUrl;
        }

        setResume({
          name: savedResume.fileName,
          size: savedResume.fileSize,
          type: savedResume.fileType,
          path: savedResume.filePath,
          url: signedUrl,
          uploaded: true,
        });
      } catch (error) {
        console.error("Failed to load resume:", error);

        showMessage("Failed to load your resume. Please try again.", "error");
      } finally {
        setLoadingResume(false);
      }
    });

    return () => unsubscribe();
  }, []);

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
  // Validate file
  // -----------------------------
  const validateFile = (file) => {
    if (!file) return false;

    const allowedTypes = [
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    if (!allowedTypes.includes(file.type)) {
      showMessage("Please select a PDF or DOCX file.", "error");
      return false;
    }

    if (file.size > 15 * 1024 * 1024) {
      showMessage("File size must be 15MB or less.", "error");
      return false;
    }

    return true;
  };

  // -----------------------------
  // Select file
  // -----------------------------
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!validateFile(file)) {
      e.target.value = "";
      return;
    }

    setResume({
      file,
      name: file.name,
      size: file.size,
      type: file.type,
      uploaded: false,
    });

    setMessage("");
    setMessageType("");
  };

  // -----------------------------
  // Drag & Drop
  // -----------------------------
  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);

    const file = e.dataTransfer.files?.[0];

    if (!file) return;

    if (!validateFile(file)) return;

    setResume({
      file,
      name: file.name,
      size: file.size,
      type: file.type,
      uploaded: false,
    });

    setMessage("");
    setMessageType("");
  };

  // -----------------------------
  // Upload Resume
  // -----------------------------
  const handleUpload = async () => {
    try {
      const user = auth.currentUser;

      if (!user) {
        showMessage("Please login first.", "error");
        return;
      }

      if (!resume?.file) {
        showMessage("Please select a resume first.", "error");
        return;
      }

      setUploading(true);
      setMessage("");

      const file = resume.file;

      // Get previous resume path from Firestore
      const profile = await getUserProfile(user.uid);
      const previousResume = profile?.resume;

      // Delete previous resume if it exists
      if (previousResume?.filePath) {
        const { error: deleteError } = await supabase.storage
          .from("resumes")
          .remove([previousResume.filePath]);

        if (deleteError) {
          console.warn("Previous resume could not be deleted:", deleteError);
        }
      }

      // Keep one fixed resume path for each user
      const extension = file.name.split(".").pop().toLowerCase();

      const filePath = `users/${user.uid}/resume/current.${extension}`;

      // Upload to Supabase
      const { error: uploadError } = await supabase.storage
        .from("resumes")
        .upload(filePath, file, {
          upsert: true,
          contentType: file.type,
        });

      if (uploadError) {
        throw uploadError;
      }

      // Create signed URL for private bucket
      const { data: signedUrlData, error: signedUrlError } =
        await supabase.storage
          .from("resumes")
          .createSignedUrl(filePath, 60 * 60);

      if (signedUrlError) {
        throw signedUrlError;
      }

      const resumeUrl = signedUrlData.signedUrl;

      // Save metadata in Firestore
      await createUserProfile(user.uid, {
        resume: {
          fileName: file.name,
          fileSize: file.size,
          fileType: file.type,
          filePath,
          uploadedAt: new Date().toISOString(),
        },
      });

      // Update UI
      setResume({
        name: file.name,
        size: file.size,
        type: file.type,
        path: filePath,
        url: resumeUrl,
        uploaded: true,
      });

      showMessage("Resume uploaded successfully.", "success");
    } catch (error) {
      console.error("Resume upload error:", error);

      showMessage(
        error?.message || "Failed to upload resume. Please try again.",
        "error",
      );
      throw error;
    } finally {
      setUploading(false);
    }
  };

  const saveResume = async () => {
    if (resume?.file && !resume.uploaded) await handleUpload();
  };

  useOnboardingSection("resume", saveResume);

  // -----------------------------
  // Replace Resume
  // -----------------------------
  const handleReplace = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Section card */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 flex flex-col gap-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center">
              <span className="text-button font-bold text-sm">5</span>
            </div>

            <h2 className="text-base font-bold text-heading">
              Resume & Document Showcase
            </h2>
          </div>

          <span className="text-[10px] font-semibold text-indigo-600 border border-indigo-200 bg-indigo-50 rounded-full px-3 py-1">
            Automated Parser
          </span>
        </div>

        {/* Drop zone */}
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          className={`flex flex-col items-center justify-center gap-3 border-2 border-dashed rounded-2xl py-10 px-6 transition-colors cursor-pointer ${
            dragging
              ? "border-button bg-indigo-50"
              : "border-gray-200 hover:border-button/50 bg-gray-50"
          }`}
        >
          <div className="w-12 h-12 rounded-2xl bg-indigo-100 flex items-center justify-center">
            <UploadCloud className="w-6 h-6 text-button" />
          </div>

          <div className="text-center">
            <p className="text-sm font-semibold text-heading">
              Drop your updated tech resume here
            </p>

            <p className="text-xs text-over mt-1">
              Supports PDF, DOCX up to 15MB. Our neural parser extracts role
              histories and technical competencies automatically.
            </p>
          </div>

          <div className="flex items-center justify-center">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => fileInputRef.current?.click()}
              className="rounded-lg text-sm border-gray-300 hover:border-button text-content"
            >
              Browse Files
            </Button>

            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.docx"
              className="hidden"
              onChange={handleFileChange}
            />
          </div>
        </div>

        {/* Uploaded file */}
        <div className="flex items-center justify-between gap-3 border border-gray-200 rounded-xl p-4 bg-gray-50">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-button flex items-center justify-center shrink-0">
              <FileText className="w-4 h-4 text-white" />
            </div>

            <div className="min-w-0">
              <p className="text-sm font-semibold text-heading truncate">
                {loadingResume
                  ? "Loading resume..."
                  : resume
                    ? resume.name
                    : "No resume uploaded"}
              </p>

              <p className="text-xs text-over">
                {loadingResume
                  ? "Please wait..."
                  : resume
                    ? `${(resume.size / (1024 * 1024)).toFixed(2)}MB • ${
                        resume.uploaded
                          ? "Uploaded successfully"
                          : "Ready to upload"
                      }`
                    : "No file selected"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {resume?.uploaded && (
              <span className="text-[10px] font-bold text-green-600 bg-green-100 border border-green-200 rounded-full px-2.5 py-1">
                Uploaded
              </span>
            )}

            <div className="bg-red p">
              <Button
                type="button"
                onClick={handleReplace}
                className="text-[10px] font-bold text-red-600 bg-red-100 border border-red-200 rounded-full px-2.5 py-1"
              >
                Replace
              </Button>
            </div>
          </div>
        </div>

        {/* Success / Error message */}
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

      {/* Footer actions */}
      <div className="bg-white border border-gray-200 rounded-2xl p-5 flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-start gap-2 max-w-lg">
          <Shield className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />

          <p className="text-xs text-over leading-relaxed">
            CareerHub never discloses your current employer search status to
            anyone, including your current employer. By submitting, you agree to
            our{" "}
            <span className="text-button font-medium cursor-pointer hover:opacity-75">
              CareerHub Candidate Network agreement
            </span>
            .
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {resume?.file && (
            <Button
              type="button"
              disabled={uploading}
              onClick={handleUpload}
              className="bg-button text-white rounded-xl"
            >
              {uploading ? "Uploading..." : "Upload Resume"}
            </Button>
          )}

          <Button
            type="button"
            disabled={submitting || uploading}
            onClick={submitProfile}
            className="bg-button hover:opacity-90 text-white font-semibold text-sm rounded-xl px-6 flex items-center gap-2 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? "Launching..." : "Complete & Launch Profile"}
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
        {submitError && <p className="w-full text-sm font-medium text-red-600">{submitError}</p>}
      </div>
    </div>
  );
}
