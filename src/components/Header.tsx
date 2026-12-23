"use client";

import { useEffect, useState } from "react";
import { NAV } from "@/data/site";

export default function Header() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id);
          else setActive((a) => (a === e.target.id ? "" : a));
        }
      },
      { rootMargin: "-35% 0px -64% 0px" },
    );
    for (const [id] of NAV) {
      const el = document.getElementById(id);
      if (el) seen.observe(el);
    }
    return () => seen.disconnect();
  }, []);

  function toggleTheme() {
    const root = document.documentElement;
    const dark = root.dataset.theme
      ? root.dataset.theme === "dark"
      : matchMedia("(prefers-color-scheme: dark)").matches;
    const next = dark ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  }

  return (
    <header className="top">
      <a className="mark" href="#top" aria-label="Akshaykumar Gunari, back to top">
        _AK_
      </a>
      <nav aria-label="Sections">
        {NAV.map(([id, label]) => (
          <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined}>
            <i aria-hidden="true" />
            {label}
          </a>
        ))}
      </nav>
      <button type="button" onClick={toggleTheme} aria-label="Switch between light and dark theme">
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" />
        </svg>
      </button>
    </header>
  );
}
