import type { CaseFile } from "@/data/dossier";
import { v } from "@/lib/util";

// Line drawings for each exhibit. Every stroke uses pathLength=1 so CSS can "draw" it in.
const cx = 104, cy = 95;
const NODES = [-140, -50, 25, 95, 160].map((deg) => {
  const r = (deg * Math.PI) / 180;
  const p = (d: number) => [cx + d * Math.cos(r), cy + d * Math.sin(r)].map((n) => +n.toFixed(1));
  return { inner: p(34), outer: p(68) };
});

function FigA() {
  return (
    <svg viewBox="0 0 320 190" preserveAspectRatio="xMinYMid meet" aria-hidden="true">
      <circle className="d" cx={cx} cy={cy} r="68" pathLength={1} style={v({ d: ".5s" }, { opacity: 0.25 })} />
      <circle className="d" cx={cx} cy={cy} r="50" pathLength={1} style={v({ d: ".4s" }, { opacity: 0.35 })} />
      <circle className="d r ping" cx={cx} cy={cy} r="40" pathLength={1} style={{ strokeWidth: 1 }} />
      <circle className="d" cx={cx} cy={cy} r="30" pathLength={1} style={v({ d: ".3s" })} />
      <path
        className="d"
        pathLength={1}
        d={NODES.map(({ inner, outer }) => `M${inner[0]} ${inner[1]} L${outer[0]} ${outer[1]}`).join(" ")}
        style={v({ d: ".7s" }, { opacity: 0.5 })}
      />
      <path
        className="d r"
        pathLength={1}
        d={`M${cx - 13} ${cy + 4} L${cx} ${cy - 9} L${cx + 13} ${cy + 4} V${cy + 16} H${cx - 13} Z M${cx - 4} ${cy + 16} V${cy + 8} H${cx + 4} V${cy + 16}`}
        style={v({ d: ".2s" }, { strokeWidth: 1.6 })}
      />
      {NODES.map(({ outer: [x, y] }, k) => (
        <g key={k}>
          <circle className="f" cx={x} cy={y} r="3.2" />
          <circle className="d" cx={x} cy={y} r="7" pathLength={1} style={v({ d: `${0.9 + k * 0.1}s` }, { opacity: 0.45 })} />
        </g>
      ))}
    </svg>
  );
}

function FigB() {
  return (
    <svg viewBox="0 0 320 190" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <rect className="d" x="118" y="38" width="84" height="104" pathLength={1} />
      <rect className="d" x="126" y="46" width="68" height="88" pathLength={1} style={v({ d: ".45s" }, { opacity: 0.5 })} />
      <path className="d" pathLength={1} d="M132 128 L152 98 L164 112 L178 92 L190 128" style={v({ d: ".6s" })} />
      <circle className="d" cx="140" cy="68" r="6" pathLength={1} style={v({ d: ".7s" })} />
      <path className="d r" pathLength={1} d="M100 40 V24 H116 M204 24 H220 V40 M220 140 V156 H204 M116 156 H100 V140" style={v({ d: ".2s" }, { strokeWidth: 1.8 })} />
      <g className="scanline">
        <line className="d r" x1="96" y1="90" x2="224" y2="90" pathLength={1} style={v({ d: ".9s" }, { opacity: 0.8 })} />
      </g>
    </svg>
  );
}

function FigC({ beside }: { beside?: boolean }) {
  return (
    <svg viewBox="0 0 320 190" preserveAspectRatio={beside ? "xMinYMid meet" : "xMidYMid meet"} aria-hidden="true">
      <g transform={beside ? "translate(-58 0)" : undefined}>
      <circle className="d" cx="134" cy="95" r="50" pathLength={1} />
      <circle className="d r" cx="190" cy="95" r="50" pathLength={1} style={v({ d: ".45s" })} />
      <circle className="d" cx="110" cy="84" r="7" pathLength={1} style={v({ d: ".7s" })} />
      <path className="d" pathLength={1} d="M98 108 C100 98 120 98 122 108" style={v({ d: ".75s" })} />
      <circle className="d r" cx="214" cy="84" r="7" pathLength={1} style={v({ d: ".8s" })} />
      <path className="d r" pathLength={1} d="M202 108 C204 98 224 98 226 108" style={v({ d: ".85s" })} />
      <path className="d r" pathLength={1} d="M206 70 L222 54 M222 70 L206 54" style={v({ d: "1.1s" }, { strokeWidth: 1.8 })} />
      <path className="d" pathLength={1} d="M156 95 H168 M162 89 V101" style={v({ d: ".9s" }, { opacity: 0.6 })} />
      </g>
    </svg>
  );
}

function FigD() {
  return (
    <svg viewBox="0 0 320 190" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <path className="d" pathLength={1} d="M110 60 L136 75 L136 105 L110 120 L84 105 L84 75 Z" />
      <path className="d" pathLength={1} d="M92 79 L92 101 M110 68 L128 79" style={v({ d: ".5s" }, { opacity: 0.55 })} />
      <path className="d" pathLength={1} d="M136 75 L160 61 M84 105 L62 118 M110 60 V38" style={v({ d: ".6s" })} />
      <circle className="d" cx="164" cy="58" r="5" pathLength={1} style={v({ d: ".8s" })} />
      <circle className="d" cx="58" cy="121" r="5" pathLength={1} style={v({ d: ".85s" })} />
      <circle className="d" cx="110" cy="33" r="5" pathLength={1} style={v({ d: ".9s" })} />
      <path className="d r" pathLength={1} d="M188 82 H262 A8 8 0 0 1 270 90 V122 A8 8 0 0 1 262 130 H214 L202 142 V130 H196 A8 8 0 0 1 188 122 V90 A8 8 0 0 1 196 82 Z" style={v({ d: ".4s" })} />
      <path className="d" pathLength={1} d="M200 98 H256 M200 110 H244" style={v({ d: "1s" }, { opacity: 0.6 })} />
    </svg>
  );
}

const FIGS = { mesh: FigA, scan: FigB, venn: FigC, molecule: FigD };

/** `beside`: screenshots sit on the right, so keep the drawing to the left. */
export default function Sketch({ kind, beside }: { kind: CaseFile["sketch"]; beside?: boolean }) {
  const Fig = FIGS[kind];
  return <Fig beside={beside} />;
}
