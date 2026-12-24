"use client";

import { useEffect, useId, useRef, useState } from "react";
import { CaretDownIcon } from "@phosphor-icons/react/ssr";

export function MobileNavigation({ links }: { links: { label: string; href: string }[] }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const menu = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  function closeMenu() {
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;

    function dismissOnOutsideTap(event: PointerEvent) {
      if (event.target instanceof Node && !menu.current?.contains(event.target)) closeMenu();
    }

    document.addEventListener("pointerdown", dismissOnOutsideTap);
    return () => document.removeEventListener("pointerdown", dismissOnOutsideTap);
  }, [open]);

  return (
    <div
      className="mobile-navigation"
      ref={menu}
      data-open={open ? "" : undefined}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) closeMenu();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.preventDefault();
          closeMenu();
          toggle.current?.focus();
        }
      }}
    >
      <button
        type="button"
        className="mobile-navigation-toggle"
        ref={toggle}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((wasOpen) => !wasOpen)}
      >
        Menu <CaretDownIcon aria-hidden="true" className="interface-icon menu-caret" />
      </button>
      <nav id={panelId} aria-label="Mobile navigation" inert={!open}>
        {links.map(({ label, href }) => (
          <a key={href} href={href} onClick={closeMenu}>{label}</a>
        ))}
        <a href="#inquiry" onClick={closeMenu}>Discuss your event</a>
      </nav>
    </div>
  );
}
