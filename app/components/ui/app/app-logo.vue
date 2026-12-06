<script setup lang="ts">
defineOptions({
  name: 'UiAppLogo',
});

const props = withDefaults(defineProps<{
  preset?: LogoPreset;
  size?: LogoSize;
  iconOnly?: boolean;
  wordmarkOnly?: boolean;
  showIcon?: boolean;
  showWordmark?: boolean;
  showCursor?: boolean;
  showTagline?: boolean;
  tagline?: string;
  animated?: boolean;
  replayOnHover?: boolean;
  interactive?: boolean;
  framed?: boolean;
  to?: string;
}>(), {
  preset: 'default',
  iconOnly: false,
  wordmarkOnly: false,
  showIcon: undefined,
  showWordmark: undefined,
  showCursor: undefined,
  showTagline: undefined,
  tagline: 'FULL_STACK_DEV // LINUX_SYSTEMS',
  animated: true,
  replayOnHover: true,
  interactive: true,
  framed: false,
  to: '/',
});

type LogoPreset
  = | 'default'
    | 'pixel'
    | 'morph'
    | 'terminal'
    | 'stacked'
    | 'blueprint'
    | 'circuit'
    | 'kernel'
    | 'matrix';

type LogoSize = 'sm' | 'md' | 'lg' | 'xl';

interface PixelRect {
  x: number;
  y: number;
  w: number;
  h: number;
  accent?: boolean;
  delay: number;
}

const PIXEL_Y: [number, number][] = [
  [1, 2],
  [4, 2],
  [1, 3],
  [4, 3],
  [2, 4],
  [3, 4],
  [2, 5],
  [3, 5],
  [2, 6],
  [2, 7],
  [2, 8],
  [2, 9],
];

const PIXEL_G: [number, number][] = [
  [7, 2],
  [8, 2],
  [9, 2],
  [10, 2],
  [6, 3],
  [10, 3],
  [6, 4],
  [6, 5],
  [6, 6],
  [8, 6],
  [9, 6],
  [10, 6],
  [6, 7],
  [10, 7],
  [6, 8],
  [10, 8],
  [7, 9],
  [8, 9],
  [9, 9],
  [10, 9],
];

// Pixelated "<" and ">" brackets for the morph preset
const PIXEL_LT: [number, number][] = [
  [4, 2],
  [3, 3],
  [2, 4],
  [1, 5],
  [1, 6],
  [2, 7],
  [3, 8],
  [4, 9],
];

const PIXEL_GT: [number, number][] = [
  [7, 2],
  [8, 3],
  [9, 4],
  [10, 5],
  [10, 6],
  [9, 7],
  [8, 8],
  [7, 9],
];

const CIRCUIT_VIAS_Y: [number, number][] = [
  [1.5, 2.5],
  [4.5, 2.5],
  [2.5, 5.5],
  [2.5, 9.5],
];

const CIRCUIT_VIAS_G: [number, number][] = [
  [10.5, 2.5],
  [6.5, 2.5],
  [6.5, 9.5],
  [10.5, 9.5],
  [10.5, 6.5],
  [8.5, 6.5],
];

const MATRIX_GLYPHS: { x: number; y: number; text: string; delay: string }[] = [
  {
    x: 5,
    y: 12,
    text: '01',
    delay: '0ms',
  },
  {
    x: 19,
    y: 12,
    text: '0x',
    delay: '60ms',
  },
  {
    x: 5,
    y: 21,
    text: '10',
    delay: '120ms',
  },
  {
    x: 19,
    y: 21,
    text: 'FF',
    delay: '180ms',
  },
  {
    x: 5,
    y: 30,
    text: '11',
    delay: '240ms',
  },
  {
    x: 19,
    y: 30,
    text: '00',
    delay: '300ms',
  },
];

