"use client";
import { useEffect, useState } from "react";
import { ART_GROUPS } from "@/illustrations";

/** Review page for illustrations: /dev/gallery/?set=food (not linked from the app). */
export default function Gallery() {
  const [set, setSet] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setSet(new URLSearchParams(location.search).get("set"));
    setReady(true);
    document.querySelector<HTMLElement>("[data-testid=start-gate]")?.click();
  }, []);
  if (!ready) return null;
  const groups = Object.entries(ART_GROUPS).filter(([g]) => !set || g === set);
  return (
    <div className="mx-auto max-w-[1800px] p-4" data-gallery>
      {groups.map(([g, items]) => (
        <section key={g} className="mb-8">
          <h2 className="mb-2 text-2xl font-bold">
            {g} ({Object.keys(items).length})
          </h2>
          <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))" }}>
            {Object.entries(items).map(([id, C]) => (
              <figure key={id} className="flex flex-col items-center rounded-2xl bg-white p-2 shadow-pop-sm">
                <svg viewBox="0 0 100 100" className="h-32 w-32">
                  <C />
                </svg>
                <figcaption className="text-sm font-bold">{id}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
