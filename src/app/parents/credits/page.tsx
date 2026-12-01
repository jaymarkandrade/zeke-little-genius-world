import Link from "next/link";
import credits from "@/data/audio-credits.json";

export const metadata = { title: "Sound credits · Zeke's Little Genius World" };

/** Attribution for the recorded sounds (CC BY / CC BY-SA require it).
 *  Sources are plain text (no external links in a child's app). */
export default function Credits() {
  const groups = Array.from(new Set(credits.map((c) => c.group)));
  return (
    <div className="selectable mx-auto flex max-w-4xl flex-col gap-4 px-3 pb-10 sm:px-6">
      <Link href="/parents/" className="self-start rounded-full bg-white px-4 py-2 font-bold shadow-pop-sm">
        ← Back
      </Link>
      <h1 className="text-3xl font-bold">Sound credits</h1>
      <p className="text-ink-soft">
        Animal, vehicle, nature and instrument sounds are recordings from Wikimedia Commons, used under public-domain,
        CC0, CC BY or CC BY-SA licences. The clips were trimmed and volume-adjusted; the adapted clips keep the licence of
        their source. All illustrations, music, the body song and Leo the lion are original to this app.
      </p>
      {groups.map((g) => (
        <section key={g} className="rounded-3xl bg-white p-4 shadow-pop-sm">
          <h2 className="mb-2 text-xl font-bold capitalize">{g === "sfx" ? "Instruments" : g}</h2>
          <ul className="flex flex-col gap-2 text-sm">
            {credits
              .filter((c) => c.group === g)
              .map((c) => (
                <li key={c.id} className="border-t border-ink/10 pt-2">
                  <b className="capitalize">{c.id}</b>: “{c.title}” by {c.author}, {c.license}
                  {c.licenseUrl && <span className="text-ink-soft"> ({c.licenseUrl})</span>}
                  <div className="break-all text-ink-soft">{c.source}</div>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