const WORDMARK_GLYPHS_7: Record<string, string[]> = {
  'Y': [
    '10001',
    '10001',
    '01010',
    '00100',
    '00100',
    '00100',
    '00100',
  ],
  'e': [
    '00000',
    '00000',
    '01110',
    '10001',
    '11111',
    '10000',
    '01110',
  ],
  'b': [
    '10000',
    '10000',
    '10110',
    '11001',
    '10001',
    '11001',
    '10110',
  ],
  'i': [
    '010',
    '000',
    '110',
    '010',
    '010',
    '010',
    '111',
  ],
  '-': [
    '0000',
    '0000',
    '0000',
    '1111',
    '0000',
    '0000',
    '0000',
  ],
  'G': [
    '01110',
    '10001',
    '10000',
    '10111',
    '10001',
    '10001',
    '01110',
  ],
  'd': [
    '00001',
    '00001',
    '01101',
    '10011',
    '10001',
    '10011',
    '01101',
  ],
  'o': [
    '00000',
    '00000',
    '01110',
    '10001',
    '10001',
    '10001',
    '01110',
  ],
  'n': [
    '00000',
    '00000',
    '10110',
    '11001',
    '10001',
    '10001',
    '10001',
  ],
};

const TAGLINE_GLYPHS_5: Record<string, string[]> = {
  'A': ['010', '101', '111', '101', '101'],
  'B': ['110', '101', '110', '101', '110'],
  'C': ['011', '100', '100', '100', '011'],
  'D': ['110', '101', '101', '101', '110'],
  'E': ['111', '100', '110', '100', '111'],
  'F': ['111', '100', '110', '100', '100'],
  'G': ['011', '100', '101', '101', '011'],
  'H': ['101', '101', '111', '101', '101'],
  'I': ['111', '010', '010', '010', '111'],
  'J': ['001', '001', '001', '101', '010'],
  'K': ['101', '101', '110', '101', '101'],
  'L': ['100', '100', '100', '100', '111'],
  'M': ['101', '111', '111', '101', '101'],
  'N': ['101', '111', '111', '111', '101'],
  'O': ['010', '101', '101', '101', '010'],
  'P': ['110', '101', '110', '100', '100'],
  'Q': ['010', '101', '101', '011', '001'],
  'R': ['110', '101', '110', '101', '101'],
  'S': ['011', '100', '010', '001', '110'],
  'T': ['111', '010', '010', '010', '010'],
  'U': ['101', '101', '101', '101', '111'],
  'V': ['101', '101', '101', '101', '010'],
  'W': ['101', '101', '111', '111', '101'],
  'X': ['101', '101', '010', '101', '101'],
  'Y': ['101', '101', '010', '010', '010'],
  'Z': ['111', '001', '010', '100', '111'],
  '0': ['111', '101', '101', '101', '111'],
  '1': ['010', '110', '010', '010', '111'],
  '2': ['110', '001', '010', '100', '111'],
  '3': ['110', '001', '010', '001', '110'],
  '4': ['101', '101', '111', '001', '001'],
  '5': ['111', '100', '110', '001', '110'],
  '6': ['011', '100', '110', '101', '010'],
  '7': ['111', '001', '010', '010', '010'],
  '8': ['010', '101', '010', '101', '010'],
  '9': ['010', '101', '011', '001', '110'],
  '_': ['000', '000', '000', '000', '111'],
  '-': ['000', '000', '111', '000', '000'],
  '/': ['001', '001', '010', '100', '100'],
  '.': ['000', '000', '000', '000', '010'],
  ':': ['000', '010', '000', '010', '000'],
  ' ': ['00', '00', '00', '00', '00'],
};

