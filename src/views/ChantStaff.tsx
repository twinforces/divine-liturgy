import { pulseSlot, type ChantPulse, type NoteDuration } from "../model/chant";
import { staffOffsetFromE4 } from "../model/pitch";

const TOP = 8;
const LINE_GAP = 8;
const STAFF_LINES = 5;
const LABEL_BAND = 14;

type Props = {
  pulses: ChantPulse[];
  phonetic?: boolean;
};

function noteHead(duration: NoteDuration): { open: boolean; dotted: boolean } {
  return {
    open: duration === "half",
    dotted: duration === "dotted-quarter",
  };
}

export function ChantStaff({ pulses, phonetic = false }: Props) {
  const slots = pulses.map((p) => pulseSlot(p, phonetic));
  const width = Math.max(slots.reduce((sum, n) => sum + n, 8), 80);
  const staffBottom = TOP + (STAFF_LINES - 1) * LINE_GAP;
  const height = staffBottom + LABEL_BAND + 16;
  let cursor = 8;

  return (
    <svg
      className="chant-staff"
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      aria-hidden="true"
    >
      {Array.from({ length: STAFF_LINES }, (_, i) => {
        const y = TOP + i * LINE_GAP;
        return (
          <line
            key={i}
            x1="0"
            x2={width}
            y1={y}
            y2={y}
            stroke="currentColor"
            strokeWidth="1"
          />
        );
      })}
      {pulses.map((p, i) => {
        const slot = slots[i] ?? pulseSlot(p, phonetic);
        const x = cursor + slot / 2;
        cursor += slot;
        if (p.kind === "breath") {
          return (
            <text
              key={i}
              x={x}
              y={TOP + 2 * LINE_GAP}
              fontSize="11"
              textAnchor="middle"
              fill="currentColor"
            >
              {"'"}
            </text>
          );
        }
        const steps = staffOffsetFromE4(p.pitch);
        const y = staffBottom - steps * (LINE_GAP / 2);
        const head = noteHead(p.duration);
        const stemTop = y - 18;
        return (
          <g key={i}>
            {steps <= -2 ? (
              <line
                x1={x - 8}
                x2={x + 8}
                y1={staffBottom + LINE_GAP}
                y2={staffBottom + LINE_GAP}
                stroke="currentColor"
                strokeWidth="1"
              />
            ) : null}
            <ellipse
              cx={x}
              cy={y}
              rx="5.5"
              ry="4"
              fill={head.open ? "none" : "currentColor"}
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <line
              x1={x + 5}
              x2={x + 5}
              y1={y}
              y2={stemTop}
              stroke="currentColor"
              strokeWidth="1.2"
            />
            {head.dotted ? (
              <circle cx={x + 9} cy={y} r="1.4" fill="currentColor" />
            ) : null}
            <text
              x={x}
              y={height - 2}
              fontSize="8"
              textAnchor="middle"
              fill="currentColor"
            >
              {p.pitch.replace(/\d/, "")}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
