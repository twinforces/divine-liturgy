import { uniqueScores } from "../corpus/scores/dcs";
import { ChantLine } from "./ChantLine";
import type { ResolvedBlock, Service } from "../model/types";

type Props = {
  service: Service;
  blocks: ResolvedBlock[];
  showGreek: boolean;
  showPhonetic: boolean;
  showChant: boolean;
};

export function ServiceView({
  service,
  blocks,
  showGreek,
  showPhonetic,
  showChant,
}: Props) {
  return (
    <article className={`service${showPhonetic ? " phonetic-layout" : ""}`}>
      <header className="service-header">
        <h2>{service.title}</h2>
        {service.date ? <p className="date">{service.date}</p> : null}
        {service.calendarNote ? (
          <p className="note">{service.calendarNote}</p>
        ) : null}
        <ScoreIndex blocks={blocks} />
        {showPhonetic ? (
          <p className="note">Phonetics: i is ee as in see; ou is oo as in soon.</p>
        ) : null}
      </header>
      {blocks.map((b) => (
        <section
          key={b.id}
          className={`block role-${b.role} kind-${b.kind}${b.overridden ? " overridden" : ""}${b.voice ? ` voice-${b.voice}` : ""}`}
          data-block-id={b.id}
          data-voice={b.voice ?? ""}
        >
          <p className="role">{label(b.role)}</p>
          {showChant && b.chant ? (
            <ChantLine
              setting={b.chant}
              showGreek={showGreek}
              showPhonetic={showPhonetic}
            />
          ) : (
            <>
              {showGreek && b.el ? (
                showPhonetic && b.phonetic ? (
                  <div className="greek-phonetic">
                    <p className="el" lang="el">
                      {b.el}
                    </p>
                    <p className="ph" lang="en">
                      {b.phonetic}
                    </p>
                  </div>
                ) : (
                  <p className="el" lang="el">
                    {b.el}
                  </p>
                )
              ) : null}
              <p className="en" lang="en">
                {b.en}
              </p>
            </>
          )}
        </section>
      ))}
    </article>
  );
}

function ScoreIndex({ blocks }: { blocks: ResolvedBlock[] }) {
  const scores = uniqueScores(blocks);
  if (scores.length === 0) return null;
  return (
    <div className="score-links">
      <p className="score-links-label">Parish scores</p>
      <ul>
        {scores.map((s) => (
          <li key={s.id}>
            <a href={s.href} target="_blank" rel="noreferrer">
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function label(role: ResolvedBlock["role"]): string {
  if (role === "rubric") return "Rubric";
  return role.charAt(0).toUpperCase() + role.slice(1);
}