const WORDMARK_PIXEL_DATA = (() => {
  const rects: PixelRect[] = [];
  let cx = 0;
  const word = 'Yebei-Gideon';
  for (let i = 0; i < word.length; i++) {
    const ch = word[i]!;
    const grid = WORDMARK_GLYPHS_7[ch]!;
    const w = grid[0]!.length;
    for (let r = 0; r < grid.length; r++) {
      const row = grid[r]!;
      for (let c = 0; c < row.length; c++) {
        if (row[c] === '1') {
          rects.push({
            x: cx + c,
            y: r,
            w: 1,
            h: 1,
            accent: ch === '-',
            delay: 90 + i * 24,
          });
        }
      }
    }
    cx += w + 1;
  }
  return {
    rects,
    cursorX: cx,
    viewBoxW: cx + 4,
  };
})();

const taglinePixelData = computed(() => {
  const rects: PixelRect[] = [];
  let cx = 0;
  const text = (props.tagline || '').toUpperCase();
  for (let i = 0; i < text.length; i++) {
    const ch = text[i]!;
    const grid = TAGLINE_GLYPHS_5[ch] ?? TAGLINE_GLYPHS_5[' ']!;
    const w = grid[0]!.length;
    for (let r = 0; r < grid.length; r++) {
      const row = grid[r]!;
      for (let c = 0; c < row.length; c++) {
        if (row[c] === '1') {
          rects.push({
            x: cx + c,
            y: r,
            w: 1,
            h: 1,
            delay: 320 + i * 10,
          });
        }
      }
    }
    cx += w + 1;
  }
  return {
    rects,
    viewBoxW: Math.max(cx - 1, 1),
  };
});

const SIZE_CLASSES: Record<LogoSize, {
  box: string;
  gap: string;
  blockW: string;
  wordmarkW: number;
  wordmarkH: number;
  taglineH: number;
}> = {
  sm: {
    box: 'size-9',
    gap: 'gap-2.5',
    blockW: 'w-[144px]',
    wordmarkW: 144,
    wordmarkH: 15,
    taglineH: 6,
  },
  md: {
    box: 'size-10',
    gap: 'gap-3',
    blockW: 'w-[156px]',
    wordmarkW: 156,
    wordmarkH: 16,
    taglineH: 6.5,
  },
  lg: {
    box: 'size-12',
    gap: 'gap-3.5',
    blockW: 'w-[174px]',
    wordmarkW: 174,
    wordmarkH: 18,
    taglineH: 7.5,
  },
  xl: {
    box: 'size-16',
    gap: 'gap-4.5',
    blockW: 'w-[204px]',
    wordmarkW: 204,
    wordmarkH: 21,
    taglineH: 8.5,
  },
};

const resolved = computed(() => {
  const defaultSize: LogoSize = props.preset === 'terminal' || props.preset === 'kernel'
    ? 'sm'
    : props.preset === 'stacked'
      ? 'lg'
      : props.preset === 'blueprint'
        ? 'xl'
        : 'md';

  const activeSize = props.size ?? defaultSize;

  const showIcon = props.wordmarkOnly
    ? false
    : (props.showIcon ?? true);

  const showWordmark = props.iconOnly
    ? false
    : (props.showWordmark ?? true);

  const showTagline = props.showTagline ?? true;
  const showCursor = props.showCursor ?? true;
  const isStacked = props.preset === 'stacked';

  return {
    size: activeSize,
    dims: SIZE_CLASSES[activeSize],
    showIcon,
    showWordmark,
    showTagline,
    showCursor,
    isStacked,
  };
});

const animationKey = ref(0);

function replay() {
  if (!props.animated || !props.replayOnHover)
    return;
  animationKey.value++;
}
</script>

