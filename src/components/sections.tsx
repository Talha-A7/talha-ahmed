import Image from "next/image";
import { arsenal, assessment, cases, operations, stats, subject, training } from "@/data/dossier";
import { v } from "@/lib/util";
import Clock from "./Clock";
import CopyEmail from "./CopyEmail";
import Counter from "./Counter";
import IdCard from "./IdCard";
import Sheet from "./Sheet";
import Sketch from "./Sketch";
import Typewriter from "./Typewriter";

const Arrow = () => (
  <svg viewBox="0 0 14 14" fill="none">
    <path d="M3 11L11 3M5 3h6v6" stroke="currentColor" strokeWidth="1.4" />
  </svg>
);

/* letters rise one by one once the loader has gone */
function SplitName({ text, line }: { text: string; line: number }) {
  return (
    <span className="ln">
      {[...text].map((c, i) => (
        <span key={i} className="ch" style={{ transitionDelay: `${0.55 + line * 0.18 + i * 0.05}s` }}>
          {c}
        </span>
      ))}
    </span>
  );
}

/* ================= 00 — FOLDER COVER ================= */
export function Hero() {
  return (
    <section id="file" className="folder-wrap">
      <div className="folder">
        <div className="folder-tab">
          <b>{subject.fileNo}</b>
          <span>Personnel · Engineering</span>
        </div>
        <div className="folder-crease" />
        <div className="stamp stamp-hero dbl">Classified</div>

        <div className="hero-grid">
          <div>
            <div className="ref">
              <span>Subject dossier</span>
              <span>Ref. {subject.ref}</span>
              <span>Opened {subject.opened}</span>
            </div>
            <h1 className="name" aria-label={subject.name}>
              <SplitName text={subject.first} line={0} />
              <SplitName text={subject.last} line={1} />
            </h1>
            <Typewriter text={subject.tagline} />
            <dl className="fields">
              <div className="field"><dt>Designation</dt><dd>{subject.role}</dd></div>
              <div className="field"><dt>Base of operations</dt><dd>{subject.location}</dd></div>
              <div className="field"><dt>Current posting</dt><dd>{subject.posting}</dd></div>
              <div className="field"><dt>Status</dt><dd><span className="live" />{subject.status}</dd></div>
            </dl>
          </div>
          <IdCard />
        </div>

        <div className="hero-foot">
          <div className="stats">
            {stats.map((s, i) => (
              <div key={s.label} className="stat rv" style={v({ d: `${i * 0.1}s` })}>
                <Counter value={s.value} suffix={s.suffix} />
                <span>{s.label}</span>
              </div>
            ))}
          </div>
          <a href="#summary" className="open rv" style={v({ d: ".4s" })}>
            Open file
            <svg viewBox="0 0 14 14" fill="none"><path d="M7 1v12M2 8l5 5 5-5" stroke="currentColor" strokeWidth="1.4" /></svg>
          </a>
        </div>
      </div>
    </section>
  );
}

/* ================= 01 — SUMMARY ================= */
const R = ({ d, children }: { d: string; children: string }) => (
  <span className="redact" style={v({ d })}>{children}</span>
);

export function Summary() {
  return (
    <Sheet id="summary" tilt=".35deg" title="Subject" titleEm="summary" kicker="Assessment compiled from field reports" footRight="Do not duplicate">
      <div className="summary">
        <div>
          <p className="lede rv" style={v({ d: ".2s" })}>
            Subject is a <R d=".5s">full stack developer</R> with <R d=".7s">2+ years</R> shipping production web and mobile
            apps in <R d=".9s">React.js, Next.js and React Native</R> — with hands-on depth in{" "}
            <R d="1.1s">Node.js, Supabase, Firebase</R> and AI APIs from <R d="1.3s">OpenAI and Gemini</R>.
          </p>
          <p className="rv" style={v({ d: ".4s" }, { marginTop: 26, maxWidth: "58ch", color: "var(--ink-2)" })}>
            Owns the full lifecycle — architecture, UI, backend integration and deployment — and turns ambiguous requirements
            into shipped features, fast. Known weaknesses:{" "}
            <span className="blackout" tabIndex={0} title="Hover to declassify">can’t leave a bug unfixed.</span>
          </p>
        </div>
        <aside className="assess rv" style={v({ d: ".5s" })}>
          <h4><span>Field assessment</span><span>Form 7-B</span></h4>
          <dl>
            {assessment.map((a, i) => (
              <div key={a.label}>
                <dt>{a.label}</dt>
                <div className="bar"><i style={v({ v: a.value, d: `${0.8 + i * 0.15}s` })} /></div>
              </div>
            ))}
          </dl>
          <p className="note">
            Debugs &amp; unblocks a team without hand-holding. Recommend.
            <svg viewBox="0 0 200 16" preserveAspectRatio="none">
              <path pathLength={1} d="M2 10 C 40 4, 80 14, 120 8 S 180 6, 198 9" />
            </svg>
          </p>
        </aside>
      </div>
    </Sheet>
  );
}

