export const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const EMAIL = "akshaygunari@gmail.com";
export const LINKS = {
  github: "https://github.com/akshaykumar-gunari",
  linkedin: "https://www.linkedin.com/in/akshaykumar-gunari-59b132167/",
  x: "https://twitter.com/AkshaykumarGun2",
  scholar: "https://scholar.google.com/citations?user=YK46t9IAAAAJ",
};

/** Every project and milestone is tagged with one of these; each has a fibre colour. */
export type Field = "kernel" | "firmware" | "vision";
export const FIELD_NAMES: Record<Field, string> = {
  kernel: "Kernel and platform",
  firmware: "Firmware and RTOS",
  vision: "Vision research",
};

export const NAV = [
  ["work", "Work"],
  ["projects", "Projects"],
  ["research", "Research"],
  ["skills", "Skills"],
  ["writing", "Writing"],
  ["timeline", "Timeline"],
  ["contact", "Contact"],
] as const;
