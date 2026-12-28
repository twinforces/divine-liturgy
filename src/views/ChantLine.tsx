import {
  pulseSlot,
  staffSystems,
  type ChantPulse,
  type ChantSetting,
} from "../model/chant";
import { phoneticGreek } from "../model/phonetic";
import { ChantStaff } from "./ChantStaff";

type Props = {
  setting: ChantSetting;
  showGreek: boolean;
  showPhonetic: boolean;
};

function lyric(text: string): string {
  return text.length > 0 ? text : "-";
}

function LyricRow({
  pulses,
  lang,
  showPitch,
  phonetic,
}: {
  pulses: ChantPulse[];
  lang: "el" | "en" | "ph";
  showPitch: boolean;
  phonetic: boolean;
}) {
  return (
    <p className={`chant-line ${lang}`} lang={lang === "ph" ? "en" : lang}>
      {pulses.map((p, i) =>
        p.kind === "breath" ? (
          <span
            key={i}
            className="syllable breath"
            title="breath"
            style={{ width: pulseSlot(p, phonetic) }}
          >
            <span className="pulse">,</span>
          </span>
        ) : (
          <span
            key={i}
            className={syllableText(p, lang) ? "syllable sung" : "syllable extender"}
            title={showPitch ? `${p.pitch} ${p.duration}` : undefined}
            style={{ width: pulseSlot(p, phonetic) }}
          >
            <span className="pulse">{lyric(syllableText(p, lang))}</span>
          </span>
        ),
      )}
    </p>
  );
}

function syllableText(
  pulse: Extract<ChantPulse, { kind: "sung" }>,
  lang: "el" | "en" | "ph",
): string {
  if (lang === "ph") return phoneticGreek(pulse.el);
  return pulse[lang];
}

export function ChantLine({ setting, showGreek, showPhonetic }: Props) {
  const systems = staffSystems(setting.pulses, undefined, showPhonetic);
  return (
    <div className="chant" title={setting.label}>
      {systems.map((pulses, i) => (
        <div key={i} className="chant-system">
          <ChantStaff pulses={pulses} phonetic={showPhonetic} />
          {showGreek ? (
            <LyricRow pulses={pulses} lang="el" showPitch={false} phonetic={showPhonetic} />
          ) : null}
          {showGreek && showPhonetic ? (
            <LyricRow pulses={pulses} lang="ph" showPitch={false} phonetic={showPhonetic} />
          ) : null}
          <LyricRow pulses={pulses} lang="en" showPitch={true} phonetic={showPhonetic} />
        </div>
      ))}
    </div>
  );
}
