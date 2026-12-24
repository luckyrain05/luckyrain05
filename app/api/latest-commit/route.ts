import { user } from "../../profile";
async function github(path: string) {
  const res = await fetch("https://api.github.com/" + path, {
    next: { revalidate: 3600 },
    signal: AbortSignal.timeout(6000),
  });
  if (!res.ok) throw Error();
  return res.json();
}
export async function GET() {
  try {
    const repos = await github(
      "users/" + user + "/repos?sort=pushed&per_page=8",
    );
    const commits = await Promise.all(
      repos.map(async (repo: { full_name: string; name: string }) => {
        const [entry] = await github(
          "repos/" + repo.full_name + "/commits?author=" + user + "&per_page=1",
        ).catch(() => []);
        if (entry)
          return {
            repo: repo.name,
            url: entry.html_url,
            message: entry.commit.message.split("\n")[0],
            createdAt: entry.commit.author.date,
          };
      }),
    );
    return Response.json(
      commits
        .filter(Boolean)
        .sort(
          (a, b) => Date.parse(b!.createdAt) - Date.parse(a!.createdAt),
        )[0] ?? null,
    );
  } catch {
    return Response.json(null, { status: 503 });
  }
}
