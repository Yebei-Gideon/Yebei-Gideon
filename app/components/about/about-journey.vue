<script setup lang="ts">
import { useElementBounding, usePreferredReducedMotion, useWindowSize } from '@vueuse/core';

defineOptions({
  name: 'AboutJourney',
});

interface JourneyItem {
  index: string;
  timeframe: string;
  category: string;
  role: string;
  organization: string;
  description: string;
  link?: {
    label: string;
    to: string;
  };
}

const journey = {
  eyebrow: '07 // Experience & Education',
  heading: 'Academic foundation, technical training, and applied engineering.',
  summary:
    'Chronological milestones spanning Computer Science coursework, systems engineering training, full-stack product delivery, and open-source collaboration.',
  cta: {
    label: 'View Full Experience',
    to: '/experience',
  },
  milestones: [
    {
      index: '01',
      timeframe: 'Jan 2025 - Present',
      category: 'Work',
      role: 'Software Engineer',
      organization: 'NodeWave · Nairobi (Hybrid)',
      description:
        'Developing interactive telemetry dashboards, maintaining full-stack Nuxt and NestJS applications, and building ESP32 firmware with signed over-the-air update workflows.',
      link: {
        label: 'View Experience Details',
        to: '/experience',
      },
    },
    {
      index: '02',
      timeframe: 'Nov 2023 - Sep 2024',
      category: 'Program',
      role: 'Software Engineering',
      organization: 'ALX SE',
      description:
        'Completed intensive systems and full-stack software engineering training covering C, Python, Linux administration, Git workflows, networking, and backend APIs.',
      link: {
        label: 'View Experience Details',
        to: '/experience',
      },
    },
    {
      index: '03',
      timeframe: 'Sep 2022 - Dec 2026',
      category: 'Education',
      role: 'B.Sc. in Computer Science',
      organization: 'Kenyatta University',
      description:
        'Coursework and practical projects in algorithms, data structures, operating systems, computer networks, relational databases, and software engineering.',
      link: {
        label: 'View Academic Background',
        to: '/experience',
      },
    },
    {
      index: '04',
      timeframe: 'Ongoing',
      category: 'Open Source',
      role: 'Founder & Maintainer',
      organization: 'NOVA-RYZEX',
      description:
        'Coordinating collaborative software repositories, reviewing code, and maintaining public SDKs and technical documentation on GitHub.',
      link: {
        label: 'Explore Projects',
        to: '/projects',
      },
    },
  ] satisfies JourneyItem[],
};

const preferredMotion = usePreferredReducedMotion();
const reduceMotion = computed(() => preferredMotion.value === 'reduce');

const timelineRef = ref<HTMLElement | null>(null);
const itemRefs = ref<(HTMLElement | null)[]>([]);
const nodeProgressThresholds = ref<number[]>([0, 0.33, 0.66, 1]);

const { top, height } = useElementBounding(timelineRef);
const { height: windowHeight } = useWindowSize();

function setItemRef(idx: number, el: Element | ComponentPublicInstance | null) {
  itemRefs.value[idx] = el instanceof HTMLElement
    ? el
    : null;
}

function measureNodeThresholds() {
  const container = timelineRef.value;
  if (!container)
    return;

  const containerRect = container.getBoundingClientRect();
  const totalHeight = containerRect.height;
  if (totalHeight <= 0)
    return;

  nodeProgressThresholds.value = journey.milestones.map((_, idx) => {
    const itemEl = itemRefs.value[idx];
    if (!itemEl)
      return idx / Math.max(1, journey.milestones.length - 1);
    const offsetTop = itemEl.getBoundingClientRect().top - containerRect.top + 6;
    return Math.min(1, Math.max(0, offsetTop / totalHeight));
  });
}

const scrollProgress = computed(() => {
  if (reduceMotion.value)
    return 1;
  if (height.value <= 0)
    return 0;

  const triggerLine = windowHeight.value * 0.62;
  const raw = (triggerLine - top.value) / height.value;
  return Math.min(1, Math.max(0, raw));
});

function isNodeReached(idx: number): boolean {
  if (reduceMotion.value)
    return true;
  const threshold = nodeProgressThresholds.value[idx] ?? 0;
  return scrollProgress.value >= threshold - 0.01;
}

let resizeObserver: ResizeObserver | null = null;

onMounted(async () => {
  await nextTick();
  measureNodeThresholds();

  if (typeof ResizeObserver !== 'undefined' && timelineRef.value) {
    resizeObserver = new ResizeObserver(() => {
      measureNodeThresholds();
    });
    resizeObserver.observe(timelineRef.value);
  }
});

