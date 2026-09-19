import ProfileHero from "@/components/profile/ProfileHero";
import ProfileTabs from "@/components/profile/ProfileTabs";
import ProfessionalSummary from "@/components/profile/ProfessionalSummary";
import SearchPreferences from "@/components/profile/SearchPreferences";
import WorkExperience from "@/components/profile/WorkExperience";
import ActiveResume from "@/components/profile/ActiveResume";
import RecruiterPipeline from "@/components/profile/RecruiterPipeline";
import EducationCertifications from "@/components/profile/EducationCertifications";
import VerifiedSkills from "@/components/profile/VerifiedSkills";
import FeaturedProjects from "@/components/profile/FeaturedProjects";
import ProfileDetailsEditor from "@/components/profile/ProfileDetailsEditor";
import AuthGuard from "@/components/auth/AuthGuard";

export default function ProfilePage() {
  return (
    <AuthGuard>
      <main className="min-h-screen bg-[#f7f8fb]">
      <ProfileHero />

      <ProfileTabs />

      <div className="mx-auto max-w-[1400px] px-4 py-5 sm:px-6 lg:px-8">
        <ProfileDetailsEditor />

        {/* Main Two Columns */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_360px]">
          {/* Left Column */}
          <div className="min-w-0 space-y-4">
            <ProfessionalSummary />

            <WorkExperience />
            <EducationCertifications />

            <VerifiedSkills />

            <FeaturedProjects />
          </div>

          {/* Right Column */}
          <div className="min-w-0 space-y-4">
            <SearchPreferences />

            <ActiveResume />

            {/* <RecruiterPipeline /> */}
          </div>
        </div>

        {/* Full Width Sections */}
        <div className="mt-4 space-y-4"></div>
      </div>
      </main>
    </AuthGuard>
  );
}
