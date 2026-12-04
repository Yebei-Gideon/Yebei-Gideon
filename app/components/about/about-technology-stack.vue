<script setup lang="ts">
import { usePreferredReducedMotion } from '@vueuse/core';

defineOptions({
  name: 'AboutTechnologyStack',
});

const props = withDefaults(defineProps<Props>(), {
  defaultSpeedPxPerSec: 34,
  pauseOnHover: true,
  pauseOnFocus: true,
  pauseOnTouch: true,
  alternateDirection: true,
  items: () => [
    { name: 'TypeScript', discipline: 'Languages', familiarity: 'Core' },
    { name: 'JavaScript', discipline: 'Languages', familiarity: 'Core' },
    { name: 'Vue.js', discipline: 'Frontend', familiarity: 'Core' },
    { name: 'Nuxt', discipline: 'Frontend', familiarity: 'Core' },
    { name: 'Tailwind CSS', discipline: 'Frontend', familiarity: 'Core' },
    { name: 'HTML5 & CSS3', discipline: 'Frontend', familiarity: 'Core' },
    { name: 'Node.js', discipline: 'Backend', familiarity: 'Core' },
    { name: 'NestJS', discipline: 'Backend', familiarity: 'Core' },
    { name: 'REST APIs', discipline: 'Backend', familiarity: 'Core' },
    { name: 'PostgreSQL', discipline: 'Databases', familiarity: 'Core' },
    { name: 'Prisma', discipline: 'Databases', familiarity: 'Core' },
    { name: 'Supabase', discipline: 'Databases', familiarity: 'Core' },
    { name: 'Linux', discipline: 'Infrastructure', familiarity: 'Core' },
    { name: 'Git & GitHub', discipline: 'Infrastructure', familiarity: 'Core' },
    { name: 'Bun', discipline: 'Infrastructure', familiarity: 'Core' },
    { name: 'Authentication & Sessions', discipline: 'Security', familiarity: 'Core' },

    { name: 'Python', discipline: 'Languages', familiarity: 'Working' },
    { name: 'C / C++', discipline: 'Languages', familiarity: 'Working' },
    { name: 'Java', discipline: 'Languages', familiarity: 'Working' },
    { name: 'Fastify', discipline: 'Backend', familiarity: 'Working' },
    { name: 'SQLite', discipline: 'Databases', familiarity: 'Working' },
    { name: 'ESP32', discipline: 'Embedded & IoT', familiarity: 'Working' },
    { name: 'ESP32-S3', discipline: 'Embedded & IoT', familiarity: 'Working' },
    { name: 'ESP-IDF', discipline: 'Embedded & IoT', familiarity: 'Working' },
    { name: 'MQTT', discipline: 'Embedded & IoT', familiarity: 'Working' },
    { name: 'Docker', discipline: 'Infrastructure', familiarity: 'Working' },
    { name: 'Bash', discipline: 'Infrastructure', familiarity: 'Working' },
    { name: 'Application Security', discipline: 'Security', familiarity: 'Working' },
    { name: 'API Hardening', discipline: 'Security', familiarity: 'Working' },
    { name: 'Signed OTA Firmware', discipline: 'Security', familiarity: 'Working' },

    { name: 'Kotlin', discipline: 'Languages', familiarity: 'Exploring' },
    { name: 'Rust', discipline: 'Languages', familiarity: 'Exploring' },
    { name: 'FreeRTOS', discipline: 'Embedded & IoT', familiarity: 'Exploring' },
    { name: 'eBPF & Linux Tracing', discipline: 'Security', familiarity: 'Exploring' },
    { name: 'Hardware Root of Trust', discipline: 'Security', familiarity: 'Exploring' },
  ],
  tierConfigs: () => [
    {
      tier: 'Core',
      index: '01',
      meaning: 'Used regularly in production projects',
      speedPxPerSec: 36,
      reverse: false,
    },
    {
      tier: 'Working',
      index: '02',
      meaning: 'Applied in active development and systems work',
      speedPxPerSec: 30,
      reverse: true,
    },
    {
      tier: 'Exploring',
      index: '03',
      meaning: 'Currently studied and prototyped in depth',
      speedPxPerSec: 26,
      reverse: false,
    },
  ],
});

export type FamiliarityTier = 'Core' | 'Working' | 'Exploring';

export interface TechItem {
  name: string;
  discipline: string;
  familiarity: FamiliarityTier;
}

