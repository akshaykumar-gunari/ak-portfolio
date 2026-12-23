/** The hero illustration: a 1U switch whose three patched ports feed the three fields below it. */
const COLS = 18;
const X0 = 214;
const STEP = 46;
const patched: Record<number, string> = { 2: "kernel", 8: "firmware", 14: "vision" };
const ends = [22, 442, 862];

export default function Switch() {
  const cols = Array.from({ length: COLS }, (_, i) => i);
  return (
    <svg className="switch" viewBox="0 0 1240 300" aria-hidden="true">
      <defs>
        <linearGradient id="face" x2="0" y2="1">
          <stop offset="0" stopColor="#34383d" />
          <stop offset=".08" stopColor="#23262a" />
          <stop offset="1" stopColor="#17191c" />
        </linearGradient>
      </defs>
      <path d="M0 134h1240v12H0z" fill="#000" opacity=".22" />
      <rect width="1240" height="136" rx="4" fill="url(#face)" />
      {[0, 1206].map((x) => (
        <g key={x}>
          <rect x={x} width="34" height="136" rx="4" fill="#2b2f33" />
          {[26, 110].map((y) => (
            <g key={y}>
              <circle cx={x + 17} cy={y} r="8" fill="#0d0e10" />
              <circle cx={x + 17} cy={y} r="5.5" fill="#8d949b" />
              <path d={`M${x + 13} ${y}h8M${x + 17} ${y - 4}v8`} stroke="#33373b" strokeWidth="1.6" />
            </g>
          ))}
        </g>
      ))}
      <text x="54" y="62" className="silk">_AK_</text>
      {[0, 1, 2, 3].map((i) => (
        <circle key={i} cx={60 + i * 18} cy="92" r="4" className="led" style={{ animationDelay: `${i * -0.7}s` }} />
      ))}
      {cols.map((i) =>
        [0, 1].map((row) => {
          const x = X0 + i * STEP + Math.floor(i / 6) * 14;
          const y = row ? 78 : 26;
          return (
            <g key={`${i}-${row}`}>
              <rect x={x} y={y} width="38" height="32" rx="2" fill="#8b9299" />
              <rect x={x + 3} y={y + 3} width="32" height="26" fill="#0a0b0c" />
              <path d={`M${x + 8} ${y + 24}h22`} stroke="#c79a3a" strokeWidth="3" strokeDasharray="2 2" />
              <circle
                cx={x + 19}
                cy={row ? 119 : 16}
                r="3"
                className={(i * 7 + row * 3) % 5 === 0 ? "led off" : "led"}
                style={{ animationDelay: `${-((i * 37 + row * 53) % 29) / 10}s` }}
              />
            </g>
          );
        }),
      )}
      <g fill="#0a0b0c">
        {cols.slice(0, 6).map((i) => (
          <rect key={i} x={1096 + i * 16} y="28" width="7" height="80" rx="3.5" />
        ))}
      </g>
      {Object.entries(patched).map(([col, field], n) => {
        const i = Number(col);
        const x = X0 + i * STEP + Math.floor(i / 6) * 14 + 19;
        const d = `M${x} 118C${x} 236 ${ends[n]} 168 ${ends[n]} 272`;
        return (
          <g key={field}>
            <path d={d} fill="none" stroke="#000" strokeOpacity=".16" strokeWidth="11" transform="translate(6 6)" />
            <path d={d} fill="none" stroke={`var(--${field})`} strokeWidth="11" />
            <path d={d} fill="none" stroke="#fff" strokeOpacity=".4" strokeWidth="2.5" transform="translate(-2.5 0)" />
            <rect x={x - 14} y="80" width="28" height="40" rx="3" fill="#dfe3e6" />
            <rect x={x - 14} y="80" width="9" height="40" rx="3" fill="#fff" />
            <rect x={x - 7} y="118" width="14" height="14" rx="2" fill="#3b4045" />
            <rect x={ends[n] - 9} y="262" width="18" height="16" rx="2" fill="#3b4045" />
            <rect x={ends[n] - 14} y="276" width="28" height="24" rx="3" fill="#cdd2d6" />
            <rect x={ends[n] - 14} y="276" width="9" height="24" rx="3" fill="#fff" />
          </g>
        );
      })}
    </svg>
  );
}
