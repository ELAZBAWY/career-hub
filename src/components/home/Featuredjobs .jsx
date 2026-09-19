"use client";

import { useEffect, useState } from "react";
import { Bookmark, BadgeCheck } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const FILTERS = ["All Listings", "High Salary", "100% Remote"];

import jobs from "../../../data/jobs.json";

const JOBS = jobs.slice(0, 4).map((job) => ({
  ...job,
  id: job.job_id,
  company: job.employer_name || "Company",
  companyLetter: (job.employer_name || "C").charAt(0),
  companyColor: "#3525cd",
  verified: Boolean(job.job_publisher),
  title: job.job_title,
  description: job.job_description || "No description available.",
  tags: [...(job.skills || []).slice(0, 3), job.job_location || "Location"],
  salaryMin: job.job_min_salary ? `$${job.job_min_salary.toLocaleString()}` : "Salary not listed",
  salaryMax: job.job_max_salary ? `$${job.job_max_salary.toLocaleString()}` : "",
  equity: job.job_employment_type || "Employment details unavailable",
  postedAgo: job.job_posted_at || "Recently",
  type: job.job_is_remote ? "100% Remote" : (Number(job.job_max_salary) >= 160000 ? "High Salary" : "All Listings"),
}));

function CompanyAvatar({ letter, color }) {
  return (
    <div
      className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-base shrink-0"
      style={{ backgroundColor: color }}
    >
      {letter}
    </div>
  );
}

function JobCard({ job }) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const savedJobs = JSON.parse(localStorage.getItem("savedJobs") || "[]");
    setSaved(savedJobs.some((item) => item.job_id === job.job_id));
  }, [job.job_id]);

  const toggleSave = () => {
    const savedJobs = JSON.parse(localStorage.getItem("savedJobs") || "[]");
    const updatedJobs = saved
      ? savedJobs.filter((item) => item.job_id !== job.job_id)
      : [...savedJobs, job];
    localStorage.setItem("savedJobs", JSON.stringify(updatedJobs));
    setSaved(!saved);
  };

  // last tag gets a tinted background (location/remote tag)
  const regularTags = job.tags.slice(0, -1);
  const locationTag = job.tags[job.tags.length - 1];

  return (
    <Card className="border-none rounded-2xl shadow-none hover:shadow-md transition-shadow duration-200 bg-white">
      <CardContent className="p-5 flex flex-col gap-4">
        {/* Top row */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <CompanyAvatar
              letter={job.companyLetter}
              color={job.companyColor}
            />
            <div>
              <div className="flex items-center gap-1 text-sm text-gray-500 font-medium">
                {job.company}
                {job.verified && (
                  <BadgeCheck className="w-4 h-4 text-indigo-500 fill-indigo-100" />
                )}
              </div>
              <p className="font-bold text-gray-900 text-[15px] leading-snug">
                {job.title}
              </p>
            </div>
          </div>
          <button
            onClick={toggleSave}
            className="text-gray-300 hover:text-indigo-500 transition-colors mt-1 shrink-0"
            aria-label="Save job"
          >
            <Bookmark
              className="w-5 h-5"
              fill={saved ? "#6366f1" : "none"}
              stroke={saved ? "#6366f1" : "currentColor"}
            />
          </button>
        </div>

        {/* Description */}
        <p className="text-sm text-gray-500 leading-relaxed line-clamp-2">
          {job.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {regularTags.map((tag) => (
            <Badge
              key={tag}
              variant="secondary"
              className="bg-gray-100 text-gray-600 font-normal text-xs rounded-full px-3 py-0.5 hover:bg-gray-100"
            >
              {tag}
            </Badge>
          ))}
          <Badge
            variant="secondary"
            className="bg-indigo-50 text-indigo-600 font-normal text-xs rounded-full px-3 py-0.5 hover:bg-indigo-50"
          >
            {locationTag}
          </Badge>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-100" />

        {/* Bottom row */}
        <div className="bg-[#F2F4F6]w-full flex items-center justify-between gap-2">
          <div>
            <p className="font-bold text-gray-900 text-base">
              {job.salaryMin} – {job.salaryMax}
            </p>
            <p className="text-xs text-gray-400 mt-0.5">
              {job.equity} • Posted {job.postedAgo}
            </p>
          </div>
          <a href={job.job_apply_link} target="_blank" rel="noopener noreferrer" className="inline-flex h-7 items-center justify-center rounded-lg bg-indigo-600 px-3 text-sm font-medium text-white transition hover:bg-indigo-700">
            Apply Direct
          </a>
        </div>
      </CardContent>
    </Card>
  );
}

export default function FeaturedJobs() {
  const [activeFilter, setActiveFilter] = useState("All Listings");

  const filtered =
    activeFilter === "All Listings"
      ? JOBS
      : JOBS.filter((j) => j.type === activeFilter);

  return (
    <section className="w-full mx-auto px-4 py-10">
      {/* Header */}
      <div className="flex items-start justify-between mb-6 gap-4 flex-wrap">
        <div>
          <div className="flex items-center gap-1.5 text-indigo-600 text-xs font-semibold mb-1.5">
            <BadgeCheck className="w-4 h-4" />
            VETTED POSITIONS
          </div>
          <h2 className="text-3xl font-bold text-gray-900">
            Featured Opportunities
          </h2>
        </div>

        {/* Filter buttons */}
        <div className="flex items-center gap-1 border border-gray-200 rounded-lg p-1 bg-white">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all duration-150 ${
                activeFilter === filter
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "text-gray-500 hover:text-gray-800"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filtered.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>

      {/* Explore button */}
      <div className="flex justify-center mt-8">
        <Link href="/jobs" className="flex items-center gap-2 border border-gray-200 rounded-full px-6 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors bg-white shadow-sm">
          Explore All 14,000+ Opportunities
          <span className="text-gray-400">∨</span>
        </Link>
      </div>
    </section>
  );
}
