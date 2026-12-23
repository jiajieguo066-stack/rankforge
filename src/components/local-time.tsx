"use client";

import { useEffect, useState } from "react";
import { detectBrowserTimeZone, formatInTimeZone } from "@/lib/time";

export function LocalTime({ iso, timeZone, locale = "en" }: { iso: string | null | undefined; timeZone?: string; locale?: string }) {
  const [label, setLabel] = useState(iso ? iso.replace("T", " ").slice(0, 16) + " UTC" : "—");
  useEffect(() => {
    if (!iso) return;
    const tz = timeZone || detectBrowserTimeZone();
    setLabel(formatInTimeZone(iso, tz, locale));
  }, [iso, timeZone, locale]);
  if (!iso) return <span>—</span>;
  return <time dateTime={iso}>{label}</time>;
}
