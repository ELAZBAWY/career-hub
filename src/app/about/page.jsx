import AboutHero from "@/components/about/AboutHero";
import AboutStats from "@/components/about/AboutStats";
import HiringCTA from "@/components/about/HiringCTA";
import Milestones from "@/components/about/Milestons";
import Principles from "@/components/about/Principles";
import Team from "@/components/about/Team";

export default function () {
  return (
    <>
      <AboutHero />
      <AboutStats />
      <Principles />
      <Team />
      <Milestones />
      <HiringCTA/>
    </>
  );
}
