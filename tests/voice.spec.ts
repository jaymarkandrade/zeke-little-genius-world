import { test, expect } from "@playwright/test";
import { tapStart } from "./helpers";

// The teacher voice plays generated clips (/audio/voice/*.mp3) when they exist, stitching
// multi-sentence lines from per-sentence clips, and falls back to the device voice otherwise.
// Animal / vehicle / nature sounds must keep using their own recordings.
test("teacher voice uses clips; real sounds stay untouched", async ({ page }) => {
  const voiceReqs: string[] = [];
  const soundReqs: string[] = [];
  const spoken: string[] = [];
  await page.addInitScript(() => {
    const fake = {
      speak: (u: SpeechSynthesisUtterance) => {
        (window as unknown as { __tts: string[] }).__tts.push(u.text);
        setTimeout(() => u.onend?.(new Event("end") as SpeechSynthesisEvent), 20);
      },
      cancel() {},
      getVoices: () => [],
      addEventListener() {},
      removeEventListener() {},
    };
    (window as unknown as { __tts: string[] }).__tts = [];
    Object.defineProperty(window, "speechSynthesis", { value: fake, configurable: true });
  });
  page.on("request", (r) => {
    const u = new URL(r.url()).pathname;
    if (u.startsWith("/audio/voice/") && u.endsWith(".mp3")) voiceReqs.push(u);
    if (/^\/audio\/(animals|vehicles|nature|sfx)\//.test(u)) soundReqs.push(u);
  });
  const manifest: string[] = await (await page.request.get("/audio/voice/manifest.json")).json();
  test.skip(manifest.length === 0, "no voice clips generated yet");

  // home greeting: "Hello, Zeke!" etc.
  await page.goto("/");
  await tapStart(page);
  await page.waitForTimeout(2500);
  // a cow tap: Leo speaks, then the REAL cow recording plays
  await page.goto("/learn/animals/learn/");
  await tapStart(page);
  await page.locator('[data-item="cow"]').click();
  await page.waitForTimeout(6000);
  spoken.push(...(await page.evaluate(() => (window as unknown as { __tts: string[] }).__tts)));

  expect(voiceReqs.length, "at least one teacher line played from a clip").toBeGreaterThan(0);
  expect(soundReqs).toContain("/audio/animals/cow.mp3");
  // no animal/vehicle sound was ever requested from the voice folder
  expect(voiceReqs.filter((u) => /cow|moo/i.test(u) && !/says|this-is/i.test(u))).toEqual([]);
  console.log(`clips played: ${voiceReqs.length}, device-voice fallbacks: ${spoken.length}`);
});
