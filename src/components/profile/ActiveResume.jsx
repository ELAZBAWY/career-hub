"use client";

import { useEffect, useRef, useState } from "react";
import { FileText, Eye, Download, Upload, CheckCircle2 } from "lucide-react";

import { auth, onAuthStateChanged } from "@/lib/firebase/auth";

import { createUserProfile, getUserProfile } from "@/lib/firebase/firestore";

import { supabase } from "@/lib/supabase/client";

export default function ActiveResume() {
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");

  const fileInputRef = useRef(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setLoading(false);
        return;
      }

      try {
        const profile = await getUserProfile(user.uid);
        const savedResume = profile?.resume;

        if (!savedResume?.filePath) {
          setResume(null);
          setLoading(false);
          return;
        }

        const { data: signedUrlData, error } = await supabase.storage
          .from("resumes")
          .createSignedUrl(savedResume.filePath, 60 * 60);

        if (error) {
          throw error;
        }

        setResume({
          ...savedResume,
          signedUrl: signedUrlData.signedUrl,
        });
      } catch (error) {
        console.error("Failed to load resume:", error);
        setMessage("Failed to load your resume.");
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const formatFileSize = (bytes) => {
    if (!bytes) return "0 KB";

    const mb = bytes / (1024 * 1024);

    if (mb >= 1) {
      return `${mb.toFixed(1)} MB`;
    }

    return `${Math.ceil(bytes / 1024)} KB`;
  };

  const formatDate = (date) => {
    if (!date) return "Unknown date";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Unknown date";
    }

    return parsedDate.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const handlePreview = () => {
    if (!resume?.signedUrl) return;

    window.open(resume.signedUrl, "_blank", "noopener,noreferrer");
  };

  const handleDownload = async () => {
    if (!resume?.signedUrl) return;

    try {
      const response = await fetch(resume.signedUrl);

      if (!response.ok) {
        throw new Error("Failed to download resume.");
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = resume.fileName || "resume.pdf";

      document.body.appendChild(link);
      link.click();
      link.remove();

      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Download failed:", error);
      setMessage("Failed to download your resume.");
    }
  };

  const handleFileChange = async (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    await handleUpload(file);

    event.target.value = "";
  };

  const handleUpload = async (file) => {
    const user = auth.currentUser;

    if (!user) {
      setMessage("Please login first.");
      return;
    }

    if (
      file.type !== "application/pdf" &&
      file.type !==
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ) {
      setMessage("Please upload a PDF or DOCX file.");
      return;
    }

    if (file.size > 15 * 1024 * 1024) {
      setMessage("File size must be less than 15MB.");
      return;
    }

    try {
      setUploading(true);
      setMessage("");

      const oldFilePath = resume?.filePath || null;

      const extension = file.name.split(".").pop().toLowerCase();

      const filePath = `users/${user.uid}/resume/current.${extension}`;

      const { error: uploadError } = await supabase.storage
        .from("resumes")
        .upload(filePath, file, {
          upsert: true,
          contentType: file.type,
        });

      if (uploadError) {
        throw uploadError;
      }

      const { data: signedUrlData, error: signedUrlError } =
        await supabase.storage
          .from("resumes")
          .createSignedUrl(filePath, 60 * 60);

      if (signedUrlError) {
        throw signedUrlError;
      }

      const resumeData = {
        fileName: file.name,
        fileSize: file.size,
        fileType: file.type,
        filePath,
        uploadedAt: new Date().toISOString(),
      };

      await createUserProfile(user.uid, {
        resume: resumeData,
      });

      if (oldFilePath && oldFilePath !== filePath) {
        const { error: deleteError } = await supabase.storage
          .from("resumes")
          .remove([oldFilePath]);

        if (deleteError) {
          console.error("Failed to delete old resume:", deleteError);
        }
      }

      setResume({
        ...resumeData,
        signedUrl: signedUrlData.signedUrl,
      });

      setMessage("Resume updated successfully.");
    } catch (error) {
      console.error("Resume upload failed:", error);
      setMessage("Failed to upload your resume.");
    } finally {
      setUploading(false);
    }
  };

  if (loading) {
    return (
      <section className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
        <div className="h-5 w-40 animate-pulse rounded bg-gray-100" />

        <div className="mt-4 h-16 animate-pulse rounded-lg bg-gray-50" />

        <div className="mt-3 grid grid-cols-2 gap-2">
          <div className="h-8 animate-pulse rounded-lg bg-gray-100" />
          <div className="h-8 animate-pulse rounded-lg bg-gray-100" />
        </div>

        <div className="mt-2 h-8 animate-pulse rounded-lg bg-gray-100" />
      </section>
    );
  }

  return (
    <section className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-sm font-medium text-heading">
          <FileText size={15} className="text-button" />
          Active Resume / CV
        </h2>

        {resume && (
          <span className="flex items-center gap-1 rounded-full bg-[#e8f8ee] px-2 py-1 text-[8px] font-medium text-green-600">
            <CheckCircle2 size={10} />
            Active
          </span>
        )}
      </div>

      {/* Message */}
      {message && (
        <div className="mt-3 rounded-lg border border-gray-100 bg-gray-50 px-3 py-2 text-[8px] font-medium text-content">
          {message}
        </div>
      )}

      {resume ? (
        <>
          {/* Resume File */}
          <div className="mt-4 flex items-center gap-3 rounded-lg bg-gray-50 p-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-white text-button">
              <FileText size={17} />
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-[10px] font-medium text-heading">
                {resume.fileName}
              </p>

              <p className="mt-0.5 text-[8px] text-over">
                {resume.fileType === "application/pdf" ? "PDF" : "DOCX"} •{" "}
                {formatFileSize(resume.fileSize)} • Updated{" "}
                {formatDate(resume.uploadedAt)}
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handlePreview}
              className="flex items-center justify-center gap-1.5 rounded-lg bg-gray-100 py-2 text-[9px] font-medium text-heading transition hover:bg-gray-200"
            >
              <Eye size={12} />
              Preview
            </button>

            <button
              type="button"
              onClick={handleDownload}
              className="flex items-center justify-center gap-1.5 rounded-lg bg-gray-100 py-2 text-[9px] font-medium text-heading transition hover:bg-gray-200"
            >
              <Download size={12} />
              Download
            </button>
          </div>
        </>
      ) : (
        <div className="mt-4 rounded-lg bg-gray-50 p-4 text-center">
          <FileText size={20} className="mx-auto text-gray-400" />

          <p className="mt-2 text-[9px] text-over">
            No active resume uploaded yet.
          </p>
        </div>
      )}

      {/* Upload */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        className="hidden"
        onChange={handleFileChange}
      />

      <button
        type="button"
        disabled={uploading}
        onClick={() => fileInputRef.current?.click()}
        className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-lg border border-dashed border-gray-200 py-2 text-[9px] font-medium text-button transition hover:border-button hover:bg-[#f8f7ff] disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Upload size={12} />

        {uploading
          ? "Uploading..."
          : resume
            ? "Upload New Version"
            : "Upload Resume"}
      </button>
    </section>
  );
}
