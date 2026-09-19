"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { auth } from "@/lib/firebase/auth";
import { createUserProfile } from "@/lib/firebase/firestore";

const OnboardingContext = createContext(null);

export function OnboardingProvider({ children }) {
  const router = useRouter();
  const sections = useRef(new Map());
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const registerSection = useCallback((name, save) => {
    sections.current.set(name, save);
    return () => sections.current.delete(name);
  }, []);

  const submitProfile = useCallback(async () => {
    const user = auth.currentUser;
    if (!user) throw new Error("Please sign in before completing your profile.");

    setSubmitting(true);
    setSubmitError("");

    try {
      // Snapshot the registered handlers before saving. Section saves update
      // local state, which can re-register handlers while this loop runs.
      const saveHandlers = Array.from(sections.current.values());

      for (const save of saveHandlers) {
        if (typeof save === "function") await save();
      }

      await createUserProfile(user.uid, {
        onboardingCompleted: true,
        onboardingCompletedAt: new Date().toISOString(),
      });

      router.push("/home");
    } catch (error) {
      const message = error?.message || "Unable to complete your profile. Please try again.";
      setSubmitError(message);
      throw error;
    } finally {
      setSubmitting(false);
    }
  }, [router]);

  return (
    <OnboardingContext.Provider value={{ registerSection, submitProfile, submitting, submitError }}>
      {children}
    </OnboardingContext.Provider>
  );
}

export function useOnboardingSection(name, save) {
  const context = useContext(OnboardingContext);
  if (!context) throw new Error("useOnboardingSection must be used inside OnboardingProvider");

  const { registerSection } = context;
  useEffect(() => registerSection(name, save), [name, registerSection, save]);
}

export function useOnboarding() {
  const context = useContext(OnboardingContext);
  if (!context) throw new Error("useOnboarding must be used inside OnboardingProvider");
  return context;
}
