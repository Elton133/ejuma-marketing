/**
 * The Christmas card at /christmas. A link can carry who it's for and who
 * sent it: /christmas?to=Ama&from=Kofi.
 */
export const CHRISTMAS_PATH = "/christmas";
export const CHRISTMAS_URL = `https://beagine.com${CHRISTMAS_PATH}`;

const MAX_NAME = 24;

/** A name from the link, safe to show: trimmed, one line, no markup, at most 24 characters. */
export function cleanName(value: unknown): string {
  const raw = Array.isArray(value) ? value[0] : value;
  if (typeof raw !== "string") return "";
  return raw
    .replace(/[<>{}\[\]\\/"`]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, MAX_NAME)
    .trim();
}

/** The card's link for these names (either can be empty). */
export function christmasLink(origin: string, to: string, from: string): string {
  const params = new URLSearchParams();
  const t = cleanName(to);
  const f = cleanName(from);
  if (t) params.set("to", t);
  if (f) params.set("from", f);
  const query = params.toString();
  return `${origin}${CHRISTMAS_PATH}${query ? `?${query}` : ""}`;
}

/** What goes with the link when it's shared. */
export function christmasShareText(to: string, from: string): string {
  const t = cleanName(to);
  const f = cleanName(from);
  if (t && f) return `Merry Christmas, ${t}! 🎄 ${f} sent you a little card:`;
  if (t) return `Merry Christmas, ${t}! 🎄 Here's a little card for you:`;
  return "Merry Christmas! 🎄 Here's a little card for you:";
}
