"use client";

import { useEffect, useState } from "react";

import { auth, onAuthStateChanged } from "@/lib/firebase/auth";

import { createUserProfile, getUserProfile } from "@/lib/firebase/firestore";

import {
  FaCamera,
  FaMapMarkerAlt,
  FaLinkedin,
  FaGithub,
  FaPhone,
  FaEnvelope,
} from "react-icons/fa";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useOnboardingSection } from "@/components/onboarding/OnboardingContext";

import { supabase } from "@/lib/supabase/client";

export default function PersonalContact() {
  const [photo, setPhoto] = useState(null);
  const [photoFile, setPhotoFile] = useState(null);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [workEmail, setWorkEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [github, setGithub] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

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
  // Load saved profile
  // -----------------------------
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setLoading(false);
        return;
      }

      try {
        const profile = await getUserProfile(user.uid);

        if (!profile?.personalContact) {
          setLoading(false);
          return;
        }

        const data = profile.personalContact;

        setFirstName(data.firstName || "");
        setLastName(data.lastName || "");
        setWorkEmail(data.workEmail || "");
        setPhone(data.phone || "");
        setLocation(data.location || "");
        setLinkedin(data.linkedin || "");
        setGithub(data.github || "");

        // Load saved avatar
        if (data.photoPath) {
          const { data: signedUrlData, error } = await supabase.storage
            .from("avatars")
            .createSignedUrl(data.photoPath, 60 * 60);

          if (!error && signedUrlData?.signedUrl) {
            setPhoto(signedUrlData.signedUrl);
          }
        }
      } catch (error) {
        console.error("Failed to load personal information:", error);

        setMessage("Failed to load your personal information.");
        setMessageType("error");
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  // -----------------------------
  // Select photo
  // -----------------------------
  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png"];

    if (!allowedTypes.includes(file.type)) {
      showMessage("Please select a JPG or PNG image.", "error");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      showMessage("Image size must be 5MB or less.", "error");
      return;
    }

    const previewUrl = URL.createObjectURL(file);

    setPhoto(previewUrl);
    setPhotoFile(file);
  };

  // -----------------------------
  // Remove photo
  // -----------------------------
  const handleRemovePhoto = async () => {
    try {
      const user = auth.currentUser;

      if (!user) {
        showMessage("Please login first.", "error");
        return;
      }

      // If it's only a new local preview
      if (photoFile) {
        URL.revokeObjectURL(photo);
        setPhoto(null);
        setPhotoFile(null);

        showMessage("Photo removed.", "success");
        return;
      }

      const profile = await getUserProfile(user.uid);
      const oldPhotoPath = profile?.personalContact?.photoPath;

      if (oldPhotoPath) {
        const { error } = await supabase.storage
          .from("avatars")
          .remove([oldPhotoPath]);

        if (error) {
          throw error;
        }
      }

      await createUserProfile(user.uid, {
        personalContact: {
          firstName,
          lastName,
          workEmail,
          phone,
          location,
          linkedin,
          github,
          photoPath: null,
        },
      });

      setPhoto(null);
      setPhotoFile(null);

      showMessage("Photo removed successfully.", "success");
    } catch (error) {
      console.error("Failed to remove photo:", error);

      showMessage("Failed to remove photo.", "error");
    }
  };

  // -----------------------------
  // Save profile
  // -----------------------------
  const handleSave = async () => {
    try {
      const user = auth.currentUser;

      if (!user) {
        showMessage("Please login first.", "error");
        return;
      }

      setSaving(true);
      setMessage("");

      let photoPath = null;

      // Get current saved profile
      const profile = await getUserProfile(user.uid);
      const oldPhotoPath = profile?.personalContact?.photoPath;

      // Upload new photo
      if (photoFile) {
        const extension = photoFile.name.split(".").pop().toLowerCase();

        photoPath = `users/${user.uid}/avatar/current.${extension}`;

        // Delete old photo if it exists and is different
        if (oldPhotoPath && oldPhotoPath !== photoPath) {
          const { error: deleteError } = await supabase.storage
            .from("avatars")
            .remove([oldPhotoPath]);

          if (deleteError) {
            console.warn("Previous avatar could not be deleted:", deleteError);
          }
        }

        // Upload new avatar
        const { error: uploadError } = await supabase.storage
          .from("avatars")
          .upload(photoPath, photoFile, {
            upsert: true,
            contentType: photoFile.type,
          });

        if (uploadError) {
          throw uploadError;
        }
      } else {
        photoPath = oldPhotoPath || null;
      }

      // Save profile data
      await createUserProfile(user.uid, {
        personalContact: {
          firstName,
          lastName,
          workEmail,
          phone,
          location,
          linkedin,
          github,
          photoPath,
        },
      });

      // Create fresh signed URL
      if (photoPath) {
        const { data: signedUrlData, error: signedUrlError } =
          await supabase.storage
            .from("avatars")
            .createSignedUrl(photoPath, 60 * 60);

        if (!signedUrlError && signedUrlData?.signedUrl) {
          setPhoto(signedUrlData.signedUrl);
        }
      }

      setPhotoFile(null);
      window.dispatchEvent(new Event("careerhub:profile-updated"));

      showMessage("Personal information saved successfully.", "success");
    } catch (error) {
      console.error("Failed to save personal information:", error);

      showMessage(
        error?.message || "Failed to save personal information.",
        "error",
      );
      throw error;
    } finally {
      setSaving(false);
    }
  };

  useOnboardingSection("personalContact", handleSave);

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-6 flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center">
            <span className="text-button font-bold text-sm">1</span>
          </div>

          <h2 className="text-base font-bold text-heading">
            Personal & Contact Details
          </h2>
        </div>

        <span className="text-[10px] font-semibold text-red-500 border border-red-200 bg-red-50 rounded-full px-3 py-1">
          Required
        </span>
      </div>

      {/* Avatar Upload */}
      <div className="flex items-center gap-5 p-4 border border-dashed border-gray-200 rounded-xl bg-gray-50">
        <div className="relative shrink-0">
          <div className="w-16 h-16 rounded-full bg-indigo-100 flex items-center justify-center overflow-hidden">
            {photo ? (
              <img
                src={photo}
                alt="avatar"
                onError={() => setPhoto(null)}
                className="w-full h-full object-cover"
              />
            ) : (
              <img src="/Images/user.png" alt="Default user avatar" className="h-full w-full object-cover" />
            )}
          </div>

          <label className="absolute -bottom-1 -right-1 w-6 h-6 bg-button rounded-full flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity">
            <FaCamera className="w-3 h-3 text-white" />

            <input
              type="file"
              accept="image/jpeg,image/png"
              className="hidden"
              onChange={handlePhotoChange}
            />
          </label>
        </div>

        <div>
          <p className="text-sm font-semibold text-heading">
            Candidate Portrait
          </p>

          <p className="text-xs text-over mt-0.5">
            Upload a professional headshot or clear avatar (JPG or PNG, max
            5MB).
          </p>

          <div className="flex items-center gap-3 mt-2">
            <label className="text-xs font-semibold text-button cursor-pointer hover:opacity-75 transition-opacity">
              Change Photo
              <input
                type="file"
                accept="image/jpeg,image/png"
                className="hidden"
                onChange={handlePhotoChange}
              />
            </label>

            <button
              type="button"
              onClick={handleRemovePhoto}
              className="text-xs text-red-500 font-semibold hover:opacity-75 transition-opacity"
            >
              Remove
            </button>
          </div>
        </div>
      </div>

      {/* First Name + Last Name */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <Label className="text-xs font-medium text-heading">
            First Name <span className="text-red-500">*</span>
          </Label>

          <Input
            placeholder="Sarah"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            className="rounded-xl bg-gray-50 border-gray-200 text-sm"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label className="text-xs font-medium text-heading">
            Last Name <span className="text-red-500">*</span>
          </Label>

          <Input
            placeholder="Jenkins"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            className="rounded-xl bg-gray-50 border-gray-200 text-sm"
          />
        </div>
      </div>

      {/* Email + Phone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <Label className="text-xs font-medium text-heading">
            Verified Work Email <span className="text-red-500">*</span>
          </Label>

          <div className="flex items-center gap-2 border border-gray-200 rounded-xl px-3 py-2.5 bg-gray-50">
            <FaEnvelope className="w-4 h-4 text-gray-400 shrink-0" />

            <Input
              type="email"
              placeholder="sarah.jenkins.dev@proton.me"
              value={workEmail}
              onChange={(e) => setWorkEmail(e.target.value)}
              className="border-0 bg-transparent p-0 text-sm focus-visible:ring-0 shadow-none"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <Label className="text-xs font-medium text-heading">
            Phone Number
          </Label>

          <div className="flex items-center gap-2 border border-gray-200 rounded-xl px-3 py-2.5 bg-gray-50">
            <FaPhone className="w-4 h-4 text-gray-400 shrink-0" />

            <Input
              type="tel"
              placeholder="+1 (415) 890-2341"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="border-0 bg-transparent p-0 text-sm focus-visible:ring-0 shadow-none"
            />
          </div>
        </div>
      </div>

      {/* Location + LinkedIn */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <Label className="text-xs font-medium text-heading">
            Primary Location (City, Country){" "}
            <span className="text-red-500">*</span>
          </Label>

          <div className="flex items-center gap-2 border border-gray-200 rounded-xl px-3 py-2.5 bg-gray-50">
            <FaMapMarkerAlt className="w-4 h-4 text-gray-400 shrink-0" />

            <Input
              placeholder="San Francisco, CA, United States"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="border-0 bg-transparent p-0 text-sm focus-visible:ring-0 shadow-none"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <Label className="text-xs font-medium text-heading">
            LinkedIn Profile URL <span className="text-red-500">*</span>
          </Label>

          <div className="flex items-center gap-2 border border-gray-200 rounded-xl px-3 py-2.5 bg-gray-50">
            <FaLinkedin className="w-4 h-4 text-gray-400 shrink-0" />

            <Input
              type="url"
              placeholder="https://linkedin.com/in/sarah-jenkins-lead"
              value={linkedin}
              onChange={(e) => setLinkedin(e.target.value)}
              className="border-0 bg-transparent p-0 text-sm focus-visible:ring-0 shadow-none"
            />
          </div>
        </div>
      </div>

      {/* GitHub / Portfolio */}
      <div className="flex flex-col gap-1.5">
        <Label className="text-xs font-medium text-heading">
          GitHub / Code Portfolio / Personal Website
        </Label>

        <div className="flex items-center gap-2 border border-gray-200 rounded-xl px-3 py-2.5 bg-gray-50">
          <FaGithub className="w-4 h-4 text-gray-400 shrink-0" />

          <Input
            type="url"
            placeholder="https://github.com/sarahjenkins-oss"
            value={github}
            onChange={(e) => setGithub(e.target.value)}
            className="border-0 bg-transparent p-0 text-sm focus-visible:ring-0 shadow-none"
          />
        </div>
      </div>

      {/* Message */}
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
  );
}
