<script setup lang="ts">
import { usePreferredReducedMotion } from '@vueuse/core';

defineOptions({
  name: 'AboutOpenSource',
});

const openSource = {
  eyebrow: '10 // Open Source & Collaboration',
  heading: 'Building reusable tools and sharing technical documentation in public.',
  summary:
    'Coordinating collaborative repositories through NOVA-RYZEX and publishing open-source tooling on GitHub.',
  cta: {
    label: 'GitHub Profile',
    to: 'https://github.com/Yebei-Gideon',
    ariaLabel: 'Find Gideon Yebei on GitHub (opens in a new tab)',
  },
  paragraphs: [
    'Open-source repositories and peer code review create practical feedback loops for improving software architecture, documentation clarity, and reproducibility.',
    'Through NOVA-RYZEX and personal GitHub projects, I focus on maintaining clean starter templates, embedded device SDKs, and documented engineering workflows that developers can inspect and extend.',
  ],
  areasHeading: 'Collaboration Scope',
  collaborationAreas: [
    'Open-Source Software',
    'Developer Tooling & CLIs',
    'Web & Backend Architecture',
    'ESP32 & IoT Firmware',
    'Application & API Security',
    'Technical Documentation',
  ],
};

function getAreaCellClass(idx: number, total: number): string {
  const classes: string[] = [];

  if (total >= 2) {
    if (idx % 2 === 1)
      classes.push('sm:border-l sm:border-default');
    if (idx >= 2)
      classes.push('sm:border-t sm:border-default');
    if (total % 2 === 1 && idx === total - 1)
      classes.push('sm:col-span-2');
  }

  return classes.join(' ');
}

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
    aria-labelledby="about-opensource-heading"
    class="pt-8 sm:pt-10 md:pt-12 lg:pt-16"
  >
    <div class="border-y border-x-0 sm:border border-default bg-transparent text-left">
      <div
        v-motion="reveal(0)"
        class="px-4 py-5 sm:px-8 sm:py-7 md:px-10 border-b border-default flex flex-col lg:flex-row lg:items-end justify-between gap-6"
      >
        <div class="max-w-2xl space-y-1.5">
          <p class="font-mono text-[11px] sm:text-xs uppercase tracking-wider text-primary font-medium">
            {{ openSource.eyebrow }}
          </p>
          <h2
            id="about-opensource-heading"
            class="font-display text-2xl sm:text-3xl font-bold tracking-tight text-highlighted leading-tight"
          >
            {{ openSource.heading }}
          </h2>
        </div>

        <div class="max-w-md space-y-3.5 lg:text-left">
          <p class="text-sm text-muted leading-relaxed">
            {{ openSource.summary }}
          </p>

          <UButton
            :to="openSource.cta.to"
            target="_blank"
            rel="noopener noreferrer"
            color="primary"
            variant="outline"
            size="md"
            icon="i-simple-icons-github"
            trailing-icon="i-lucide-arrow-up-right"
            :aria-label="openSource.cta.ariaLabel"
            class="rounded-none font-mono text-xs uppercase tracking-wider min-h-10 px-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span>{{ openSource.cta.label }}</span>
            <span class="sr-only">(opens in a new tab)</span>
          </UButton>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-default">
        <div
          v-motion="reveal(60)"
          class="lg:col-span-6 px-4 py-6 sm:p-8 md:p-10 space-y-3.5 text-sm text-muted leading-relaxed flex flex-col justify-center"
        >
          <p
            v-for="(paragraph, idx) in openSource.paragraphs"
            :key="idx"
          >
            {{ paragraph }}
          </p>
        </div>

        <div
          v-motion="reveal(110)"
          class="lg:col-span-6 flex flex-col justify-between"
        >
          <div class="px-4 py-3 sm:px-8 border-b border-default flex items-center justify-between gap-2">
            <span class="font-mono text-[11px] uppercase tracking-wider font-semibold text-highlighted">
              {{ openSource.areasHeading }}
            </span>
            <span class="font-mono text-[10px] text-muted">
              {{ String(openSource.collaborationAreas.length).padStart(2, '0') }}
            </span>
          </div>

          <ul
            aria-label="Areas of collaboration"
            class="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 flex-1"
          >
            <li
              v-for="(area, idx) in openSource.collaborationAreas"
              :key="area"
              class="px-4 py-4 sm:px-8 sm:py-5 font-mono text-xs text-highlighted flex items-center gap-2.5"
              :class="getAreaCellClass(idx, openSource.collaborationAreas.length)"
            >
              <span class="font-semibold text-primary shrink-0">
                {{ String(idx + 1).padStart(2, '0') }}.
              </span>
              <span>{{ area }}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