/* ================= 02 — OPERATIONS ================= */
export function Operations() {
  return (
    <Sheet id="operations" tilt="-.3deg" title="Field" titleEm="operations" kicker="Employment log · most recent first" footRight={`${operations.length} postings on record`}>
      <div className="ops">
        {operations.map((op) => (
          <div key={op.period} className="op rv" style={v({ d: ".15s" })}>
            {op.promoted && <div className="stamp auto" style={v({ sd: ".9s" })}>Promoted</div>}
            <div className="op-when">
              <b>{op.year}</b>
              <span>{op.period}</span>
              <span>{op.place}</span>
              <span className={`tag${op.active ? " active" : ""}`}>{op.active ? "● Active" : "Concluded"}</span>
            </div>
            <div>
              <h3>{op.title}{op.titleEm && <> <em>{op.titleEm}</em></>}</h3>
              <div className="org">{op.org}</div>
              <ul className="findings">
                {op.findings.map((f) => (
                  <li key={f.lead}><b>{f.lead}</b>{f.text}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </Sheet>
  );
}

/* ================= 03 — CASE FILES ================= */
export function Cases() {
  return (
    <Sheet id="cases" tilt=".25deg" title="Case" titleEm="files" kicker={`Selected exhibits A–D · ${stats.find((s) => s.label === "Case files")?.value} files on record`} footRight="Exhibits retained">
      <div className="cases">
        {cases.map((c, i) => (
          <div key={c.letter} className="case rv" style={v({ cr: c.tilt, d: i % 2 ? ".25s" : ".1s" })}>
            <div className="case-tab">Exhibit {c.letter}</div>
            {c.stamp && <div className="stamp auto" style={v({ sd: "1.2s" })}>{c.stamp}</div>}
            <div className="case-head"><b>{c.letter}</b><span>{c.area}</span></div>
            <div className="sketch">
              <Sketch kind={c.sketch} beside={!!c.shots} />
              <span className="lbl" style={c.shots ? { left: 10, top: 8 } : { left: 10, bottom: 8 }}>{c.figure}</span>
              {c.figureNote && <span className="lbl" style={{ right: 10, top: 8 }}>{c.figureNote}</span>}
              {c.shots && (
                <div className="polaroids">
                  {c.shots.map((s) => (
                    <div key={s.src} className="polaroid" style={{ position: "relative" }}>
                      <span className="tape" />
                      <Image src={s.src} alt={s.alt} width={300} height={650} sizes="80px" />
                    </div>
                  ))}
                </div>
              )}
            </div>
            <h3>{c.title}</h3>
            {c.metric && (
              <div className="metric"><b>{c.metric.value}</b><span>{c.metric.label}</span></div>
            )}
            <p className="kind">{c.kind}</p>
            <ul>{c.points.map((p) => <li key={p}>{p}</li>)}</ul>
            <div className="tags">{c.tags.map((t) => <span key={t}>{t}</span>)}</div>
          </div>
        ))}
      </div>
    </Sheet>
  );
}

/* ================= 04 — ARSENAL ================= */
export function Arsenal() {
  return (
    <Sheet id="arsenal" tilt="-.25deg" title="Known" titleEm="arsenal" kicker="Inventory of tools recovered on file" footRight="Chain of custody intact">
      <div className="arsenal">
        {arsenal.map((a, i) => (
          <div key={a.title} className="ev rv" style={v({ d: `${0.05 + (i % 3) * 0.07}s` })}>
            <div className="ev-head"><span>Evidence 04-{String.fromCharCode(65 + i)}</span><span className="hole" /></div>
            <h4>{a.title}</h4>
            <div className="lines"><span>Qty {a.qty}</span><span>{a.grade}</span></div>
            <ul>
              {a.items.map((x) => <li key={x}>{x}</li>)}
              {a.light.map((x) => <li key={x} className="lt">{x}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </Sheet>
  );
}

/* ================= 05 — TRAINING ================= */
export function Training() {
  return (
    <Sheet id="training" tilt=".3deg" title="Training" titleEm="record" kicker="Formal education" footRight="Records sealed">
      <div className="training-wrap rv" style={v({ d: ".2s" })}>
        <table className="ledger">
          <thead><tr><th>Qualification</th><th>Period</th><th>Location</th></tr></thead>
          <tbody>
            {training.map((t) => (
              <tr key={t.degree}>
                <td className="deg">{t.degree}<span className="inst">{t.institution}</span></td>
                <td className="mono">{t.period}</td>
                <td className="mono">{t.place}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="stamp auto dbl" style={v({ sd: ".9s" })}>Verified</div>
      </div>
    </Sheet>
  );
}

/* ================= 06 — CONTACT ================= */
export function Contact() {
  return (
    <Sheet id="contact" tilt="-.2deg" title="Initiate" titleEm="contact" kicker="Secure channels · response within 24h" footRight="End of section">
      <div className="contact-grid">
        <div className="rv" style={v({ d: ".15s" })}>
          <p className="big-cta">Let’s open<br />a <em>new file</em><br />together.</p>
          <div className="actions">
            <a className="btn solid" href={`mailto:${subject.email}?subject=New%20assignment`}>Send transmission <Arrow /></a>
            <a className="btn" href={subject.resume} download>Download full file (PDF) <Arrow /></a>
          </div>
        </div>
        <dl className="channels rv" style={v({ d: ".3s" })}>
          <div className="channel">
            <dt>Email</dt>
            <dd><a className="v" href={`mailto:${subject.email}`}>{subject.email}</a></dd>
            <CopyEmail email={subject.email} />
          </div>
          <div className="channel">
            <dt>Phone</dt>
            <dd><a className="v" href={subject.phoneHref}>{subject.phone}</a></dd>
            <span />
          </div>
          <div className="channel">
            <dt>Location</dt>
            <dd>{subject.location}</dd>
            <span className="mini" style={{ borderColor: "transparent", cursor: "default" }}><Clock short suffix=" PKT" /></span>
          </div>
          <div className="channel">
            <dt>Availability</dt>
            <dd><span className="live dot-inline" />{subject.status}</dd>
            <span />
          </div>
        </dl>
      </div>
    </Sheet>
  );
}
