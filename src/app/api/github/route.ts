import { NextResponse } from "next/server";

export interface GitHubContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface GitHubActivityResponse {
  username: string;
  total: number;
  contributions: GitHubContributionDay[];
  updatedAt: string;
  live: boolean;
}

const USERNAME = "ovijet";

interface JogruberResponse {
  total?: Record<string, number>;
  contributions?: Array<{
    date: string;
    count: number;
    level: number;
  }>;
}

function clampLevel(level: number): 0 | 1 | 2 | 3 | 4 {
  if (level <= 0) return 0;
  if (level === 1) return 1;
  if (level === 2) return 2;
  if (level === 3) return 3;
  return 4;
}

async function fetchFromJogruber(): Promise<GitHubActivityResponse | null> {
  const res = await fetch(
    `https://github-contributions-api.jogruber.de/v4/${USERNAME}?y=last`,
    {
      cache: "no-store",
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(8000),
    }
  );
  if (!res.ok) return null;

  const data = (await res.json()) as JogruberResponse;
  if (!Array.isArray(data.contributions) || data.contributions.length === 0) {
    return null;
  }

  const contributions: GitHubContributionDay[] = data.contributions.map((d) => ({
    date: d.date,
    count: Number(d.count) || 0,
    level: clampLevel(Number(d.level) || 0),
  }));

  const totalFromApi =
    data.total?.lastYear ??
    Object.values(data.total ?? {}).reduce((sum, n) => sum + n, 0);

  const total =
    totalFromApi || contributions.reduce((sum, d) => sum + d.count, 0);

  return {
    username: USERNAME,
    total,
    contributions,
    updatedAt: new Date().toISOString(),
    live: true,
  };
}

async function fetchDirectlyFromGitHub(): Promise<GitHubActivityResponse | null> {
  const res = await fetch(
    `https://github.com/users/${USERNAME}/contributions`,
    {
      cache: "no-store",
      headers: {
        "User-Agent": "ovijit-portfolio",
        Accept: "text/html",
      },
      signal: AbortSignal.timeout(8000),
    }
  );
  if (!res.ok) return null;

  const html = await res.text();
  const dayRegex =
    /data-date="(\d{4}-\d{2}-\d{2})"[^>]*data-level="([0-4])"/g;
  const contributions: GitHubContributionDay[] = [];

  let match: RegExpExecArray | null;
  while ((match = dayRegex.exec(html)) !== null) {
    const level = clampLevel(Number(match[2]));
    contributions.push({
      date: match[1],
      count: level === 0 ? 0 : level * 2,
      level,
    });
  }

  if (contributions.length === 0) return null;

  contributions.sort((a, b) => a.date.localeCompare(b.date));

  const totalMatch = html.match(/([\d,]+)\s+contributions?\s+in\s+the\s+last\s+year/i);
  const total = totalMatch
    ? Number(totalMatch[1].replace(/,/g, ""))
    : contributions.reduce((sum, d) => sum + d.count, 0);

  return {
    username: USERNAME,
    total,
    contributions,
    updatedAt: new Date().toISOString(),
    live: true,
  };
}

export async function GET() {
  try {
    const primary = await fetchFromJogruber();
    if (primary) {
      return NextResponse.json(primary, {
        headers: {
          "Cache-Control": "no-store, max-age=0",
        },
      });
    }
  } catch {
    // Fall through to direct GitHub fetch
  }

  try {
    const fallback = await fetchDirectlyFromGitHub();
    if (fallback) {
      return NextResponse.json(fallback, {
        headers: {
          "Cache-Control": "no-store, max-age=0",
        },
      });
    }
  } catch {
    // Return graceful error state
  }

  return NextResponse.json(
    {
      username: USERNAME,
      total: 0,
      contributions: [],
      updatedAt: new Date().toISOString(),
      live: false,
    } satisfies GitHubActivityResponse,
    { status: 502 }
  );
}

