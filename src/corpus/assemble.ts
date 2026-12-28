import {
  addDaysIso,
  isBasilDay,
  isLentSunday,
  isLentWeekday,
  isSundayIso,
  orthodoxPaschaIso,
} from "../model/calendar";
import { basilOrdinaryOverlay } from "./basil-ordinary";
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

function adaptDismissal(block: Block, isoDate: string, basil: boolean): Block {
  if (block.id !== "dismissal") return block;
  const rewrite = (text: string): string => {
    let next = text;
    if (!isSundayIso(isoDate)) {
      next = next.replace(/^May he who rose from the dead, Christ/, "May Christ");
    }
    if (basil) {
      next = next
        .replaceAll(
          "John Chrysostom, Archbishop of Constantinople",
          "Basil the Great, Archbishop of Caesarea in Cappadocia",
        )
        .replaceAll(
          "John Chrysostom, archbishop of Constantinople",
          "Basil the Great, archbishop of Caesarea in Cappadocia",
        );
    }
    return next;
  };
  return {
    ...block,
    text: {
      ...block.text,
      en: {
        hapgood: rewrite(block.text.en.hapgood),
        modern: rewrite(block.text.en.modern),
      },
    },
  };
}

function calendarNote(isoDate: string, basil: boolean, datedNote?: string): string {
  const parts = [
    datedNote ?? "Ordinary only: no dated variables for this day yet.",
  ];
  if (basil) {
    parts.push("This day is served with the Liturgy of St. Basil the Great.");
    if (!isLentSunday(isoDate)) {
      parts.push(
        "On a feast the appointed hymn to the Theotokos may replace In thee rejoiceth. Confirm with the parish Typikon.",
      );
    }
    const pascha = orthodoxPaschaIso(Number(isoDate.slice(0, 4)));
    if (
      isoDate === addDaysIso(pascha, -3) ||
      isoDate === addDaysIso(pascha, -1)
    ) {
      parts.push(
        "Holy Thursday and Holy Saturday join Basil to Vespers, and some hymns change. This printout is the Basil ordinary.",
      );
    }
  }
  if (isLentWeekday(isoDate)) {
    parts.push(
      "Great Lent weekday. Many parishes serve the Presanctified Liturgy.",
    );
  }
  return parts.join(" ");
}

export function serviceForDate(isoDate: string): Service {
  const dated = DATED_SERVICES[isoDate];
  const basil = isBasilDay(isoDate);
  let blocks = overlayVariables(chrysostomOrdinary, dated?.variables ?? []);
  if (basil) blocks = overlayVariables(blocks, basilOrdinaryOverlay);
  blocks = blocks.map((b) => adaptDismissal(b, isoDate, basil));
  const title = basil
    ? "Divine Liturgy of St. Basil the Great"
    : (dated?.title ?? "Divine Liturgy of St. John Chrysostom");
  return {
    id: `${basil ? "basil" : "chrysostom"}-${isoDate}`,
    title,
    date: isoDate,
    calendarNote: calendarNote(isoDate, basil, dated?.note),
    notes: [
      "Travelers petition has no air. Armed forces petition has land, sea, and air.",
    ],
    blocks,
  };
}
