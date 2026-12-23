"use client";

import { useEffect, useState } from "react";
import { FileText, Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";
import { NAV, RESUME } from "@/data/site";

const iconButton =
  "grid size-11 place-items-center rounded-xl border border-border bg-surface/60 transition-colors hover:border-primary";

export default function Navbar() {
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    const update = () => {
      setScrolled(scrollY > 16);
      const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
      const passed = NAV.filter(([id]) => {
        const el = document.getElementById(id);
        return el && el.getBoundingClientRect().top <= 160;
      });
      setActive(atEnd && scrollY > 0 ? "contact" : (passed.at(-1)?.[0] ?? ""));
    };
    update();
    addEventListener("scroll", update, { passive: true });
    return () => removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const wide = matchMedia("(min-width: 1024px)");
    const onWide = () => setOpen(false);
    addEventListener("keydown", close);
    wide.addEventListener("change", onWide);
    return () => {
      removeEventListener("keydown", close);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  const tone = (id: string) =>
    active === id ? "bg-primary/10 text-primary" : "text-muted hover:bg-raised hover:text-foreground";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || open ? "border-border bg-background/90 backdrop-blur-xl" : "border-transparent"
      }`}
    >
      <div className="shell flex h-16 items-center justify-between gap-4">
        <a href="#top" className="font-mono text-base font-bold sm:text-lg" onClick={() => setOpen(false)}>
          <span className="text-gradient">Explore with AK</span>
        </a>

        <div className="flex items-center gap-2">
          <nav aria-label="Sections" className="hidden items-center lg:flex">
            {NAV.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={active === id ? "true" : undefined}
                className={`rounded-lg px-2.5 py-2 text-sm transition-colors xl:px-3 ${tone(id)}`}
              >
                {label}
              </a>
            ))}
          </nav>
          <a
            href={RESUME}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-11 items-center gap-2 rounded-xl border border-primary/40 bg-primary/10 px-4 text-sm font-semibold transition-colors hover:border-primary sm:flex"
          >
            <FileText size={16} /> Resume
          </a>
          <button
            type="button"
            className={iconButton}
            aria-label="Switch between light and dark theme"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
          >
            <Sun size={18} className="hidden text-warning dark:block" />
            <Moon size={18} className="text-secondary dark:hidden" />
          </button>
          <button
            type="button"
            className={`${iconButton} lg:hidden`}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

        {open && (
          <nav
            id="menu"
            aria-label="Sections"
            className="max-h-[calc(100svh-4rem)] overflow-y-auto border-t border-border lg:hidden"
          >
            <div className="shell grid grid-cols-2 gap-2 py-4 sm:grid-cols-4">
              {NAV.map(([id, label]) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  className={`rounded-xl border border-border px-4 py-3 ${tone(id)}`}
                >
                  {label}
                </a>
              ))}
              <a
                href={RESUME}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary col-span-2 sm:hidden"
              >
                <FileText size={18} /> Resume
              </a>
            </div>
          </nav>
        )}
    </header>
  );
}
