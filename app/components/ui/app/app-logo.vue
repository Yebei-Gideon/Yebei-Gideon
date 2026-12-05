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

const CIRCUIT_VIAS_Y: [number, number][] = [
  [7, 8],
  [16, 8],
  [11.5, 16.5],
  [11.5, 28],
];

const CIRCUIT_VIAS_G: [number, number][] = [
  [29, 11],
  [19.5, 11],
  [19.5, 27],
  [29, 27],
  [29, 19.5],
  [24, 19.5],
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

const SIZE_CLASSES: Record<LogoSize, {
  box: string;
  gap: string;
  blockW: string;
  wordmarkW: number;
  wordmarkH: number;
  taglineClass: string;
}> = {
  sm: {
    box: 'size-9',
    gap: 'gap-2.5',
    blockW: 'w-[152px]',
    wordmarkW: 152,
    wordmarkH: 20,
    taglineClass: 'text-[8px] tracking-[0.04em]',
  },
  md: {
    box: 'size-10',
    gap: 'gap-3',
    blockW: 'w-[162px]',
    wordmarkW: 162,
    wordmarkH: 22,
    taglineClass: 'text-[8.5px] tracking-[0.045em]',
  },
  lg: {
    box: 'size-12',
    gap: 'gap-3.5',
    blockW: 'w-[180px]',
    wordmarkW: 180,
    wordmarkH: 25,
    taglineClass: 'text-[9px] tracking-[0.05em]',
  },
  xl: {
    box: 'size-16',
    gap: 'gap-4.5',
    blockW: 'w-[204px]',
    wordmarkW: 204,
    wordmarkH: 29,
    taglineClass: 'text-[10px] tracking-[0.055em]',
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
  const isMonoWordmark = props.preset === 'pixel' || props.preset === 'terminal' || props.preset === 'kernel';

  return {
    size: activeSize,
    dims: SIZE_CLASSES[activeSize],
    showIcon,
    showWordmark,
    showTagline,
    showCursor,
    isStacked,
    isMonoWordmark,
    taglineText: props.tagline,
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
        resolved.isMonoWordmark ? 'px-2.5 py-1.5 surface-panel border border-default' : '',
        preset === 'terminal' ? 'px-2.5 py-1.5 surface-panel border border-default' : '',
        preset === 'kernel' ? 'px-2.5 py-1.5 surface-panel border border-default' : '',
        preset === 'blueprint' ? 'px-2.5 py-1.5 surface-panel border border-default' : '',
      ]"
    >
      <!-- ICON CELL -->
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

        <!-- MORPH MONOGRAM -->
        <svg
          v-else-if="preset === 'morph'"
          width="100%"
          height="100%"
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <rect
            x="4"
            y="4"
            width="28"
            height="28"
            stroke="var(--ui-border-accented)"
            stroke-width="0.75"
            stroke-dasharray="4 4"
          />
          <path
            d="M7 8 L11.5 16.5 L16 8 L11.5 16.5 L11.5 28"
            stroke="var(--ui-primary)"
            stroke-width="2.25"
            stroke-linecap="square"
            stroke-linejoin="miter"
          >
            <animate
              v-if="animated"
              attributeName="d"
              dur="4.2s"
              repeatCount="indefinite"
              calcMode="spline"
              keyTimes="0;0.35;0.5;0.85;1"
              keySplines="0.4 0 0.2 1; 0.4 0 0.2 1; 0.4 0 0.2 1; 0.4 0 0.2 1"
              values="
                M7 8 L11.5 16.5 L16 8 L11.5 16.5 L11.5 28;
                M7 8 L11.5 16.5 L16 8 L11.5 16.5 L11.5 28;
                M14 8 L8 8 L8 18 L8 28 L14 28;
                M7 8 L11.5 16.5 L16 8 L11.5 16.5 L11.5 28;
                M7 8 L11.5 16.5 L16 8 L11.5 16.5 L11.5 28
              "
            />
          </path>
          <path
            d="M29 11 L19.5 11 L19.5 27 L29 27 L29 19.5 L24 19.5"
            stroke="var(--ui-text-highlighted)"
            stroke-width="2.25"
            stroke-linecap="square"
            stroke-linejoin="miter"
          >
            <animate
              v-if="animated"
              attributeName="d"
              dur="4.2s"
              repeatCount="indefinite"
              calcMode="spline"
              keyTimes="0;0.35;0.5;0.85;1"
              keySplines="0.4 0 0.2 1; 0.4 0 0.2 1; 0.4 0 0.2 1; 0.4 0 0.2 1"
              values="
                M29 11 L19.5 11 L19.5 27 L29 27 L29 19.5 L24 19.5;
                M29 11 L19.5 11 L19.5 27 L29 27 L29 19.5 L24 19.5;
                M22 8 L28 8 L28 28 L22 28 L22 18 L22 18;
                M29 11 L19.5 11 L19.5 27 L29 27 L29 19.5 L24 19.5;
                M29 11 L19.5 11 L19.5 27 L29 27 L29 19.5 L24 19.5
              "
            />
          </path>
          <rect
            x="16.5"
            y="16.5"
            width="3"
            height="3"
            fill="var(--ui-primary)"
            opacity="0"
          >
            <animate
              v-if="animated"
              attributeName="opacity"
              dur="4.2s"
              repeatCount="indefinite"
              values="0;0;1;0;0"
              keyTimes="0;0.35;0.5;0.85;1"
            />
          </rect>
        </svg>

        <!-- CIRCUIT MONOGRAM -->
        <svg
          v-else-if="preset === 'circuit'"
          width="100%"
          height="100%"
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M0 11H4M0 25H4M32 11H36M32 25H36"
            stroke="var(--ui-border-accented)"
            stroke-width="1"
          />

          <path
            d="M7 8L11.5 16.5L16 8M11.5 16.5V28"
            stroke="var(--ui-primary)"
            stroke-width="2"
            stroke-linecap="square"
            :class="animated ? 'logo-stroke-y' : ''"
          />
          <path
            d="M29 11H19.5V27H29V19.5H24"
            stroke="var(--ui-text-highlighted)"
            stroke-width="2"
            stroke-linecap="square"
            :class="animated ? 'logo-stroke-g' : ''"
          />

          <path
            v-if="animated"
            d="M29 11H19.5V27H29V19.5H24"
            stroke="var(--ui-primary)"
            stroke-width="2"
            stroke-dasharray="10 52"
            class="logo-circuit-pulse"
          />

          <rect
            v-for="([vx, vy], idx) in CIRCUIT_VIAS_Y"
            :key="`vy-${idx}`"
            :x="vx - 1.5"
            :y="vy - 1.5"
            width="3"
            height="3"
            fill="var(--ui-bg)"
            stroke="var(--ui-primary)"
            stroke-width="1"
          />
          <rect
            v-for="([vx, vy], idx) in CIRCUIT_VIAS_G"
            :key="`vg-${idx}`"
            :x="vx - 1.5"
            :y="vy - 1.5"
            width="3"
            height="3"
            fill="var(--ui-bg)"
            stroke="var(--ui-text-highlighted)"
            stroke-width="1"
          />
        </svg>

        <!-- MATRIX MONOGRAM -->
        <svg
          v-else-if="preset === 'matrix'"
          width="100%"
          height="100%"
          viewBox="0 0 36 36"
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

          <g :class="animated ? 'logo-matrix-lock' : ''">
            <path
              d="M7 8L11.5 16.5L16 8M11.5 16.5V28"
              stroke="var(--ui-primary)"
              stroke-width="2.25"
              stroke-linecap="square"
              stroke-linejoin="miter"
            />
            <path
              d="M29 11H19.5V27H29V19.5H24"
              stroke="var(--ui-text-highlighted)"
              stroke-width="2.25"
              stroke-linecap="square"
              stroke-linejoin="miter"
            />
          </g>
        </svg>

        <!-- ARCHITECTURAL VECTOR MONOGRAM (default, terminal, stacked, blueprint, kernel) -->
        <svg
          v-else
          width="100%"
          height="100%"
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <g
            v-if="preset === 'blueprint'"
            stroke="var(--ui-border-muted)"
            stroke-width="0.6"
          >
            <line
              x1="12"
              y1="0"
              x2="12"
              y2="36"
            />
            <line
              x1="24"
              y1="0"
              x2="24"
              y2="36"
            />
            <line
              x1="0"
              y1="12"
              x2="36"
              y2="12"
            />
            <line
              x1="0"
              y1="24"
              x2="36"
              y2="24"
            />
          </g>

          <path
            d="M18 2V5M18 31V34M2 18H5M31 18H34"
            stroke="var(--ui-border-accented)"
            stroke-width="1"
          />

          <rect
            x="31"
            y="3"
            width="2"
            height="2"
            fill="var(--ui-primary)"
            :class="animated ? 'logo-node-pulse' : ''"
          />

          <path
            d="M7 8L11.5 16.5L16 8M11.5 16.5V28"
            stroke="var(--ui-primary)"
            stroke-width="2.25"
            stroke-linecap="square"
            stroke-linejoin="miter"
            :class="animated ? 'logo-stroke-y' : ''"
          />

          <path
            d="M29 11H19.5V27H29V19.5H24"
            stroke="var(--ui-text-highlighted)"
            stroke-width="2.25"
            stroke-linecap="square"
            stroke-linejoin="miter"
            :class="animated ? 'logo-stroke-g' : ''"
          />
        </svg>

        <div
          v-if="preset === 'blueprint' && animated"
          class="pointer-events-none absolute inset-x-0 top-0 h-1 bg-primary/45 logo-blueprint-scan"
        />
      </div>

      <!-- WORDMARK & WIDTH-LOCKED TAGLINE -->
      <div
        v-if="resolved.showWordmark"
        class="flex flex-col justify-center"
      >
        <div class="flex items-center gap-1.5">
          <span
            v-if="preset === 'terminal'"
            class="font-mono text-xs font-bold text-primary"
          >
            &gt;_
          </span>

          <div
            class="flex flex-col"
            :class="resolved.dims.blockW"
          >
            <svg
              :width="resolved.dims.wordmarkW"
              :height="resolved.dims.wordmarkH"
              viewBox="0 0 130 22"
              preserveAspectRatio="xMinYMid meet"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              class="w-full overflow-visible"
              aria-hidden="true"
            >
              <text
                x="0"
                y="17"
                fill="var(--ui-text-highlighted)"
                :class="[
                  resolved.isMonoWordmark ? 'font-mono text-[15px] font-bold tracking-tight' : 'font-display text-[18px] font-bold tracking-tight',
                  animated ? 'logo-wordmark-reveal' : '',
                ]"
              >
                Yebei<tspan fill="var(--ui-primary)">-</tspan>Gideon
              </text>

              <rect
                v-if="resolved.showCursor"
                :x="animated ? 0 : 114"
                y="3"
                :width="resolved.isMonoWordmark ? 6 : 2"
                height="15"
                fill="var(--ui-primary)"
                :class="animated ? 'logo-cursor' : ''"
              />
            </svg>

            <span
              v-if="resolved.showTagline"
              class="block w-full truncate font-mono uppercase text-muted leading-none mt-1 transition-colors group-hover:text-toned"
              :class="[
                resolved.dims.taglineClass,
                animated ? 'logo-meta-fade' : '',
              ]"
            >
              {{ resolved.taglineText }}
            </span>
          </div>

          <span
            v-if="preset === 'kernel'"
            class="ml-1.5 inline-flex items-center gap-1 px-1.5 py-0.5 bg-primary/10 border border-primary/30 font-mono text-[8px] font-semibold text-primary leading-none"
          >
            [OK]
          </span>
        </div>
      </div>
    </div>
  </component>
</template>
