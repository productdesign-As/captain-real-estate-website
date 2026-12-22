"use client";

import { useEffect, useRef } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Icon } from "@/components/ui/Icon";
import { SectionLink } from "@/components/ui/SectionLink";
import { useToast } from "@/components/ui/Toast";
import { getDocuments } from "@/content/projects";
import { requestDocument } from "@/lib/services";
import type { Project, ProjectDocument } from "@/types";
import { useProjectAccess } from "./ProjectAccess";

const VISIBLE_ROWS = 5;

/**
 * Project documents. Locked: up to five rows sit blurred behind "Register or Log In".
 * Open: every file, and more than five scroll in place. The count always covers every file.
 */
export function ProjectDocuments() {
  const { project, isOpen } = useProjectAccess();
  const documents = getDocuments(project);
  if (!documents.length) return null;

  return (
    <section className="sec" id="documents" aria-labelledby="doc-h">
      <div className="wrap p-split">
        <Reveal className="sec-head-title doc-head">
          <span className="label">Documents</span>
          <h2 className="serif" id="doc-h">
            Project Documents
          </h2>
          <p>{introduction(project, isOpen)}</p>
        </Reveal>
        <Reveal className={isOpen ? "docs-panel" : "docs-panel is-locked"}>
          <div className="docs-head">
            <h3 className="docs-title">Project Assets</h3>
            <span className="docs-count">
              {documents.length} {documents.length === 1 ? "Document" : "Documents"}
            </span>
          </div>
          <div className="docs-body">
            {isOpen ? (
              <OpenList project={project} documents={documents} />
            ) : (
              <>
                <ul className="docs" inert aria-hidden="true">
                  {documents.slice(0, VISIBLE_ROWS).map((document) => (
                    <DocumentRow key={document.name} project={project} document={document} />
                  ))}
                </ul>
                <Gate />
              </>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function introduction({ name, status }: Project, isOpen: boolean) {
  if (isOpen) return `Download the files for ${name}.`;
  if (status === "past")
    return `Log in to the Broker Portal, or contact Captain, to download the files for ${name}.`;
  return `Register your interest below or log in to the Broker Portal to download the brochure, floorplans and other files for ${name}.`;
}

/** Shows five rows and half of the sixth, so the cut-off row signals that the list scrolls. */
function OpenList({ project, documents }: { project: Project; documents: ProjectDocument[] }) {
  const ref = useRef<HTMLUListElement>(null);
  const scrolls = documents.length > VISIBLE_ROWS;

  useEffect(() => {
    const list = ref.current;
    if (!list || !scrolls) return;
    const fit = () => {
      list.style.maxHeight = "";
      const row = list.children[VISIBLE_ROWS] as HTMLElement;
      list.style.maxHeight = `${Math.round(row.offsetTop + row.offsetHeight / 2)}px`;
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [scrolls]);

  return (
    <ul
      ref={ref}
      id="docs"
      className={scrolls ? "docs is-scroll" : "docs"}
      tabIndex={scrolls ? 0 : undefined}
      aria-label={scrolls ? `Project documents, ${documents.length} files. Scroll for more.` : undefined}
    >
      {documents.map((document) => (
        <DocumentRow key={document.name} project={project} document={document} />
      ))}
    </ul>
  );
}

function DocumentRow({ project, document }: { project: Project; document: ProjectDocument }) {
  const say = useToast();
  const label = `${project.name} ${document.name}`;
  return (
    <li>
      <button
        className="doc"
        type="button"
        aria-label={`Download ${label}, PDF`}
        onClick={async () => say((await requestDocument(label)).message)}
      >
        <span className="doc-ico">
          <Icon name="description" />
        </span>
        <span className="doc-text">
          <span className="doc-name">{document.name}</span>
          <span className="doc-meta">PDF</span>
        </span>
        <span className="doc-act">
          <Icon name="download" />
          <span data-text="Download">Download</span>
        </span>
      </button>
    </li>
  );
}

function Gate() {
  const { project, askForAccess } = useProjectAccess();
  const past = project.status === "past";
  return (
    <div className="docs-gate">
      <div className="docs-blur" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="docs-cta">
        <span className="docs-cta-ico">
          <Icon name="lock" />
        </span>
        <p className="docs-cta-note">
          {past
            ? "Log in for these files, or contact us for a copy."
            : "Files open after you register or log in."}
        </p>
        <div className="docs-cta-row">
          {past ? (
            <SectionLink section="contact" className="btn btn--primary btn--sm">
              Contact Us
            </SectionLink>
          ) : (
            <button
              className="btn btn--primary btn--sm"
              type="button"
              aria-haspopup="dialog"
              onClick={() => askForAccess("register")}
            >
              Register
            </button>
          )}
          <span className="docs-or">or</span>
          <button
            className="btn btn--secondary btn--sm"
            type="button"
            aria-haspopup="dialog"
            onClick={() => askForAccess("log-in")}
          >
            Log In
          </button>
        </div>
      </div>
    </div>
  );
}
