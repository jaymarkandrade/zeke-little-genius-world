"use client";
import { useEffect, useMemo, useState } from "react";
import { readLog, useProgress, type LogEvent } from "@/services/progress";
import { buildInsights, type Insights } from "@/services/insights";
import { BadgeMedal } from "@/components/rewards/Celebration";
import { BADGES } from "@/services/progress";

const BAR = "#7c4dea"; // validated single-series colour (contrast ≥ 3:1 on white)

export function Dashboard() {
  const p = useProgress();
  const [log, setLog] = useState<LogEvent[]>([]);
  useEffect(() => {
    void readLog().then(setLog);
  }, [p]);
  const ins = useMemo(() => buildInsights(p, log), [p, log]);

  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <Stat label="Stars" value={p.stars} />
        <Stat label="Games finished" testId="stat-games" value={ins.categories.reduce((n, c) => n + c.completions, 0)} />
        <Stat label="Minutes this week" value={ins.weekMinutes} />
        <Stat label="Days played" value={ins.activeDays} />
      </div>
      <MinutesChart days={ins.days} />
      <CategoryProgress cats={ins.categories} />
      <div className="grid gap-4 md:grid-cols-2">
        <ListCard title="Most played" empty="Nothing yet — time to play!" items={ins.mostUsed.map((m) => ({ key: m.key, main: m.title, sub: m.category, right: `${m.plays}×` }))} />
        <ListCard
          title="Could use more practice"
          empty="Nothing stands out — Zeke is doing great."
          note="Activities with several gentle misses. Try them together."
          items={ins.practice.map((m) => ({ key: m.key, main: m.title, sub: m.category, right: `${Math.round(m.rate * 100)}% first try` }))}
        />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <ListCard title="Recent achievements" empty="No finished games yet." items={ins.recent.map((r) => ({ key: String(r.t), main: r.text, sub: new Date(r.t).toLocaleString(undefined, { weekday: "short", hour: "numeric", minute: "2-digit" }) }))} />
        <section className="rounded-2xl bg-cream p-3">
          <h3 className="mb-2 font-bold">Badges</h3>
          <div className="flex flex-wrap gap-2">
            {BADGES.map((b) => {
              const has = ins.badges.some((x) => x.id === b.id);
              return (
                <div key={b.id} className={`flex w-20 flex-col items-center text-center text-xs font-semibold ${has ? "" : "text-ink-soft"}`} title={b.name}>
                  <BadgeMedal color={b.emojiColor} locked={!has} size={44} />
                  {b.name}
                </div>
              );
            })}
          </div>
        </section>
      </div>
      <p className="text-sm text-ink-soft">Time is approximate (counted only while the app is open and visible). These numbers describe what Zeke played — they are not a test or a score.</p>
    </div>
  );
}

function Stat({ label, value, testId }: { label: string; value: number; testId?: string }) {
  return (
    <div className="rounded-2xl bg-cream p-3 text-center" data-testid={testId}>
      <div className="text-3xl font-bold tabular-nums">{value}</div>
      <div className="text-sm text-ink-soft">{label}</div>
    </div>
  );
}

