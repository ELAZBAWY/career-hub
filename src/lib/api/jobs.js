export async function fetchJobs(query = "frontend developer") {
  const url = `https://jsearch.p.rapidapi.com/search-v2?query=${encodeURIComponent(
    query,
  )}&num_pages=1&country=us&date_posted=all`;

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

  return data.jobs;
}
