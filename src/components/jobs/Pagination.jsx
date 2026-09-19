"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;
  return (
    <div className="mt-4 rounded-xl border border-gray-100 bg-white p-3">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[9px] text-over">
          Page {currentPage} of {totalPages}
        </p>

        <div className="flex items-center justify-end gap-1">
          {/* Previous */}
          <button
            type="button"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="flex items-center gap-1 rounded-md px-2 py-1.5 text-[9px] text-heading transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:text-gray-300"
          >
            <ChevronLeft size={13} />
            Previous
          </button>

          {/* Pages */}
          {Array.from({ length: totalPages }, (_, index) => {
            const page = index + 1;

            return (
              <button
                key={page}
                type="button"
                onClick={() => onPageChange(page)}
                className={`h-7 min-w-7 rounded-md px-2 text-[9px] transition ${
                  page === currentPage
                    ? "bg-button text-white"
                    : "bg-gray-100 text-heading hover:bg-gray-200"
                }`}
              >
                {page}
              </button>
            );
          })}

          {/* Next */}
          <button
            type="button"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="flex items-center gap-1 rounded-md bg-button px-2.5 py-1.5 text-[9px] text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-400"
          >
            Next
            <ChevronRight size={13} />
          </button>
        </div>
      </div>
    </div>
  );
}
