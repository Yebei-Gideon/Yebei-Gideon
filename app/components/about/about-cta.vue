<script setup lang="ts">
import { usePreferredReducedMotion } from '@vueuse/core';

defineOptions({
  name: 'AboutCTA',
});

const cta = {
  eyebrow: '12 // Next Steps',
  heading: 'Explore selected projects or reach out directly.',
  summary:
    'Available for software engineering roles, full-stack web development, backend systems, and embedded IoT projects.',
  primaryCta: {
    label: 'Get in Touch',
    to: '/contact',
  },
  secondaryCta: {
    label: 'View Projects',
    to: '/projects',
  },
  resumeCta: {
    label: 'View Resume',
    to: '/resume',
  },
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
    aria-labelledby="about-cta-heading"
    class="py-8 sm:py-10 md:py-12 lg:py-16"
  >
    <div class="border-y border-x-0 sm:border border-default bg-transparent text-left">
      <div
        v-motion="reveal(0)"
        class="px-4 py-6 sm:px-8 sm:py-8 md:px-10 border-b border-default flex flex-col lg:flex-row lg:items-end justify-between gap-6"
      >
        <div class="max-w-2xl space-y-1.5">
          <p class="font-mono text-[11px] sm:text-xs uppercase tracking-wider text-primary font-medium">
            {{ cta.eyebrow }}
          </p>
          <h2
            id="about-cta-heading"
            class="font-display text-2xl sm:text-3xl font-bold tracking-tight text-highlighted leading-tight"
          >
            {{ cta.heading }}
          </h2>
        </div>

        <p class="max-w-md text-sm text-muted leading-relaxed">
          {{ cta.summary }}
        </p>
      </div>

      <div
        v-motion="reveal(70)"
        class="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-default"
      >
        <NuxtLink
          :to="cta.primaryCta.to"
          class="group px-4 py-4 sm:px-8 sm:py-5 flex items-center justify-between gap-3 font-mono text-xs uppercase tracking-wider font-semibold text-primary hover:underline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
        >
          <span>01 // {{ cta.primaryCta.label }}</span>
          <UIcon
            name="i-lucide-arrow-right"
            class="size-4 shrink-0 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </NuxtLink>

        <NuxtLink
          :to="cta.secondaryCta.to"
          class="group px-4 py-4 sm:px-8 sm:py-5 flex items-center justify-between gap-3 font-mono text-xs uppercase tracking-wider font-medium text-highlighted hover:text-primary transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
        >
          <span>02 // {{ cta.secondaryCta.label }}</span>
          <UIcon
            name="i-lucide-folder-git-2"
            class="size-4 text-primary shrink-0"
            aria-hidden="true"
          />
        </NuxtLink>

        <NuxtLink
          :to="cta.resumeCta.to"
          class="group px-4 py-4 sm:px-8 sm:py-5 flex items-center justify-between gap-3 font-mono text-xs uppercase tracking-wider font-medium text-highlighted hover:text-primary transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
        >
          <span>03 // {{ cta.resumeCta.label }}</span>
          <UIcon
            name="i-lucide-file-text"
            class="size-4 text-primary shrink-0"
            aria-hidden="true"
          />
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
