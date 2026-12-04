<script setup lang="ts">
import { usePreferredReducedMotion } from '@vueuse/core';

defineOptions({
  name: 'AboutValues',
});

interface ValueEntry {
  index: string;
  value: string;
  meaning: string;
}

const sectionData = {
  eyebrow: '11 // Working Values',
  heading: 'Standards that shape collaboration and execution.',
  summary:
    'The practical habits I bring to engineering teams, code reviews, technical communication, and independent problem-solving.',
  values: [
    {
      index: '01',
      value: 'Curiosity',
      meaning: 'Tracing systems down to first principles to understand how and why components behave under real workloads.',
    },
    {
      index: '02',
      value: 'Candor & Integrity',
      meaning: 'Communicating trade-offs, estimates, and technical constraints clearly without overpromising.',
    },
    {
      index: '03',
      value: 'Craftsmanship',
      meaning: 'Treating code structure, type safety, error handling, and edge cases as core deliverables.',
    },
    {
      index: '04',
      value: 'Collaboration',
      meaning: 'Writing clear documentation, giving constructive reviews, and sharing context across disciplines.',
    },
    {
      index: '05',
      value: 'Ownership',
      meaning: 'Following features and fixes from initial specification through testing, deployment, and verification.',
    },
    {
      index: '06',
      value: 'Continuous Learning',
      meaning: 'Evaluating new tools and refining engineering practices against real project feedback.',
    },
  ] satisfies ValueEntry[],
};

const preferredMotion = usePreferredReducedMotion();
const reduceMotion = computed(() => preferredMotion.value === 'reduce');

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
    aria-labelledby="about-values-heading"
    class="pt-8 sm:pt-10 md:pt-12 lg:pt-16"
  >
    <div class="border-y border-x-0 sm:border border-default bg-transparent text-left">
      <div
        v-motion="reveal(0)"
        class="px-4 py-5 sm:px-8 sm:py-7 md:px-10 border-b border-default flex flex-col lg:flex-row lg:items-end justify-between gap-6"
      >
        <div class="max-w-2xl space-y-1.5">
          <p class="font-mono text-[11px] sm:text-xs uppercase tracking-wider text-primary font-medium">
            {{ sectionData.eyebrow }}
          </p>
          <h2
            id="about-values-heading"
            class="font-display text-2xl sm:text-3xl font-bold tracking-tight text-highlighted leading-tight"
          >
            {{ sectionData.heading }}
          </h2>
        </div>

        <p class="max-w-md text-sm text-muted leading-relaxed">
          {{ sectionData.summary }}
        </p>
      </div>

      <dl class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 divide-y sm:divide-y-0">
        <div
          v-for="(item, idx) in sectionData.values"
          :key="item.value"
          v-motion="reveal(50 + idx * 40)"
          class="px-4 py-6 sm:p-7 md:p-8 space-y-2.5"
          :class="[
            idx % 2 === 1 ? 'sm:border-l sm:border-default' : '',
            idx >= 2 ? 'sm:border-t sm:border-default' : '',
            idx % 3 === 0 ? 'lg:border-l-0' : 'lg:border-l lg:border-default',
            idx === 2 ? 'lg:border-t-0' : '',
            idx >= 3 ? 'lg:border-t lg:border-default' : '',
          ]"
        >
          <dt class="space-y-1.5">
            <span class="block font-mono text-xs font-semibold text-primary">
              {{ item.index }} //
            </span>
            <span class="block font-display text-base sm:text-lg font-bold text-highlighted">
              {{ item.value }}
            </span>
          </dt>
          <dd class="text-sm text-muted leading-relaxed">
            {{ item.meaning }}
          </dd>
        </div>
      </dl>
    </div>
  </section>
</template>