export interface TierMarqueeConfig {
  tier: FamiliarityTier;
  index: string;
  meaning: string;
  speedPxPerSec: number;
  reverse?: boolean;
  pauseOnHover?: boolean;
  pauseOnFocus?: boolean;
  pauseOnTouch?: boolean;
}

interface Props {
  defaultSpeedPxPerSec?: number;
  pauseOnHover?: boolean;
  pauseOnFocus?: boolean;
  pauseOnTouch?: boolean;
  alternateDirection?: boolean;
  items?: TechItem[];
  tierConfigs?: TierMarqueeConfig[];
}

const sectionMeta = {
  eyebrow: '06 // Technical Stack',
  heading: 'Languages, frameworks, infrastructure, and security tools.',
  description:
    'Grouped by working familiarity across web, backend, embedded, and security layers. Hover any category row to pause, or scroll and drag manually.',
};

const preferredMotion = usePreferredReducedMotion();
const reduceMotion = computed(() => preferredMotion.value === 'reduce');

interface TierGroup extends TierMarqueeConfig {
  items: TechItem[];
  resolvedReverse: boolean;
  resolvedPauseOnHover: boolean;
  resolvedPauseOnFocus: boolean;
  resolvedPauseOnTouch: boolean;
}

const groupedTiers = computed<TierGroup[]>(() =>
  props.tierConfigs.map((cfg, idx) => ({
    ...cfg,
    speedPxPerSec: cfg.speedPxPerSec || props.defaultSpeedPxPerSec,
    resolvedReverse: cfg.reverse ?? (props.alternateDirection
      ? idx % 2 === 1
      : false),
    resolvedPauseOnHover: cfg.pauseOnHover ?? props.pauseOnHover,
    resolvedPauseOnFocus: cfg.pauseOnFocus ?? props.pauseOnFocus,
    resolvedPauseOnTouch: cfg.pauseOnTouch ?? props.pauseOnTouch,
    items: props.items.filter(item => item.familiarity === cfg.tier),
  })));

const viewportRefs = ref<Record<string, HTMLElement | null>>({});
const baseTrackRefs = ref<Record<string, HTMLElement | null>>({});

const repeatCounts = reactive<Record<string, number>>({
  Core: 2,
  Working: 2,
  Exploring: 4,
});
const baseWidths = reactive<Record<string, number>>({});
const offsets = reactive<Record<string, number>>({});
const smoothTransition = reactive<Record<string, boolean>>({});

const pausedByHover = reactive<Record<string, boolean>>({});
const pausedByFocus = reactive<Record<string, boolean>>({});
const pausedByTouch = reactive<Record<string, boolean>>({});
const draggingState = reactive<Record<string, boolean>>({});

const dragStartX: Record<string, number> = {};
const dragStartOffset: Record<string, number> = {};

function setViewportRef(tier: string, el: Element | ComponentPublicInstance | null) {
  viewportRefs.value[tier] = el instanceof HTMLElement
    ? el
    : null;
}

function setBaseTrackRef(tier: string, el: Element | ComponentPublicInstance | null) {
  baseTrackRefs.value[tier] = el instanceof HTMLElement
    ? el
    : null;
}

function wrapOffset(value: number, width: number): number {
  if (width <= 0)
    return 0;
  return ((value % width) + width) % width;
}

function measureTracks() {
  for (const group of groupedTiers.value) {
    const viewport = viewportRefs.value[group.tier];
    const baseTrack = baseTrackRefs.value[group.tier];
    if (!viewport || !baseTrack)
      continue;

    const vw = viewport.clientWidth;
    const bw = baseTrack.getBoundingClientRect().width;
    if (bw > 0) {
      baseWidths[group.tier] = bw;
      repeatCounts[group.tier] = Math.max(2, Math.ceil((vw * 2) / bw) + 1);
      offsets[group.tier] = wrapOffset(offsets[group.tier] ?? 0, bw);
    }
  }
}

function isRowPaused(group: TierGroup): boolean {
  if (reduceMotion.value)
    return true;
  if (draggingState[group.tier])
    return true;
  if (group.resolvedPauseOnHover && pausedByHover[group.tier])
    return true;
  if (group.resolvedPauseOnFocus && pausedByFocus[group.tier])
    return true;
  if (group.resolvedPauseOnTouch && pausedByTouch[group.tier])
    return true;
  return false;
}

