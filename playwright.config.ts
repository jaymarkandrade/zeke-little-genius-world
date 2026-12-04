import { defineConfig, devices } from "@playwright/test";
import { existsSync } from "node:fs";

// This PC cannot launch executables from %LOCALAPPDATA%, so Chromium tests use
// the installed Google Chrome, and Firefox lives in the project (.browsers/).
if (existsSync(".browsers")) process.env.PLAYWRIGHT_BROWSERS_PATH ??= ".browsers";
const CHROME = { ...devices["Desktop Chrome"], channel: "chrome" as const };

// The 8 viewport sizes required by the brief. Phone & tablet sizes use touch.
const SIZES: { name: string; width: number; height: number; touch: boolean }[] = [
  { name: "phone-320", width: 320, height: 568, touch: true },
  { name: "phone-390", width: 390, height: 844, touch: true },
  { name: "phone-430", width: 430, height: 932, touch: true },
  { name: "tablet-768", width: 768, height: 1024, touch: true },
  { name: "tablet-1024", width: 1024, height: 768, touch: true },
  { name: "laptop-1366", width: 1366, height: 768, touch: false },
  { name: "desktop-1920", width: 1920, height: 1080, touch: false },
  { name: "desktop-2560", width: 2560, height: 1440, touch: false },
];

const BASE = process.env.BASE_URL ?? "http://localhost:3100";

export default defineConfig({
  testDir: "tests",
  timeout: 60_000,
  fullyParallel: true,
  workers: 4,
  reporter: [["list"]],
  use: { baseURL: BASE, trace: "off", screenshot: "only-on-failure" },
  webServer: process.env.BASE_URL
    ? undefined
    : { command: "node scripts/serve-out.mjs 3100", url: BASE, reuseExistingServer: true, timeout: 60_000 },
  projects: [
    ...SIZES.map((s) => ({
      name: s.name,
      testMatch: /layout\.spec\.ts/,
      use: { ...CHROME, viewport: { width: s.width, height: s.height }, hasTouch: s.touch, isMobile: s.touch && s.width < 768, reducedMotion: "reduce" as const },
    })),
    { name: "interactions-mouse", testMatch: /interactions\.spec\.ts/, use: { ...CHROME, viewport: { width: 1366, height: 768 }, reducedMotion: "reduce" as const } },
    { name: "interactions-touch", testMatch: /interactions\.spec\.ts/, use: { ...CHROME, viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, reducedMotion: "reduce" as const } },
    { name: "interactions-firefox", timeout: 120_000, testMatch: /interactions\.spec\.ts/, use: { ...devices["Desktop Firefox"], viewport: { width: 1024, height: 768 }, reducedMotion: "reduce" as const } },
    { name: "phase2", testMatch: /phase2\.spec\.ts/, timeout: 120_000, use: { ...CHROME, viewport: { width: 1280, height: 860 }, reducedMotion: "reduce" as const } },
    { name: "phase2-touch", testMatch: /phase2\.spec\.ts/, timeout: 120_000, use: { ...CHROME, viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, reducedMotion: "reduce" as const } },
    { name: "phase3", testMatch: /phase3\.spec\.ts/, timeout: 120_000, use: { ...CHROME, viewport: { width: 1280, height: 860 }, reducedMotion: "reduce" as const } },
    { name: "phase3-touch", testMatch: /phase3\.spec\.ts/, timeout: 120_000, use: { ...CHROME, viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, reducedMotion: "reduce" as const } },
    { name: "phase4", testMatch: /phase4\.spec\.ts/, timeout: 120_000, use: { ...CHROME, viewport: { width: 1280, height: 860 }, reducedMotion: "reduce" as const } },
    { name: "phase4-touch", testMatch: /phase4\.spec\.ts/, timeout: 120_000, use: { ...CHROME, viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, reducedMotion: "reduce" as const } },
    { name: "phase5", testMatch: /phase5\.spec\.ts/, timeout: 120_000, use: { ...CHROME, viewport: { width: 1280, height: 860 }, reducedMotion: "reduce" as const, acceptDownloads: true } },
    { name: "phase5-touch", testMatch: /phase5\.spec\.ts/, timeout: 120_000, use: { ...CHROME, viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, reducedMotion: "reduce" as const, acceptDownloads: true } },
    { name: "offline", testMatch: /offline\.spec\.ts/, use: { ...CHROME, viewport: { width: 1024, height: 768 }, reducedMotion: "reduce" as const, serviceWorkers: "allow" as const } },
    { name: "a11y", testMatch: /a11y\.spec\.ts/, use: { ...CHROME, viewport: { width: 1280, height: 860 }, reducedMotion: "reduce" as const } },
    // WebKit = Safari's engine (closest available stand-in for iPhone/iPad Safari on Windows)
    { name: "webkit-ipad", testMatch: /(interactions|phase2|phase3)\.spec\.ts/, timeout: 120_000, use: { ...devices["iPad (gen 7)"], reducedMotion: "reduce" as const } },
    { name: "webkit-iphone", testMatch: /(interactions|layout)\.spec\.ts/, timeout: 120_000, use: { ...devices["iPhone 13"], reducedMotion: "reduce" as const } },
    { name: "voice", testMatch: /voice\.spec\.ts/, use: { ...CHROME, viewport: { width: 1280, height: 860 }, reducedMotion: "reduce" as const } },
    { name: "content", testMatch: /content\.spec\.ts/, use: { ...CHROME } },
  ],
});
