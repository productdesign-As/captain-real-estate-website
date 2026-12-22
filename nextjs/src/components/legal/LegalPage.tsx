"use client";

import type { MouseEvent, ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { scrollToSection } from "@/lib/scroll-to";

export interface LegalSection {
  id: string;
  title: string;
  body: ReactNode;
}

interface LegalPageProps {
  title: string;
  intro: string;
  note: string;
  sections: LegalSection[];
}

/** Layout shared by Privacy Policy and Terms & Conditions: heading, draft note, side list of sections, text. */
export function LegalPage({ title, intro, note, sections }: LegalPageProps) {
  function jump(event: MouseEvent, id: string) {
    event.preventDefault();
    scrollToSection(id);
  }

  return (
    <>
      <Breadcrumb current={title} />
      <Reveal className="wrap legal-head">
        <span className="label">Legal</span>
        <h1 className="serif">{title}</h1>
        <p>{intro}</p>
        <div className="note">{note}</div>
      </Reveal>
      <div className="wrap legal">
        <nav className="toc" aria-label="On this page">
          <span className="label">On This Page</span>
          {sections.map(({ id, title }) => (
            <a key={id} href={`#${id}`} onClick={(event) => jump(event, id)}>
              {title}
            </a>
          ))}
        </nav>
        <article>
          {sections.map(({ id, title, body }) => (
            <Reveal as="section" key={id} id={id} aria-labelledby={`${id}-h`}>
              <h2 className="serif" id={`${id}-h`}>
                {title}
              </h2>
              {body}
            </Reveal>
          ))}
        </article>
      </div>
    </>
  );
}
