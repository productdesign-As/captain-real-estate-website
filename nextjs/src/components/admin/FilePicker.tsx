"use client";

import { useRef, type ButtonHTMLAttributes, type ReactNode } from "react";

interface FilePickerProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onClick"> {
  accept: string;
  multiple?: boolean;
  onPick: (files: File[]) => void;
  children: ReactNode;
}

export const IMAGE_FILES = "image/jpeg,image/png,image/webp";
export const PDF_FILES = "application/pdf";

/** A button that opens the computer's file window. Nothing is uploaded in the prototype. */
export function FilePicker({ accept, multiple, onPick, children, ...button }: FilePickerProps) {
  const input = useRef<HTMLInputElement>(null);
  return (
    <>
      <button type="button" onClick={() => input.current?.click()} {...button}>
        {children}
      </button>
      <input
        ref={input}
        type="file"
        accept={accept}
        multiple={multiple}
        hidden
        onChange={(event) => {
          const files = Array.from(event.target.files ?? []);
          event.target.value = "";
          if (files.length) onPick(files);
        }}
      />
    </>
  );
}
