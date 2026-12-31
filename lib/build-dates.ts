const NUMBERS = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight"];

const part = (date: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-GB", { ...options, timeZone: "UTC" }).format(
    new Date(`${date}T12:00:00Z`),
  );

/** 4 becomes “four”. */
export const sessionCount = (count: number) => NUMBERS[count] ?? String(count);

/** Puts the number of sessions where the words say {number}. */
export const withCount = (words: string, count: number) =>
  words.replaceAll("{number}", sessionCount(count));

/** “20 February” */
export const shortDate = (date: string) =>
  part(date, { day: "numeric", month: "long" });

/** “Saturday 20 February” */
export const longDate = (date: string) =>
  `${part(date, { weekday: "long" })} ${shortDate(date)}`;

/** “20 and 27 February, 6 and 13 March 2027” */
export function allDates(dates: string[]) {
  const months = new Map<string, string[]>();
  for (const date of dates) {
    const month = part(date, { month: "long", year: "numeric" });
    months.set(month, [...(months.get(month) ?? []), part(date, { day: "numeric" })]);
  }
  const groups = [...months].map(([month, days]) => {
    const last = days.length > 1 ? ` and ${days.at(-1)}` : "";
    return { month, days: `${(last ? days.slice(0, -1) : days).join(", ")}${last}` };
  });
  return groups
    .map(({ month, days }, index) => {
      const year = month.slice(-4);
      const next = groups[index + 1]?.month;
      // The year is said once, unless the dates cross into another one.
      return `${days} ${next?.endsWith(year) ? month.slice(0, -5) : month}`;
    })
    .join(", ");
}
