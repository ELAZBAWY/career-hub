"use client";

import { Search, MapPin, SlidersHorizontal, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";

export default function JobFilters({ filters, setFilters, onExecute }) {
  const jobTypes = ["Full-time", "Contractor", "Part-time", "Internship"];

  const seniority = ["Junior", "Mid-Level", "Senior", "Lead / Staff"];

  const skills = [
    "React",
    "TypeScript",
    "Next.js",
    "Python",
    "GraphQL",
    "Rust",
    "AWS",
  ];

  // Update one filter
  const updateFilter = (name, value) => {
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Toggle checkbox values
  const toggleArrayFilter = (name, value) => {
    setFilters((prev) => {
      const currentValues = prev[name];

      return {
        ...prev,
        [name]: currentValues.includes(value)
          ? currentValues.filter((item) => item !== value)
          : [...currentValues, value],
      };
    });
  };

  // Reset all filters
  const resetFilters = () => {
    setFilters({
      keyword: "",
      location: "",
      remoteOnly: false,
      salary: 0,
      jobTypes: [],
      seniority: [],
      skills: [],
    });
  };

  return (
    <aside className="w-full lg:w-[285px] lg:shrink-0">
      <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
        {/* Header */}
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Filter size={16} className="text-button" />

            <h2 className="text-sm font-medium text-heading">
              Filter Pipeline
            </h2>
          </div>

          <button
            onClick={resetFilters}
            className="text-xs text-button hover:underline"
          >
            Reset
          </button>
        </div>

        {/* Role / Keyword */}
        <div className="mb-4">
          <label className="mb-2 block text-[10px] font-medium uppercase tracking-wide text-[#38415b]">
            Role or Keyword
          </label>

          <div className="flex items-center gap-2 rounded-lg bg-gray-100 px-3 py-2.5">
            <Search size={14} className="text-over" />

            <Input
              type="text"
              value={filters.keyword}
              onChange={(e) => updateFilter("keyword", e.target.value)}
              placeholder="e.g. Staff Frontend, Lead..."
              className="h-auto border-0 bg-transparent p-0 text-xs text-heading shadow-none outline-none placeholder:text-over focus-visible:ring-0"
            />
          </div>
        </div>

        {/* Location */}
        <div className="mb-4">
          <div className="mb-2 flex items-center justify-between">
            <label className="text-[10px] font-medium uppercase tracking-wide text-[#38415b]">
              Location
            </label>

            <button
              type="button"
              onClick={() => updateFilter("remoteOnly", !filters.remoteOnly)}
              className={`relative h-4 w-8 rounded-full transition ${
                filters.remoteOnly ? "bg-button" : "bg-gray-200"
              }`}
            >
              <span
                className={`absolute top-[2px] h-3 w-3 rounded-full bg-white transition ${
                  filters.remoteOnly ? "left-[17px]" : "left-[2px]"
                }`}
              />
            </button>
          </div>

          <div className="flex items-center gap-2 rounded-lg bg-gray-100 px-3 py-2.5">
            <MapPin size={14} className="text-over" />

            <Input
              type="text"
              value={filters.location}
              onChange={(e) => updateFilter("location", e.target.value)}
              placeholder="San Francisco, New York, or Remote..."
            className="h-auto border-0 bg-transparent p-0 text-xs shadow-none outline-none placeholder:text-over focus-visible:ring-0"
            />
          </div>

          <label className="mt-2 block text-right text-[9px] text-heading">
            Remote only
          </label>
        </div>

        {/* Salary */}
        <div className="mb-5">
          <div className="mb-2 flex items-center justify-between">
            <label className="text-[10px] font-medium uppercase tracking-wide text-[#38415b]">
              Min Baseline Salary
            </label>

            <span className="rounded-full bg-[#eeedff] px-2 py-1 text-[10px] font-medium text-button">
              {filters.salary ? `$${filters.salary},000/yr` : "Any salary"}
            </span>
          </div>

          <Slider
            min="0"
            max="260"
            value={[filters.salary || 0]}
            onValueChange={(value) => updateFilter("salary", value[0] || 0)}
            className="w-full"
          />

          <div className="mt-1 flex justify-between text-[9px] text-over">
            <span>Any</span>
            <span>$160k</span>
            <span>$260k+</span>
          </div>
        </div>

        {/* Employment Type */}
        <div className="mb-5">
          <label className="mb-2 block text-[10px] font-medium uppercase tracking-wide text-[#38415b]">
            Commitment Type
          </label>

          <div className="grid grid-cols-2 gap-2">
            {jobTypes.map((type) => (
              <label
                key={type}
                className="flex cursor-pointer items-center gap-2 rounded-lg bg-gray-100 px-2 py-2 text-[10px] text-heading"
              >
                <Checkbox
                  checked={filters.jobTypes.includes(type)}
                  onCheckedChange={() => toggleArrayFilter("jobTypes", type)}
                  className="data-checked:border-button data-checked:bg-button"
                />

                {type === "Full-time"
                  ? "Full-Time"
                  : type === "Contractor"
                    ? "Contract"
                    : type === "Part-time"
                      ? "Part-Time"
                      : "Internship"}
              </label>
            ))}
          </div>
        </div>

        {/* Seniority */}
        <div className="mb-5">
          <label className="mb-2 block text-[10px] font-medium uppercase tracking-wide text-[#38415b]">
            Seniority Profile
          </label>

          <div className="flex flex-wrap gap-2">
            {seniority.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => toggleArrayFilter("seniority", item)}
                className={`rounded-full px-3 py-1.5 text-[9px] transition ${
                  filters.seniority.includes(item)
                    ? "bg-button text-white"
                    : "bg-gray-100 text-heading hover:bg-gray-200"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Skills */}
        <div className="mb-5">
          <label className="mb-2 block text-[10px] font-medium uppercase tracking-wide text-[#38415b]">
            Required Tech Skills
          </label>

          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <button
                key={skill}
                type="button"
                onClick={() => toggleArrayFilter("skills", skill)}
                className={`rounded-md px-2.5 py-1.5 text-[9px] transition ${
                  filters.skills.includes(skill)
                    ? "bg-button text-white"
                    : "bg-gray-100 text-heading hover:bg-gray-200"
                }`}
              >
                {skill}
              </button>
            ))}
          </div>
        </div>

        {/* Execute */}
        <button
          type="button"
          onClick={onExecute}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-button py-3 text-xs font-medium text-white transition hover:opacity-90"
        >
          <SlidersHorizontal size={14} />
          Execute Query
        </button>

        <div className="mt-2 flex justify-between text-[9px] text-over">
          <span>Latency: 42ms</span>
          <span>Cache: HIT (TLS 1.3)</span>
        </div>
      </div>

      {/* Fast Track */}
      <div className="mt-3 flex items-center justify-between rounded-2xl bg-[#eeedff] p-3">
        <div>
          <p className="text-[10px] font-medium text-button">
            Fast-Track Matching
          </p>

          <p className="text-[9px] text-over">
            Direct introductions to Tier-1 recruiters.
          </p>
        </div>

        <button className="rounded-lg bg-button px-3 py-1.5 text-[9px] font-medium text-white">
          Opt In
        </button>
      </div>
    </aside>
  );
}
