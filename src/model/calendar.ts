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

export function parseIsoDate(iso: string): Date {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, month - 1, day);
}

export function addDaysIso(iso: string, days: number): string {
  const d = parseIsoDate(iso);
  d.setDate(d.getDate() + days);
  return toIsoDate(d);
}

/**
 * Orthodox Pascha on the civil calendar. The Julian computus is shifted
 * by 13 days, which holds for 1900 through 2099.
 */
export function orthodoxPaschaIso(year: number): string {
  const a = year % 4;
  const b = year % 7;
  const c = year % 19;
  const d = (19 * c + 15) % 30;
  const e = (2 * a + 4 * b - d + 34) % 7;
  const month = Math.floor((d + e + 114) / 31);
  const day = ((d + e + 114) % 31) + 1;
  const julian = new Date(year, month - 1, day);
  julian.setDate(julian.getDate() + 13);
  return toIsoDate(julian);
}

function eveOrFeast(iso: string, eve: string, feast: string): boolean {
  const dow = parseIsoDate(eve).getDay();
  if (dow === 0 || dow === 6) return iso === feast;
  return iso === eve;
}

/**
 * Basil is served ten times a year: January 1, the five Sundays of Great
 * Lent, Holy Thursday, Holy Saturday, and the Eve of Nativity and of
 * Theophany. When either eve falls on Saturday or Sunday, Basil moves to
 * the feast itself.
 */
export function isBasilDay(iso: string): boolean {
  const year = Number(iso.slice(0, 4));
  if (iso === `${year}-01-01`) return true;
  const pascha = orthodoxPaschaIso(year);
  for (const back of [42, 35, 28, 21, 14]) {
    if (iso === addDaysIso(pascha, -back)) return true;
  }
  if (iso === addDaysIso(pascha, -3) || iso === addDaysIso(pascha, -1)) {
    return true;
  }
  if (eveOrFeast(iso, `${year}-12-24`, `${year}-12-25`)) return true;
  if (eveOrFeast(iso, `${year}-01-05`, `${year}-01-06`)) return true;
  return false;
}

export function isLentSunday(iso: string): boolean {
  const pascha = orthodoxPaschaIso(Number(iso.slice(0, 4)));
  return [42, 35, 28, 21, 14].some((back) => iso === addDaysIso(pascha, -back));
}

export function isSundayIso(iso: string): boolean {
  return parseIsoDate(iso).getDay() === 0;
}

/** Great Lent weekdays, when many parishes serve Presanctified instead. */
export function isLentWeekday(iso: string): boolean {
  const pascha = orthodoxPaschaIso(Number(iso.slice(0, 4)));
  const cleanMonday = addDaysIso(pascha, -48);
  const fridayBeforeLazarus = addDaysIso(pascha, -9);
  const dow = parseIsoDate(iso).getDay();
  return iso >= cleanMonday && iso <= fridayBeforeLazarus && dow !== 0 && dow !== 6;
}
