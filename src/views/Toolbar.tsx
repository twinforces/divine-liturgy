import type { Dialect } from "../model/types";

type Props = {
  dialect: Dialect;
  showGreek: boolean;
  showPhonetic: boolean;
  showChant: boolean;
  showPriest: boolean;
  showCommentary: boolean;
  dateIso: string;
  onDialect: (d: Dialect) => void;
  onDate: (isoDate: string) => void;
  onToggleGreek: () => void;
  onTogglePhonetic: () => void;
  onToggleChant: () => void;
  onTogglePriest: () => void;
  onToggleCommentary: () => void;
  onPrint: () => void;
};

export function Toolbar({
  dialect,
  showGreek,
  showPhonetic,
  showChant,
  showPriest,
  showCommentary,
  dateIso,
  onDialect,
  onDate,
  onToggleGreek,
  onTogglePhonetic,
  onToggleChant,
  onTogglePriest,
  onToggleCommentary,
  onPrint,
}: Props) {
  return (
    <header className="toolbar no-print">
      <h1>Divine Liturgy</h1>
      <label>
        Date
        <input
          type="date"
          value={dateIso}
          onChange={(e) => onDate(e.target.value)}
        />
      </label>
      <label>
        Dialect
        <select
          value={dialect}
          onChange={(e) => onDialect(e.target.value as Dialect)}
        >
          <option value="hapgood">Thou / thee (Hapgood)</option>
          <option value="modern">You / your</option>
        </select>
      </label>
      <button type="button" onClick={onToggleGreek}>
        {showGreek ? "Hide Greek" : "Show Greek"}
      </button>
      <button type="button" onClick={onTogglePhonetic}>
        {showPhonetic ? "Hide phonetics" : "Phonetic Greek"}
      </button>
      <button type="button" onClick={onToggleChant}>
        {showChant ? "Words only" : "Show how to sing"}
      </button>
      <button type="button" onClick={onTogglePriest}>
        {showPriest ? "Hide priest" : "Priest"}
      </button>
      <button type="button" onClick={onToggleCommentary}>
        {showCommentary ? "Hide commentary" : "Commentary"}
      </button>
      <button type="button" onClick={onPrint}>
        Print
      </button>
    </header>
  );
}
