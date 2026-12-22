"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { describe, Field, FieldShell } from "@/components/forms/Field";
import { FormSummary } from "@/components/forms/FormMessages";
import { Icon } from "@/components/ui/Icon";
import { useToast } from "@/components/ui/Toast";
import { homeTypeLabels, statusLabels } from "@/content/projects";
import { useFormCheck } from "@/hooks/useFormCheck";
import { slugify } from "@/lib/slug";
import { isSlug, required, text, type Rule } from "@/lib/validation";
import type { HomeType, ProjectStatus } from "@/types";
import { AdminPicture } from "./AdminPicture";
import { useAdminProjects, type AdminProject } from "./AdminProjects";
import { documentField, DocumentsEditor } from "./DocumentsEditor";
import { EditorCard } from "./EditorCard";
import { FilePicker, IMAGE_FILES } from "./FilePicker";
import { GalleryEditor } from "./GalleryEditor";
import { PublishPanel } from "./PublishPanel";

/** Add a project, or edit the one passed in as `original`. */
export function ProjectEditor({ original }: { original?: AdminProject }) {
  const router = useRouter();
  const say = useToast();
  const { projects, save, remove } = useAdminProjects();
  const [slug, setSlug] = useState(original?.slug ?? "");
  const [slugEdited, setSlugEdited] = useState(original !== undefined);
  const [image, setImage] = useState(original?.image ?? "");
  const [documents, setDocuments] = useState(original?.documents ?? []);
  const [gallery, setGallery] = useState(original?.gallery ?? []);

  const rules: Rule[] = [
    required("name", "Enter the project name."),
    {
      field: "slug",
      message: "Use lowercase letters, numbers and hyphens, and a name no other project uses.",
      test: () =>
        isSlug(slug) && !projects.some((other) => other.slug === slug && other.slug !== original?.slug),
    },
    required("city", "Enter the city."),
    required("builder", "Enter the builder."),
    { field: "image", message: "Upload the hero image.", test: () => image !== "" },
    required("imageAlt", "Describe the hero image."),
    ...documents.map((document) =>
      required(documentField(document), "Name this document, for example Price Sheet."),
    ),
  ];
  const { errors, summary, check, clearFixed } = useFormCheck(rules);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = check(event.currentTarget);
    if (!data) {
      requestAnimationFrame(() =>
        document.getElementById("edit-summary")?.scrollIntoView({ block: "center" }),
      );
      return;
    }
    const project: AdminProject = {
      slug,
      liveSlug: original?.liveSlug,
      name: text(data, "name"),
      city: text(data, "city"),
      builder: text(data, "builder"),
      status: text(data, "status") as ProjectStatus,
      type: text(data, "type") as HomeType,
      price: text(data, "price"),
      image,
      imageAlt: text(data, "imageAlt"),
      overview: text(data, "overview"),
      documents,
      gallery,
      published: data.get("visibility") === "published",
      featured: data.has("featured"),
    };
    save(original?.slug ?? null, project);
    router.push("/admin/projects");
    say(
      `${original ? "Saved changes to" : "Added"} ${project.name} in this tab. This prototype does not store anything.`,
      3600,
    );
  }

  function deleteProject() {
    if (!original) return;
    remove(original.slug);
    router.push("/admin/projects");
    say(`Deleted ${original.name} in this tab. Nothing is stored.`, 3600);
  }

  const heading = original?.name ?? "New Project";

  return (
    <section className="wrap adm-edit" aria-labelledby="edit-h">
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/admin/projects">Projects</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{heading}</span>
      </nav>
      <div className="adm-edit-head">
        <span className="label">{original ? "Edit Project" : "Add Project"}</span>
        <h1 className="serif" id="edit-h">
          {heading}
        </h1>
      </div>
      <form noValidate onSubmit={submit} onInput={clearFixed}>
        <FormSummary id="edit-summary">{summary}</FormSummary>
        <div className="adm-grid">
          <div className="adm-main">
            <EditorCard id="c-basic" title="Project Details">
              <Field
                id="e-name"
                name="name"
                label="Project Name"
                autoComplete="off"
                required
                defaultValue={original?.name}
                onChange={(event) => {
                  if (!slugEdited) setSlug(slugify(event.target.value));
                }}
                error={errors.name}
              />
              <Field
                id="e-slug"
                name="slug"
                label="Page Address"
                autoComplete="off"
                spellCheck={false}
                required
                value={slug}
                onChange={(event) => {
                  setSlug(event.target.value);
                  setSlugEdited(true);
                }}
                error={errors.slug}
                hint={
                  <>
                    /projects/<b>{slug || "project-name"}</b>. Lowercase letters, numbers and hyphens.
                  </>
                }
              />
              <div className="form-row">
                <Field
                  id="e-city"
                  name="city"
                  label="City"
                  required
                  defaultValue={original?.city}
                  error={errors.city}
                />
                <Field
                  id="e-builder"
                  name="builder"
                  label="Builder"
                  required
                  defaultValue={original?.builder}
                  error={errors.builder}
                />
              </div>
              <div className="form-row">
                <Choice
                  id="e-status"
                  name="status"
                  label="Sales Status *"
                  options={statusLabels}
                  value={original?.status ?? "soon"}
                />
                <Choice
                  id="e-type"
                  name="type"
                  label="Home Type *"
                  options={homeTypeLabels}
                  value={original?.type ?? "town"}
                />
              </div>
              <Field
                id="e-price"
                name="price"
                label="Starting Price"
                placeholder="For example: From $000,000"
                defaultValue={original?.price}
                hint="Shown in the project facts. Leave empty to show To Be Announced."
              />
            </EditorCard>

            <EditorCard
              id="c-hero"
              title="Hero Image"
              intro="The large rendering at the top of the project page and on its tile."
            >
              <div className="adm-hero">
                <div className="adm-hero-pic">
                  {image ? <AdminPicture src={image} fill sizes="480px" /> : <span>No image yet</span>}
                </div>
                <div className="adm-hero-side">
                  <div className="field" data-invalid={errors.image && !image ? "" : undefined}>
                    <span className="field-label">{original ? "Image File" : "Image File *"}</span>
                    <FilePicker
                      className="upload"
                      accept={IMAGE_FILES}
                      onPick={([file]) => setImage(URL.createObjectURL(file))}
                    >
                      <Icon name="upload" />
                      <span>{original ? "Replace Image" : "Upload Image"}</span>
                    </FilePicker>
                    <span className="hint">JPG, PNG or WebP, at least 2400px wide.</span>
                    {errors.image && !image && <span className="msg">{errors.image}</span>}
                  </div>
                  <FieldShell
                    id="e-alt"
                    label="Image Description *"
                    error={errors.imageAlt}
                    hint="Describe what the image shows, for people using screen readers."
                  >
                    <textarea
                      id="e-alt"
                      name="imageAlt"
                      rows={3}
                      required
                      defaultValue={original?.imageAlt}
                      {...describe("e-alt", errors.imageAlt, true)}
                    />
                  </FieldShell>
                </div>
              </div>
            </EditorCard>

            <EditorCard
              id="c-ov"
              title="Overview"
              intro="The builder's description of the project. Empty shows sample copy."
            >
              <FieldShell id="e-overview" label="Overview Text" hint="Separate paragraphs with a blank line.">
                <textarea
                  id="e-overview"
                  name="overview"
                  rows={6}
                  placeholder="Describe the homes, the setting and who they suit."
                  defaultValue={original?.overview}
                  {...describe("e-overview", undefined, true)}
                />
              </FieldShell>
            </EditorCard>

            <DocumentsEditor documents={documents} errors={errors} onChange={setDocuments} />
            <GalleryEditor images={gallery} onChange={setGallery} />
          </div>
          <aside className="adm-side">
            <PublishPanel original={original} onDelete={deleteProject} />
          </aside>
        </div>
      </form>
    </section>
  );
}

interface ChoiceProps {
  id: string;
  name: string;
  label: string;
  options: Record<string, string>;
  value: string;
}

function Choice({ id, name, label, options, value }: ChoiceProps) {
  return (
    <FieldShell id={id} label={label}>
      <select id={id} name={name} defaultValue={value}>
        {Object.entries(options).map(([key, option]) => (
          <option key={key} value={key}>
            {option}
          </option>
        ))}
      </select>
    </FieldShell>
  );
}
