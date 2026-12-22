"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps, MouseEvent } from "react";
import { scrollToSection } from "@/lib/scroll-to";

interface SectionLinkProps extends Omit<ComponentProps<typeof Link>, "href"> {
  /** The id of a homepage section, or "top" for the start of the homepage. */
  section: string;
}

/**
 * A link to a section of the homepage. On the homepage it scrolls in place and leaves the address alone, so a refresh
 * starts at the top. From any other page it opens the homepage at that section.
 */
export function SectionLink({ section, onClick, ...props }: SectionLinkProps) {
  const onHome = usePathname() === "/";

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    const plain = !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && event.button === 0;
    if (!onHome || !plain || event.defaultPrevented) return;
    event.preventDefault();
    scrollToSection(section);
  }

  return <Link href={section === "top" ? "/" : `/#${section}`} onClick={handleClick} {...props} />;
}
