/** Stable file-safe key for a spoken phrase, shared by the runtime and the
 *  voice-clip generator script so both agree on file names. */
export function speechKey(text: string): string {
  const norm = text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9 ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  let h = 5381;
  for (let i = 0; i < norm.length; i++) h = ((h << 5) + h + norm.charCodeAt(i)) >>> 0;
  const slug = norm.replace(/ /g, "-").slice(0, 40).replace(/-+$/, "");
  return `${slug || "x"}-${h.toString(36)}`;
}

/** Split a spoken line into sentences (kept with their ending punctuation).
 *  Shared by the app and the clip generator so both agree on the pieces. */
export function splitSentences(text: string): string[] {
  // Protect initials like "G." / "B." so "Charmaine G. Andrade" stays one piece.
  const safe = text.replace(/\b([A-Z])\.(?=\s+[A-Z])/g, "$1\u0000");
  const out = safe.match(/[^.!?]+[.!?]+["')\]]*|[^.!?]+$/g) ?? [safe];
  return out.map((s) => s.replace(/\u0000/g, ".").trim()).filter(Boolean);
}
