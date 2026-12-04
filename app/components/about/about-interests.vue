<script setup lang="ts">
import { usePreferredReducedMotion } from '@vueuse/core';

defineOptions({
  name: 'AboutInterests',
});

interface InterestItem {
  index: string;
  title: string;
  detail: string;
}

const interests = {
  eyebrow: '09 // Technical Interests',
  heading: 'Systems research and ongoing exploration beyond daily delivery.',
  summary:
    'Topics I study through technical documentation, Linux environments, hardware experimentation, and architectural analysis.',
  areas: [
    {
      index: '01',
      title: 'Linux & Open-Source Ecosystems',
      detail: 'Kernel internals, system administration, shell tooling, and reproducible development workflows.',
    },
    {
      index: '02',
      title: 'Computer Architecture & Systems',
      detail: 'Memory management, concurrency primitives, process scheduling, and low-level C/C++ execution.',
    },
    {
      index: '03',
      title: 'Networking & Infrastructure',
      detail: 'Transport protocols, TLS/X.509 certificate chains, container isolation, and service routing.',
    },
    {
      index: '04',
      title: 'Embedded Computing & Edge Devices',
      detail: 'Microcontroller resource constraints, hardware peripherals, and resilient telemetry protocols.',
    },
    {
      index: '05',
      title: 'Software Architecture',
      detail: 'Domain modeling, API contract evolution, and maintainable modular boundaries.',
    },
    {
      index: '06',
      title: 'Cybersecurity & Defensive Design',
      detail: 'Threat modeling, firmware authenticity verification, and session hardening.',
    },
  ] satisfies InterestItem[],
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
    aria-labelledby="about-interests-heading"
    class="pt-8 sm:pt-10 md:pt-12 lg:pt-16"
  >
    <div class="border-y border-x-0 sm:border border-default bg-transparent text-left">
      <div
        v-motion="reveal(0)"
        class="px-4 py-5 sm:px-8 sm:py-7 md:px-10 border-b border-default flex flex-col lg:flex-row lg:items-end justify-between gap-6"
      >
        <div class="max-w-2xl space-y-1.5">
          <p class="font-mono text-[11px] sm:text-xs uppercase tracking-wider text-primary font-medium">
            {{ interests.eyebrow }}
          </p>
          <h2
            id="about-interests-heading"
            class="font-display text-2xl sm:text-3xl font-bold tracking-tight text-highlighted leading-tight"
          >
            {{ interests.heading }}
          </h2>
        </div>

        <p class="max-w-md text-sm text-muted leading-relaxed">
          {{ interests.summary }}
        </p>
      </div>

      <dl class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 divide-y sm:divide-y-0">
        <div
          v-for="(item, idx) in interests.areas"
          :key="item.index"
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
            <span class="block font-display text-base sm:text-lg font-bold text-highlighted leading-snug">
              {{ item.title }}
            </span>
          </dt>
          <dd class="text-sm text-muted leading-relaxed">
            {{ item.detail }}
          </dd>
        </div>
      </dl>
    </div>
  </section>
</template>
