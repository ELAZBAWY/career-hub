"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, MapPin, SlidersHorizontal, Zap } from "lucide-react";

import { Button } from "../ui/button";
import { Input } from "../ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";

export default function JobSearch() {
  const router = useRouter();

  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");
  const [seniority, setSeniority] = useState("");

  const Popular = [
    "💰 > $160,000",
    "🌐 Fully Remote",
    "💼 Full-time Only",
    "⚡ Engineering",
    "🎨 Product Design",
    "🤖 AI & LLMs",
  ];

 const handleSearch = () => {
   const params = new URLSearchParams();

   const cleanKeyword = keyword.trim();
   const cleanLocation = location.trim();

   if (cleanKeyword) {
     params.set("keyword", cleanKeyword);
   }

   if (cleanLocation) {
     params.set("location", cleanLocation);
   }

   if (seniority) {
     params.set("seniority", seniority);
   }

   router.push(`/jobs?${params.toString()}`);
 };

  return (
    <>
      <div className="relative mt-10 w-full max-w-5xl rounded-2xl bg-background p-3 shadow-lg">
        {/* Top accent */}
        <div className="flex min-h-[68px] flex-col items-stretch gap-2 md:flex-row md:items-center">
          {/* Search */}
          <div className="flex flex-1 items-center gap-3 px-5">
            <Search className="h-5 w-5 shrink-0 text-button" />

            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-semibold uppercase tracking-wide text-over">
                What
              </p>

              <Input
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleSearch();
                  }
                }}
                placeholder="Job title, tech stack, or keyword"
                className="h-auto border-0 bg-transparent p-0 text-sm leading-5 text-heading shadow-none outline-none placeholder:text-over focus-visible:ring-0"
              />
            </div>
          </div>

          {/* Divider */}
          <div className="hidden h-9 w-px bg-gray-200 md:block" />

          {/* Location */}
          <div className="flex flex-1 items-center gap-3 px-5">
            <MapPin className="h-5 w-5 shrink-0 text-cyan-700" />

            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-semibold uppercase tracking-wide text-over">
                Where
              </p>

              <Input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleSearch();
                  }
                }}
                placeholder="Worldwide / Remote"
                className="h-auto border-0 bg-transparent p-0 text-sm text-heading shadow-none outline-none placeholder:text-heading focus-visible:ring-0"
              />
            </div>
          </div>

          {/* Divider */}
          <div className="hidden h-9 w-px bg-gray-200 md:block" />

          {/* Experience */}
          <div className="flex flex-1 items-center gap-3 px-5">
            <SlidersHorizontal className="h-5 w-5 shrink-0 text-over" />

            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-semibold uppercase tracking-wide text-over">
                Experience
              </p>

              <Select
                value={seniority}
                onValueChange={setSeniority}
              >
                <SelectTrigger className="h-auto w-full border-0 bg-transparent p-0 text-sm text-heading shadow-none focus:ring-0">
                  <SelectValue placeholder="All Seniorities" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Junior">Junior</SelectItem>
                  <SelectItem value="Mid-Level">Mid-Level</SelectItem>
                  <SelectItem value="Senior">Senior</SelectItem>
                  <SelectItem value="Lead / Staff">Lead / Staff</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Search Button */}
          <Button
            type="button"
            onClick={handleSearch}
            className="flex h-12 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-button px-5 text-sm font-semibold text-background shadow-md transition-all duration-200 hover:scale-[1.02] hover:shadow-lg md:w-[205px]"
          >
            <Zap className="h-4 w-4 fill-current" />
            Search Jobs
          </Button>
        </div>
      </div>

      {/* Popular Searches */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-2 px-2">
        <p className="text-xs text-content">Popular searches:</p>

        {Popular.map((button) => (
          <Button
            key={button}
            type="button"
            onClick={() => {
              if (button.includes("Remote")) router.push("/jobs?location=Remote");
              else if (button.includes("Full-time")) router.push("/jobs?jobType=Full-time");
              else if (button.includes("$160,000")) router.push("/jobs?salary=160");
              else if (button.includes("Engineering")) router.push("/jobs?keyword=Engineering");
              else if (button.includes("Design")) router.push("/jobs?keyword=Design");
              else router.push("/jobs?keyword=AI");
            }}
            className="bg-[#ECEEF0] px-3 py-2 text-heading"
          >
            {button}
          </Button>
        ))}
      </div>
    </>
  );
}