<template>
  <component
    :is="interactive ? 'NuxtLink' : 'div'"
    :to="interactive ? to : undefined"
    aria-label="Yebei-Gideon"
    class="group inline-flex items-center select-none"
    :class="interactive ? 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary' : ''"
    @mouseenter="replay"
  >
    <div
      :key="`${preset}-${animationKey}`"
      class="relative inline-flex"
      :class="[
        resolved.isStacked ? 'flex-col items-start' : 'flex-row items-center',
        resolved.dims.gap,
        framed ? 'px-2.5 py-1.5 surface-panel border border-default' : '',
      ]"
    >
      <!-- PIXELATED YG ICON CELL (ALL PRESETS) -->
      <div
        v-if="resolved.showIcon"
        class="relative shrink-0 overflow-hidden surface-panel border border-default transition-colors duration-200 group-hover:border-primary"
        :class="resolved.dims.box"
      >
        <!-- PIXEL MONOGRAM -->
        <svg
          v-if="preset === 'pixel'"
          width="100%"
          height="100%"
          viewBox="0 0 12 12"
          shape-rendering="crispEdges"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <rect
            x="10"
            y="1"
            width="1"
            height="1"
            fill="var(--ui-primary)"
            :class="animated ? 'logo-node-pulse-steps' : ''"
          />
          <rect
            v-for="([px, py], idx) in PIXEL_Y"
            :key="`y-${idx}`"
            :x="px"
            :y="py"
            width="1"
            height="1"
            fill="var(--ui-primary)"
            :class="animated ? 'logo-pixel-pop' : ''"
            :style="animated ? { animationDelay: `${idx * 22}ms` } : undefined"
          />
          <rect
            v-for="([px, py], idx) in PIXEL_G"
            :key="`g-${idx}`"
            :x="px"
            :y="py"
            width="1"
            height="1"
            fill="var(--ui-text-highlighted)"
            :class="animated ? 'logo-pixel-pop' : ''"
            :style="animated ? { animationDelay: `${160 + idx * 18}ms` } : undefined"
          />
        </svg>

        <!-- MORPH PIXEL MONOGRAM (YG <-> <>) -->
        <svg
          v-else-if="preset === 'morph'"
          width="100%"
          height="100%"
          viewBox="0 0 12 12"
          shape-rendering="crispEdges"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <rect
            x="1"
            y="1"
            width="10"
            height="10"
            stroke="var(--ui-border-accented)"
            stroke-width="0.25"
            stroke-dasharray="1 1"
          />
          <!-- Pixel YG group -->
          <g>
            <animate
              v-if="animated"
              attributeName="opacity"
              dur="4.2s"
              repeatCount="indefinite"
              values="1;1;0;0;1;1"
              keyTimes="0;0.35;0.45;0.82;0.92;1"
            />
            <rect
              v-for="([px, py], idx) in PIXEL_Y"
              :key="`my-${idx}`"
              :x="px"
              :y="py"
              width="1"
              height="1"
              fill="var(--ui-primary)"
            />
            <rect
              v-for="([px, py], idx) in PIXEL_G"
              :key="`mg-${idx}`"
              :x="px"
              :y="py"
              width="1"
              height="1"
              fill="var(--ui-text-highlighted)"
            />
          </g>
          <!-- Pixel <> group -->
          <g opacity="0">
            <animate
              v-if="animated"
              attributeName="opacity"
              dur="4.2s"
              repeatCount="indefinite"
              values="0;0;1;1;0;0"
              keyTimes="0;0.38;0.48;0.8;0.9;1"
            />
            <rect
              v-for="([px, py], idx) in PIXEL_LT"
              :key="`mlt-${idx}`"
              :x="px"
              :y="py"
              width="1"
              height="1"
              fill="var(--ui-primary)"
            />
            <rect
              v-for="([px, py], idx) in PIXEL_GT"
              :key="`mgt-${idx}`"
              :x="px"
              :y="py"
              width="1"
              height="1"
              fill="var(--ui-text-highlighted)"
            />
            <rect
              x="5"
              y="5"
              width="2"
              height="2"
              fill="var(--ui-primary)"
            />
          </g>
        </svg>

        <!-- CIRCUIT PIXEL MONOGRAM -->
        <svg
          v-else-if="preset === 'circuit'"
          width="100%"
          height="100%"
          viewBox="0 0 12 12"
          shape-rendering="crispEdges"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <!-- Edge PCB pins -->
          <rect
            x="0"
            y="3"
            width="1"
            height="1"
            fill="var(--ui-border-accented)"
          />
          <rect
            x="0"
            y="8"
            width="1"
            height="1"
            fill="var(--ui-border-accented)"
          />
          <rect
            x="11"
            y="3"
            width="1"
            height="1"
            fill="var(--ui-border-accented)"
          />
          <rect
            x="11"
            y="8"
            width="1"
            height="1"
            fill="var(--ui-border-accented)"
          />

          <!-- Pixel Y -->
          <rect
            v-for="([px, py], idx) in PIXEL_Y"
            :key="`cy-${idx}`"
            :x="px"
            :y="py"
            width="1"
            height="1"
            fill="var(--ui-primary)"
            :class="animated ? 'logo-pixel-pop' : ''"
            :style="animated ? { animationDelay: `${idx * 20}ms` } : undefined"
          />

          <!-- Pixel G -->
          <rect
            v-for="([px, py], idx) in PIXEL_G"
            :key="`cg-${idx}`"
            :x="px"
            :y="py"
            width="1"
            height="1"
            fill="var(--ui-text-highlighted)"
            :class="animated ? 'logo-pixel-pop' : ''"
            :style="animated ? { animationDelay: `${140 + idx * 16}ms` } : undefined"
          />

          <!-- Circuit Via Pads -->
          <rect
            v-for="([vx, vy], idx) in CIRCUIT_VIAS_Y"
            :key="`cvy-${idx}`"
            :x="vx - 0.5"
            :y="vy - 0.5"
            width="1"
            height="1"
            fill="var(--ui-bg)"
            stroke="var(--ui-primary)"
            stroke-width="0.3"
          />
          <rect
            v-for="([vx, vy], idx) in CIRCUIT_VIAS_G"
            :key="`cvg-${idx}`"
            :x="vx - 0.5"
            :y="vy - 0.5"
            width="1"
            height="1"
            fill="var(--ui-bg)"
            stroke="var(--ui-text-highlighted)"
            stroke-width="0.3"
          />
        </svg>

        <!-- MATRIX PIXEL MONOGRAM -->
        <svg
          v-else-if="preset === 'matrix'"
          width="100%"
          height="100%"
          viewBox="0 0 36 36"
          shape-rendering="crispEdges"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <g v-if="animated">
            <text
              v-for="(glyph, idx) in MATRIX_GLYPHS"
              :key="`mg-${idx}`"
              :x="glyph.x"
              :y="glyph.y"
              fill="var(--ui-primary)"
              class="font-mono text-[7px] font-bold logo-matrix-flash"
              :style="{ animationDelay: glyph.delay }"
            >
              {{ glyph.text }}
            </text>
          </g>

          <g
            transform="scale(3)"
            :class="animated ? 'logo-matrix-lock' : ''"
          >
            <rect
              v-for="([px, py], idx) in PIXEL_Y"
              :key="`mxy-${idx}`"
              :x="px"
              :y="py"
              width="1"
              height="1"
              fill="var(--ui-primary)"
            />
            <rect
              v-for="([px, py], idx) in PIXEL_G"
              :key="`mxg-${idx}`"
              :x="px"
              :y="py"
              width="1"
              height="1"
              fill="var(--ui-text-highlighted)"
            />
          </g>
        </svg>

        <!-- ARCHITECTURAL PIXEL MONOGRAM (default, terminal, stacked, blueprint, kernel) -->
        <svg
          v-else
          width="100%"
          height="100%"
          viewBox="0 0 12 12"
          shape-rendering="crispEdges"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <!-- Blueprint 3x3 grid lines -->
          <g
            v-if="preset === 'blueprint'"
            stroke="var(--ui-border-muted)"
            stroke-width="0.2"
          >
            <line
              x1="4"
              y1="0"
              x2="4"
              y2="12"
            />
            <line
              x1="8"
              y1="0"
              x2="8"
              y2="12"
            />
            <line
              x1="0"
              y1="4"
              x2="12"
              y2="4"
            />
            <line
              x1="0"
              y1="8"
              x2="12"
              y2="8"
            />
          </g>

          <!-- Pixel axis ticks -->
          <rect
            x="5.5"
            y="0"
            width="1"
            height="1"
            fill="var(--ui-border-accented)"
          />
          <rect
            x="5.5"
            y="11"
            width="1"
            height="1"
            fill="var(--ui-border-accented)"
          />
          <rect
            x="0"
            y="5.5"
            width="1"
            height="1"
            fill="var(--ui-border-accented)"
          />
          <rect
            x="11"
            y="5.5"
            width="1"
            height="1"
            fill="var(--ui-border-accented)"
          />

          <!-- Corner status pixel -->
          <rect
            x="10"
            y="1"
            width="1"
            height="1"
            fill="var(--ui-primary)"
            :class="animated ? 'logo-node-pulse-steps' : ''"
          />

          <!-- Pixel Y -->
          <rect
            v-for="([px, py], idx) in PIXEL_Y"
            :key="`ay-${idx}`"
            :x="px"
            :y="py"
            width="1"
            height="1"
            fill="var(--ui-primary)"
            :class="animated ? 'logo-pixel-pop' : ''"
            :style="animated ? { animationDelay: `${idx * 20}ms` } : undefined"
          />

          <!-- Pixel G -->
          <rect
            v-for="([px, py], idx) in PIXEL_G"
            :key="`ag-${idx}`"
            :x="px"
            :y="py"
            width="1"
            height="1"
            fill="var(--ui-text-highlighted)"
            :class="animated ? 'logo-pixel-pop' : ''"
            :style="animated ? { animationDelay: `${140 + idx * 16}ms` } : undefined"
          />
        </svg>

        <div
          v-if="preset === 'blueprint' && animated"
          class="pointer-events-none absolute inset-x-0 top-0 h-1 bg-primary/45 logo-blueprint-scan"
        />
      </div>

      <!-- PIXELATED WORDMARK & TAGLINE (ALL PRESETS) -->
      <div
        v-if="resolved.showWordmark"
        class="flex flex-col justify-center"
      >
        <div class="flex items-center gap-1.5">
          <!-- Pixel ">_" prompt for terminal preset -->
          <svg
            v-if="preset === 'terminal'"
            width="14"
            height="10"
            viewBox="0 0 7 5"
            shape-rendering="crispEdges"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            class="shrink-0"
            aria-hidden="true"
          >
            <rect
              x="0"
              y="0"
              width="1"
              height="1"
              fill="var(--ui-primary)"
            />
            <rect
              x="1"
              y="1"
              width="1"
              height="1"
              fill="var(--ui-primary)"
            />
            <rect
              x="2"
              y="2"
              width="1"
              height="1"
              fill="var(--ui-primary)"
            />
            <rect
              x="1"
              y="3"
              width="1"
              height="1"
              fill="var(--ui-primary)"
            />
            <rect
              x="0"
              y="4"
              width="1"
              height="1"
              fill="var(--ui-primary)"
            />
            <rect
              x="4"
              y="4"
              width="3"
              height="1"
              fill="var(--ui-primary)"
            />
          </svg>

          <div
            class="flex flex-col"
            :class="resolved.dims.blockW"
          >
            <!-- Pixel Wordmark SVG: Yebei-Gideon -->
            <svg
              :width="resolved.dims.wordmarkW"
              :height="resolved.dims.wordmarkH"
              :viewBox="`0 0 ${WORDMARK_PIXEL_DATA.viewBoxW} 7`"
              preserveAspectRatio="xMinYMid meet"
              shape-rendering="crispEdges"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              class="w-full overflow-visible"
              aria-hidden="true"
            >
              <rect
                v-for="(px, idx) in WORDMARK_PIXEL_DATA.rects"
                :key="`wm-${idx}`"
                :x="px.x"
                :y="px.y"
                :width="px.w"
                :height="px.h"
                :fill="px.accent ? 'var(--ui-primary)' : 'var(--ui-text-highlighted)'"
                :class="animated ? 'logo-pixel-pop' : ''"
                :style="animated ? { animationDelay: `${px.delay}ms` } : undefined"
              />

              <rect
                v-if="resolved.showCursor"
                :x="WORDMARK_PIXEL_DATA.cursorX"
                y="0"
                width="2"
                height="7"
                fill="var(--ui-primary)"
                :class="animated ? 'logo-node-pulse-steps' : ''"
              />
            </svg>

            <!-- Pixel Tagline SVG -->
            <svg
              v-if="resolved.showTagline && tagline"
              :width="resolved.dims.wordmarkW"
              :height="resolved.dims.taglineH"
              :viewBox="`0 0 ${taglinePixelData.viewBoxW} 5`"
              preserveAspectRatio="xMinYMid meet"
              shape-rendering="crispEdges"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              class="w-full mt-1.5 overflow-visible text-muted transition-colors group-hover:text-toned"
              :class="animated ? 'logo-meta-fade' : ''"
              aria-hidden="true"
            >
              <rect
                v-for="(px, idx) in taglinePixelData.rects"
                :key="`tl-${idx}`"
                :x="px.x"
                :y="px.y"
                :width="px.w"
                :height="px.h"
                fill="currentColor"
              />
            </svg>
          </div>

          <!-- Pixel "[OK]" badge for kernel preset -->
          <span
            v-if="preset === 'kernel'"
            class="ml-1.5 inline-flex items-center px-1.5 py-1 bg-primary/10 border border-primary/30 leading-none shrink-0"
          >
            <svg
              width="22"
              height="6"
              viewBox="0 0 15 5"
              shape-rendering="crispEdges"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <!-- [ -->
              <rect
                x="0"
                y="0"
                width="2"
                height="1"
                fill="var(--ui-primary)"
              />
              <rect
                x="0"
                y="1"
                width="1"
                height="3"
                fill="var(--ui-primary)"
              />
              <rect
                x="0"
                y="4"
                width="2"
                height="1"
                fill="var(--ui-primary)"
              />
              <!-- O -->
              <rect
                x="4"
                y="0"
                width="1"
                height="1"
                fill="var(--ui-primary)"
              />
              <rect
                x="3"
                y="1"
                width="1"
                height="3"
                fill="var(--ui-primary)"
              />
              <rect
                x="5"
                y="1"
                width="1"
                height="3"
                fill="var(--ui-primary)"
              />
              <rect
                x="4"
                y="4"
                width="1"
                height="1"
                fill="var(--ui-primary)"
              />
              <!-- K -->
              <rect
                x="8"
                y="0"
                width="1"
                height="5"
                fill="var(--ui-primary)"
              />
              <rect
                x="10"
                y="0"
                width="1"
                height="2"
                fill="var(--ui-primary)"
              />
              <rect
                x="9"
                y="2"
                width="1"
                height="1"
                fill="var(--ui-primary)"
              />
              <rect
                x="10"
                y="3"
                width="1"
                height="2"
                fill="var(--ui-primary)"
              />
              <!-- ] -->
              <rect
                x="13"
                y="0"
                width="2"
                height="1"
                fill="var(--ui-primary)"
              />
              <rect
                x="14"
                y="1"
                width="1"
                height="3"
                fill="var(--ui-primary)"
              />
              <rect
                x="13"
                y="4"
                width="2"
                height="1"
                fill="var(--ui-primary)"
              />
            </svg>
          </span>
        </div>
      </div>
    </div>
  </component>
</template>
