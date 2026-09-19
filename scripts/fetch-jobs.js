const fs = require("fs");
const path = require("path");

async function fetchJobs() {
  const query = "frontend developer";

  const url = `https://jsearch.p.rapidapi.com/search-v2?query=${encodeURIComponent(
    query,
  )}&num_pages=4&country=us&date_posted=all`;

  const res = await fetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      "x-rapidapi-host": "jsearch.p.rapidapi.com",
      "x-rapidapi-key": process.env.RAPIDAPI_KEY,
    },
  });

  const data = await res.json();

  if (!res.ok) {
    console.log(data);
    throw new Error(`API Error: ${res.status}`);
  }

  const jobs = data.data?.jobs || [];

  const selectedJobs = jobs.slice(0, 20).map((job) => {
    const description = job.job_description || "";

    const skills = [
      "React",
      "TypeScript",
      "JavaScript",
      "Next.js",
      "HTML",
      "CSS",
      "Tailwind CSS",
      "Node.js",
      "Python",
      "GraphQL",
      "AWS",
      "Docker",
    ].filter((skill) =>
      description.toLowerCase().includes(skill.toLowerCase()),
    );

    let seniority = "Mid-Level";

    const title = (job.job_title || "").toLowerCase();
    const text = `${title} ${description}`.toLowerCase();

    if (
      text.includes("intern") ||
      text.includes("entry level") ||
      text.includes("junior")
    ) {
      seniority = "Junior";
    } else if (
      text.includes("lead") ||
      text.includes("staff") ||
      text.includes("principal")
    ) {
      seniority = "Lead / Staff";
    } else if (text.includes("senior")) {
      seniority = "Senior";
    }

    return {
      job_id: job.job_id,
      job_title: job.job_title,
      employer_name: job.employer_name,
      employer_logo: job.employer_logo,
      job_publisher: job.job_publisher,
      job_location: job.job_location,
      job_is_remote: job.job_is_remote,
      job_employment_type: job.job_employment_type,
      job_posted_at: job.job_posted_at,
      job_description: job.job_description,
      job_apply_link: job.job_apply_link,
      job_min_salary: job.job_min_salary,
      job_max_salary: job.job_max_salary,
      job_salary_period: job.job_salary_period,

      // New fields for our filters
      skills,
      seniority,
    };
  });

  const filePath = path.join(process.cwd(), "data", "jobs.json");

  fs.writeFileSync(filePath, JSON.stringify(selectedJobs, null, 2), "utf-8");

  console.log(`Saved ${selectedJobs.length} jobs to data/jobs.json`);
}

fetchJobs().catch((error) => {
  console.error(error);
  process.exit(1);
});
