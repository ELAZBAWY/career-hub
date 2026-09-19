import PersonalContact from "@/components/onboarding/PersonalContact";
import ProfessionalIdentity from "@/components/onboarding/ProfessionalIdentity";
import WorkPreferences from "@/components/onboarding/WorkPreferences";
import ExperienceQualifications from "@/components/onboarding/ExperienceQualifications";
import ResumeShowcase from "@/components/onboarding/ResumeShowcase";
import ProfileSidebar from "@/components/onboarding/ProfileSidebar";
import { OnboardingProvider } from "@/components/onboarding/OnboardingContext";

export default function OnboardingPage() {
  return (
    <OnboardingProvider>
      <div className="min-h-screen bg-[#f4f5f7]">
      {/* Main content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6 items-start">
          {/* Left — 5 sections */}
          <div className="flex flex-col gap-5">
            <PersonalContact />
            <ProfessionalIdentity />
            <WorkPreferences />
            <ExperienceQualifications />
            <ResumeShowcase />
          </div>

          {/* Right — Sidebar (sticky) */}
          <div className=" top-[220px] flex flex-col gap-4">
            <ProfileSidebar />
          </div>
        </div>
      </main>
      </div>
    </OnboardingProvider>
  );
}
