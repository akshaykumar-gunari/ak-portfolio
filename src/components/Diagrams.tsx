/** Two hosts exchanging memory over a Non-Transparent Bridge, with DMA doing the copy. */
export function BridgeDiagram() {
  return (
    <svg className="bridge" viewBox="0 0 640 300" role="img" aria-label="Host A's DMA engine copies a buffer through the Non-Transparent Bridge into host B's memory">
      {[
        { x: 0, name: "Host A" },
        { x: 430, name: "Host B" },
      ].map((h) => (
        <g key={h.name}>
          <rect x={h.x} width="210" height="300" rx="6" className="host" />
          <text x={h.x + 20} y="36" className="t1">{h.name}</text>
          <text x={h.x + 20} y="76" className="t2">Memory</text>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <rect
              key={i}
              x={h.x + 20 + (i % 4) * 44}
              y={88 + Math.floor(i / 4) * 38}
              width="38"
              height="32"
              rx="2"
              className={i > 3 ? "cell full" : "cell"}
            />
          ))}
        </g>
      ))}
      <rect x="20" y="206" width="170" height="60" rx="4" className="engine" />
      <text x="105" y="242" textAnchor="middle" className="t3">DMA engine</text>
      <path d="M190 236H450V166" className="lane" />
      {[0, 1, 2].map((i) => (
        <rect key={i} x="-8" y="-8" width="16" height="16" rx="2" className="packet" style={{ animationDelay: `${i * -1}s` }} />
      ))}
      <rect x="250" y="196" width="140" height="80" rx="4" className="ntb" />
      <text x="320" y="232" textAnchor="middle" className="t3">NTB</text>
      <text x="320" y="254" textAnchor="middle" className="t4">address window</text>
    </svg>
  );
}

const r = (n: number) => Math.round(n * 10) / 10;
/** Evenly spread points, so the server and browser always draw the same picture. */
const spread = Array.from({ length: 150 }, (_, i) => {
  const t = (i + 0.5) / 150;
  return { t, a: i * 2.39996 };
});

/** A point cloud on the left, the same points grouped into sphere, cylinder and cone on the right. */
export function PointCloud() {
  const parts = spread.flatMap(({ t, a }) => [
    { k: "p1", x: Math.sqrt(1 - (1 - 2 * t) ** 2) * Math.cos(a) * 40, y: (1 - 2 * t) * 40 - 78 },
    { k: "p2", x: Math.cos(a) * 24, y: t * 84 - 38 + Math.sin(a) * 6 },
    { k: "p3", x: Math.cos(a) * (12 + t * 52), y: t * 62 + 46 + Math.sin(a) * 9 * t },
  ]);
  const gap: Record<string, number> = { p1: -14, p2: 0, p3: 14 };
  return (
    <svg className="cloud" viewBox="0 0 560 300" role="img" aria-label="A 3D point cloud decomposed into a sphere, a cylinder and a cone">
      {parts.map((p, i) => (
        <circle key={`a${i}`} cx={r(140 + p.x)} cy={r(150 + p.y)} r="1.9" className="p0" />
      ))}
      <path d="M244 150h64m-12-11 13 11-13 11" className="arrow" />
      {parts.map((p, i) => (
        <circle key={`b${i}`} cx={r(420 + p.x)} cy={r(150 + p.y + gap[p.k])} r="1.9" className={p.k} />
      ))}
    </svg>
  );
}
