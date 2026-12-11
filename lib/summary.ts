// Diurna returns summaryBs as a list of lines for most decisions, but as one
// plain string for some. Treat both the same so pages never crash on build.
export function summaryLines(value: unknown): string[] {
  if (Array.isArray(value)) return value.filter((x): x is string => typeof x === "string" && x.trim() !== "");
  if (typeof value === "string") return value.split(/\n+/).map((x) => x.trim()).filter(Boolean);
  return [];
}
