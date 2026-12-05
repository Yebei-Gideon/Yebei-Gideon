<script setup lang="ts">
import { useEditorialMotion } from '~/utils/motion/presets';

defineOptions({
  name: 'ProjectsHero',
});

const { fadeUp } = useEditorialMotion();

const hero = {
  index: '00',
  eyebrow: 'Engineering Portfolio',
  headline: 'Projects, systems, and applied engineering.',
  summary:
    'A curated index of production platforms, embedded IoT infrastructure, backend APIs, and security-focused systems I have architected, shipped, or contributed to.',
  disciplines: [
    { label: 'Full-Stack & Web', code: 'WEB' },
    { label: 'Backend & APIs', code: 'SYS' },
    { label: 'IoT & Embedded', code: 'IOT' },
    { label: 'Cybersecurity', code: 'SEC' },
  ],
};
</script>

<template>
  <section
    aria-labelledby="projects-hero-heading"
    class="pt-0 sm:pt-6 md:pt-8 lg:pt-12"
  >
    <div class="border-y border-x-0 sm:border border-default bg-transparent">
      <!-- Top Architectural Status Bar -->
      <div
        v-motion="fadeUp(0)"
        class="px-4 py-3 sm:px-8 md:px-12 lg:px-16 border-b border-default bg-muted/20 flex items-center justify-between gap-4"
      >
        <p class="font-mono text-[11px] sm:text-xs uppercase tracking-widest text-highlighted flex items-center gap-2">
          <span class="text-primary font-bold">{{ hero.index }} //</span>
          <span>{{ hero.eyebrow }}</span>
        </p>

        <span
          aria-hidden="true"
          class="size-2 bg-primary shrink-0"
        />
      </div>

      <!-- Main Hero Content -->
      <div class="px-4 py-8 sm:px-8 sm:py-10 md:px-12 md:py-14 lg:px-16 lg:py-16 space-y-6">
        <h1
          id="projects-hero-heading"
          v-motion="fadeUp(60)"
          class="max-w-4xl text-[2rem] sm:text-4xl md:text-[2.75rem] lg:text-5xl font-bold tracking-tight text-highlighted leading-[1.12] sm:leading-[1.1]"
        >
          {{ hero.headline }}
        </h1>

        <p
          v-motion="fadeUp(120)"
          class="max-w-3xl text-[15px] sm:text-lg text-muted leading-relaxed"
        >
          {{ hero.summary }}
        </p>
      </div>

      <!-- Bottom Bento Discipline Matrix -->
      <ul
        v-motion="fadeUp(180)"
        aria-label="Engineering focus areas"
        class="border-t border-default grid grid-cols-2 lg:grid-cols-4"
      >
        <li
          v-for="(item, idx) in hero.disciplines"
          :key="item.code"
          class="px-4 py-3.5 sm:px-6 flex items-center justify-between gap-2 bg-transparent border-default font-mono text-xs"
          :class="[
            idx % 2 === 0 ? 'border-r' : '',
            idx < 2 ? 'max-lg:border-b' : '',
            idx < 3 ? 'lg:border-r' : '',
          ]"
        >
          <span class="flex items-center gap-2 text-highlighted font-medium truncate">
            <span
              aria-hidden="true"
              class="size-1.5 bg-primary shrink-0"
            />
            <span class="truncate">{{ item.label }}</span>
          </span>

          <span class="text-[10px] tracking-wider text-muted shrink-0">
            [{{ item.code }}]
          </span>
        </li>
      </ul>
    </div>
  </section>
</template>
