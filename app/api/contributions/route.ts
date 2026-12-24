import { user } from "../../profile";
export async function GET() {
  try {
    const res = await fetch(
      "https://github.com/users/" + user + "/contributions",
      { next: { revalidate: 86400 }, signal: AbortSignal.timeout(8000) },
    );
    if (!res.ok) throw Error();
    // GitHub groups cells by weekday. Each cell is followed by its count tooltip.
    const html = await res.text();
    const cells =
      /<td\b[^>]*data-date="([\d-]+)"[^>]*><\/td>\s*<tool-tip[^>]*>(No|[\d,]+) contributions?/g;
    const days = Array.from(html.matchAll(cells), ([, date, total]) => ({
      date,
      count: Number(total.replaceAll(",", "")) || 0,
    })).sort((a, b) => a.date.localeCompare(b.date));
    return Response.json(days);
  } catch {
    return Response.json([], { status: 503 });
  }
}
