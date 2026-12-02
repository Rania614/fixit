/**
 * Normalise Arabic text for forgiving search:
 * أ/إ/آ → ا, ة → ه, ى → ي, strips tashkeel & tatweel, lower-cases Latin.
 */
export function normalizeArabic(s: string): string {
  return s
    .toLowerCase()
    .replace(/[ً-ْـ]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .trim();
}

/** True when every word of `query` appears in `haystack` (both normalised). */
export function matchesQuery(haystack: string, query: string): boolean {
  const q = normalizeArabic(query);
  if (!q) return true;
  const h = normalizeArabic(haystack);
  return q.split(/\s+/).every((word) => h.includes(word));
}
