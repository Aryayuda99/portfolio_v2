const ORBIT_PATHS = [
  {
    id: 'orbit-primary',
    d: 'M -160 840 C 240 690, 560 530, 760 440 C 1030 318, 1280 205, 1620 90',
    opacity: 0.2,
    direction: 'forward' as const,
  },
  {
    id: 'orbit-secondary',
    d: 'M -180 580 C 220 390, 520 290, 740 305 C 1030 325, 1290 385, 1620 460',
    opacity: 0.16,
    direction: 'reverse' as const,
  },
  {
    id: 'orbit-tertiary',
    d: 'M 100 980 C 460 845, 740 725, 960 585 C 1190 440, 1380 330, 1620 220',
    opacity: 0.15,
    direction: 'forward' as const,
  },
  {
    id: 'orbit-diagonal',
    d: 'M -120 220 C 280 360, 620 510, 940 660 C 1180 770, 1380 855, 1600 940',
    opacity: 0.12,
    direction: 'reverse' as const,
  },
] as const

const ORBIT_DOTS = [
  { id: 'dot-1', cx: 380, cy: 615, r: 2, ring: false },
  { id: 'dot-2', cx: 760, cy: 440, r: 2.2, ring: true },
  { id: 'dot-3', cx: 1165, cy: 263, r: 2, ring: false },
  { id: 'dot-4', cx: 350, cy: 368, r: 2, ring: false },
  { id: 'dot-5', cx: 740, cy: 305, r: 2, ring: false },
  { id: 'dot-6', cx: 1165, cy: 368, r: 2.2, ring: true },
  { id: 'dot-7', cx: 585, cy: 782, r: 2, ring: false },
  { id: 'dot-8', cx: 960, cy: 585, r: 2, ring: false },
  { id: 'dot-9', cx: 1285, cy: 392, r: 2, ring: false },
] as const

export function OrbitLines() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible"
    >
      <g
        data-orbit-group
        style={{ transformOrigin: '720px 450px' }}
      >
        {ORBIT_PATHS.map((orbit) => (
          <path
            key={orbit.id}
            data-orbit-path={orbit.direction}
            d={orbit.d}
            fill="none"
            stroke="#0A0A0A"
            strokeOpacity={orbit.opacity}
            strokeWidth={1}
            strokeDasharray="2 7"
            strokeLinecap="round"
          />
        ))}

        {ORBIT_DOTS.map((dot) => (
          <g key={dot.id}>
            {dot.ring && (
              <circle
                cx={dot.cx}
                cy={dot.cy}
                r={5.5}
                fill="none"
                stroke="#0A0A0A"
                strokeOpacity={0.18}
                strokeWidth={1}
              />
            )}
            <circle
              cx={dot.cx}
              cy={dot.cy}
              r={dot.r}
              fill="#0A0A0A"
              fillOpacity={0.3}
            />
          </g>
        ))}
      </g>
    </svg>
  )
}
