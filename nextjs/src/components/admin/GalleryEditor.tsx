"use client";

import { Icon } from "@/components/ui/Icon";
import { AdminPicture } from "./AdminPicture";
import { newId, type AdminImage } from "./AdminProjects";
import { EditorCard } from "./EditorCard";
import { FilePicker, IMAGE_FILES } from "./FilePicker";
import { moveItem } from "./move-item";

const MAX_IMAGES = 6;

interface GalleryEditorProps {
  images: AdminImage[];
  onChange: (images: AdminImage[]) => void;
}

export function GalleryEditor({ images, onChange }: GalleryEditorProps) {
  function add(files: File[]) {
    const added = files
      .slice(0, MAX_IMAGES - images.length)
      .map((file) => ({ id: newId(), src: URL.createObjectURL(file) }));
    onChange([...images, ...added]);
  }

  return (
    <EditorCard
      id="c-gal"
      title="Gallery"
      intro="Up to six images, shown in this order. The first one appears largest."
    >
      <ul className="adm-gal">
        {images.map((image, index) => (
          <li className="adm-gal-item" key={image.id}>
            <AdminPicture src={image.src} fill sizes="320px" />
            {index === 0 && <span className="adm-gal-first">First</span>}
            <div className="adm-gal-tools">
              <button
                className="icon-btn"
                type="button"
                aria-label={`Move image ${index + 1} earlier`}
                disabled={index === 0}
                onClick={() => onChange(moveItem(images, index, index - 1))}
              >
                <Icon name="arrow_upward" />
              </button>
              <button
                className="icon-btn"
                type="button"
                aria-label={`Remove image ${index + 1}`}
                onClick={() => onChange(images.filter((item) => item !== image))}
              >
                <Icon name="delete" />
              </button>
            </div>
          </li>
        ))}
        {images.length < MAX_IMAGES && (
          <li>
            <FilePicker className="upload upload--tile" accept={IMAGE_FILES} multiple onPick={add}>
              <Icon name="upload" />
              <span>Add Images</span>
            </FilePicker>
          </li>
        )}
      </ul>
    </EditorCard>
  );
}
