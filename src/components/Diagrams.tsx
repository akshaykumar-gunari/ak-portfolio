import type { Visual } from "@/data/content";

const r = (n: number) => Math.round(n * 10) / 10;

/** Host A's DMA engine writes through the bridge into host B's memory. */
function Bridge() {
  return (
    <svg className="art" viewBox="0 0 480 210" role="img" aria-label="A DMA engine in host A copying data through a Non-Transparent Bridge into the memory of host B">
      {[
        [24, "Host A"],
        [312, "Host B"],
      ].map(([x, name]) => (
        <g key={name}>
          <rect x={x} y="16" width="144" height="178" rx="10" className="box" />
          <text x={+x + 14} y="40">{name}</text>
          {Array.from({ length: 8 }, (_, i) => (
            <rect key={i} x={+x + 14 + (i % 4) * 30} y={52 + Math.floor(i / 4) * 26} width="26" height="20" rx="3" className={i > 3 ? "c" : "cell"} />
          ))}
        </g>
      ))}
      <path d="M154 156H352V104" className="line" />
      {[0, 1, 2].map((i) => (
        <circle key={i} r="6" className="packet w" style={{ animationDelay: `${-i}s` }} />
      ))}
      <rect x="38" y="134" width="116" height="44" rx="8" className="cell" />
      <text x="96" y="160" textAnchor="middle">DMA engine</text>
      <rect x="205" y="134" width="70" height="44" rx="8" fill="#6d28d9" />
      <text x="240" y="161" textAnchor="middle" style={{ fill: "#fff" }}>NTB</text>
    </svg>
  );
}

function Layers() {
  const rows: [string, string][] = [
    ["Sensor applications", "cell"],
    ["Zephyr RTOS", "accent"],
    ["Device tree + memory map", "cell"],
    ["ARM Cortex-M4", "cell"],
  ];
  return (
    <svg className="art" viewBox="0 0 480 210" role="img" aria-label="Software stack: sensor applications on Zephyr RTOS, on a device tree and memory map, on an ARM Cortex-M4">
      {rows.map(([label, kind], i) => (
        <g key={label}>
          <rect x="100" y={17 + i * 45} width="280" height="38" rx="8" className={kind === "cell" ? "cell" : ""} fill="#0e7490" />
          <text x="240" y={41 + i * 45} textAnchor="middle" style={kind === "cell" ? undefined : { fill: "#fff" }}>{label}</text>
        </g>
      ))}
    </svg>
  );
}

function Sensor() {
  return (
    <svg className="art" viewBox="0 0 480 210" role="img" aria-label="A sensor on a laptop detecting a person in front of it">
      <path d="M78 58h104a8 8 0 0 1 8 8v76H70V66a8 8 0 0 1 8-8z" className="box" />
      <path d="M50 142h160l10 14H40z" className="cell" />
      <circle cx="130" cy="70" r="4" className="c" />
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M${220 + i * 28} ${84 - i * 9}q${14 + i * 4} ${22 + i * 9} 0 ${44 + i * 18}`} className="wave" style={{ animationDelay: `${i * 0.3}s` }} />
      ))}
      <circle cx="384" cy="70" r="24" className="v" />
      <path d="M338 170c0-38 18-62 46-62s46 24 46 62z" className="v" />
    </svg>
  );
}

const spread = Array.from({ length: 110 }, (_, i) => ({ t: (i + 0.5) / 110, a: i * 2.39996 }));
const points = spread.flatMap(({ t, a }) => [
  { k: "w", gap: -10, x: Math.sqrt(1 - (1 - 2 * t) ** 2) * Math.cos(a) * 28, y: (1 - 2 * t) * 28 - 54 },
  { k: "c", gap: 0, x: Math.cos(a) * 17, y: t * 58 - 26 + Math.sin(a) * 4 },
  { k: "v", gap: 10, x: Math.cos(a) * (9 + t * 38), y: t * 42 + 32 + Math.sin(a) * 6 * t },
]);

function Cloud() {
  return (
    <svg className="art" viewBox="0 0 480 210" role="img" aria-label="A 3D point cloud separated into a sphere, a cylinder and a cone">
      {points.map((p, i) => (
        <circle key={i} cx={r(120 + p.x)} cy={r(105 + p.y)} r="1.6" className="m" />
      ))}
      <path d="M212 105h52m-10-9 10 9-10 9" className="line" />
      {points.map((p, i) => (
        <circle key={i} cx={r(356 + p.x)} cy={r(105 + p.y + p.gap)} r="1.7" className={p.k} />
      ))}
    </svg>
  );
}

/** New points arrive and join the nearest cluster. */
function Pipeline() {
  const groups = [
    { x: 210, y: 70, k: "c" },
    { x: 330, y: 58, k: "v" },
    { x: 280, y: 148, k: "w" },
    { x: 410, y: 138, k: "c" },
  ];
  return (
    <svg className="art" viewBox="0 0 480 210" role="img" aria-label="Incoming data points being sorted into growing clusters">
      {spread.slice(0, 26).map(({ t, a }, i) => (
        <circle key={i} cx={r(66 + Math.sqrt(t * 4) * 20 * Math.cos(a))} cy={r(105 + Math.sqrt(t * 4) * 34 * Math.sin(a))} r="3" className="m" />
      ))}
      <path d="M112 105h42m-10-9 10 9-10 9" className="line" />
      {groups.map((g) => (
        <g key={`${g.x}`}>
          <circle cx={g.x} cy={g.y} r="42" fill="none" stroke="var(--color-border)" strokeWidth="2" strokeDasharray="5 5" />
          {spread.slice(0, 24).map(({ t, a }, i) => (
            <circle key={i} cx={r(g.x + Math.sqrt(t * 4.4) * 32 * Math.cos(a))} cy={r(g.y + Math.sqrt(t * 4.4) * 32 * Math.sin(a))} r="3" className={g.k} />
          ))}
        </g>
      ))}
    </svg>
  );
}

const art: Record<Visual, () => React.ReactNode> = {
  bridge: Bridge,
  layers: Layers,
  sensor: Sensor,
  cloud: Cloud,
  pipeline: Pipeline,
};

export default function Diagram({ name }: { name: Visual }) {
  const Art = art[name];
  return <Art />;
}
