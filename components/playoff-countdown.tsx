"use client";

import { useEffect, useState } from "react";

const PLAYOFF_START = new Date("2026-12-17T00:00:00-05:00").getTime();

function getTimeLeft() {
  const remaining = Math.max(0, PLAYOFF_START - Date.now());
  return {
    days: Math.floor(remaining / 86_400_000),
    hours: Math.floor((remaining / 3_600_000) % 24),
    minutes: Math.floor((remaining / 60_000) % 60),
    seconds: Math.floor((remaining / 1_000) % 60),
    live: remaining === 0,
  };
}

export function PlayoffCountdown() {
  const [time, setTime] = useState<ReturnType<typeof getTimeLeft> | null>(null);

  useEffect(() => {
    const tick = () => setTime(getTimeLeft());
    tick();
    const timer = window.setInterval(tick, 1_000);
    return () => window.clearInterval(timer);
  }, []);

  const values = time ?? { days: 0, hours: 0, minutes: 0, seconds: 0, live: false };
  const cells = [
    [values.days, "Days"],
    [values.hours, "Hrs"],
    [values.minutes, "Mins"],
    [values.seconds, "Secs"],
  ] as const;

  return <aside className="playoff-countdown" aria-label="Countdown to the Chestnut Farms fantasy playoffs" aria-live="polite">
    <div className="countdown-heading">
      <i aria-hidden="true">⚑</i>
      <div><strong>{values.live ? "Playoffs are live!" : "Playoffs approaching!"}</strong><span>Playoffs begin Week 15</span></div>
      <b aria-hidden="true">⚙</b>
    </div>
    <div className="countdown-lower">
      <div className="countdown-clock">{cells.map(([value, label]) => <div key={label}><b suppressHydrationWarning>{String(value).padStart(2, "0")}</b><span>{label}</span></div>)}</div>
      <LinkToRoadmap />
    </div>
  </aside>;
}

function LinkToRoadmap() {
  return <a className="countdown-roadmap" href="/playoff-roadmap">Open your playoff roadmap</a>;
}