function handleWheel(tier: string, event: WheelEvent) {
  const bw = baseWidths[tier] ?? 0;
  if (bw <= 0)
    return;

  const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY)
    ? event.deltaX
    : event.deltaY;
  if (delta !== 0) {
    smoothTransition[tier] = false;
    offsets[tier] = wrapOffset((offsets[tier] ?? 0) + delta, bw);
    event.preventDefault();
  }
}

function handlePointerDown(tier: string, event: PointerEvent) {
  const viewport = viewportRefs.value[tier];
  if (!viewport)
    return;

  smoothTransition[tier] = false;
  draggingState[tier] = true;
  dragStartX[tier] = event.clientX;
  dragStartOffset[tier] = offsets[tier] ?? 0;
  viewport.setPointerCapture(event.pointerId);
}

function handlePointerMove(tier: string, event: PointerEvent) {
  if (!draggingState[tier])
    return;
  const bw = baseWidths[tier] ?? 0;
  if (bw <= 0)
    return;

  const delta = event.clientX - (dragStartX[tier] ?? 0);
  offsets[tier] = wrapOffset((dragStartOffset[tier] ?? 0) - delta, bw);
}

function handlePointerUp(tier: string, event: PointerEvent) {
  if (!draggingState[tier])
    return;
  draggingState[tier] = false;
  const viewport = viewportRefs.value[tier];
  if (viewport && viewport.hasPointerCapture(event.pointerId))
    viewport.releasePointerCapture(event.pointerId);
}

function stepScroll(tier: string, direction: -1 | 1) {
  const bw = baseWidths[tier] ?? 0;
  if (bw <= 0)
    return;

  smoothTransition[tier] = true;
  offsets[tier] = wrapOffset((offsets[tier] ?? 0) + direction * 260, bw);
  window.setTimeout(() => {
    smoothTransition[tier] = false;
  }, 320);
}

let rafId: number | null = null;
let lastTimestamp = 0;
let resizeObserver: ResizeObserver | null = null;

function tick(timestamp: number) {
  if (!lastTimestamp)
    lastTimestamp = timestamp;
  const dt = Math.min((timestamp - lastTimestamp) / 1000, 0.05);
  lastTimestamp = timestamp;

  for (const group of groupedTiers.value) {
    if (isRowPaused(group) || smoothTransition[group.tier])
      continue;

    const bw = baseWidths[group.tier] ?? 0;
    if (bw <= 0)
      continue;

    const delta = group.speedPxPerSec * dt * (group.resolvedReverse
      ? -1
      : 1);
    offsets[group.tier] = wrapOffset((offsets[group.tier] ?? 0) + delta, bw);
  }

  rafId = requestAnimationFrame(tick);
}

onMounted(async () => {
  await nextTick();
  measureTracks();

  if (typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(() => {
      measureTracks();
    });
    for (const group of groupedTiers.value) {
      const viewport = viewportRefs.value[group.tier];
      const baseTrack = baseTrackRefs.value[group.tier];
      if (viewport)
        resizeObserver.observe(viewport);
      if (baseTrack)
        resizeObserver.observe(baseTrack);
    }
  }

  rafId = requestAnimationFrame(tick);
});

onBeforeUnmount(() => {
  if (rafId !== null)
    cancelAnimationFrame(rafId);
  resizeObserver?.disconnect();
});

function reveal(delayMs: number) {
  if (reduceMotion.value) {
    return {
      initial: { opacity: 1, y: 0 },
      visibleOnce: { opacity: 1, y: 0 },
    };
  }

  return {
    initial: { opacity: 0, y: 12 },
    visibleOnce: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 280,
        damping: 28,
        mass: 0.9,
        delay: delayMs,
      },
    },
  };
}
</script>

