<script setup lang="ts">
import { usePreferredReducedMotion } from '@vueuse/core';

defineOptions({
  name: 'HomeExpertise',
});

interface ExpertiseArea {
  index: string;
  title: string;
  description: string;
  icon: string;
  tags: string[];
}

interface ExpertiseConfig {
  eyebrow: string;
  heading: string;
  summary: string;
  cta: {
    label: string;
    to: string;
  };
  areas: ExpertiseArea[];
}

const expertise: ExpertiseConfig = {
  eyebrow: '03 // Technical Focus',
  heading: 'Engineering across web, backend, embedded, and security layers.',
  summary:
    'Applied experience across frontend interfaces, relational backend APIs, ESP32 firmware, and application security.',
  cta: {
    label: 'Explore Technical Background',
    to: '/about',
  },
  areas: [
    {
      index: '01',
      title: 'Software & Web Engineering',
      description:
        'Building responsive web applications and component architectures with semantic markup, strict TypeScript, and predictable state management.',
      icon: 'i-lucide-layout-grid',
      tags: [
        'Nuxt',
        'Vue',
        'TypeScript',
        'JavaScript',
        'Tailwind CSS',
        'HTML5 / CSS3',
      ],
    },
    {
      index: '02',
      title: 'Backend & Systems Development',
      description:
        'Designing REST APIs, relational schemas, authentication flows, and Linux-backed services focused on data integrity and maintainability.',
      icon: 'i-lucide-server',
      tags: [
        'Node.js',
        'NestJS',
        'Bun',
        'PostgreSQL',
        'Prisma',
        'Java',
        'Kotlin',
      ],
    },
    {
      index: '03',
      title: 'Embedded Systems & IoT',
      description:
        'Developing microcontroller firmware, reading sensor telemetry, and connecting edge devices to cloud backends over lightweight messaging protocols.',
      icon: 'i-lucide-cpu',
      tags: [
        'ESP32',
        'ESP32-S3',
        'C / C++',
        'Microcontrollers',
        'MQTT',
        'IoT',
      ],
    },
    {
      index: '04',
      title: 'Cybersecurity & Secure Systems',
      description:
        'Applying defensive engineering across APIs, transport channels, session authentication, and cryptographically verified over-the-air firmware delivery.',
      icon: 'i-lucide-shield-check',
      tags: [
        'Application Security',
        'Secure APIs',
        'Authentication',
        'Network Security',
        'Signed OTA Firmware',
      ],
    },
  ],
};

function getTagCellClass(idx: number, total: number): string {
  const classes: string[] = [];

  if (total >= 2) {
    if (idx % 2 === 1)
      classes.push('max-sm:border-l max-sm:border-default');
    if (idx >= 2)
      classes.push('max-sm:border-t max-sm:border-default');
    if (total % 2 === 1 && idx === total - 1)
      classes.push('max-sm:col-span-2');
  }

  if (total === 2) {
    if (idx === 1)
      classes.push('sm:border-l sm:border-default');
  } else if (total >= 3) {
    if (idx % 3 !== 0)
      classes.push('sm:border-l sm:border-default');
    if (idx >= 3)
      classes.push('sm:border-t sm:border-default');

    const rem3 = total % 3;
    if (rem3 === 1 && idx === total - 1)
      classes.push('sm:col-span-3');
    else if (rem3 === 2 && idx === total - 1)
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
    aria-labelledby="expertise-heading"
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
            {{ expertise.eyebrow }}
          </p>
          <h2
            id="expertise-heading"
            class="font-display text-2xl sm:text-3xl font-bold tracking-tight text-highlighted leading-tight"
          >
            {{ expertise.heading }}
          </h2>
          <p class="text-sm sm:text-base text-muted leading-relaxed">
            {{ expertise.summary }}
          </p>
        </div>

        <UButton
          :to="expertise.cta.to"
          color="neutral"
          variant="outline"
          size="lg"
          icon="i-lucide-arrow-right"
          trailing
          class="self-start lg:self-auto justify-center rounded-none font-mono text-xs uppercase tracking-wider min-h-11 px-5 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          {{ expertise.cta.label }}
        </UButton>
      </div>

      <!-- 2x2 Transparent Architectural Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 text-left">
        <article
          v-for="(area, idx) in expertise.areas"
          :key="area.index"
          v-motion="reveal(60 + idx * 55)"
          class="px-4 py-6 sm:p-8 md:p-10 flex flex-col justify-between gap-6"
          :class="[
            idx % 2 === 1 ? 'md:border-l md:border-default' : '',
            idx >= 2 ? 'md:border-t md:border-default' : '',
          ]"
        >
          <div class="space-y-3.5">
            <div class="flex items-center justify-between border-b border-default pb-3">
              <span class="font-mono text-xs font-semibold tracking-wider text-primary">
                {{ area.index }} //
              </span>
              <UIcon
                :name="area.icon"
                class="size-4 text-primary"
                aria-hidden="true"
              />
            </div>

            <h3 class="font-display text-lg sm:text-xl font-bold text-highlighted">
              {{ area.title }}
            </h3>

            <p class="text-sm text-muted leading-relaxed">
              {{ area.description }}
            </p>
          </div>

          <!-- Transparent Bento Grid of Tags -->
          <div class="border border-default bg-transparent">
            <div class="px-3 py-1.5 border-b border-default flex items-center justify-between gap-2">
              <span class="font-mono text-[10px] uppercase tracking-wider font-semibold text-muted">
                Stack & Focus
              </span>
              <span class="font-mono text-[10px] text-muted">
                {{ String(area.tags.length).padStart(2, '0') }}
              </span>
            </div>

            <ul
              :aria-label="`${area.title} technologies`"
              class="grid"
              :class="area.tags.length === 1
                ? 'grid-cols-1'
                : area.tags.length === 2
                  ? 'grid-cols-2'
                  : 'grid-cols-2 sm:grid-cols-3'"
            >
              <li
                v-for="(tag, tIdx) in area.tags"
                :key="tag"
                class="px-3 py-1.5 font-mono text-[11px] text-highlighted flex items-center truncate"
                :class="getTagCellClass(tIdx, area.tags.length)"
              >
                <span class="truncate">{{ tag }}</span>
              </li>
            </ul>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
