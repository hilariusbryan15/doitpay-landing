// Stiker dan doodle orisinal untuk Doitpay. Setiap stiker digambar dua kali:
// lapisan "cut" putih yang lebih tebal (efek stiker potong) lalu lapisan gambar.

const INK = '#161c47';
const line = { stroke: INK, strokeWidth: 3.5, strokeLinejoin: 'round', strokeLinecap: 'round' };

function burstPoints(spikes = 14, outer = 50, inner = 38, cx = 60, cy = 60) {
  return Array.from({ length: spikes * 2 }, (_, i) => {
    const r = i % 2 ? inner : outer;
    const a = (Math.PI * i) / spikes - Math.PI / 2;
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join(' ');
}

const ART = {
  burst: (
    <>
      <polygon points={burstPoints()} fill="var(--lime)" {...line} />
      <text x="60" y="70" textAnchor="middle" className="st-text" fontSize="30" fill={INK}>Rp0</text>
    </>
  ),
  plane: (
    <>
      <path d="M12 60 L106 16 L80 104 L58 74 Z" fill="var(--sky)" {...line} />
      <path d="M106 16 L58 74 L54 98 L68 82" fill="var(--blue)" {...line} />
    </>
  ),
  phone: (
    <>
      <rect x="32" y="10" width="56" height="100" rx="14" fill="var(--violet)" {...line} />
      <rect x="40" y="22" width="40" height="70" rx="6" fill="#fff" {...line} />
      <path d="M48 58 l9 10 l17 -20" fill="none" stroke="var(--violet)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="60" cy="100" r="3.5" fill="#fff" />
    </>
  ),
  heart: (
    <>
      <path d="M60 104 C18 76 8 52 21 33 C33 17 53 22 60 38 C67 22 87 17 99 33 C112 52 102 76 60 104 Z" fill="var(--coral)" {...line} />
      <path d="M32 40 C36 34 42 33 46 36" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
    </>
  ),
  coffee: (
    <>
      <path d="M42 20 c-6 8 6 12 0 20 M62 14 c-6 8 6 12 0 22" fill="none" {...line} />
      <path d="M86 58 h6 a13 13 0 0 1 0 26 h-9" fill="none" {...line} strokeWidth="6" />
      <path d="M22 50 h66 v24 a26 26 0 0 1 -26 26 h-14 a26 26 0 0 1 -26 -26 z" fill="var(--coffee)" {...line} />
      <path d="M30 58 h50" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".5" />
    </>
  ),
  smiley: (
    <>
      <circle cx="60" cy="60" r="48" fill="var(--lilac)" {...line} />
      <ellipse cx="44" cy="50" rx="5" ry="8" fill={INK} />
      <ellipse cx="76" cy="50" rx="5" ry="8" fill={INK} />
      <path d="M36 70 C46 88 74 88 84 70" fill="none" {...line} strokeWidth="5" />
    </>
  ),
  badge: (
    <>
      <circle cx="60" cy="60" r="48" fill="var(--blue)" {...line} />
      <text x="60" y="64" textAnchor="middle" className="st-text" fontSize="32" fill="#fff">100+</text>
      <text x="60" y="84" textAnchor="middle" className="st-text" fontSize="15" fill="#fff">bank</text>
    </>
  ),
  shield: (
    <>
      <path d="M60 10 L102 25 V58 C102 84 84 102 60 110 C36 102 18 84 18 58 V25 Z" fill="var(--lime)" {...line} />
      <path d="M40 60 l13 14 l27 -30" fill="none" {...line} strokeWidth="7" />
    </>
  ),
  coin: (
    <>
      <circle cx="60" cy="60" r="46" fill="var(--gold)" {...line} />
      <circle cx="60" cy="60" r="34" fill="none" {...line} strokeDasharray="2 7" />
      <text x="60" y="71" textAnchor="middle" className="st-text" fontSize="30" fill={INK}>Rp</text>
    </>
  ),
  bank: (
    <>
      <path d="M14 46 L60 14 L106 46 Z" fill="var(--lilac)" {...line} />
      <rect x="16" y="94" width="88" height="14" rx="3" fill="var(--violet)" {...line} />
      {[26, 48, 70, 92].map((x) => <rect key={x} x={x - 6} y="52" width="12" height="38" rx="3" fill="#fff" {...line} />)}
    </>
  ),
  qr: (
    <>
      <rect x="12" y="12" width="96" height="96" rx="16" fill="#fff" {...line} />
      {[[24, 24], [70, 24], [24, 70]].map(([x, y]) => (
        <g key={`${x}${y}`}><rect x={x} y={y} width="26" height="26" rx="5" fill={INK} /><rect x={x + 7} y={y + 7} width="12" height="12" rx="2" fill="var(--lime)" /></g>
      ))}
      {[[72, 72], [86, 72], [72, 86], [92, 92], [58, 58], [58, 30], [30, 58]].map(([x, y]) => <rect key={`${x}-${y}`} x={x} y={y} width="9" height="9" rx="2" fill={INK} />)}
    </>
  ),
  spark: (
    <path d="M60 8 C64 44 76 56 112 60 C76 64 64 76 60 112 C56 76 44 64 8 60 C44 56 56 44 60 8 Z" fill="var(--violet)" {...line} />
  ),
};

export const STICKERS = Object.keys(ART);

export function Sticker({ name, className = '', label }) {
  const art = ART[name];
  return (
    <svg viewBox="0 0 120 120" className={`sticker ${className}`} role={label ? 'img' : undefined}
      aria-label={label} aria-hidden={label ? undefined : true} focusable="false">
      <g className="cut">{art}</g>
      <g>{art}</g>
    </svg>
  );
}

// Doodle tangan: garis tipis yang digambar saat di-scroll (kelas .draw).
const DOODLES = {
  arrow: { box: '0 0 300 120', d: ['M8 90 C70 20 150 6 214 40 C244 56 262 74 286 70', 'M262 50 L288 70 L262 92'] },
  loop: { box: '0 0 300 100', d: ['M262 20C214 4 96 2 42 20C-6 36 2 76 66 89C142 104 262 92 290 63C312 38 262 12 150 12'] },
  underline: { box: '0 0 160 18', d: ['M2 12 C54 5 106 2 158 2', 'M30 16 C64 13 98 11 132 12'] },
  squiggle: { box: '0 0 300 16', d: ['M2 8 C20 -2 30 18 50 8 S80 -2 100 8 S130 18 150 8 S180 -2 200 8 S230 18 250 8 S280 -2 298 8'] },
  curl: { box: '0 0 200 140', d: ['M6 120 C40 60 90 120 104 76 C118 30 60 20 70 60 C80 100 150 110 192 30', 'M170 30 L193 28 L190 52'] },
};

export function Doodle({ name, className = '', id }) {
  const { box, d } = DOODLES[name];
  return (
    <svg viewBox={box} className={`doodle ${className}`} aria-hidden="true" focusable="false" preserveAspectRatio="none">
      {d.map((p, i) => <path key={i} id={i === 0 ? id : undefined} d={p} pathLength="1" />)}
    </svg>
  );
}
