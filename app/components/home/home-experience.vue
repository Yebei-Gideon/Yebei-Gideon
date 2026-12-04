<script setup lang="ts">
import { usePreferredReducedMotion } from '@vueuse/core';

defineOptions({
  name: 'HomeExperience',
});

interface ExperienceEntry {
  index: string;
  type: 'Work' | 'Education' | 'Program' | 'Open Source';
  role: string;
  organization: string;
  period: string;
  description: string;
}

interface ExperienceConfig {
  eyebrow: string;
  heading: string;
  summary: string;
  cta: {
    label: string;
    to: string;
  };
  entries: ExperienceEntry[];
}

const sectionData: ExperienceConfig = {
  eyebrow: '02 // Experience & Education',
  heading: 'Engineering roles, technical training, and academic background.',
  summary:
    'Hands-on full-stack and IoT engineering paired with Computer Science coursework and intensive software engineering programs.',
  cta: {
    label: 'View Full Experience',
    to: '/experience',
  },
  entries: [
    {
      index: '01',
      type: 'Work',
      role: 'Software Engineer',
      organization: 'NodeWave · Nairobi (Hybrid)',
      period: 'Jan 2025 – Present',
      description:
        'Building interactive web dashboards, maintaining full-stack Nuxt applications, integrating CMS workflows, and testing firmware for connected IoT devices.',
    },
    {
      index: '02',
      type: 'Education',
      role: 'B.Sc. in Computer Science',
      organization: 'Kenyatta University',
      period: 'Sep 2022 – Dec 2026',
      description:
        'Coursework and practical projects in algorithms, data structures, operating systems, computer networks, relational databases, and software engineering.',
    },
    {
      index: '03',
      type: 'Program',
      role: 'Software Engineering',
      organization: 'ALX SE',
      period: 'Nov 2023 – Sep 2024',
      description:
        'Completed intensive systems and full-stack software engineering training covering C, Python, Linux administration, Git workflows, and backend APIs.',
    },
    {
      index: '04',
      type: 'Open Source',
      role: 'Founder & Maintainer',
      organization: 'NOVA-RYZEX',
      period: 'Ongoing',
      description:
        'Coordinating collaborative software repositories, reviewing code, and documenting practical workflows across web development and secure systems engineering.',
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
    aria-labelledby="experience-heading"
    class="pt-8 sm:pt-10 md:pt-12 lg:pt-16"
  >
    <div class="border-y border-x-0 sm:border border-default bg-transparent">
      <!-- Top Section Header Bar -->
      <div
        v-motion="reveal(0)"
        class="px-4 py-5 sm:px-8 sm:py-7 md:px-10 border-b border-default flex flex-col lg:flex-row lg:items-end justify-between gap-6 text-left"
      >
        <div class="max-w-2xl space-y-1.5">
          <p class="font-mono text-[11px] sm:text-xs uppercase tracking-wider text-primary font-medium">
            {{ sectionData.eyebrow }}
          </p>
          <h2
            id="experience-heading"
            class="font-display text-2xl sm:text-3xl font-bold tracking-tight text-highlighted leading-tight"
          >
            {{ sectionData.heading }}
          </h2>
          <p class="text-sm sm:text-base text-muted leading-relaxed">
            {{ sectionData.summary }}
          </p>
        </div>

        <UButton
          :to="sectionData.cta.to"
          color="neutral"
          variant="outline"
          size="lg"
          icon="i-lucide-arrow-right"
          trailing
          class="self-start lg:self-auto justify-center rounded-none font-mono text-xs uppercase tracking-wider min-h-11 px-5 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          {{ sectionData.cta.label }}
        </UButton>
      </div>

      <!-- 2x2 Transparent Architectural Grid -->
      <ol
        aria-label="Experience and education summary"
        class="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 text-left"
      >
        <li
          v-for="(entry, idx) in sectionData.entries"
          :key="`${entry.organization}-${entry.role}`"
          v-motion="reveal(60 + idx * 55)"
          class="px-4 py-6 sm:p-8 md:p-10 flex flex-col justify-between gap-4"
          :class="[
            idx % 2 === 1 ? 'md:border-l md:border-default' : '',
            idx >= 2 ? 'md:border-t md:border-default' : '',
          ]"
        >
          <div class="space-y-3.5">
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-default pb-3">
              <div class="flex items-center gap-2 font-mono text-xs">
                <span class="font-semibold text-primary">{{ entry.index }} //</span>
                <span class="uppercase tracking-wider text-highlighted font-medium">{{ entry.type }}</span>
              </div>

              <span class="font-mono text-[11px] tracking-wider text-muted">
                {{ entry.period }}
              </span>
            </div>

            <div class="space-y-1">
              <h3 class="font-display text-lg sm:text-xl font-bold text-highlighted">
                {{ entry.role }}
              </h3>
              <p class="font-mono text-xs uppercase tracking-wider text-primary">
                {{ entry.organization }}
              </p>
            </div>

            <p class="text-sm text-muted leading-relaxed">
              {{ entry.description }}
            </p>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>
