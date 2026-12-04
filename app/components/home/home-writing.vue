<script setup lang="ts">
import { usePreferredReducedMotion } from '@vueuse/core';

import { useBlogsContent } from '~/composables/blog/use-blogs-content';

defineOptions({
  name: 'HomeWriting',
});

const { blogs } = useBlogsContent();

const featuredArticles = computed(() => blogs.value.slice(0, 4));

const sectionData = {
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
};

function formatPublishedDate(dateStr?: string): string {
  if (!dateStr)
    return 'Unscheduled';
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime()))
    return dateStr;

  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(parsed);
}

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
        </div>

        <div class="max-w-md space-y-3.5 lg:text-left">
          <p class="text-sm text-muted leading-relaxed">
            {{ sectionData.summary }}
          </p>

          <UButton
            :to="sectionData.cta.to"
            color="neutral"
            variant="outline"
            size="md"
            icon="i-lucide-arrow-right"
            trailing
            class="rounded-none font-mono text-xs uppercase tracking-wider min-h-10 px-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {{ sectionData.cta.label }}
          </UButton>
        </div>
      </div>

      <div
        v-if="featuredArticles.length > 0"
        class="grid grid-cols-1 md:grid-cols-2"
      >
        <article
          v-for="(article, idx) in featuredArticles"
          :key="article.id"
          v-motion="reveal(60 + idx * 55)"
          class="group flex flex-col justify-between"
          :class="[
            idx > 0 ? 'max-md:border-t max-md:border-default' : '',
            idx % 2 === 1 ? 'md:border-l md:border-default' : '',
            idx % 2 === 0 && featuredArticles.length === 1 ? 'md:border-r md:border-default' : '',
            idx >= 2 ? 'md:border-t md:border-default' : '',
          ]"
        >
          <div>
            <NuxtLink
              v-if="article.cover?.src"
              :to="article.path || `/blogs/${article.slug}`"
              :aria-label="`Read ${article.title}`"
              class="relative block aspect-video w-full overflow-hidden border-b border-default focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <NuxtImg
                :src="article.cover.src"
                :alt="article.cover.alt"
                loading="lazy"
                decoding="async"
                class="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <span
                v-if="article.featured"
                class="absolute top-3 left-3 px-2 py-0.5 bg-default/90 border border-default font-mono text-[10px] uppercase tracking-wider text-primary font-semibold"
              >
                Featured
              </span>
            </NuxtLink>

            <div class="px-4 py-6 sm:px-8 sm:pt-6 sm:pb-5 space-y-4">
              <div class="flex items-center justify-between gap-2 border-b border-default pb-3 font-mono text-xs">
                <div class="flex items-center gap-2 min-w-0">
                  <span class="font-semibold text-primary shrink-0">
                    {{ String(idx + 1).padStart(2, '0') }} //
                  </span>
                  <span class="text-muted uppercase truncate">
                    {{ article.category }}
                  </span>
                </div>

                <time
                  v-if="article.publishedAt"
                  :datetime="article.publishedAt"
                  class="text-[11px] text-muted shrink-0"
                >
                  {{ formatPublishedDate(article.publishedAt) }}
                </time>
              </div>

              <div class="space-y-2">
                <h3 class="font-display text-lg sm:text-xl font-bold text-highlighted group-hover:text-primary transition-colors">
                  <NuxtLink
                    :to="article.path || `/blogs/${article.slug}`"
                    class="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    {{ article.title }}
                  </NuxtLink>
                </h3>

                <p class="text-sm text-muted leading-relaxed line-clamp-3">
                  {{ article.description }}
                </p>
              </div>
            </div>
          </div>

          <div class="px-4 pb-6 sm:px-8 sm:pb-7 space-y-4">
            <div
              v-if="article.tags.length > 0"
              class="border border-default bg-transparent"
            >
              <div class="px-3 py-1.5 border-b border-default flex items-center justify-between gap-2">
                <span class="font-mono text-[10px] uppercase tracking-wider font-semibold text-muted">
                  Topics
                </span>
                <span class="font-mono text-[10px] text-muted">
                  {{ String(Math.min(article.tags.length, 6)).padStart(2, '0') }}
                </span>
              </div>

              <ul
                :aria-label="`Topics covered in ${article.title}`"
                class="grid"
                :class="Math.min(article.tags.length, 6) === 1
                  ? 'grid-cols-1'
                  : Math.min(article.tags.length, 6) === 2
                    ? 'grid-cols-2'
                    : 'grid-cols-2 sm:grid-cols-3'"
              >
                <li
                  v-for="(tag, tIdx) in article.tags.slice(0, 6)"
                  :key="tag"
                  class="px-3 py-1.5 font-mono text-[11px] text-highlighted flex items-center truncate"
                  :class="getTagCellClass(tIdx, Math.min(article.tags.length, 6))"
                >
                  <span class="truncate">{{ tag }}</span>
                </li>
              </ul>
            </div>

            <div class="flex items-center justify-between gap-3 border-t border-default pt-3.5 font-mono text-[11px]">
              <span class="text-muted uppercase tracking-wider">
                {{ article.readingTime ? `${article.readingTime} min read` : article.articleType }}
              </span>

              <NuxtLink
                :to="article.path || `/blogs/${article.slug}`"
                class="inline-flex items-center gap-1.5 uppercase tracking-wider font-medium text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span>Read Article</span>
                <UIcon
                  name="i-lucide-arrow-right"
                  class="size-3 shrink-0"
                  aria-hidden="true"
                />
              </NuxtLink>
            </div>
          </div>
        </article>
      </div>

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
