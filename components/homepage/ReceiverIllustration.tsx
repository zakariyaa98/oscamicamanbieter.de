type ReceiverIllustrationProps = {
  /** Model name printed on the front panel, e.g. "DUO 4K". */
  model: string;
  /** Short status text shown on the front display. */
  display?: string;
  /** Overall body proportions. */
  shape?: "wide" | "tall" | "compact";
  /** Accessible label; omit to render as decorative. */
  label?: string;
  className?: string;
};

const shapes = {
  wide: { w: 440, h: 92, displayW: 120 },
  tall: { w: 400, h: 116, displayW: 132 },
  compact: { w: 320, h: 78, displayW: 96 },
} as const;

/**
 * Original, brand-neutral technical illustration of an Enigma2 receiver
 * (front 3/4 view). Used where no real product photo exists in /public, so
 * no third-party product imagery is misrepresented.
 */
export function ReceiverIllustration({
  model,
  display = "OSCam · WebIF",
  shape = "wide",
  label,
  className,
}: ReceiverIllustrationProps) {
  const s = shapes[shape];
  const top = 38;
  const vbW = s.w + 40;
  const vbH = s.h + top + 46;
  const id = `rx-${model.replace(/[^a-z0-9]/gi, "").toLowerCase()}-${shape}`;
  const dispX = 20 + s.w * 0.36;
  const dispY = top + s.h * 0.3;
  const dispH = s.h * 0.4;

  return (
    <svg
      viewBox={`0 0 ${vbW} ${vbH}`}
      className={className}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <defs>
        <linearGradient id={`${id}-top`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a3a3f" />
          <stop offset="1" stopColor="#222226" />
        </linearGradient>
        <linearGradient id={`${id}-front`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1d1d21" />
          <stop offset="0.5" stopColor="#141417" />
          <stop offset="1" stopColor="#0c0c0e" />
        </linearGradient>
        <linearGradient id={`${id}-trim`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8f7440" stopOpacity="0" />
          <stop offset="0.5" stopColor="#e6cf9a" />
          <stop offset="1" stopColor="#8f7440" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`${id}-shadow`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#000" stopOpacity="0.7" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* floor shadow */}
      <ellipse cx={vbW / 2} cy={top + s.h + 22} rx={s.w * 0.55} ry="14" fill={`url(#${id}-shadow)`} />

      {/* top lid (perspective) */}
      <path
        d={`M${20 + 22} 10 H${20 + s.w - 22} L${20 + s.w} ${top} H20 Z`}
        fill={`url(#${id}-top)`}
      />
      {/* vents */}
      {Array.from({ length: 9 }).map((_, i) => (
        <rect
          key={i}
          x={20 + s.w * 0.22 + i * (s.w * 0.06)}
          y={18}
          width={s.w * 0.035}
          height={12}
          rx={1.5}
          fill="#151518"
          opacity={0.9}
        />
      ))}

      {/* front panel */}
      <rect x="20" y={top} width={s.w} height={s.h} rx="7" fill={`url(#${id}-front)`} />
      <rect x="20.5" y={top + 0.5} width={s.w - 1} height={s.h - 1} rx="6.5" fill="none" stroke="#2e2e33" />
      <rect x="20" y={top} width={s.w} height="1.6" fill={`url(#${id}-trim)`} />

      {/* power ring */}
      <circle cx={20 + s.w * 0.08} cy={top + s.h / 2} r={s.h * 0.12} fill="none" stroke="#c9a961" strokeOpacity="0.75" strokeWidth="1.6" />
      <circle cx={20 + s.w * 0.08} cy={top + s.h / 2} r={s.h * 0.05} fill="#c9a961" fillOpacity="0.85" />

      {/* display */}
      <rect x={dispX} y={dispY} width={s.displayW} height={dispH} rx="3" fill="#050506" stroke="#26262b" />
      <text
        x={dispX + s.displayW / 2}
        y={dispY + dispH / 2 + 4}
        textAnchor="middle"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
        fontSize={shape === "compact" ? 9 : 11}
        fill="#9ef0b4"
        letterSpacing="0.5"
      >
        {display}
      </text>

      {/* model label */}
      <text
        x={20 + s.w - 18}
        y={top + s.h * 0.42}
        textAnchor="end"
        fontFamily="var(--font-manrope), Arial, sans-serif"
        fontSize={shape === "compact" ? 11 : 13}
        fontWeight="600"
        fill="#d8d8dc"
        letterSpacing="1.5"
      >
        {model}
      </text>
      <text
        x={20 + s.w - 18}
        y={top + s.h * 0.62}
        textAnchor="end"
        fontFamily="var(--font-manrope), Arial, sans-serif"
        fontSize="8"
        fill="#c9a961"
        letterSpacing="2"
      >
        ENIGMA2
      </text>

      {/* feet */}
      <rect x={20 + s.w * 0.1} y={top + s.h} width="26" height="4" rx="2" fill="#2a2a2e" />
      <rect x={20 + s.w * 0.9 - 26} y={top + s.h} width="26" height="4" rx="2" fill="#2a2a2e" />
    </svg>
  );
}
