/**
 * Why next Sunday, not "today": the user test is print *next week's* liturgy
 * and follow along. If today is Sunday we still want the coming Sunday so the
 * printout is rehearsal, not this morning's service.
 */
export function toIsoDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function nextSunday(from: Date = new Date()): Date {
  const d = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  const daysUntil = (7 - d.getDay()) % 7 || 7;
  d.setDate(d.getDate() + daysUntil);
  return d;
}

export function nextSundayIso(from: Date = new Date()): string {
  return toIsoDate(nextSunday(from));
}
