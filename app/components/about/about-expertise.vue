<script setup lang="ts">
import { usePreferredReducedMotion } from '@vueuse/core';

defineOptions({
  name: 'AboutExpertise',
});

interface EngineeringDomain {
  index: string;
  tag: string;
  title: string;
  description: string;
  icon: string;
  focusAreas: string[];
}

const expertise = {
  eyebrow: '04 // Technical Domains',
  heading: 'Engineering across web, backend, embedded, and security layers.',
  description:
    'Practical work spanning frontend interfaces, modular backend services, ESP32 microcontroller firmware, and defensive system security.',
  domains: [
    {
      index: '01',
      tag: 'Frontend & Web',
      title: 'Software and web engineering',
      description:
        'Developing responsive web applications with maintainable component architecture, semantic markup, strict TypeScript, and predictable state management.',
      icon: 'i-lucide-layout-grid',
      focusAreas: [
        'Full-Stack Web Apps',
        'Component Architecture',
        'SSR & Nuxt Frameworks',
        'Accessible Interfaces',
        'API Integration',
        'Web Performance & SEO',
      ],
    },
    {
      index: '02',
      tag: 'Backend & Systems',
      title: 'Backend and systems engineering',
      description:
        'Designing the services, relational schemas, authentication flows, and Linux-backed infrastructure that power reliable applications.',
      icon: 'i-lucide-server',
      focusAreas: [
        'REST API Design',
        'Modular Backend Services',
        'Auth & Access Control',
        'Relational Data Modeling',
        'Input & Schema Validation',
        'Service Integration',
      ],
    },
    {
      index: '03',
      tag: 'Hardware & Edge',
      title: 'Embedded systems and IoT',
      description:
        'Writing microcontroller firmware, acquiring sensor telemetry, and connecting edge hardware to cloud backends over lightweight protocols.',
      icon: 'i-lucide-cpu',
      focusAreas: [
        'ESP32 & ESP32-S3',
        'Sensor Telemetry',
        'Wireless Connectivity',
        'MQTT & Edge Messaging',
        'OTA Firmware Delivery',
        'Device Fleet Monitoring',
      ],
    },
    {
      index: '04',
      tag: 'Security',
      title: 'Cybersecurity and secure systems',
      description:
        'Applying defensive engineering across web APIs, transport channels, session authentication, and verified over-the-air firmware updates.',
      icon: 'i-lucide-shield',
      focusAreas: [
        'Application Security',
        'API Hardening',
        'Session & Token Auth',
        'Transport Security',
        'Signed Firmware Updates',
        'Linux System Hardening',
      ],
    },
  ] satisfies EngineeringDomain[],
};

function getFocusCellClass(idx: number, total: number): string {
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
    aria-labelledby="about-expertise-heading"
    class="pt-8 sm:pt-10 md:pt-12 lg:pt-16"
  >
    <div class="border-y border-x-0 sm:border border-default bg-transparent text-left">
      <div
        v-motion="reveal(0)"
        class="px-4 py-5 sm:px-8 sm:py-7 md:px-10 border-b border-default flex flex-col lg:flex-row lg:items-end justify-between gap-6"
      >
        <div class="max-w-2xl space-y-1.5">
          <p class="font-mono text-[11px] sm:text-xs uppercase tracking-wider text-primary font-medium">
            {{ expertise.eyebrow }}
          </p>
          <h2
            id="about-expertise-heading"
            class="font-display text-2xl sm:text-3xl font-bold tracking-tight text-highlighted leading-tight"
          >
            {{ expertise.heading }}
          </h2>
        </div>

        <p class="max-w-md text-sm text-muted leading-relaxed">
          {{ expertise.description }}
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0">
        <article
          v-for="(domain, idx) in expertise.domains"
          :key="domain.index"
          v-motion="reveal(60 + idx * 50)"
          class="px-4 py-6 sm:p-8 md:p-10 flex flex-col justify-between gap-6"
          :class="[
            idx % 2 === 1 ? 'md:border-l md:border-default' : '',
            idx >= 2 ? 'md:border-t md:border-default' : '',
          ]"
        >
          <div class="space-y-3.5">
            <div class="flex items-center justify-between border-b border-default pb-3">
              <span class="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                {{ domain.index }} // {{ domain.tag }}
              </span>
              <UIcon
                :name="domain.icon"
                class="size-4 text-primary"
                aria-hidden="true"
              />
            </div>

            <h3 class="font-display text-lg sm:text-xl font-bold text-highlighted">
              {{ domain.title }}
            </h3>

            <p class="text-sm text-muted leading-relaxed">
              {{ domain.description }}
            </p>
          </div>

          <div class="border border-default bg-transparent">
            <div class="px-3 py-1.5 border-b border-default flex items-center justify-between gap-2">
              <span class="font-mono text-[10px] uppercase tracking-wider font-semibold text-muted">
                Areas of Focus
              </span>
              <span class="font-mono text-[10px] text-muted">
                {{ String(domain.focusAreas.length).padStart(2, '0') }}
              </span>
            </div>

            <ul
              :aria-label="`${domain.title} areas of focus`"
              class="grid grid-cols-2"
            >
              <li
                v-for="(item, fIdx) in domain.focusAreas"
                :key="item"
                class="px-3 py-2 font-mono text-[11px] text-highlighted flex items-center gap-2 truncate"
                :class="getFocusCellClass(fIdx, domain.focusAreas.length)"
              >
                <span
                  class="size-1 bg-primary shrink-0"
                  aria-hidden="true"
                />
                <span class="truncate">{{ item }}</span>
              </li>
            </ul>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