<template>
  <section
    aria-labelledby="about-stack-heading"
    class="pt-8 sm:pt-10 md:pt-12 lg:pt-16"
  >
    <div class="border-y border-x-0 sm:border border-default bg-transparent text-left">
      <div
        v-motion="reveal(0)"
        class="px-4 py-5 sm:px-8 sm:py-7 md:px-10 border-b border-default flex flex-col lg:flex-row lg:items-end justify-between gap-6"
      >
        <div class="max-w-2xl space-y-1.5">
          <p class="font-mono text-[11px] sm:text-xs uppercase tracking-wider text-primary font-medium">
            {{ sectionMeta.eyebrow }}
          </p>
          <h2
            id="about-stack-heading"
            class="font-display text-2xl sm:text-3xl font-bold tracking-tight text-highlighted leading-tight"
          >
            {{ sectionMeta.heading }}
          </h2>
        </div>

        <p class="max-w-md text-sm text-muted leading-relaxed">
          {{ sectionMeta.description }}
        </p>
      </div>

      <div class="divide-y divide-default">
        <div
          v-for="(group, idx) in groupedTiers"
          :key="group.tier"
          v-motion="reveal(50 + idx * 45)"
          class="divide-y divide-default"
          @mouseenter="pausedByHover[group.tier] = true"
          @mouseleave="pausedByHover[group.tier] = false"
          @focusin="pausedByFocus[group.tier] = true"
          @focusout="pausedByFocus[group.tier] = false"
          @touchstart.passive="pausedByTouch[group.tier] = true"
          @touchend.passive="pausedByTouch[group.tier] = false"
          @touchcancel.passive="pausedByTouch[group.tier] = false"
        >
          <div class="px-4 py-3.5 sm:px-8 flex flex-wrap items-center justify-between gap-3">
            <div class="flex flex-wrap items-center gap-x-3 gap-y-1 min-w-0">
              <span class="font-mono text-xs font-semibold text-primary shrink-0">
                {{ group.index }} //
              </span>
              <span class="px-2 py-0.5 border border-default font-mono text-[11px] uppercase tracking-wider font-semibold text-highlighted shrink-0">
                {{ group.tier }}
              </span>
              <span class="font-mono text-xs text-muted">
                {{ group.meaning }}
              </span>
            </div>

            <div class="flex items-center gap-2 shrink-0">
              <span class="font-mono text-[10px] uppercase tracking-wider text-muted hidden sm:inline">
                {{ isRowPaused(group) ? 'Paused' : 'Auto' }} · {{ String(group.items.length).padStart(2, '0') }}
              </span>

              <div class="inline-flex border border-default divide-x divide-default">
                <button
                  type="button"
                  :aria-label="`Scroll ${group.tier} technologies left`"
                  class="size-7 inline-flex items-center justify-center text-muted hover:text-highlighted transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  @click="stepScroll(group.tier, -1)"
                >
                  <UIcon
                    name="i-lucide-chevron-left"
                    class="size-3.5"
                    aria-hidden="true"
                  />
                </button>
                <button
                  type="button"
                  :aria-label="`Scroll ${group.tier} technologies right`"
                  class="size-7 inline-flex items-center justify-center text-muted hover:text-highlighted transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  @click="stepScroll(group.tier, 1)"
                >
                  <UIcon
                    name="i-lucide-chevron-right"
                    class="size-3.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </div>

          <div
            :ref="el => setViewportRef(group.tier, el)"
            tabindex="0"
            role="region"
            :aria-label="`${group.tier} technologies marquee. Scroll horizontally or use arrow buttons.`"
            class="overflow-hidden select-none touch-pan-y cursor-grab active:cursor-grabbing focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
            @wheel="handleWheel(group.tier, $event)"
            @keydown.left.prevent="stepScroll(group.tier, -1)"
            @keydown.right.prevent="stepScroll(group.tier, 1)"
            @pointerdown="handlePointerDown(group.tier, $event)"
            @pointermove="handlePointerMove(group.tier, $event)"
            @pointerup="handlePointerUp(group.tier, $event)"
            @pointercancel="handlePointerUp(group.tier, $event)"
          >
            <div
              class="flex w-max will-change-transform"
              :class="smoothTransition[group.tier] ? 'transition-transform duration-300 ease-out' : ''"
              :style="{ transform: `translate3d(-${(offsets[group.tier] ?? 0).toFixed(2)}px, 0, 0)` }"
            >
              <ul
                v-for="copyIndex in (repeatCounts[group.tier] ?? 2)"
                :key="`${group.tier}-copy-${copyIndex}`"
                :ref="copyIndex === 1 ? (el => setBaseTrackRef(group.tier, el)) : undefined"
                :aria-hidden="copyIndex > 1 ? 'true' : undefined"
                class="flex shrink-0 divide-x divide-default border-r border-default list-none m-0 p-0"
              >
                <li
                  v-for="tech in group.items"
                  :key="`${group.tier}-${copyIndex}-${tech.name}`"
                  class="px-5 py-4 sm:px-6 sm:py-4.5 flex items-center gap-2.5 shrink-0"
                >
                  <span class="font-mono text-xs sm:text-[13px] font-medium text-highlighted whitespace-nowrap">
                    {{ tech.name }}
                  </span>
                  <span class="font-mono text-[10px] uppercase tracking-wider text-muted whitespace-nowrap">
                    {{ tech.discipline }}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
