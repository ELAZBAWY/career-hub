"use client";

import { Bookmark, ChevronDown } from "lucide-react";

export default function JobsHeader({ jobsCount = 0, savedCount = 0, savedOnly = false, onToggleSaved, sortOrder = "relevance", onSortChange }) {

  return (
    <div className="mb-3 flex flex-col gap-4 rounded-2xl border border-gray-100 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div className="flex items-center gap-2">
          <h1 className="text-lg font-medium text-heading">
            Available Positions
          </h1>

          <span className="rounded-full bg-[#eeedff] px-2 py-1 text-[10px] font-medium text-button">
            {jobsCount} active
          </span>
        </div>

        <p className="text-xs text-over">
          Verified roles matching your engineering & product parameters
        </p>
      </div>

      <div className="flex items-center gap-2">
        {/* Saved Jobs */}
        <button
          type="button"
          onClick={onToggleSaved}
          className={`flex items-center gap-2 rounded-lg px-3 py-2 text-xs text-heading transition ${savedOnly ? "bg-[#eeedff] text-button" : "bg-gray-50 hover:bg-gray-100"}`}
        >
          <Bookmark size={14} strokeWidth={1.8} />

          <span>{savedCount} Saved</span>
        </button>

        {/* Sort */}
        <button
          type="button"
          onClick={() => onSortChange?.(sortOrder === "relevance" ? "salary" : "relevance")}
          className="flex items-center gap-2 rounded-lg bg-gray-50 px-3 py-2 text-xs text-heading transition hover:bg-gray-100"
        >
          <span>Sort:</span>

          <span className="font-medium">{sortOrder === "salary" ? "Highest Salary" : "Most Relevant"}</span>

          <ChevronDown size={14} />
        </button>
      </div>
    </div>
  );
}
