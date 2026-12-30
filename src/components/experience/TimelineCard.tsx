"use client";

import type { TimelineEntry } from "@/config/portfolio";

interface TimelineCardProps {
  entry: TimelineEntry;
  defaultOpen?: boolean;
  coursesHeading?: string;
}

export function TimelineCard({
  entry,
  defaultOpen = false,
  coursesHeading,
}: TimelineCardProps) {
  if (entry.plain) {
    return (
      <div className="job job-plain">
        <div className="job-head">
          <span className="job-title">
            {entry.title}
            <small>{entry.org}</small>
          </span>
        </div>
      </div>
    );
  }

  return (
    <details className="job" open={defaultOpen}>
      <summary className="job-head">
        <span className="job-title">
          {entry.title}
          <small>{entry.org}</small>
        </span>
        <span className="acc-toggle" aria-hidden="true" />
      </summary>

      <div className="job-body">
        {entry.summary && <p className="mt-0 mb-3">{entry.summary}</p>}

        {entry.bullets && entry.bullets.length > 0 && (
          <ul>
            {entry.bullets.map((bullet, idx) => (
              <li key={idx}>{bullet}</li>
            ))}
          </ul>
        )}

        {entry.courses && entry.courses.length > 0 && (
          <>
            {coursesHeading && (
              <h3 className="job-subhead">{coursesHeading}</h3>
            )}
            <ul className="job-courses">
              {entry.courses.map((course) => (
                <li key={course}>{course}</li>
              ))}
            </ul>
          </>
        )}

        {entry.highlightTitle && (
          <>
            <h3 className="job-subhead">{entry.highlightTitle}</h3>
            {entry.highlightBody && (
              <p className="job-thesis">{entry.highlightBody}</p>
            )}
          </>
        )}
      </div>
    </details>
  );
}

