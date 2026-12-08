/** Path the site is served under: "" normally, "/zeke-little-genius-world" on GitHub Pages
 *  (set by BASE_PATH at build time, see next.config.ts). Links and router.push add it
 *  automatically; use `asset()` for files fetched or played directly (audio, sw.js, json). */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const asset = (path: string) => BASE_PATH + path;
