import { fetchJobs } from "@/lib/api/jobs";

export async function GET() {
  const jobs = await fetchJobs();

  return new Response(JSON.stringify(jobs), {
    headers: {
      "Content-Type": "application/json",
    },
  });
}
