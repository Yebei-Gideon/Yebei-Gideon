<script setup lang="ts">
import { usePreferredReducedMotion } from '@vueuse/core';

defineOptions({
  name: 'HomeContact',
});

interface ContactAction {
  label: string;
  sublabel: string;
  to: string;
  icon: string;
  primary?: boolean;
}

const sectionData = {
  eyebrow: '08 // Contact',
  heading: 'Have a project or engineering role to discuss?',
  summary:
    'Available for full-stack software engineering roles, backend API architecture, ESP32/IoT systems, and technical collaboration.',
  actions: [
    {
      label: 'Send a Message',
      sublabel: 'Direct contact form & availability',
      to: '/contact',
      icon: 'i-lucide-mail',
      primary: true,
    },
    {
      label: 'Read Resume',
      sublabel: 'Experience, education & skills',
      to: '/resume',
      icon: 'i-lucide-file-text',
    },
  ] satisfies ContactAction[],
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
    aria-labelledby="final-cta-heading"
    class="py-8 sm:py-10 md:py-12 lg:py-16"
  >
    <div class="grid grid-cols-1 lg:grid-cols-12 border-y border-x-0 sm:border border-default divide-y lg:divide-y-0 lg:divide-x divide-default bg-transparent text-left">
      <div
        v-motion="reveal(0)"
        class="lg:col-span-8 px-4 py-7 sm:p-8 md:p-10 space-y-3"
      >
        <p class="font-mono text-[11px] sm:text-xs uppercase tracking-wider text-primary font-medium">
          {{ sectionData.eyebrow }}
        </p>

        <h2
          id="final-cta-heading"
          class="font-display text-2xl sm:text-3xl font-bold tracking-tight text-highlighted leading-tight"
        >
          {{ sectionData.heading }}
        </h2>

        <p class="max-w-2xl text-sm sm:text-base text-muted leading-relaxed">
          {{ sectionData.summary }}
        </p>
      </div>

      <div
        v-motion="reveal(80)"
        class="lg:col-span-4 flex flex-col justify-between"
      >
        <div class="px-4 py-3 sm:px-6 border-b border-default flex items-center justify-between">
          <span class="font-mono text-[11px] uppercase tracking-wider font-semibold text-highlighted">
            Next Steps
          </span>
          <span class="font-mono text-[10px] text-muted">
            {{ String(sectionData.actions.length).padStart(2, '0') }}
          </span>
        </div>

        <div class="divide-y divide-default flex-1 flex flex-col justify-center">
          <NuxtLink
            v-for="action in sectionData.actions"
            :key="action.to"
            :to="action.to"
            class="group px-4 py-4 sm:px-6 flex items-center justify-between gap-3 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <div class="flex items-center gap-3 min-w-0">
              <UIcon
                :name="action.icon"
                class="size-4 shrink-0"
                :class="action.primary ? 'text-primary' : 'text-muted group-hover:text-primary transition-colors'"
                aria-hidden="true"
              />
              <div class="min-w-0">
                <p
                  class="font-mono text-xs font-semibold uppercase tracking-wider transition-colors"
                  :class="action.primary ? 'text-primary' : 'text-highlighted group-hover:text-primary'"
                >
                  {{ action.label }}
                </p>
                <p class="font-mono text-[11px] text-muted truncate">
                  {{ action.sublabel }}
                </p>
              </div>
            </div>

            <UIcon
              name="i-lucide-arrow-right"
              class="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
              :class="action.primary ? 'text-primary' : 'text-muted group-hover:text-primary'"
              aria-hidden="true"
            />
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>
