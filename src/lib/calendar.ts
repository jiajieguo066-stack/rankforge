import type { Cadence } from "./types";

export function nextSlot(fromIso: string, cadence: Cadence, index = 1): string {
  const date = new Date(fromIso);
  if (cadence === "daily") date.setUTCDate(date.getUTCDate() + index);
  else if (cadence === "every_other_day") date.setUTCDate(date.getUTCDate() + index * 2);
  else {
    // 3x week: Mon/Wed/Fri cadence approximated as every 2–3 days
    date.setUTCDate(date.getUTCDate() + (index % 2 === 0 ? 3 : 2));
  }
  date.setUTCHours(14, 0, 0, 0);
  return date.toISOString();
}

export function cadenceLabel(cadence: Cadence) {
  if (cadence === "daily") return "Daily";
  if (cadence === "every_other_day") return "Every other day";
  return "Three times a week";
}
