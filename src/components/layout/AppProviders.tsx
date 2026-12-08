"use client";
import { asset } from "@/utils/base";
import { useEffect, type ReactNode } from "react";
import { MotionConfig } from "motion/react";
import { initSettings, useSettings } from "@/services/settings";
import { initProgress } from "@/services/progress";
import { audio } from "@/services/audio/audio-manager";
import { StarBursts } from "@/components/rewards/StarBurst";
import { BadgeToast } from "@/components/rewards/Celebration";
import { StartGate } from "./StartGate";
import { BreakReminder } from "./BreakReminder";

export function AppProviders({ children }: { children: ReactNode }) {
  useEffect(() => {
    initSettings();
    void initProgress();
    // Any first gesture anywhere unlocks audio (browsers block autoplay).
    const unlock = () => audio.unlock();
    window.addEventListener("pointerdown", unlock, { capture: true });
    window.addEventListener("keydown", unlock, { capture: true });
    // Register the offline service worker in production builds.
    if ("serviceWorker" in navigator && process.env.NODE_ENV === "production") {
      navigator.serviceWorker.register(asset("/sw.js")).catch(() => {});
    }
    return () => {
      window.removeEventListener("pointerdown", unlock, { capture: true });
      window.removeEventListener("keydown", unlock, { capture: true });
    };
  }, []);
  const calm = useSettings((s) => s.calmMode);
  return (
    <MotionConfig reducedMotion={calm ? "always" : "user"}>
      {children}
      <StarBursts />
      <BadgeToast />
      <BreakReminder />
      <StartGate />
    </MotionConfig>
  );
}
