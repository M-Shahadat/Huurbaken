/**
 * Canal-house illustrations, rendered as static SVG at build time (no JS).
 * Every facade is built from simple shapes on the same blocky grid as the logo.
 */

type Gable = "step" | "neck" | "bell" | "spout" | "cornice";

export type HouseSpec = {
  w: number;
  h: number;
  gable: Gable;
  tone?: number; // 0..4 facade shade
  lit?: number[]; // window indices with warm light
  blink?: number[]; // window indices that switch on and off
  signal?: boolean; // gable window in bakenlicht (the "beacon")
  shop?: boolean; // shopfront on the ground floor
  scaffold?: boolean; // needs work
  floors?: number;
};

const TONES = ["#13263b", "#172e47", "#102033", "#1b3551", "#152a41"];
const WIN_DIM = "#0b1826";
const WIN_LIT = "#ffc08f";
const SIGNAL = "#ff8a3d";

function rng(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

function gablePath(g: Gable, x: number, top: number, w: number, gh: number, base: number) {
  const y0 = top + gh; // where the straight facade ends
  const cx = x + w / 2;
  const r = (n: number) => Math.round(n * 10) / 10;
  switch (g) {
    case "step": {
      const n = 3;
      const tw = w * 0.34;
      const inset = (w - tw) / 2 / n;
      const rise = gh / n;
      let d = `M${r(x)} ${base}V${r(y0)}`;
      for (let i = 0; i < n; i++) d += `H${r(x + inset * (i + 1))}V${r(y0 - rise * (i + 1))}`;
      d += `H${r(x + w - inset * n)}`;
      for (let i = n - 1; i >= 0; i--) d += `V${r(y0 - rise * i)}H${r(x + w - inset * i)}`;
      return d + `V${base}Z`;
    }
    case "neck": {
      const nw = w * 0.46;
      const nx = cx - nw / 2;
      const sh = y0 - gh * 0.42;
      return `M${r(x)} ${base}V${r(y0)}Q${r(nx)} ${r(y0)} ${r(nx)} ${r(sh)}V${r(top + gh * 0.2)}L${r(cx)} ${r(top)}L${r(nx + nw)} ${r(top + gh * 0.2)}V${r(sh)}Q${r(nx + nw)} ${r(y0)} ${r(x + w)} ${r(y0)}V${base}Z`;
    }
    case "bell": {
      const i = w * 0.06;
      return `M${r(x)} ${base}V${r(y0)}H${r(x + i)}C${r(x + i)} ${r(y0 - gh * 0.75)} ${r(cx - w * 0.22)} ${r(top + gh * 0.05)} ${r(cx)} ${r(top)}C${r(cx + w * 0.22)} ${r(top + gh * 0.05)} ${r(x + w - i)} ${r(y0 - gh * 0.75)} ${r(x + w - i)} ${r(y0)}H${r(x + w)}V${base}Z`;
    }
    case "spout": {
      return `M${r(x)} ${base}V${r(y0)}L${r(x + w * 0.32)} ${r(top)}H${r(x + w * 0.68)}L${r(x + w)} ${r(y0)}V${base}Z`;
    }
    case "cornice":
    default:
      return `M${r(x)} ${base}V${r(top + 6)}H${r(x + w)}V${base}Z`;
  }
}

export function House({
  spec,
  x,
  base,
  keyPrefix,
  animate = false,
  glow = false,
}: {
  spec: HouseSpec;
  x: number;
  base: number;
  keyPrefix: string;
  animate?: boolean;
  glow?: boolean;
}) {
  const { w, h, gable, tone = 0, lit = [], blink = [], signal, shop, scaffold } = spec;
  const top = base - h;
  const gh = gable === "cornice" ? 0 : Math.min(h * 0.32, w * 0.75);
  const bodyTop = top + gh;
  const floor = 34;
  const floors = spec.floors ?? Math.max(1, Math.floor((base - bodyTop - 10) / floor));
  const cols = w < 78 ? 2 : w < 130 ? 3 : 4;
  const colW = w / cols;
  const ww = Math.min(colW * 0.46, 20);
  const wh = floor * 0.56;
  const fill = TONES[tone % TONES.length];
  const els: React.ReactNode[] = [];
  let idx = 0;

  // windows, top floor first; ground floor handled separately
  for (let f = 0; f < floors - 1; f++) {
    const fy = bodyTop + 10 + f * floor;
    for (let c = 0; c < cols; c++) {
      const wx = x + colW * c + (colW - ww) / 2;
      const isLit = lit.includes(idx);
      const isBlink = blink.includes(idx);
      const seed = Math.round(idx * 37 + x * 1.3);
      const v = (min: number, span: number) => `${(min + (seed % (span * 10)) / 10).toFixed(1)}s`;
      if (isLit && glow) {
        els.push(
          <rect
            key={`${keyPrefix}h${idx}`}
            className={animate ? "win-glow" : undefined}
            style={animate ? ({ "--d": v(5, 5), "--dl": `-${v(0, 6)}` } as React.CSSProperties) : undefined}
            x={wx - ww * 0.9}
            y={fy - wh * 0.7}
            width={ww * 2.8}
            height={wh * 2.4}
            fill="url(#cs-wglow)"
          />,
        );
      }
      els.push(
        <rect
          key={`${keyPrefix}w${idx}`}
          className={isLit && animate ? "win-lit" : undefined}
          style={isLit && animate ? ({ "--d": v(5, 6), "--dl": `-${v(0, 7)}` } as React.CSSProperties) : undefined}
          x={wx}
          y={fy}
          width={ww}
          height={wh}
          fill={isLit ? WIN_LIT : WIN_DIM}
        />,
      );
      if (isBlink && animate) {
        els.push(
          <rect
            key={`${keyPrefix}b${idx}`}
            className="win-toggle"
            style={{ "--d": v(11, 14), "--dl": `-${v(0, 20)}` } as React.CSSProperties}
            x={wx}
            y={fy}
            width={ww}
            height={wh}
            fill={WIN_LIT}
          />,
        );
      }
      // window bar (sash)
      els.push(<rect key={`${keyPrefix}s${idx}`} x={wx} y={fy + wh * 0.42} width={ww} height={1.4} fill={fill} opacity={0.9} />);
      idx++;
    }
  }

  // ground floor
  const gy = base - floor + 4;
  if (shop) {
    els.push(<rect key={`${keyPrefix}shop`} x={x + 6} y={gy} width={w - 12} height={floor - 4} fill={WIN_LIT} opacity={0.85} />);
    els.push(<rect key={`${keyPrefix}awn`} x={x + 3} y={gy - 6} width={w - 6} height={6} fill={SIGNAL} />);
  } else {
    const dw = Math.min(16, colW * 0.42);
    els.push(<rect key={`${keyPrefix}door`} x={x + colW * 0.5 - dw / 2} y={gy} width={dw} height={floor - 4} fill={WIN_DIM} />);
    for (let c = 1; c < cols; c++) {
      const wx = x + colW * c + (colW - ww) / 2;
      els.push(<rect key={`${keyPrefix}g${c}`} x={wx} y={gy + 2} width={ww} height={wh} fill={WIN_DIM} />);
    }
  }

  // gable window: the beacon
  if (gh > 0) {
    const gw = Math.min(12, w * 0.14);
    const gy2 = top + gh * 0.42;
    els.push(
      <rect key={`${keyPrefix}gw`} x={x + w / 2 - gw / 2} y={gy2} width={gw} height={gw} fill={signal ? SIGNAL : WIN_DIM} />,
    );
    // hoisting beam
    els.push(<rect key={`${keyPrefix}beam`} x={x + w / 2 - 1.5} y={top + gh * 0.16} width={3} height={6} fill="#0b1826" />);
  }

  if (scaffold) {
    const sc = "#5b6b7a";
    const sx = [x - 4, x + w / 2, x + w + 4];
    sx.forEach((sxv, i) =>
      els.push(<rect key={`${keyPrefix}sv${i}`} x={sxv - 1} y={bodyTop - 4} width={2} height={base - bodyTop + 4} fill={sc} />),
    );
    for (let f = 0; f < floors; f++) {
      const y = bodyTop + 6 + f * floor;
      els.push(<rect key={`${keyPrefix}sh${f}`} x={x - 6} y={y} width={w + 12} height={2} fill={sc} />);
    }
  }

  return (
    <g>
      <path d={gablePath(gable, x, top, w, gh, base)} fill={fill} />
      {/* light edge on the left, shadow plane on the right */}
      <rect x={x} y={bodyTop} width={2} height={base - bodyTop} fill="#ffffff" opacity={0.05} />
      <rect x={x + w - 5} y={bodyTop} width={5} height={base - bodyTop} fill="#000000" opacity={0.16} />
      {/* cornice line */}
      <rect x={x - 2} y={bodyTop - 2} width={w + 4} height={3} fill="#000000" opacity={0.18} />
      {els}
    </g>
  );
}

/** Generate a street of houses that fills `width`. */
function street(seed: number, width: number, opts: { minH: number; maxH: number; signalEvery?: number }) {
  const rand = rng(seed);
  const gables: Gable[] = ["step", "neck", "bell", "spout", "cornice", "step", "neck"];
  const out: { spec: HouseSpec; x: number }[] = [];
  let x = -20;
  let i = 0;
  while (x < width + 20) {
    const w = Math.round(62 + rand() * 62);
    const h = Math.round(opts.minH + rand() * (opts.maxH - opts.minH));
    const gable = gables[Math.floor(rand() * gables.length)];
    const lit: number[] = [];
    const blink: number[] = [];
    for (let k = 0; k < 16; k++) {
      const r = rand();
      if (r < 0.14) lit.push(k);
      else if (r < 0.22) blink.push(k);
    }
    const signal = opts.signalEvery ? i % opts.signalEvery === 2 : false;
    out.push({ spec: { w, h, gable, tone: Math.floor(rand() * 5), lit, blink, signal }, x });
    x += w + 2;
    i++;
  }
  return out;
}

/** Hero scene: a night-time canal with houses reflected in the water. */
export function CanalScene({ className = "" }: { className?: string }) {
  const W = 2400;
  const H = 380;
  const base = 296;
  const houses = street(7, W, { minH: 190, maxH: 280, signalEvery: 5 });
  const rand = rng(31);
  const stars = Array.from({ length: 56 }, () => ({ x: rand() * W, y: rand() * 150, r: rand() * 1.1 + 0.3, o: rand() * 0.5 + 0.2 }));
  const ripples = Array.from({ length: 38 }, () => ({ x: rand() * W, y: base + 10 + rand() * 70, w: 20 + rand() * 90 }));

  return (
    <svg
      className={className}
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMax slice"
      role="img"
      aria-label="Illustration of Dutch canal houses at night"
      focusable="false"
    >
      <defs>
        <linearGradient id="cs-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0d1c2c" />
          <stop offset="1" stopColor="#0a1520" />
        </linearGradient>
        <linearGradient id="cs-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.32" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id="cs-mask">
          <rect x="0" y={base} width={W} height={H - base} fill="url(#cs-fade)" />
        </mask>
        <radialGradient id="cs-wglow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffb27a" stopOpacity="0.38" />
          <stop offset="1" stopColor="#ffb27a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="cs-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ff8a3d" stopOpacity="0.22" />
          <stop offset="1" stopColor="#ff8a3d" stopOpacity="0" />
        </radialGradient>
      </defs>
      {stars.map((s, i) => (
        <circle key={`st${i}`} cx={s.x} cy={s.y} r={s.r} fill="#f5f1e8" opacity={s.o} />
      ))}
      {houses
        .filter((h) => h.spec.signal)
        .map((h, i) => (
          <circle
            key={`gl${i}`}
            className="beacon-glow"
            style={{ "--dl": `-${i * 1.3}s` } as React.CSSProperties}
            cx={h.x + h.spec.w / 2}
            cy={base - h.spec.h + 30}
            r={80}
            fill="url(#cs-glow)"
          />
        ))}
      <g id="cs-row">
        {houses.map((h, i) => (
          <House key={`h${i}`} spec={h.spec} x={h.x} base={base} keyPrefix={`h${i}`} animate glow />
        ))}
      </g>
      <rect x="0" y={base} width={W} height={H - base} fill="url(#cs-water)" />
      <g mask="url(#cs-mask)">
        <use href="#cs-row" transform={`translate(0 ${base * 2}) scale(1 -1)`} />
      </g>
      <rect x="0" y={base - 1} width={W} height={4} fill="#22384f" />
      {ripples.map((r, i) => (
        <rect key={`rp${i}`} x={r.x} y={r.y} width={r.w} height={1.2} fill="#f5f1e8" opacity={0.06} />
      ))}
    </svg>
  );
}

/** A narrow strip of houses used as a section divider. */
export function SkylineStrip({ seed = 3, className = "" }: { seed?: number; className?: string }) {
  const W = 2400;
  const base = 150;
  const houses = street(seed, W, { minH: 90, maxH: 148, signalEvery: 7 });
  return (
    <svg className={className} viewBox={`0 0 ${W} ${base}`} preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      {houses.map((h, i) => (
        <House key={`s${i}`} spec={{ ...h.spec, blink: [] }} x={h.x} base={base} keyPrefix={`s${seed}-${i}`} />
      ))}
    </svg>
  );
}

const TYPE_ART: Record<string, HouseSpec[]> = {
  house: [
    { w: 70, h: 150, gable: "spout", tone: 2 },
    { w: 84, h: 168, gable: "step", tone: 3, signal: true, lit: [1, 4] },
    { w: 70, h: 146, gable: "bell", tone: 0 },
  ],
  apartment: [
    { w: 64, h: 140, gable: "neck", tone: 2 },
    { w: 120, h: 176, gable: "cornice", tone: 1, lit: [5, 9], floors: 5 },
    { w: 64, h: 150, gable: "spout", tone: 4 },
  ],
  building: [
    { w: 56, h: 140, gable: "cornice", tone: 2 },
    { w: 112, h: 184, gable: "bell", tone: 3, signal: true, lit: [0, 2, 3, 5, 7, 8] },
    { w: 56, h: 146, gable: "step", tone: 0 },
  ],
  portfolio: [
    { w: 66, h: 156, gable: "step", tone: 1, signal: true, lit: [2] },
    { w: 66, h: 168, gable: "neck", tone: 3, signal: true, lit: [1] },
    { w: 66, h: 150, gable: "bell", tone: 0, signal: true, lit: [3] },
  ],
  mixed: [
    { w: 60, h: 140, gable: "bell", tone: 2 },
    { w: 104, h: 172, gable: "neck", tone: 1, shop: true, lit: [4] },
    { w: 60, h: 150, gable: "cornice", tone: 4 },
  ],
  work: [
    { w: 62, h: 146, gable: "neck", tone: 2 },
    { w: 92, h: 170, gable: "step", tone: 3, scaffold: true },
    { w: 62, h: 140, gable: "spout", tone: 0 },
  ],
};

/** Dutch terraced family homes (rijtjeshuizen): pitched roof, dormers, front gardens. */
function TerraceArt({ className = "" }: { className?: string }) {
  const base = 196;
  const w = 70;
  const n = 3;
  const x0 = 25;
  const eave = 100;
  const ridge = 50;
  const houses = Array.from({ length: n }, (_, i) => x0 + i * w);
  const roofTiles = Array.from({ length: 7 }, (_, i) => eave - 6 - i * 7);
  return (
    <svg className={className} viewBox="0 0 260 200" aria-hidden="true" focusable="false">
      {/* chimney */}
      <rect x={x0 + 2 * w - 22} y={ridge - 14} width={11} height={24} fill="#0f1f31" />
      <rect x={x0 + 2 * w - 24} y={ridge - 17} width={15} height={4} fill="#0b1826" />
      {/* roof */}
      <path d={`M${x0 - 6} ${eave}L${x0 + 22} ${ridge}H${x0 + n * w - 22}L${x0 + n * w + 6} ${eave}Z`} fill="#0f1f31" />
      {roofTiles.map((y, i) => {
        const t = (eave - y) / (eave - ridge);
        const l = x0 - 6 + 28 * t;
        const r = x0 + n * w + 6 - 28 * t;
        return <rect key={i} x={l} y={y} width={r - l} height={1} fill="#ffffff" opacity={0.05} />;
      })}
      {houses.map((hx, i) => {
        const mid = i === 1;
        const lit = mid ? "#ffc08f" : "#0b1826";
        return (
          <g key={i}>
            {/* dormer */}
            <rect x={hx + 19} y={eave - 34} width={32} height={26} fill={TONES[(i + 1) % 5]} />
            <rect x={hx + 17} y={eave - 38} width={36} height={5} fill="#0b1826" />
            <rect x={hx + 27} y={eave - 28} width={16} height={14} fill={mid ? SIGNAL : "#0b1826"} />
            {/* facade */}
            <rect x={hx} y={eave} width={w} height={base - eave} fill={TONES[i === 1 ? 3 : i === 0 ? 2 : 4]} />
            <rect x={hx} y={eave} width={w} height={3} fill="#000" opacity={0.25} />
            {/* upper windows */}
            <rect x={hx + 9} y={eave + 16} width={22} height={24} fill={lit} />
            <rect x={hx + 39} y={eave + 16} width={22} height={24} fill="#0b1826" />
            <rect x={hx + 9} y={eave + 27} width={22} height={1.4} fill={TONES[i === 1 ? 3 : i === 0 ? 2 : 4]} />
            <rect x={hx + 39} y={eave + 27} width={22} height={1.4} fill={TONES[i === 1 ? 3 : i === 0 ? 2 : 4]} />
            {/* ground floor: door + wide window */}
            <rect x={hx + 8} y={base - 42} width={16} height={42} fill="#0b1826" />
            <rect x={hx + 6} y={base - 46} width={20} height={3} fill="#000" opacity={0.3} />
            <rect x={hx + 31} y={base - 44} width={32} height={28} fill={mid ? lit : "#0b1826"} />
            {/* party wall */}
            {i > 0 && <rect x={hx - 1} y={eave} width={2} height={base - eave} fill="#0a1520" opacity={0.7} />}
            {/* hedge */}
            <rect x={hx + 30} y={base - 9} width={36} height={9} rx={4} fill="#1e3550" />
          </g>
        );
      })}
      <rect x="0" y={base} width={260} height={4} fill="#22384f" />
    </svg>
  );
}

export function TypeArt({ type, className = "" }: { type: string; className?: string }) {
  if (type === "house") return <TerraceArt className={className} />;
  const specs = TYPE_ART[type] ?? TYPE_ART.house;
  const gap = 3;
  const total = specs.reduce((s, h) => s + h.w, 0) + gap * (specs.length - 1);
  const W = 260;
  const base = 196;
  let x = (W - total) / 2;
  return (
    <svg className={className} viewBox={`0 0 ${W} 200`} aria-hidden="true" focusable="false">
      {specs.map((spec, i) => {
        const el = <House key={i} spec={spec} x={x} base={base} keyPrefix={`${type}${i}`} />;
        x += spec.w + gap;
        return el;
      })}
      <rect x="0" y={base} width={W} height={4} fill="#22384f" />
    </svg>
  );
}
