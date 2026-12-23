"use client";

import { useState } from "react";
import { EMAIL } from "@/data/site";

export default function CopyEmail() {
  const [label, setLabel] = useState("Copy address");

  async function copy() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setLabel("Copied");
    } catch {
      setLabel("Copy failed");
    }
    setTimeout(() => setLabel("Copy address"), 2000);
  }

  return (
    <button type="button" className="btn ghost" onClick={copy} aria-live="polite">
      {label}
    </button>
  );
}
