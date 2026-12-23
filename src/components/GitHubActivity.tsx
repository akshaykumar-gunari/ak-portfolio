"use client";

import { useEffect, useRef } from "react";
import { GitHubCalendar } from "react-github-calendar";
import Reveal from "./ui/Reveal";

const scale = ["var(--g0)", "var(--g1)", "var(--g2)", "var(--g3)", "var(--g4)"];

export default function GitHubActivity() {
  const box = useRef<HTMLDivElement>(null);

  // On narrow screens the year scrolls sideways; start at the most recent months.
  useEffect(() => {
    if (!box.current) return;
    const loaded = new MutationObserver(() => {
      for (const el of box.current?.querySelectorAll("*") ?? []) {
        if (el.scrollWidth > el.clientWidth && getComputedStyle(el).overflowX === "auto") {
          el.scrollLeft = el.scrollWidth;
        }
      }
    });
    loaded.observe(box.current, { childList: true, subtree: true });
    return () => loaded.disconnect();
  }, []);

  return (
    <section aria-labelledby="gh" className="shell pb-14 sm:pb-20">
      <Reveal className="card p-5 sm:p-7">
        <h3 id="gh" className="mb-5 text-xl font-bold">GitHub, past year</h3>
        <div ref={box}>
        <GitHubCalendar
          username="akshaykumar-gunari"
          theme={{ light: scale, dark: scale }}
          fontSize={14}
          blockSize={15}
          blockMargin={4}
          style={{ marginInline: "auto" }}
          errorMessage="GitHub activity could not be loaded right now."
        />
        </div>
      </Reveal>
    </section>
  );
}
