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
