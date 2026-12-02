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
    box: 'size-8',
    gap: 'gap-2.5',
    blockW: 'w-[126px]',
    wordmarkW: 126,
    wordmarkH: 19,
    taglineClass: 'text-[6.5px] tracking-[0.045em]',
  },
  md: {
    box: 'size-10',
    gap: 'gap-3.5',
    blockW: 'w-[142px]',
    wordmarkW: 142,
    wordmarkH: 22,
    taglineClass: 'text-[7.25px] tracking-[0.055em]',
  },
  lg: {
    box: 'size-12',
    gap: 'gap-4',
    blockW: 'w-[162px]',
    wordmarkW: 162,
    wordmarkH: 25,
    taglineClass: 'text-[8.25px] tracking-[0.06em]',
  },
  xl: {
    box: 'size-16',
    gap: 'gap-5',
    blockW: 'w-[186px]',
    wordmarkW: 186,
    wordmarkH: 29,
    taglineClass: 'text-[9.5px] tracking-[0.065em]',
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

const clipId = useId();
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
    class="group inline-flex select-none"
    :class="interactive ? 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary' : ''"
    @mouseenter="replay"
  >
    <div
      :key="`${preset}-${animationKey}`"
      class="relative inline-flex"
      :class="[
        resolved.isStacked ? 'flex-col items-start' : 'flex-row items-center',
        resolved.dims.gap,
        preset === 'terminal' ? 'px-3 py-1.5 bg-muted border border-default' : '',
        preset === 'kernel' ? 'px-3 py-2 bg-default border border-default' : '',
        preset === 'blueprint' ? 'p-3.5 bg-default border border-default' : '',
      ]"
    >
      <!-- ICON CELL -->
      <div
        v-if="resolved.showIcon"
        class="relative shrink-0 overflow-hidden bg-default border border-default transition-colors duration-200 group-hover:border-primary"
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
            fill="var(--color-jade-500)"
            :class="animated ? 'animate-[node-pulse_1.6s_steps(2)_infinite]' : ''"
          />
          <rect
            v-for="([px, py], idx) in PIXEL_Y"
            :key="`y-${idx}`"
            :x="px"
            :y="py"
            width="1"
            height="1"
            fill="var(--color-jade-500)"
            :class="animated ? 'animate-[pixel-pop_0.18s_steps(2)_both]' : ''"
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
            :class="animated ? 'animate-[pixel-pop_0.18s_steps(2)_both]' : ''"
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
            stroke="var(--color-jade-500)"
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
            fill="var(--color-jade-500)"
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

        <!-- CIRCUIT MONOGRAM (PCB Copper Traces + Solder Vias) -->
        <svg
          v-else-if="preset === 'circuit'"
          width="100%"
          height="100%"
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <!-- Bus Edge Pins -->
          <path
            d="M0 11H4M0 25H4M32 11H36M32 25H36"
            stroke="var(--ui-border-accented)"
            stroke-width="1"
          />

          <!-- Base Trace Paths -->
          <path
            d="M7 8L11.5 16.5L16 8M11.5 16.5V28"
            stroke="var(--color-jade-500)"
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

          <!-- Signal Pulse Overlay -->
          <path
            v-if="animated"
            d="M29 11H19.5V27H29V19.5H24"
            stroke="var(--color-jade-400)"
            stroke-width="2"
            stroke-dasharray="10 52"
            class="animate-[circuit-pulse_2s_linear_infinite]"
          />

          <!-- Solder Vias -->
          <rect
            v-for="([vx, vy], idx) in CIRCUIT_VIAS_Y"
            :key="`vy-${idx}`"
            :x="vx - 1.5"
            :y="vy - 1.5"
            width="3"
            height="3"
            fill="var(--ui-bg)"
            stroke="var(--color-jade-500)"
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

        <!-- MATRIX MONOGRAM (Binary/Hex Scramble -> Vector Lock) -->
        <svg
          v-else-if="preset === 'matrix'"
          width="100%"
          height="100%"
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <!-- Ephemeral Hex Glyphs -->
          <g v-if="animated">
            <text
              v-for="(glyph, idx) in MATRIX_GLYPHS"
              :key="`mg-${idx}`"
              :x="glyph.x"
              :y="glyph.y"
              fill="var(--color-jade-500)"
              class="font-mono text-[7px] font-bold animate-[matrix-flash_0.55s_steps(2)_both]"
              :style="{ animationDelay: glyph.delay }"
            >
              {{ glyph.text }}
            </text>
          </g>

          <!-- Locked Vector Monogram -->
          <g :class="animated ? 'animate-[matrix-lock_0.3s_ease_0.36s_both]' : ''">
            <path
              d="M7 8L11.5 16.5L16 8M11.5 16.5V28"
              stroke="var(--color-jade-500)"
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
            stroke="var(--ui-border)"
            stroke-width="0.5"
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
            fill="var(--color-jade-500)"
            :class="animated ? 'animate-[node-pulse_2.2s_ease-in-out_infinite]' : ''"
          />

          <path
            d="M7 8L11.5 16.5L16 8M11.5 16.5V28"
            stroke="var(--color-jade-500)"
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
          class="pointer-events-none absolute inset-x-0 top-0 h-1 bg-primary/45 animate-[blueprint-scan_2.4s_linear_infinite]"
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
              viewBox="0 0 120 22"
              preserveAspectRatio="xMinYMid meet"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              class="w-full overflow-visible"
              aria-hidden="true"
            >
              <defs>
                <clipPath :id="clipId">
                  <rect
                    x="0"
                    y="0"
                    :width="animated ? undefined : 120"
                    height="22"
                    :class="animated ? 'logo-type-clip' : ''"
                  />
                </clipPath>
              </defs>

              <text
                x="0"
                y="17"
                fill="var(--ui-text-highlighted)"
                :clip-path="`url(#${clipId})`"
                :class="resolved.isMonoWordmark ? 'font-mono text-[15px] font-bold tracking-tight' : 'font-display text-[18px] font-bold tracking-tight'"
              >
                Yebei<tspan fill="var(--color-jade-500)">-</tspan>Gideon
              </text>

              <rect
                v-if="resolved.showCursor"
                :x="animated ? 0 : 114"
                y="3"
                :width="resolved.isMonoWordmark ? 6 : 2"
                height="15"
                fill="var(--color-jade-500)"
                :class="animated ? 'logo-cursor' : ''"
              />
            </svg>

            <span
              v-if="resolved.showTagline"
              class="block w-full truncate font-mono uppercase text-muted leading-none mt-1"
              :class="[
                resolved.dims.taglineClass,
                animated ? 'animate-[meta-fade_0.4s_ease_0.85s_both]' : '',
              ]"
            >
              {{ resolved.taglineText }}
            </span>
          </div>

          <!-- Kernel Systemd [ OK ] Telemetry Pill -->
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

