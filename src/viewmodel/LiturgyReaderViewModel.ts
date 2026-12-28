import { serviceForDate } from "../corpus/assemble";
import { nextSundayIso } from "../model/calendar";
import { resolveService } from "../model/resolve";
import { sectionsFor, type ServiceSection } from "../model/sections";
import type { Dialect, ParishOverride, ResolvedBlock, Service } from "../model/types";

const STORAGE_KEY = "divine-liturgy.overrides";

export type Snapshot = {
  dialect: Dialect;
  showGreek: boolean;
  showPhonetic: boolean;
  showChant: boolean;
  showPriest: boolean;
  showCommentary: boolean;
  dateIso: string;
  service: Service;
  blocks: ResolvedBlock[];
  sections: ServiceSection[];
};

type Listener = () => void;

/**
 * Why a class VM, not useState soup: the same object is unit-tested in Node
 * and bound in React. The view must not resolve dialect or overlays.
 */
export class LiturgyReaderViewModel {
  dialect: Dialect = "hapgood";
  showGreek = true;
  showPhonetic = false;
  showChant = true;
  showPriest = false;
  showCommentary = false;
  dateIso: string;
  overrides: ParishOverride[] = [];
  private listeners = new Set<Listener>();
  private snapshot: Snapshot;

  constructor(
    from: Date = new Date(),
    private readonly storage: Pick<Storage, "getItem" | "setItem"> | null = null,
  ) {
    this.dateIso = nextSundayIso(from);
    this.overrides = this.readOverrides();
    this.snapshot = this.buildSnapshot();
  }

  subscribe = (fn: Listener): (() => void) => {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  };

  getSnapshot = (): Snapshot => this.snapshot;

  setDialect(dialect: Dialect): void {
    this.dialect = dialect;
    this.emit();
  }

  setDate(isoDate: string): void {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return;
    this.dateIso = isoDate;
    this.emit();
  }

  toggleGreek(): void {
    this.showGreek = !this.showGreek;
    if (!this.showGreek) this.showPhonetic = false;
    this.emit();
  }

  togglePhonetic(): void {
    this.showPhonetic = !this.showPhonetic;
    if (this.showPhonetic) this.showGreek = true;
    this.emit();
  }

  toggleChant(): void {
    this.showChant = !this.showChant;
    this.emit();
  }

  togglePriest(): void {
    this.showPriest = !this.showPriest;
    this.emit();
  }

  toggleCommentary(): void {
    this.showCommentary = !this.showCommentary;
    this.emit();
  }

  setOverride(override: ParishOverride): void {
    this.overrides = [
      ...this.overrides.filter((o) => o.blockId !== override.blockId),
      override,
    ];
    this.writeOverrides();
    this.emit();
  }

  print(): void {
    if (typeof window !== "undefined") {
      window.print();
    }
  }

  private buildSnapshot(): Snapshot {
    const service = serviceForDate(this.dateIso);
    const blocks = resolveService(service, this.dialect, this.overrides);
    return {
      dialect: this.dialect,
      showGreek: this.showGreek,
      showPhonetic: this.showPhonetic,
      showChant: this.showChant,
      showPriest: this.showPriest,
      showCommentary: this.showCommentary,
      dateIso: this.dateIso,
      service,
      blocks,
      sections: sectionsFor(blocks),
    };
  }

  private emit(): void {
    this.snapshot = this.buildSnapshot();
    for (const fn of this.listeners) fn();
  }

  private readOverrides(): ParishOverride[] {
    if (!this.storage) return [];
    try {
      const raw = this.storage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as ParishOverride[]) : [];
    } catch {
      return [];
    }
  }

  private writeOverrides(): void {
    this.storage?.setItem(STORAGE_KEY, JSON.stringify(this.overrides));
  }
}
