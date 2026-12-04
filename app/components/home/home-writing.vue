<script setup lang="ts">
import { usePreferredReducedMotion } from '@vueuse/core';

defineOptions({
  name: 'HomeWriting',
});

interface PublishedArticle {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  publishedAt: string;
}

interface WritingConfig {
  eyebrow: string;
  heading: string;
  summary: string;
  cta: {
    label: string;
    to: string;
  };
  emptyState: {
    badge: string;
    title: string;
    description: string;
  };
  topicsHeading: string;
  topics: string[];
  articles: PublishedArticle[];
}

const sectionData: WritingConfig = {
  eyebrow: '07 // Technical Writing',
  heading: 'Implementation notes on web systems, firmware, and security.',
  summary:
    'Write-ups covering architectural trade-offs, OTA firmware delivery, backend APIs, and Linux workflows.',
  cta: {
    label: 'Visit Blogs',
    to: '/blogs',
  },
  emptyState: {
    badge: 'In Preparation',
    title: 'Technical write-ups coming soon.',
    description:
      'Currently preparing implementation notes on signed ESP32 OTA firmware rollouts, NestJS/PostgreSQL API architecture, and Linux deployment workflows.',
  },
  topicsHeading: 'Planned Topics',
  topics: [
    'Full-Stack Web Development',
    'Backend APIs & Data Modeling',
    'ESP32 & Embedded Systems',
    'Signed OTA Firmware & Auth',
    'Linux & Docker Workflows',
    'Security & Privacy',
  ],
  articles: [],
};

const latestArticles = computed(() => sectionData.articles.slice(0, 3));

function getTopicCellClass(idx: number, total: number): string {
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
    aria-labelledby="writing-heading"
    class="pt-8 sm:pt-10 md:pt-12 lg:pt-16"
  >
    <div class="border-y border-x-0 sm:border border-default bg-transparent text-left">
      <!-- Top Section Header Bar -->
      <div
        v-motion="reveal(0)"
        class="px-4 py-5 sm:px-8 sm:py-7 md:px-10 border-b border-default flex flex-col lg:flex-row lg:items-end justify-between gap-6"
      >
        <div class="max-w-2xl space-y-1.5">
          <p class="font-mono text-[11px] sm:text-xs uppercase tracking-wider text-primary font-medium">
            {{ sectionData.eyebrow }}
          </p>
          <h2
            id="writing-heading"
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

      <!-- Published Articles Grid (when articles exist) -->
      <div
        v-if="latestArticles.length > 0"
        class="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-default"
      >
        <article
          v-for="(article, idx) in latestArticles"
          :key="article.slug"
          v-motion="reveal(60 + idx * 55)"
          class="px-4 py-7 sm:p-8 flex flex-col justify-between gap-4"
        >
          <div class="space-y-3">
            <div class="flex items-center justify-between border-b border-default pb-3 font-mono text-[11px]">
              <span class="text-primary font-semibold uppercase">
                {{ String(idx + 1).padStart(2, '0') }} // {{ article.category }}
              </span>
              <time
                :datetime="article.publishedAt"
                class="text-muted"
              >
                {{ article.publishedAt }}
              </time>
            </div>

            <h3 class="font-display text-lg font-bold text-highlighted">
              <NuxtLink
                :to="`/blogs/${article.slug}`"
                class="hover:text-primary transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {{ article.title }}
              </NuxtLink>
            </h3>

            <p class="text-sm text-muted leading-relaxed">
              {{ article.excerpt }}
            </p>
          </div>
        </article>
      </div>

      <!-- Deliberate Empty State -->
      <div
        v-else
        class="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-default"
      >
        <div
          v-motion="reveal(60)"
          class="lg:col-span-5 px-4 py-7 sm:p-8 md:p-10 flex flex-col justify-between gap-4"
        >
          <div class="space-y-2.5">
            <div class="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-primary font-medium">
              <UIcon
                name="i-lucide-notebook-pen"
                class="size-4 shrink-0"
                aria-hidden="true"
              />
              <span>{{ sectionData.emptyState.badge }}</span>
            </div>
            <h3 class="font-display text-lg sm:text-xl font-bold text-highlighted">
              {{ sectionData.emptyState.title }}
            </h3>
            <p class="text-sm text-muted leading-relaxed">
              {{ sectionData.emptyState.description }}
            </p>
          </div>
        </div>

        <div
          v-motion="reveal(120)"
          class="lg:col-span-7 flex flex-col justify-between"
        >
          <div class="px-4 py-3 sm:px-8 border-b border-default flex items-center justify-between">
            <span class="font-mono text-[11px] uppercase tracking-wider font-semibold text-highlighted">
              {{ sectionData.topicsHeading }}
            </span>
            <span class="font-mono text-[10px] text-muted">
              {{ String(sectionData.topics.length).padStart(2, '0') }}
            </span>
          </div>

          <ul
            aria-label="Planned technical writing topics"
            class="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 flex-1"
          >
            <li
              v-for="(topic, idx) in sectionData.topics"
              :key="topic"
              class="px-4 py-4 sm:px-8 sm:py-5 font-mono text-xs text-highlighted flex items-center gap-2.5"
              :class="getTopicCellClass(idx, sectionData.topics.length)"
            >
              <span class="font-semibold text-primary shrink-0">
                {{ String(idx + 1).padStart(2, '0') }}.
              </span>
              <span>{{ topic }}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
