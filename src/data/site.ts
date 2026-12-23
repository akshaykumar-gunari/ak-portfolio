export const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const RESUME = `${BASE}/resume.pdf`;

export const EMAIL = "akshaygunari@gmail.com";
export const PHONE = { label: "+91 74116 80079", href: "tel:+917411680079" };
export const BLOG = "https://akshaykumar-gunari.github.io/explore-with-ak/";
export const LINKS = {
  github: "https://github.com/akshaykumar-gunari",
  linkedin: "https://www.linkedin.com/in/akshaykumar-gunari-59b132167/",
  x: "https://twitter.com/AkshaykumarGun2",
  scholar: "https://scholar.google.com/citations?user=YK46t9IAAAAJ",
};

export type Field = "kernel" | "firmware" | "vision";

export const NAV = [
  ["about", "About"],
  ["skills", "Skills"],
  ["experience", "Experience"],
  ["projects", "Projects"],
  ["publications", "Research"],
  ["milestones", "Milestones"],
  ["blog", "Blog"],
  ["contact", "Contact"],
] as const;
