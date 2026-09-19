import { ArrowRight  } from "lucide-react";
import JobSearch from "./JobSearch";
import Stats from "./Stats";
import DisciplineExplorer from "./DisciplineExplorer";
import FeaturedJobs from "./Featuredjobs ";
import WhyUs from "./Whyus ";
import Testimonials from "./Testimonials";
import Newsletter from "./Newsletter";

export default function Hero() {
  return (
    <>
      <section className="mt-20 flex flex-col text-center justify-center items-center ">
        <div className="items-center bg-background rounded-2xl p-2 flex gap-2">
          <span className="bg-[#006A7C] inline-block w-2 h-2 rounded"></span>
          <h1 className="text-button font-bold">
            Over 14,000+ Verified Tech Roles
          </h1>
          <ArrowRight className="text-button w-4 h-4 stroke-[5.5]" />
        </div>{" "}
        <div className="mt-10">
          <h1 className="text-heading font-bold text-5xl">
            Find Your Dream Career{" "}
            <strong className="text-button">Faster</strong>
          </h1>
          <p className="mt-5 text-content text-xs">
            Connecting ambitious talent to hyper-growth tech companies
            worldwide. Direct access to founding teams, competitive transparent
            compensation, and zero spam.
          </p>
        </div>
        <JobSearch/>
        <Stats/>
        <DisciplineExplorer/>
        <FeaturedJobs/>
        <WhyUs/>
        <Testimonials/>
        <Newsletter/>
      </section>
    </>
  );
}
