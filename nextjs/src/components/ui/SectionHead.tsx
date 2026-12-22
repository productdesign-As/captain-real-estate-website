import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";

interface SectionHeadProps {
  id: string;
  label: string;
  title: string;
  /** Paragraphs in the right-hand column. */
  children: ReactNode;
}

/** Homepage section heading: label and headline on the left, introduction on the right. */
export function SectionHead({ id, label, title, children }: SectionHeadProps) {
  return (
    <div className="sec-head sec-head--split">
      <div className="sec-head-title">
        <Reveal as="span" className="label">
          {label}
        </Reveal>
        <Reveal as="h2" className="serif" id={id}>
          {title}
        </Reveal>
      </div>
      <div className="sec-head-copy">{children}</div>
    </div>
  );
}
