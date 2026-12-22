"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { AdminProject } from "./AdminProjects";

interface PublishPanelProps {
  /** Missing while adding a project. */
  original?: AdminProject;
  onDelete: () => void;
}

export function PublishPanel({ original, onDelete }: PublishPanelProps) {
  return (
    <div className="panel adm-pub">
      <h2 className="serif">Publish</h2>
      <fieldset className="adm-radios">
        <legend className="label">Visibility</legend>
        <div className="check">
          <input
            id="e-published"
            name="visibility"
            type="radio"
            value="published"
            defaultChecked={original?.published ?? false}
          />
          <label htmlFor="e-published">Published on the website</label>
        </div>
        <div className="check">
          <input
            id="e-draft"
            name="visibility"
            type="radio"
            value="draft"
            defaultChecked={!original?.published}
          />
          <label htmlFor="e-draft">Draft, hidden from visitors</label>
        </div>
      </fieldset>
      <div className="check">
        <input id="e-featured" name="featured" type="checkbox" defaultChecked={original?.featured} />
        <label htmlFor="e-featured">Show in Featured Projects on the homepage</label>
      </div>
      <button className="btn btn--primary" type="submit">
        {original ? "Save Changes" : "Save Project"}
      </button>
      {original?.liveSlug && (
        <Link className="btn btn--secondary" href={`/projects/${original.liveSlug}`}>
          View Live Page
        </Link>
      )}
      {original && <DeleteProject onDelete={onDelete} />}
      <p className="sample">Design direction: saving keeps changes in this tab only.</p>
    </div>
  );
}

/** Delete with a confirmation in the page instead of a browser pop-up. */
function DeleteProject({ onDelete }: { onDelete: () => void }) {
  const [asking, setAsking] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  return (
    <div className="adm-del">
      <button ref={button} className="link-btn" type="button" onClick={() => setAsking(true)}>
        Delete Project
      </button>
      {asking && (
        <div className="note">
          <p>Delete this project and its documents? Visitors will no longer see its page.</p>
          <div className="adm-del-act">
            <button className="btn btn--secondary btn--sm" type="button" autoFocus onClick={onDelete}>
              Delete
            </button>
            <button
              className="link-btn"
              type="button"
              onClick={() => {
                setAsking(false);
                button.current?.focus();
              }}
            >
              Keep Project
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
