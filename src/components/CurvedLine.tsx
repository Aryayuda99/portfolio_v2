import type { RefObject } from 'react'

interface CurvedLineProps {
  pathRef: RefObject<SVGPathElement | null>
}

export const CURVED_LINE_SEAM_X = 1440

// Continuous 2-panel ribbon path matching Mockup 1 (0..1440) and Mockup 2 (1440..2880)
const CURVED_LINE_PATH = [
  'M -20 518',
  'C 110 462, 260 458, 430 518',
  'C 680 606, 890 806, 1080 792',
  'C 1230 781, 1345 660, 1440 598',
  'C 1525 543, 1665 542, 1810 538',
  'C 1915 535, 1945 478, 1990 402',
  'C 2022 348, 2052 325, 2070 356',
  'C 2088 387, 2072 528, 2102 566',
  'C 2124 594, 2152 586, 2162 544',
  'C 2174 494, 2144 390, 2166 364',
  'C 2184 342, 2232 374, 2254 422',
  'C 2272 462, 2266 508, 2238 504',
  'C 2208 500, 2196 446, 2216 398',
  'C 2236 350, 2274 328, 2296 364',
  'C 2314 394, 2306 472, 2340 506',
  'C 2386 552, 2498 560, 2588 504',
  'C 2652 464, 2694 402, 2708 338',
  'C 2718 294, 2700 268, 2682 284',
  'C 2664 300, 2674 358, 2718 394',
  'C 2762 430, 2816 426, 2836 370',
  'C 2856 314, 2834 242, 2790 184',
  'C 2746 126, 2710 64, 2706 -20',
].join(' ')

export function CurvedLine({ pathRef }: CurvedLineProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 2880 900"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 z-20 hidden h-full w-[200vw] md:block"
    >
      <path
        ref={pathRef}
        d={CURVED_LINE_PATH}
        fill="none"
        stroke="#8C8D8F"
        strokeWidth={11}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
