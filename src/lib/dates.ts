const MS_PER_DAY = 24 * 60 * 60 * 1000;

const parseIsoDate = (iso: string): Date => {
  const [year = 0, month = 1, day = 1] = iso.split("-").map(Number);
  return new Date(year, month - 1, day);
};

export const daysUntil = (iso: string, today: Date = new Date()): number => {
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  return Math.round((parseIsoDate(iso).getTime() - start.getTime()) / MS_PER_DAY);
};

const dayLabel = new Intl.DateTimeFormat("en-US", {
  weekday: "short",
  month: "short",
  day: "numeric",
});

export const formatDay = (iso: string): string => dayLabel.format(parseIsoDate(iso));

const shortDate = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" });

// "Apr 3 – Apr 17, 2027"; the year comes from the end date.
export const formatDateRange = (startIso: string, endIso: string): string => {
  const end = parseIsoDate(endIso);
  return `${shortDate.format(parseIsoDate(startIso))} – ${shortDate.format(end)}, ${end.getFullYear()}`;
};
