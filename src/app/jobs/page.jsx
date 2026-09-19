"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import JobsHeader from "@/components/jobs/JobsHeader";
import JobFilters from "@/components/jobs/JobFilters";
import JobCard from "@/components/jobs/JobCard";
import Pagination from "@/components/jobs/Pagination";
import CompensationReport from "@/components/jobs/CompensationReport";
import jobs from "../../../data/jobs.json";

const PAGE_SIZE = 6;
const emptyFilters = { keyword: "", location: "", remoteOnly: false, salary: 0, jobTypes: [], seniority: [], skills: [] };

function filtersFromParams(params) {
  const location = params.get("location") || "";
  const remote = /^(remote|worldwide)$/i.test(location);
  return {
    ...emptyFilters,
    keyword: params.get("keyword") || "",
    location: remote ? "" : location,
    remoteOnly: remote,
    salary: Number(params.get("salary")) || 0,
    jobTypes: params.get("jobType") ? [params.get("jobType")] : [],
    seniority: params.get("seniority") ? [params.get("seniority")] : [],
  };
}

function contains(value, query) {
  return String(value || "").toLowerCase().includes(query);
}

function JobsPageContent() {
  const searchParams = useSearchParams();
  const [filters, setFilters] = useState(() => filtersFromParams(searchParams));
  const [currentPage, setCurrentPage] = useState(1);
  const [savedOnly, setSavedOnly] = useState(false);
  const [savedIds, setSavedIds] = useState([]);
  const [sortOrder, setSortOrder] = useState("relevance");

  useEffect(() => {
    setFilters(filtersFromParams(searchParams));
    setCurrentPage(1);
  }, [searchParams]);

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("savedJobs") || "[]");
      setSavedIds(stored.map((job) => job.job_id));
    } catch {
      setSavedIds([]);
    }
  }, []);

  const filteredJobs = useMemo(() => jobs.filter((job) => {
    const keyword = filters.keyword.trim().toLowerCase();
    const location = filters.location.trim().toLowerCase();
    const searchableText = [job.job_title, job.employer_name, job.job_description, ...(job.skills || [])].join(" ").toLowerCase();
    const matchesKeyword = !keyword || searchableText.includes(keyword);
    const matchesLocation = !location || contains(job.job_location, location) || (location === "remote" && job.job_is_remote === true);
    const matchesRemote = !filters.remoteOnly || job.job_is_remote === true;
    const maxSalary = Number(job.job_max_salary) || 0;
    const matchesSalary = !filters.salary || maxSalary >= filters.salary * 1000;
    const employmentType = String(job.job_employment_type || "").toLowerCase();
    const matchesJobType = !filters.jobTypes.length || filters.jobTypes.some((type) => {
      const wanted = type.toLowerCase();
      return wanted === "full-time"
        ? employmentType.includes("full-time") || employmentType.includes("full time")
        : employmentType.includes(wanted.replace("part-time", "part time"));
    });
    const matchesSeniority = !filters.seniority.length || filters.seniority.some((level) => contains(job.seniority, level.toLowerCase()));
    const matchesSkills = !filters.skills.length || filters.skills.every((skill) => (job.skills || []).some((item) => item.toLowerCase() === skill.toLowerCase()));
    const matchesSaved = !savedOnly || savedIds.includes(job.job_id);
    return matchesKeyword && matchesLocation && matchesRemote && matchesSalary && matchesJobType && matchesSeniority && matchesSkills && matchesSaved;
  }).sort((a, b) => sortOrder === "salary" ? (Number(b.job_max_salary) || 0) - (Number(a.job_max_salary) || 0) : 0), [filters, savedIds, savedOnly, sortOrder]);

  const totalPages = Math.max(1, Math.ceil(filteredJobs.length / PAGE_SIZE));
  const visibleJobs = filteredJobs.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(totalPages);
  }, [currentPage, totalPages]);

  return (
    <main className="min-h-screen bg-[#f7f8fb]">
      <div className="mx-auto w-full max-w-[1400px] px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex w-full flex-col items-stretch gap-4 lg:flex-row lg:items-start">
          <JobFilters filters={filters} setFilters={(update) => { setFilters(update); setCurrentPage(1); }} onExecute={() => setCurrentPage(1)} />
          <section className="min-w-0 flex-1">
            <JobsHeader jobsCount={filteredJobs.length} savedCount={savedIds.length} savedOnly={savedOnly} onToggleSaved={() => { setSavedOnly((value) => !value); setCurrentPage(1); }} sortOrder={sortOrder} onSortChange={(value) => { setSortOrder(value); setCurrentPage(1); }} />
            <div className="space-y-3">{visibleJobs.map((job) => <JobCard key={job.job_id} job={job} />)}</div>
            {filteredJobs.length === 0 && <div className="rounded-2xl border border-gray-100 bg-white p-10 text-center"><p className="text-sm font-medium text-heading">No jobs found</p><p className="mt-1 text-xs text-over">Try changing your filters.</p></div>}
            <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
          </section>
        </div>
        <CompensationReport />
      </div>
    </main>
  );
}

export default function JobsPage() {
  return <Suspense fallback={<main className="min-h-screen bg-[#f7f8fb]" />}><JobsPageContent /></Suspense>;
}
