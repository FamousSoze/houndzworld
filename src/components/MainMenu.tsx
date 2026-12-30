"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { SECTIONS } from "@/lib/sections";
import { Icon } from "./Icons";

export default function MainMenu() {
  const pathname = usePathname();
  const listRef = useRef<HTMLUListElement>(null);

  const isCurrent = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  // On phones, keep the selected item in view (centred) in the bottom strip.
  useEffect(() => {
    const el = listRef.current?.querySelector<HTMLElement>('[aria-current="page"]');
    el?.scrollIntoView({ inline: "center", block: "nearest" });
  }, [pathname]);

  // Arrow keys move along the menu while it has focus (roving focus).
  const onKeyDown = (e: React.KeyboardEvent<HTMLUListElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft" && e.key !== "Home" && e.key !== "End") return;
    const links = Array.from(listRef.current?.querySelectorAll<HTMLAnchorElement>("a") ?? []);
    const i = links.findIndex((a) => a === document.activeElement);
    if (i < 0) return;
    e.preventDefault();
    let n = i;
    if (e.key === "ArrowRight") n = (i + 1) % links.length;
    if (e.key === "ArrowLeft") n = (i - 1 + links.length) % links.length;
    if (e.key === "Home") n = 0;
    if (e.key === "End") n = links.length - 1;
    links[n].focus();
  };

  return (
    <nav aria-label="Main menu" className="menu-wrap">
      <div className="wrap">
        <ul className="menu" ref={listRef} onKeyDown={onKeyDown}>
          {SECTIONS.map((s) => (
            <li key={s.slug || "home"}>
              <Link
                href={s.href}
                className="menu-link"
                aria-current={isCurrent(s.href) ? "page" : undefined}
              >
                <Icon name={s.icon} />
                <span>{s.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
