"use client";

import { Field } from "@/components/forms/Field";
import { Icon } from "@/components/ui/Icon";
import { useToast } from "@/components/ui/Toast";
import { titleFromFileName } from "@/lib/slug";
import { newId, type AdminDocument } from "./AdminProjects";
import { EditorCard } from "./EditorCard";
import { FilePicker, PDF_FILES } from "./FilePicker";
import { moveItem } from "./move-item";

interface DocumentsEditorProps {
  documents: AdminDocument[];
  errors: Record<string, string>;
  onChange: (documents: AdminDocument[]) => void;
}

/** The form field that holds a document's name. */
export const documentField = (document: AdminDocument) => `document-${document.id}`;

/** Focuses the first of these ids that can take it, once React has drawn the new order. */
function focusSoon(...ids: string[]) {
  requestAnimationFrame(() => {
    for (const id of ids) {
      const element = document.getElementById(id);
      if (element && !element.matches(":disabled")) return element.focus();
    }
  });
}

export function DocumentsEditor({ documents, errors, onChange }: DocumentsEditorProps) {
  const say = useToast();

  function update(id: string, change: Partial<AdminDocument>) {
    onChange(documents.map((item) => (item.id === id ? { ...item, ...change } : item)));
  }

  function add(files: File[]) {
    const added = files.map((file) => ({
      id: newId(),
      name: titleFromFileName(file.name),
      file: file.name,
      sample: false,
    }));
    onChange([...documents, ...added]);
    focusSoon(documentField(added[added.length - 1]));
  }

  function move(index: number, by: -1 | 1) {
    onChange(moveItem(documents, index, index + by));
    const field = documentField(documents[index]);
    focusSoon(`${field}-${by < 0 ? "up" : "down"}`, field);
  }

  function remove(index: number) {
    const rest = documents.filter((_, position) => position !== index);
    onChange(rest);
    const next = rest[Math.min(index, rest.length - 1)];
    focusSoon(next ? `${documentField(next)}-remove` : "add-document");
    say(`Removed ${documents[index].name || "document"}. Save to keep the change.`, 3600);
  }

  return (
    <EditorCard
      id="c-docs"
      title="Documents"
      intro="Brochures, price sheets, floorplans and other files for this project. Visitors download them after registering on the project page or signing in to the Broker Portal."
    >
      <ul className="adm-docs">
        {!documents.length && (
          <li className="adm-empty">
            No documents yet. Add the brochure, price sheet or floorplans as PDFs.
          </li>
        )}
        {documents.map((item, index) => {
          const field = documentField(item);
          const label = item.name || "document";
          return (
            <li className="adm-doc" key={item.id}>
              <span className="doc-ico">
                <Icon name="description" />
              </span>
              <div className="adm-doc-main">
                <Field
                  id={field}
                  name={field}
                  label="Document Name"
                  required
                  value={item.name}
                  onChange={(event) => update(item.id, { name: event.target.value })}
                  error={errors[field]}
                />
                <span className="adm-file">
                  {item.sample && "Sample · "}
                  {item.file || "No file"}{" "}
                  <FilePicker
                    className="link-btn"
                    accept={PDF_FILES}
                    onPick={([file]) => update(item.id, { file: file.name, sample: false })}
                  >
                    Replace File
                  </FilePicker>
                </span>
              </div>
              <div className="adm-tools" role="group" aria-label={`${label} order`}>
                <button
                  className="icon-btn"
                  type="button"
                  id={`${field}-up`}
                  aria-label={`Move ${label} up`}
                  disabled={index === 0}
                  onClick={() => move(index, -1)}
                >
                  <Icon name="arrow_upward" />
                </button>
                <button
                  className="icon-btn"
                  type="button"
                  id={`${field}-down`}
                  aria-label={`Move ${label} down`}
                  disabled={index === documents.length - 1}
                  onClick={() => move(index, 1)}
                >
                  <Icon name="arrow_downward" />
                </button>
                <button
                  className="icon-btn"
                  type="button"
                  id={`${field}-remove`}
                  aria-label={`Remove ${label}`}
                  onClick={() => remove(index)}
                >
                  <Icon name="delete" />
                </button>
              </div>
            </li>
          );
        })}
      </ul>
      <div className="adm-add">
        <FilePicker
          className="btn btn--secondary btn--sm"
          id="add-document"
          accept={PDF_FILES}
          multiple
          onPick={add}
        >
          <Icon name="add" />
          <span>Add Document</span>
        </FilePicker>
        <span className="hint">PDF, up to 25 MB each.</span>
      </div>
    </EditorCard>
  );
}
