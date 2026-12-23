const lines = [
  ["whoami", "Systems software engineer, Bangalore"],
  ["cat now.txt", "Linux kernel and SONiC for QFX-5K switches"],
  ["cat studied.txt", "M.Tech in AI and ML, BITS Pilani"],
  ["ls interests/", "hw-sw-codesign  rtos  3d-vision"],
];

export default function Terminal() {
  return (
    <div className="card flex h-full flex-col overflow-hidden font-mono text-[13px] leading-relaxed sm:text-sm">
      <div className="flex items-center gap-2 border-b border-border bg-raised px-4 py-3">
        <span className="size-3 rounded-full bg-red-400" />
        <span className="size-3 rounded-full bg-amber-400" />
        <span className="size-3 rounded-full bg-emerald-400" />
        <span className="ml-2 text-xs text-muted">ak@portfolio: ~</span>
      </div>
      <div className="flex-1 space-y-3 p-4 sm:p-5">
        {lines.map(([cmd, out]) => (
          <div key={cmd}>
            <p>
              <span className="text-primary">$</span> {cmd}
            </p>
            <p className="text-muted">{out}</p>
          </div>
        ))}
        <p>
          <span className="text-primary">$</span>{" "}
          <span className="cursor inline-block h-4 w-2 translate-y-0.5 bg-primary" />
        </p>
      </div>
    </div>
  );
}
