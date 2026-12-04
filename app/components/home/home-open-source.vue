<script setup lang="ts">
import { usePreferredReducedMotion } from '@vueuse/core';

defineOptions({
  name: 'HomeOpenSource',
});

interface ExternalProfileLink {
  label: string;
  handle: string;
  to: string;
  icon: string;
  ariaLabel: string;
  primary?: boolean;
}

interface OpenSourceConfig {
  eyebrow: string;
  heading: string;
  lead: string;
  body: string;
  links: ExternalProfileLink[];
}

const sectionData: OpenSourceConfig = {
  eyebrow: '06 // Open Source',
  heading: 'Public repositories, FOTA, embedded SDKs, and collaborative development.',
  lead:
    'I maintain public repositories on GitHub including the open-source ESP32 C++ OTA client SDK and coordinate collaborative software projects through NOVA-RYZEX.',
  body:
    'Available to contribute to open-source developer tooling, web infrastructure, and connected embedded systems.',
  links: [
    {
      label: 'GitHub Profile',
      handle: 'github.com/Yebei-Gideon',
      to: 'https://github.com/Yebei-Gideon',
      icon: 'i-simple-icons-github',
      ariaLabel: 'Visit Gideon Yebei on GitHub (opens in a new tab)',
      primary: true,
    },
    {
      label: 'GitHub Nova-Ryzex',
      handle: 'github.com/NOVA-RYZEX',
      to: 'https://github.com/NOVA-RYZEX',
      icon: 'i-simple-icons-github',
      ariaLabel: 'Visit NOVA-RYZEX on GitHub (opens in a new tab)',
      primary: true,
    },
    {
      label: 'GitHub NodeWave',
      handle: 'github.com/Nodewave-EA',
      to: 'https://github.com/Nodewave-EA',
      icon: 'i-simple-icons-github',
      ariaLabel: 'Visit NodeWave on GitHub (opens in a new tab)',
      primary: true,
    },
    {
      label: 'LinkedIn',
      handle: 'linkedin.com/in/gideon-yebei',
      to: 'https://www.linkedin.com/in/gideon-yebei/',
      icon: 'i-simple-icons-linkedin',
      ariaLabel: 'Connect with Gideon Yebei on LinkedIn (opens in a new tab)',
    },
  ],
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
    aria-labelledby="opensource-heading"
    class="pt-8 sm:pt-10 md:pt-12 lg:pt-16"
  >
    <div class="grid grid-cols-1 lg:grid-cols-12 border-y border-x-0 sm:border border-default divide-y lg:divide-y-0 lg:divide-x divide-default bg-transparent text-left">
      <!-- Left Column (8 cols) -->
      <div
        v-motion="reveal(0)"
        class="lg:col-span-8 px-4 py-7 sm:p-8 md:p-10 space-y-4"
      >
        <p class="font-mono text-[11px] sm:text-xs uppercase tracking-wider text-primary font-medium">
          {{ sectionData.eyebrow }}
        </p>

        <h2
          id="opensource-heading"
          class="font-display text-2xl sm:text-3xl font-bold tracking-tight text-highlighted leading-tight"
        >
          {{ sectionData.heading }}
        </h2>

        <div class="space-y-3 text-sm sm:text-base text-muted leading-relaxed max-w-2xl">
          <p>
            {{ sectionData.lead }}
          </p>
          <p>
            {{ sectionData.body }}
          </p>
        </div>
      </div>

      <!-- Right Column: External Profile Links (4 cols) -->
      <div
        v-motion="reveal(80)"
        class="lg:col-span-4 flex flex-col justify-between"
      >
        <div class="px-4 py-3 sm:px-6 border-b border-default flex items-center justify-between">
          <span class="font-mono text-[11px] uppercase tracking-wider font-semibold text-highlighted">
            Profiles & Code
          </span>
          <span class="font-mono text-[10px] text-muted">
            {{ String(sectionData.links.length).padStart(2, '0') }}
          </span>
        </div>

        <div class="divide-y divide-default flex-1 flex flex-col justify-center">
          <a
            v-for="link in sectionData.links"
            :key="link.label"
            :href="link.to"
            target="_blank"
            rel="noopener noreferrer"
            :aria-label="link.ariaLabel"
            class="group px-4 py-4 sm:px-6 flex items-center justify-between gap-3 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <div class="flex items-center gap-3 min-w-0">
              <UIcon
                :name="link.icon"
                class="size-4 shrink-0"
                :class="link.primary ? 'text-primary' : 'text-muted group-hover:text-primary transition-colors'"
                aria-hidden="true"
              />
              <div class="min-w-0">
                <p class="font-mono text-xs font-semibold uppercase tracking-wider text-highlighted group-hover:text-primary transition-colors">
                  {{ link.label }}
                </p>
                <p class="font-mono text-[11px] text-muted truncate">
                  {{ link.handle }}
                </p>
              </div>
            </div>

            <UIcon
              name="i-lucide-arrow-up-right"
              class="size-4 text-muted group-hover:text-primary shrink-0 transition-colors"
              aria-hidden="true"
            />
            <span class="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
