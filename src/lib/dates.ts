const monthAndYear = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  year: 'numeric',
  // Dates in content files are read as UTC. Without this, June 1 shows as May in US time zones.
  timeZone: 'UTC',
});

/** Example: "Jun 2025 – Aug 2025", or "Jun 2025 – Present" when there is no end date. */
export function formatDateRange(start: Date, end?: Date | null): string {
  return `${monthAndYear.format(start)} – ${end ? monthAndYear.format(end) : 'Present'}`;
}