/** Minutes per day, last 14 days. One series → no legend; hover tooltip; table view. */
function MinutesChart({ days }: { days: Insights["days"] }) {
  const [hover, setHover] = useState<number | null>(null);
  const [table, setTable] = useState(false);
  const max = Math.max(10, ...days.map((d) => d.minutes));
  const nice = Math.ceil(max / 10) * 10;
  const W = 560;
  const H = 180;
  const padL = 30;
  const padB = 26;
  const bw = (W - padL) / days.length;
  const y = (m: number) => H - padB - (m / nice) * (H - padB - 10);
  return (
    <section className="rounded-2xl bg-cream p-3" aria-labelledby="minutes-h">
      <div className="mb-1 flex items-center justify-between gap-2">
        <h3 id="minutes-h" className="font-bold">Minutes played per day</h3>
        <button type="button" onClick={() => setTable((t) => !t)} className="h-10 rounded-xl bg-white px-3 text-sm font-bold">
          {table ? "Show chart" : "Show table"}
        </button>
      </div>
      {table ? (
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-ink-soft">
              <th>Day</th>
              <th className="text-right">Minutes</th>
              <th className="text-right">Games finished</th>
            </tr>
          </thead>
          <tbody>
            {days.map((d) => (
              <tr key={d.day} className="border-t border-ink/10">
                <td className="py-1">{d.label}</td>
                <td className="text-right tabular-nums">{d.minutes}</td>
                <td className="text-right tabular-nums">{d.activities}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="relative">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="group" aria-label={`Minutes played per day for the last 14 days. Total ${days.reduce((a, d) => a + d.minutes, 0)} minutes.`} onMouseLeave={() => setHover(null)}>
            {[0, nice / 2, nice].map((v) => (
              <g key={v}>
                <line x1={padL} x2={W} y1={y(v)} y2={y(v)} stroke="#3a2e4f" strokeOpacity="0.1" />
                <text x={padL - 6} y={y(v) + 4} textAnchor="end" fontSize="11" fill="#6b5d80">
                  {v}
                </text>
              </g>
            ))}
            {days.map((d, i) => {
              const x = padL + i * bw;
              const h = H - padB - y(d.minutes);
              return (
                <g key={d.day} onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)} onClick={() => setHover(i)} tabIndex={0} role="button" aria-label={`${d.label}: ${d.minutes} minutes`}>
                  <rect x={x} y={10} width={bw} height={H - padB - 10} fill="transparent" />
                  {d.minutes > 0 && <path d={`M${x + 2} ${H - padB} V${y(d.minutes) + Math.min(4, h)} q0 -4 4 -4 H${x + bw - 6} q4 0 4 4 V${H - padB} Z`} fill={BAR} opacity={hover === null || hover === i ? 1 : 0.45} />}
                  {i % 2 === 1 && (
                    <text x={x + bw / 2} y={H - 8} textAnchor="middle" fontSize="10" fill="#6b5d80">
                      {d.label}
                    </text>
                  )}
                </g>
              );
            })}
            <line x1={padL} x2={W} y1={H - padB} y2={H - padB} stroke="#3a2e4f" strokeOpacity="0.35" />
          </svg>
          {hover !== null && (
            <div className="pointer-events-none absolute top-0 rounded-xl bg-ink px-2 py-1 text-xs font-semibold text-white shadow-pop-sm" style={{ left: `calc(${((padL + (hover + 0.5) * bw) / W) * 100}% - 3rem)` }} role="status">
              {days[hover].label}: {days[hover].minutes} min · {days[hover].activities} games
            </div>
          )}
        </div>
      )}
    </section>
  );
}

function CategoryProgress({ cats }: { cats: Insights["categories"] }) {
  return (
    <section className="rounded-2xl bg-cream p-3" aria-labelledby="cats-h">
      <h3 id="cats-h" className="mb-2 font-bold">What Zeke has explored</h3>
      <ul className="grid gap-x-6 gap-y-2 md:grid-cols-2">
        {cats.map((c) => {
          const pct = c.total ? Math.min(1, c.explored / c.total) : 0;
          return (
            <li key={c.id} className="text-sm" data-cat-row={c.id}>
              <div className="flex justify-between gap-2">
                <span className="font-semibold">{c.title}</span>
                <span className="tabular-nums text-ink-soft">
                  {c.total ? `${c.explored} of ${c.total} explored` : `${c.completions} ${c.completions === 1 ? "game" : "games"} finished`}
                  {c.tries ? ` · ${Math.round((c.correct / c.tries) * 100)}% first try` : ""}
                </span>
              </div>
              {c.total ? (
                <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-white" role="progressbar" aria-valuenow={Math.round(pct * 100)} aria-valuemin={0} aria-valuemax={100} aria-label={`${c.title} explored`}>
                  <div className="h-full rounded-full" style={{ width: `${pct * 100}%`, background: BAR }} />
                </div>
              ) : null}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function ListCard({ title, items, empty, note }: { title: string; items: { key: string; main: string; sub?: string; right?: string }[]; empty: string; note?: string }) {
  return (
    <section className="rounded-2xl bg-cream p-3">
      <h3 className="font-bold">{title}</h3>
      {note && <p className="text-xs text-ink-soft">{note}</p>}
      {items.length ? (
        <ul className="mt-2 flex flex-col gap-1.5">
          {items.map((i) => (
            <li key={i.key} className="flex items-center justify-between gap-2 rounded-xl bg-white px-3 py-2 text-sm">
              <span>
                <span className="font-semibold">{i.main}</span>
                {i.sub && <span className="block text-xs text-ink-soft">{i.sub}</span>}
              </span>
              {i.right && <span className="shrink-0 tabular-nums text-ink-soft">{i.right}</span>}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-2 text-sm text-ink-soft">{empty}</p>
      )}
    </section>
  );
}
