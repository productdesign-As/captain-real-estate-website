"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { MetalOutline } from "@/components/motion/MetalOutline";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { SectionLink } from "@/components/ui/SectionLink";
import { homeSections } from "@/config/site";
import { useBroker } from "@/lib/broker";
import { onScrollFrame } from "@/lib/scroll-frame";
import { AccountMenu } from "./AccountMenu";

/** The homepage section crossing a line 35% down the screen. */
function findCurrentSection() {
  const line = window.innerHeight * 0.35;
  const current = homeSections.findLast(({ id }) => {
    const box = document.getElementById(id)?.getBoundingClientRect();
    return box && box.top <= line && box.bottom > line;
  });
  return current?.id ?? null;
}

export function SiteHeader() {
  const pathname = usePathname();
  const broker = useBroker();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [section, setSection] = useState<string | null>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const onHome = pathname === "/";

  useEffect(
    () =>
      onScrollFrame(() => {
        setScrolled(window.scrollY > 8);
        setSection(onHome ? findCurrentSection() : null);
      }),
    [onHome],
  );

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open]);

  const closeAfterLink = (event: MouseEvent) => {
    if ((event.target as HTMLElement).closest("a")) setOpen(false);
  };

  return (
    <header className={scrolled ? "hdr scrolled" : "hdr"}>
      <div className="wrap">
        <SectionLink section="top" className="logo" aria-label="Captain Real Estate, back to top">
          <Logo />
        </SectionLink>
        <button
          ref={menuButton}
          className="menu-btn"
          type="button"
          aria-expanded={open}
          aria-controls="nav"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav className={open ? "nav is-open" : "nav"} id="nav" aria-label="Primary" onClick={closeAfterLink}>
          {homeSections.map(({ id, label }) =>
            id === "about" && pathname === "/team" ? (
              <Link key={id} className="nav-link" href="/team" aria-current="page">
                {label}
              </Link>
            ) : (
              <SectionLink
                key={id}
                section={id}
                className="nav-link"
                aria-current={onHome && section === id ? "true" : undefined}
              >
                {label}
              </SectionLink>
            ),
          )}
          {broker ? (
            <AccountMenu broker={broker} />
          ) : (
            <Link
              className="portal"
              id="portal-link"
              href="/broker-portal"
              aria-current={pathname === "/broker-portal" ? "page" : undefined}
            >
              <Icon name="lock" size={16} className="ico" />
              <span>Broker Portal</span>
            </Link>
          )}
          <SectionLink section="contact" className="metal-btn metal-btn--sm hdr-cta">
            <MetalOutline />
            <span className="mb-label">Work With Captain</span>
          </SectionLink>
        </nav>
      </div>
    </header>
  );
}
