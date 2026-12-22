import type { ReactNode } from "react";

interface EditorCardProps {
  id: string;
  title: string;
  intro?: string;
  children: ReactNode;
}

export function EditorCard({ id, title, intro, children }: EditorCardProps) {
  return (
    <section className="panel adm-card" aria-labelledby={id}>
      <div className="adm-card-head">
        <h2 className="serif" id={id}>
          {title}
        </h2>
        {intro && <p>{intro}</p>}
      </div>
      {children}
    </section>
  );
}
