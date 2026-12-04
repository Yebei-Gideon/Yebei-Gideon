<script setup lang="ts">
import { usePreferredReducedMotion } from '@vueuse/core';

defineOptions({
  name: 'AboutHero',
});

interface AboutFact {
  label: string;
  value: string;
}

const hero = {
  eyebrow: '01 // About',
  headline: 'Full-stack web platforms, backend systems, and embedded IoT firmware.',
  lead: 'I am Gideon Yebei a Software Engineer at NodeWave and final year B.Sc. Computer Science student at Kenyatta University.',
  supportingText:
    'I build across the software and hardware boundary: TypeScript/Nuxt interfaces, Node.js and PostgreSQL APIs, Linux environments, and C/C++ firmware for ESP32 devices with cryptographically verified over-the-air updates.',
  locationNotice: 'Nairobi, Kenya · Open to engineering roles & collaborations',
  disciplines: [
    'Full-Stack Web',
    'Backend & APIs',
    'Embedded & IoT',
    'Systems & Security',
  ],
  facts: [
    {
      label: 'Current Role',
      value: 'Software Engineer · NodeWave (Hybrid)',
    },
    {
      label: 'Education',
      value: 'B.Sc. Computer Science · Kenyatta University (2022–2026)',
    },
    {
      label: 'Training',
      value: 'Software Engineering · ALX SE (2023–2024)',
    },
    {
      label: 'Open Source',
      value: 'Founder & Maintainer · NOVA-RYZEX',
    },
  ] satisfies AboutFact[],
  primaryCta: {
    label: 'Explore Projects',
    to: '/projects',
  },
  secondaryCta: {
    label: 'Read Resume',
    to: '/resume',
  },
  contactCta: {
    label: 'Contact',
    to: '/contact',
  },
};

function getDisciplineCellClass(idx: number, total: number): string {
  const classes: string[] = [];

  if (total >= 2) {
    if (idx % 2 === 1)
      classes.push('border-l border-default');
    if (idx >= 2)
      classes.push('border-t border-default');
    if (total % 2 === 1 && idx === total - 1)
      classes.push('col-span-2');
  }

  return classes.join(' ');
}

const preferredMotion = usePreferredReducedMotion();
const reduceMotion = computed(() => preferredMotion.value === 'reduce');

function reveal(delayMs: number) {
  if (reduceMotion.value) {
    return {
      initial: { opacity: 1, y: 0 },
      enter: { opacity: 1, y: 0 },
    };
  }

  return {
    initial: { opacity: 0, y: 12 },
    enter: {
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
    aria-labelledby="about-hero-heading"
    class="pt-0 sm:pt-6 md:pt-8 lg:pt-12"
  >
    <div class="border-b border-x-0 border-t-0 sm:border border-default bg-transparent text-left">
      <div
        v-motion="reveal(0)"
        class="px-4 py-3 sm:px-8 md:px-10 border-b border-default flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-muted"
      >
        <div class="flex items-center gap-2">
          <span
            aria-hidden="true"
            class="inline-block size-2 bg-primary shrink-0"
          />
          <span class="uppercase tracking-wider text-highlighted font-medium">
            {{ hero.locationNotice }}
          </span>
        </div>

        <span class="uppercase tracking-wider text-primary font-medium">
          {{ hero.eyebrow }}
        </span>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-default">
        <!-- Left Column: Headline, Narrative & Actions -->
        <div class="lg:col-span-7 px-4 py-8 sm:px-8 sm:py-10 md:px-10 md:py-12 flex flex-col justify-between gap-8">
          <div class="space-y-4 sm:space-y-5">
            <h1
              id="about-hero-heading"
              v-motion="reveal(60)"
              class="font-display text-3xl sm:text-4xl md:text-[2.65rem] font-bold tracking-tight text-highlighted leading-[1.12]"
            >
              {{ hero.headline }}
            </h1>

            <div
              v-motion="reveal(120)"
              class="max-w-2xl space-y-3.5 text-sm sm:text-base text-muted leading-relaxed"
            >
              <p class="text-highlighted font-medium">
                {{ hero.lead }}
              </p>
              <p>
                {{ hero.supportingText }}
              </p>
            </div>
          </div>

          <div
            v-motion="reveal(180)"
            class="flex flex-wrap items-center justify-start gap-2.5 sm:gap-3 pt-1"
          >
            <UButton
              :to="hero.primaryCta.to"
              color="primary"
              variant="solid"
              size="lg"
              icon="i-lucide-arrow-right"
              trailing
              class="rounded-none font-mono text-xs uppercase tracking-wider min-h-11 px-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {{ hero.primaryCta.label }}
            </UButton>

            <UButton
              :to="hero.secondaryCta.to"
              color="neutral"
              variant="outline"
              size="lg"
              icon="i-lucide-file-text"
              class="rounded-none font-mono text-xs uppercase tracking-wider min-h-11 px-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {{ hero.secondaryCta.label }}
            </UButton>

            <UButton
              :to="hero.contactCta.to"
              color="neutral"
              variant="ghost"
              size="lg"
              icon="i-lucide-mail"
              class="rounded-none border border-default sm:border-transparent hover:border-default font-mono text-xs uppercase tracking-wider min-h-11 px-4 text-muted hover:text-highlighted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {{ hero.contactCta.label }}
            </UButton>
          </div>
        </div>

        <!-- Right Column: Profile Snapshot & Discipline -->
        <div
          v-motion="reveal(140)"
          class="lg:col-span-5 flex flex-col justify-between"
        >
          <div class="px-4 py-3 sm:px-6 border-b border-default flex items-center justify-between">
            <span class="font-mono text-[11px] uppercase tracking-wider font-semibold text-highlighted">
              Profile & Focus
            </span>
            <span class="font-mono text-[10px] text-muted">
              04
            </span>
          </div>

          <dl class="divide-y divide-default flex-1">
            <div
              v-for="fact in hero.facts"
              :key="fact.label"
              class="px-4 py-3.5 sm:px-6 space-y-1"
            >
              <dt class="font-mono text-[10px] uppercase tracking-wider text-muted">
                {{ fact.label }}
              </dt>
              <dd class="text-sm font-medium text-highlighted leading-snug">
                {{ fact.value }}
              </dd>
            </div>
          </dl>

          <div class="border-t border-default">
            <div class="px-4 py-2 sm:px-6 border-b border-default flex items-center justify-between">
              <span class="font-mono text-[10px] uppercase tracking-wider font-semibold text-muted">
                Core Disciplines
              </span>
              <span class="font-mono text-[10px] text-muted">
                {{ String(hero.disciplines.length).padStart(2, '0') }}
              </span>
            </div>

            <ul
              aria-label="Engineering disciplines"
              class="grid grid-cols-2"
            >
              <li
                v-for="(discipline, idx) in hero.disciplines"
                :key="discipline"
                class="px-4 py-2.5 sm:px-6 font-mono text-[11px] uppercase tracking-wider text-highlighted truncate"
                :class="getDisciplineCellClass(idx, hero.disciplines.length)"
              >
                <span class="truncate">{{ discipline }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