<style scoped>
@reference '~/assets/css/main.css';

@utility logo-stroke-y {
  stroke-dasharray: 42;
  stroke-dashoffset: 42;
  animation: draw-stroke 0.45s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

@utility logo-stroke-g {
  stroke-dasharray: 62;
  stroke-dashoffset: 62;
  animation: draw-stroke 0.55s cubic-bezier(0.22, 1, 0.36, 1) 0.14s forwards;
}

@utility logo-type-clip {
  width: 0px;
  animation: type-clip 0.84s steps(12, end) 0.28s forwards;
}

@utility logo-cursor {
  opacity: 0;
  animation:
    cursor-track 0.84s steps(12, end) 0.28s forwards,
    cursor-blink 0.85s steps(2, start) 1.12s infinite;
}

@keyframes draw-stroke {
  to {
    stroke-dashoffset: 0;
  }
}

@keyframes type-clip {
  from {
    width: 0px;
  }
  to {
    width: 112px;
  }
}

@keyframes cursor-track {
  0% {
    opacity: 1;
    transform: translateX(0px);
  }
  100% {
    opacity: 1;
    transform: translateX(114px);
  }
}

@keyframes cursor-blink {
  0%,
  49% {
    opacity: 1;
  }
  50%,
  100% {
    opacity: 0;
  }
}

@keyframes node-pulse {
  0%,
  100% {
    opacity: 0.35;
  }
  50% {
    opacity: 1;
  }
}

@keyframes meta-fade {
  from {
    opacity: 0;
    transform: translateY(2px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes pixel-pop {
  from {
    opacity: 0;
    transform: scale(0.4);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes blueprint-scan {
  0% {
    transform: translateY(-100%);
    opacity: 0;
  }
  20% {
    opacity: 0.85;
  }
  80% {
    opacity: 0.85;
  }
  100% {
    transform: translateY(1600%);
    opacity: 0;
  }
}

@keyframes circuit-pulse {
  from {
    stroke-dashoffset: 62;
  }
  to {
    stroke-dashoffset: 0;
  }
}

@keyframes matrix-flash {
  0% {
    opacity: 0;
  }
  30% {
    opacity: 1;
  }
  100% {
    opacity: 0;
  }
}

@keyframes matrix-lock {
  from {
    opacity: 0;
    transform: scale(0.92);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .logo-stroke-y,
  .logo-stroke-g {
    stroke-dashoffset: 0;
    animation: none;
  }

  .logo-type-clip {
    width: 112px;
    animation: none;
  }

  .logo-cursor {
    opacity: 1;
    transform: translateX(114px);
    animation: none;
  }
}
</style>
