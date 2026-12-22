"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { logOutBroker, type Broker } from "@/lib/broker";

/**
 * Header account button for a logged-in broker. Desktop: a small menu under the button. Phone and tablet: the same lines
 * sit in the main menu (CSS). Escape, a click outside or choosing an item closes it.
 */
export function AccountMenu({ broker }: { broker: Broker }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const firstItem = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) return;
    firstItem.current?.focus();
    const onClick = (event: MouseEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function logOut() {
    logOutBroker();
    // The Broker Portal link takes this button's place; keep the keyboard there.
    requestAnimationFrame(() => document.getElementById("portal-link")?.focus());
  }

  return (
    <div className={open ? "acct is-open" : "acct"} ref={root}>
      <button
        ref={button}
        className="acct-btn"
        type="button"
        aria-expanded={open}
        aria-controls="acct-menu"
        aria-label={`Account menu, ${broker.name}`}
        title={broker.name}
        onClick={() => setOpen(!open)}
      >
        <Icon name="person" size={16} className="ico" />
        <span className="acct-label">{broker.name}</span>
        <Icon name="keyboard_arrow_down" size={16} className="ico" />
      </button>
      <div className="acct-menu" id="acct-menu">
        <p className="acct-who">
          <span className="label">Logged In As</span>
          <span className="acct-name">{broker.name}</span>
          <span className="acct-email" title={broker.email}>
            {broker.email}
          </span>
        </p>
        <Link
          ref={firstItem}
          className="acct-item"
          href="/broker-portal/dashboard"
          aria-current={pathname === "/broker-portal/dashboard" ? "page" : undefined}
          onClick={() => setOpen(false)}
        >
          <Icon name="grid_view" size={16} className="ico" />
          <span>Your Projects</span>
        </Link>
        <button className="acct-item" type="button" onClick={logOut}>
          <Icon name="logout" size={16} className="ico" />
          <span>Log Out</span>
        </button>
      </div>
    </div>
  );
}
