import { chrysostomOrdinary } from "./chrysostom-ordinary";
import { sundayBeforeTheophany2027Variables } from "./sunday-2027-01-03";
import type { Block, Service } from "../model/types";

/** Variable blocks replace ordinary slots with the same id. */
export function overlayVariables(ordinary: Block[], variables: Block[]): Block[] {
  const byId = new Map(variables.map((b) => [b.id, b]));
  return ordinary.map((b) => byId.get(b.id) ?? b);
}

export const DATED_SERVICES: Record<string, { title: string; note: string; variables: Block[] }> =
  {
    "2027-01-03": {
      title: "Divine Liturgy of St. John Chrysostom",
      note: "Sunday before Theophany. Confirm tone and local custom with the parish Typikon.",
      variables: sundayBeforeTheophany2027Variables,
    },
  };

export function serviceForDate(isoDate: string): Service {
  const dated = DATED_SERVICES[isoDate];
  const variables = dated?.variables ?? [];
  return {
    id: `chrysostom-${isoDate}`,
    title: dated?.title ?? "Divine Liturgy of St. John Chrysostom",
    date: isoDate,
    calendarNote: dated?.note ?? "Ordinary only: no dated variables for this Sunday yet.",
    notes: [
      "Travelers petition has no air. Armed forces petition has land, sea, and air.",
    ],
    blocks: overlayVariables(chrysostomOrdinary, variables),
  };
}
