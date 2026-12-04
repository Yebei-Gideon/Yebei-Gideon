<script setup lang="ts">
import { usePreferredReducedMotion } from '@vueuse/core';

defineOptions({
  name: 'HomeTechnicalStack',
});

interface TechCategory {
  index: string;
  category: string;
  icon: string;
  items: string[];
}

interface TechnicalStackConfig {
  eyebrow: string;
  heading: string;
  summary: string;
  cta: {
    label: string;
    to: string;
  };
  categories: TechCategory[];
}

const sectionData: TechnicalStackConfig = {
  eyebrow: '05 // Technical Stack',
  heading: 'Languages, frameworks, infrastructure, and security tools.',
  summary:
    'Core technologies used across full-stack web applications, relational backends, ESP32 firmware, and Linux environments.',
  cta: {
    label: 'View Technical Background',
    to: '/about',
  },
  categories: [
    {
      index: '01',
      category: 'Languages',
      icon: 'i-lucide-code-2',
      items: [
        'TypeScript',
        'JavaScript',
        'Python',
        'C / C++',
        'Java',
        'Kotlin',
      ],
    },
    {
      index: '02',
      category: 'Frontend',
      icon: 'i-lucide-monitor',
      items: [
        'Vue.js',
        'Nuxt',
        'Tailwind CSS',
        'HTML5',
        'CSS3',
      ],
    },
    {
      index: '03',
      category: 'Backend',
      icon: 'i-lucide-server',
      items: [
        'Node.js',
        'NestJS',
        'Fastify',
        'REST APIs',
      ],
    },
    {
      index: '04',
      category: 'Databases',
      icon: 'i-lucide-database',
      items: [
        'PostgreSQL',
        'Prisma',
        'Supabase',
        'SQLite',
      ],
    },
    {
      index: '05',
      category: 'Embedded & IoT',
      icon: 'i-lucide-cpu',
      items: [
        'ESP32',
        'ESP32-S3',
        'ESP-IDF',
        'MQTT',
      ],
    },
    {
      index: '06',
      category: 'Infrastructure',
      icon: 'i-lucide-terminal',
      items: [
        'Linux',
        'Docker',
        'Git & GitHub',
        'Bun',
        'Bash',
      ],
    },
    {
      index: '07',
      category: 'Security',
      icon: 'i-lucide-shield-check',
      items: [
        'Application Security',
        'API & Auth Hardening',
        'X.509 / JWT Identity',
        'Signed OTA Firmware',
      ],
    },
  ],
};

function getItemCellClass(idx: number, total: number, cols: 2 | 4): string {
  const classes: string[] = [];

  if (cols === 4) {
    if (total >= 2) {
      if (idx % 2 === 1)
        classes.push('max-lg:border-l max-lg:border-default');
      if (idx >= 2)
        classes.push('max-lg:border-t max-lg:border-default');
      if (total % 2 === 1 && idx === total - 1)
        classes.push('max-lg:col-span-2');
    }

    if (total === 2) {
      if (idx === 1)
        classes.push('lg:border-l lg:border-default');
    } else if (total === 3) {
      if (idx > 0)
        classes.push('lg:border-l lg:border-default');
      if (idx === 2)
        classes.push('lg:col-span-2');
    } else if (total >= 4) {
      if (idx % 4 !== 0)
        classes.push('lg:border-l lg:border-default');
      if (idx >= 4)
        classes.push('lg:border-t lg:border-default');

      const rem4 = total % 4;
      if (rem4 === 1 && idx === total - 1)
        classes.push('lg:col-span-4');
      else if (rem4 === 2 && idx === total - 1)
        classes.push('lg:col-span-3');
      else if (rem4 === 3 && idx === total - 1)
        classes.push('lg:col-span-2');
    }

    return classes.join(' ');
  }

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
    aria-labelledby="stack-heading"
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
            id="stack-heading"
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

      <!-- Stack -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 divide-y sm:divide-y-0 text-left">
        <div
          v-for="(group, idx) in sectionData.categories"
          :key="group.category"
          v-motion="reveal(50 + idx * 45)"
          class="px-4 py-6 sm:p-7 md:p-8 flex flex-col justify-between gap-5"
          :class="[
            // Tablet (sm -> lg) 2-column borders
            idx % 2 === 1 ? 'sm:border-l sm:border-default' : '',
            idx >= 2 ? 'sm:border-t sm:border-default' : '',
            // Desktop (lg+) 3-column resets & borders
            idx % 3 === 0 ? 'lg:border-l-0' : 'lg:border-l lg:border-default',
            idx === 2 ? 'lg:border-t-0' : '',
            idx >= 3 ? 'lg:border-t lg:border-default' : '',
            // Span final row cleanly on 2-col and 3-col grids
            idx === sectionData.categories.length - 1 ? 'sm:col-span-2 lg:col-span-3' : '',
          ]"
        >
          <div class="flex items-center justify-between border-b border-default pb-3">
            <div class="flex items-center gap-2">
              <span class="font-mono text-xs font-semibold text-primary">
                {{ group.index }} //
              </span>
              <h3 class="font-mono text-xs uppercase tracking-wider font-semibold text-highlighted">
                {{ group.category }}
              </h3>
            </div>

            <UIcon
              :name="group.icon"
              class="size-4 text-primary shrink-0"
              aria-hidden="true"
            />
          </div>

          <div class="border border-default bg-transparent">
            <ul
              :aria-label="`${group.category} technologies`"
              class="grid"
              :class="group.items.length === 1
                ? 'grid-cols-1'
                : idx === sectionData.categories.length - 1
                  ? 'grid-cols-2 lg:grid-cols-4'
                  : 'grid-cols-2'"
            >
              <li
                v-for="(item, itemIdx) in group.items"
                :key="item"
                class="px-3 py-1.5 font-mono text-xs text-highlighted flex items-center truncate"
                :class="getItemCellClass(
                  itemIdx,
                  group.items.length,
                  idx === sectionData.categories.length - 1 ? 4 : 2,
                )"
              >
                <span class="truncate">{{ item }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
