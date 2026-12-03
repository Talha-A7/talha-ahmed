import type { ReactNode } from "react";
import { sections, subject } from "@/data/dossier";
import { pad2, v } from "@/lib/util";

type Props = {
  id: string;
  tilt: string;
  title: string;
  titleEm: string;
  kicker: string;
  footRight: string;
  children: ReactNode;
};

/** One hole-punched page of the file, sitting on a small stack of paper. */
export default function Sheet({ id, tilt, title, titleEm, kicker, footRight, children }: Props) {
  const n = sections.findIndex((s) => s.id === id);
  return (
    <section id={id} className="stack" style={v({ r: tilt })}>
      <article className="sheet">
        <div className="holes"><i /><i /><i /></div>
        <div className="sheet-head">
          <span>Section {pad2(n)}</span>
          <span className="c">Confidential</span>
          <span>Page {pad2(n + 1)} / {pad2(sections.length)}</span>
        </div>
        <div className="sec-title">
          <div className="sec-num">{pad2(n)}</div>
          <div>
            <h2>
              <span className="mask">
                <span>
                  {title} <em>{titleEm}</em>
                </span>
              </span>
            </h2>
            <p>{kicker}</p>
          </div>
        </div>
        {children}
        <div className="page-foot">
          <span>{subject.ref} — {sections[n].label.toLowerCase()}</span>
          <span>{footRight}</span>
        </div>
      </article>
    </section>
  );
}
