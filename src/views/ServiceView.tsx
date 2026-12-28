import { uniqueScores } from "../corpus/scores/dcs";
import { sectionStartingAt, type ServiceSection } from "../model/sections";
import { ChantLine } from "./ChantLine";
import type { ResolvedBlock, Service } from "../model/types";

type Props = {
  service: Service;
  blocks: ResolvedBlock[];
  sections: ServiceSection[];
  showGreek: boolean;
  showPhonetic: boolean;
  showChant: boolean;
  showPriest: boolean;
  showCommentary: boolean;
};

export function ServiceView({
  service,
  blocks,
  sections,
  showGreek,
  showPhonetic,
  showChant,
  showPriest,
  showCommentary,
}: Props) {
  const notesLayout = showPriest || showCommentary;
  return (
    <article
      className={`service${showPhonetic ? " phonetic-layout" : ""}${notesLayout ? " notes-layout" : ""}`}
    >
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
        {notesLayout ? (
          <p className="note">
            Priest: quiet prayers and altar actions. Commentary: notes for this reader.
          </p>
        ) : null}
        <TableOfContents sections={sections} />
      </header>
      {blocks.map((b) => {
        const section = sectionStartingAt(b.id, sections);
        return (
        <section
          key={b.id}
          id={b.id}
          className={`block role-${b.role} kind-${b.kind}${b.overridden ? " overridden" : ""}${b.voice ? ` voice-${b.voice}` : ""}`}
          data-block-id={b.id}
          data-voice={b.voice ?? ""}
        >
          {section ? <h3 className="section-title">{section.label}</h3> : null}
          <div
            className={`block-body${notesLayout ? " with-notes" : ""}${showPriest ? " show-priest" : ""}${showCommentary ? " show-commentary" : ""}`}
          >
            <div className="pew-col">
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
            </div>
            {showPriest ? (
              <div className="priest-col">
                {b.priest ? (
                  <>
                    <p className="col-label">Priest</p>
                    <p className="priest-note">{b.priest}</p>
                  </>
                ) : null}
              </div>
            ) : null}
            {showCommentary ? (
              <div className="commentary-col">
                {b.commentary ? (
                  <>
                    <p className="col-label">Commentary</p>
                    <p className="commentary-note">{b.commentary}</p>
                  </>
                ) : null}
              </div>
            ) : null}
          </div>
        </section>
        );
      })}
    </article>
  );
}

function TableOfContents({ sections }: { sections: ServiceSection[] }) {
  if (sections.length === 0) return null;
  return (
    <nav className="toc" aria-label="Major sections">
      <p className="toc-label">Contents</p>
      <ol>
        {sections.map((section) => (
          <li key={section.id}>
            <a href={`#${section.blockId}`}>{section.label}</a>
          </li>
        ))}
      </ol>
    </nav>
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
