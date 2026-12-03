"use client";

import { useEffect, useState } from "react";

const fmt =
  typeof Intl !== "undefined"
    ? new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Karachi",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      })
    : null;

/** Current Lahore time "HH:MM:SS"; placeholder on the server to avoid hydration mismatch. */
export function useLahoreTime() {
  const [t, setT] = useState("--:--:--");
  useEffect(() => {
    const tick = () => fmt && setT(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return t;
}

export default function Clock({ short = false, prefix = "", suffix = "" }: { short?: boolean; prefix?: string; suffix?: string }) {
  const t = useLahoreTime();
  return (
    <>
      {prefix}
      {short ? t.slice(0, 5) : t}
      {suffix}
    </>
  );
}
