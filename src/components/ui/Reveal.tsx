/** Fades content up as it scrolls into view. CSS only, so nothing stays hidden if scripts fail. */
export default function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`reveal ${className}`}>{children}</div>;
}