onBeforeUnmount(() => {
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
    aria-labelledby="about-journey-heading"
    class="pt-8 sm:pt-10 md:pt-12 lg:pt-16"
  >
    <div class="border-y border-x-0 sm:border border-default bg-transparent text-left">
      <div
        v-motion="reveal(0)"
        class="px-4 py-5 sm:px-8 sm:py-7 md:px-10 border-b border-default flex flex-col lg:flex-row lg:items-end justify-between gap-6"
      >
        <div class="max-w-2xl space-y-1.5">
          <p class="font-mono text-[11px] sm:text-xs uppercase tracking-wider text-primary font-medium">
            {{ journey.eyebrow }}
          </p>
          <h2
            id="about-journey-heading"
            class="font-display text-2xl sm:text-3xl font-bold tracking-tight text-highlighted leading-tight"
          >
            {{ journey.heading }}
          </h2>
        </div>

        <div class="max-w-md space-y-3.5 lg:text-left">
          <p class="text-sm text-muted leading-relaxed">
            {{ journey.summary }}
          </p>

          <UButton
            :to="journey.cta.to"
            color="neutral"
            variant="outline"
            size="md"
            icon="i-lucide-arrow-right"
            trailing
            class="rounded-none font-mono text-xs uppercase tracking-wider min-h-10 px-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {{ journey.cta.label }}
          </UButton>
        </div>
      </div>

      <div class="px-4 py-8 sm:px-8 sm:py-10 md:px-10 md:py-12">
        <div
          ref="timelineRef"
          class="relative"
        >
          <!-- Static base spine -->
          <span
            aria-hidden="true"
            class="absolute left-[5px] lg:left-[calc(50%-0.5px)] top-1.5 bottom-0 w-px bg-default"
          />

          <!-- Scroll-driven primary fill spine -->
          <span
            aria-hidden="true"
            class="absolute left-[5px] lg:left-[calc(50%-0.5px)] top-1.5 bottom-0 w-px bg-primary origin-top will-change-transform"
            :style="{ transform: `scaleY(${scrollProgress.toFixed(4)})` }"
          />

          <ol
            aria-label="Chronological engineering journey"
            class="relative"
          >
            <li
              v-for="(item, idx) in journey.milestones"
              :key="item.index"
              :ref="el => setItemRef(idx, el)"
              v-motion="reveal(60 + idx * 50)"
              class="relative grid grid-cols-1 lg:grid-cols-2 pl-8 lg:pl-0"
              :class="idx < journey.milestones.length - 1 ? 'pb-9 sm:pb-11' : ''"
            >
              <!-- Node marker centered on spine -->
              <span
                aria-hidden="true"
                class="absolute left-0 lg:left-[calc(50%-5.5px)] top-1.5 size-[11px] border z-10 transition-colors duration-200"
                :class="isNodeReached(idx)
                  ? 'bg-primary border-primary'
                  : 'bg-default border-default'"
              />

              <!-- Horizontal connector tick from spine to milestone content -->
              <span
                aria-hidden="true"
                class="hidden lg:block absolute top-[11px] w-7 h-px transition-colors duration-200"
                :class="[
                  idx % 2 === 0 ? 'right-1/2' : 'left-1/2',
                  isNodeReached(idx) ? 'bg-primary' : 'bg-default',
                ]"
              />

              <div
                class="space-y-2.5"
                :class="idx % 2 === 0
                  ? 'lg:col-start-1 lg:pr-11 lg:flex lg:flex-col lg:items-end lg:text-right'
                  : 'lg:col-start-2 lg:pl-11 lg:flex lg:flex-col lg:items-start lg:text-left'"
              >
                <div
                  class="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs"
                  :class="idx % 2 === 0 ? 'lg:justify-end' : 'lg:justify-start'"
                >
                  <span class="font-semibold text-primary">
                    {{ item.index }} // {{ item.category }}
                  </span>
                  <span
                    aria-hidden="true"
                    class="text-muted"
                  >
                    ·
                  </span>
                  <time class="tracking-wider text-highlighted font-medium">
                    {{ item.timeframe }}
                  </time>
                </div>

                <div class="space-y-0.5">
                  <h3 class="font-display text-lg sm:text-xl font-bold text-highlighted leading-snug">
                    {{ item.role }}
                  </h3>
                  <p class="font-mono text-xs uppercase tracking-wider text-primary">
                    {{ item.organization }}
                  </p>
                </div>

                <p class="text-sm text-muted leading-relaxed max-w-md">
                  {{ item.description }}
                </p>

                <div
                  v-if="item.link"
                  class="pt-1"
                >
                  <NuxtLink
                    :to="item.link.to"
                    class="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider font-medium text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <span>{{ item.link.label }}</span>
                    <UIcon
                      name="i-lucide-arrow-right"
                      class="size-3.5 shrink-0"
                      aria-hidden="true"
                    />
                  </NuxtLink>
                </div>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </div>
  </section>
</template>
