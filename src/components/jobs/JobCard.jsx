"use client";

import { useEffect, useState } from "react";
import { Bookmark, MapPin, Clock3, BriefcaseBusiness, Zap } from "lucide-react";

export default function JobCard({ job }) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const savedJobs = JSON.parse(localStorage.getItem("savedJobs")) || [];

    setSaved(savedJobs.some((savedJob) => savedJob.job_id === job.job_id));
  }, [job.job_id]);

  const toggleSave = () => {
    const savedJobs = JSON.parse(localStorage.getItem("savedJobs")) || [];

    if (saved) {
      const updatedJobs = savedJobs.filter(
        (savedJob) => savedJob.job_id !== job.job_id,
      );

      localStorage.setItem("savedJobs", JSON.stringify(updatedJobs));

      setSaved(false);
    } else {
      localStorage.setItem("savedJobs", JSON.stringify([...savedJobs, job]));

      setSaved(true);
    }
  };

  return (
    <article className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      {/* Top */}
      <div className="flex gap-3">
        {/* Company Logo */}
        <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-gray-100 text-sm font-medium text-heading">
          {job.employer_logo ? (
            <img
              src={job.employer_logo}
              alt={job.employer_name || "Company"}
              className="h-full w-full object-contain"
            />
          ) : (
            job.employer_name?.charAt(0) || "C"
          )}
        </div>

        {/* Job Info */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-button">
              {job.employer_name}
            </span>

            <span className="text-[9px] text-over">
              • {job.job_posted_at || "Recently"}
            </span>
          </div>

          <h2 className="mt-1 text-base font-medium text-heading sm:text-[17px]">
            {job.job_title}
          </h2>

          <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-[9px] text-over">
            {job.job_location && (
              <span className="flex items-center gap-1">
                <MapPin size={11} />
                {job.job_location}
              </span>
            )}

            {job.job_employment_type && (
              <span className="flex items-center gap-1">
                <Clock3 size={11} />
                {job.job_employment_type}
              </span>
            )}

            {job.job_is_remote && (
              <span className="flex items-center gap-1">
                <BriefcaseBusiness size={11} />
                Remote
              </span>
            )}
          </div>
        </div>

        {/* Bookmark */}
        <button
          type="button"
          onClick={toggleSave}
          aria-label={saved ? "Remove saved job" : "Save job"}
          className={`h-fit transition ${
            saved ? "text-button" : "text-over hover:text-button"
          }`}
        >
          <Bookmark
            size={17}
            strokeWidth={1.7}
            fill={saved ? "currentColor" : "none"}
          />
        </button>
      </div>

      {/* Description */}
      <p className="mt-3 line-clamp-2 text-[10px] leading-5 text-content">
        {job.job_description || "No description available."}
      </p>

      {/* Bottom */}
      <div className="mt-4 flex flex-col gap-3 border-t border-gray-100 pt-3 sm:flex-row sm:items-end sm:justify-between">
        {/* Seniority + Skills */}
        <div className="flex flex-wrap gap-2">
          {job.seniority && (
            <span className="rounded-md bg-[#eeedff] px-2.5 py-1.5 text-[9px] font-medium text-button">
              {job.seniority}
            </span>
          )}

          {job.skills?.slice(0, 3).map((skill) => (
            <span
              key={skill}
              className="rounded-md bg-gray-100 px-2.5 py-1.5 text-[9px] text-heading"
            >
              {skill}
            </span>
          ))}
        </div>

        {/* Salary + Apply */}
        <div className="flex shrink-0 items-center justify-between gap-3 sm:justify-end">
          <div className="text-right">
            {(job.job_min_salary || job.job_max_salary) && (
              <p className="text-sm font-semibold text-heading">
                {job.job_min_salary ? `$${job.job_min_salary}` : ""}
                {job.job_min_salary && job.job_max_salary ? " – " : ""}
                {job.job_max_salary ? `$${job.job_max_salary}` : ""}
              </p>
            )}

            {job.job_salary_period && (
              <p className="text-[9px] text-over">{job.job_salary_period}</p>
            )}
          </div>

          {job.job_apply_link && (
            <a
              href={job.job_apply_link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 rounded-lg bg-button px-3 py-2 text-[10px] font-medium text-white transition hover:opacity-90"
            >
              <Zap size={12} />
              Quick Apply
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
