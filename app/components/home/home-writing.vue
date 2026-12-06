<script setup lang="ts">
import { usePreferredReducedMotion } from '@vueuse/core';

import { useExternalFeaturedBlogs } from '~/composables/blog/use-external-blogs';

defineOptions({
  name: 'HomeWriting',
});

const { blogs, pending, allBlogsUrl } = useExternalFeaturedBlogs(4);

const featuredArticles = computed(() => blogs.value.slice(0, 4));

const sectionData = {
  eyebrow: '07 // Technical Writing',
  heading: 'Implementation notes on web systems, firmware, and security.',
  summary:
    'Write-ups covering architectural trade-offs, OTA firmware delivery, backend APIs, and Linux workflows.',
  ctaLabel: 'Visit Blog Site',
  emptyState: {
    badge: 'External Publication',
    title: 'Technical write-ups on NodeWave Blog.',
    description:
      'Implementation notes on signed ESP32 OTA firmware rollouts, DevOps automation, terminal workflows, and backend systems are published on my standalone engineering blog.',
  },
  topicsHeading: 'Core Writing Topics',
  topics: [
    'Full-Stack Web Development',
    'Backend APIs & Data Modeling',
    'ESP32 & Embedded Systems',
    'Signed OTA Firmware & Auth',
    'Linux & DevOps Workflows',
    'Terminal & Developer Tooling',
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

function formatCategoryLabel(category: string): string {
  return category.replace(/-/g, ' ');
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
    id="blogs"
    aria-labelledby="writing-heading"
    class="pt-8 sm:pt-10 md:pt-12 lg:pt-16"
  >
    <div class="border-y border-x-0 sm:border border-default bg-transparent text-left">
      <div
        v-motion="reveal(0)"
        class="grid grid-cols-1 lg:grid-cols-12 border-b border-default divide-y lg:divide-y-0 lg:divide-x divide-default"
      >
        <div class="lg:col-span-8 px-4 py-6 sm:px-8 sm:py-7 md:px-10 space-y-2">
          <p class="font-mono text-[11px] sm:text-xs uppercase tracking-wider text-primary font-medium">
            {{ sectionData.eyebrow }}
          </p>
          <h2
            id="writing-heading"
            class="font-display text-2xl sm:text-3xl font-bold tracking-tight text-highlighted leading-tight"
          >
            {{ sectionData.heading }}
          </h2>
          <p class="max-w-2xl text-sm text-muted leading-relaxed pt-1">
            {{ sectionData.summary }}
          </p>
        </div>

        <NuxtLink
          :to="allBlogsUrl"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit external engineering blog (opens in a new tab)"
          class="group/cta lg:col-span-4 px-4 py-5 sm:px-8 flex items-center justify-between gap-4 bg-muted/10 hover:bg-default/40 transition-colors no-underline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
        >
          <div class="font-mono space-y-1 min-w-0">
            <p class="text-xs font-semibold uppercase tracking-wider text-primary">
              {{ sectionData.ctaLabel }}
            </p>
            <p class="text-[11px] text-muted truncate">
              nodewaveblog.vercel.app
            </p>
          </div>
          <UIcon
            name="i-lucide-arrow-up-right"
            class="size-4 text-primary shrink-0 transition-transform duration-200 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
            aria-hidden="true"
          />
        </NuxtLink>
      </div>

      <div
        v-if="pending && featuredArticles.length === 0"
        class="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0"
      >
        <div
          v-for="skeletonIdx in 2"
          :key="skeletonIdx"
          class="p-6 sm:p-8 space-y-4"
          :class="skeletonIdx === 2 ? 'md:border-l md:border-default' : ''"
        >
          <div class="aspect-video w-full border border-default bg-muted/20 animate-pulse" />
          <div class="h-4 w-32 bg-muted/20 animate-pulse" />
          <div class="h-6 w-3/4 bg-muted/20 animate-pulse" />
          <div class="h-12 w-full bg-muted/20 animate-pulse" />
        </div>
      </div>

      <div
        v-else-if="featuredArticles.length > 0"
        class="grid grid-cols-1 md:grid-cols-2"
      >
        <article
          v-for="(article, idx) in featuredArticles"
          :key="article.slug"
          v-motion="reveal(60 + idx * 55)"
          class="group flex flex-col justify-between transition-colors hover:bg-default/30"
          :class="[
            idx > 0 ? 'max-md:border-t max-md:border-default' : '',
            idx % 2 === 1 ? 'md:border-l md:border-default' : '',
            idx === featuredArticles.length - 1 && featuredArticles.length % 2 === 1
              ? 'md:col-span-2'
              : '',
            idx >= 2 ? 'md:border-t md:border-default' : '',
          ]"
        >
          <div>
            <NuxtLink
              v-if="article.coverUrl"
              :to="article.url"
              target="_blank"
              rel="noopener noreferrer"
              :aria-label="`Read ${article.title} on NodeWave Blog (opens in a new tab)`"
              class="relative block aspect-video w-full overflow-hidden border-b border-default bg-muted/20 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
            >
              <img
                :src="article.coverUrl"
                :alt="article.coverImage?.alt || article.title"
                loading="lazy"
                decoding="async"
                class="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
              >
              <span
                v-if="article.featured"
                class="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2 py-0.5 bg-default/95 backdrop-blur-sm border border-primary/40 font-mono text-[10px] uppercase tracking-wider text-primary font-semibold"
              >
                <span
                  aria-hidden="true"
                  class="size-1.5 bg-primary shrink-0"
                />
                <span>Featured</span>
              </span>
            </NuxtLink>

            <div class="px-4 py-6 sm:px-8 sm:pt-6 sm:pb-5 space-y-4">
              <div class="flex items-center justify-between gap-2 border-b border-default pb-3 font-mono text-xs">
                <div class="flex items-center gap-2 min-w-0">
                  <span class="font-semibold text-primary shrink-0">
                    {{ String(idx + 1).padStart(2, '0') }} //
                  </span>
                  <span class="text-muted uppercase truncate">
                    {{ formatCategoryLabel(article.category) }}
                  </span>
                </div>

                <time
                  v-if="article.date"
                  :datetime="article.date"
                  class="text-[11px] text-muted shrink-0"
                >
                  {{ formatPublishedDate(article.date) }}
                </time>
              </div>

              <div class="space-y-2">
                <h3 class="font-display text-lg sm:text-xl font-bold text-highlighted group-hover:text-primary transition-colors">
                  <NuxtLink
                    :to="article.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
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

          <div class="mt-auto">
            <div
              v-if="article.tags.length > 0"
              class="border-t border-default bg-transparent"
            >
              <div class="px-4 py-2 sm:px-8 border-b border-default bg-muted/10 flex items-center justify-between gap-2">
                <span class="font-mono text-[10px] uppercase tracking-wider font-semibold text-muted">
                  Topics
                </span>
                <span class="font-mono text-[10px] text-muted">
                  [{{ String(Math.min(article.tags.length, 6)).padStart(2, '0') }}]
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
                  :key="tag.slug || tag.name"
                  class="px-4 py-2 sm:px-6 font-mono text-[11px] text-highlighted flex items-center gap-1.5 truncate"
                  :class="getTagCellClass(tIdx, Math.min(article.tags.length, 6))"
                >
                  <span
                    aria-hidden="true"
                    class="size-1 bg-primary shrink-0"
                  />
                  <span class="truncate">{{ tag.name }}</span>
                </li>
              </ul>
            </div>

            <NuxtLink
              :to="article.url"
              target="_blank"
              rel="noopener noreferrer"
              :aria-label="`Read ${article.title} (opens in a new tab)`"
              class="group/read border-t border-default bg-muted/10 hover:bg-default/40 px-4 py-3.5 sm:px-8 flex items-center justify-between gap-3 font-mono text-[11px] transition-colors no-underline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
            >
              <span class="text-muted uppercase tracking-wider">
                {{ article.readingTime || 'Technical Article' }}
              </span>

              <span class="inline-flex items-center gap-1.5 uppercase tracking-wider font-semibold text-primary">
                <span>Read Article</span>
                <UIcon
                  name="i-lucide-arrow-up-right"
                  class="size-3.5 shrink-0 transition-transform duration-200 group-hover/read:translate-x-0.5 group-hover/read:-translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
            </NuxtLink>
          </div>
        </article>
      </div>

      <div
        v-else
        class="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-default"
      >
        <div
          v-motion="reveal(60)"
          class="lg:col-span-5 px-4 py-7 sm:p-8 md:p-10 flex flex-col justify-between gap-5"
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

          <NuxtLink
            :to="allBlogsUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="group/fallback inline-flex items-center justify-between px-4 py-3 border border-default bg-default/40 hover:border-primary hover:text-primary font-mono text-xs uppercase tracking-wider text-highlighted transition-colors no-underline"
          >
            <span>Open NodeWave Blog</span>
            <UIcon
              name="i-lucide-arrow-up-right"
              class="size-4 text-primary shrink-0 transition-transform duration-200 group-hover/fallback:translate-x-0.5 group-hover/fallback:-translate-y-0.5"
              aria-hidden="true"
            />
          </NuxtLink>
        </div>

        <div
          v-motion="reveal(120)"
          class="lg:col-span-7 flex flex-col justify-between"
        >
          <div class="px-4 py-3 sm:px-8 border-b border-default bg-muted/10 flex items-center justify-between">
            <span class="font-mono text-[11px] uppercase tracking-wider font-semibold text-highlighted">
              {{ sectionData.topicsHeading }}
            </span>
            <span class="font-mono text-[10px] text-muted">
              [{{ String(sectionData.topics.length).padStart(2, '0') }}]
            </span>
          </div>

          <ul
            aria-label="Technical writing topics"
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
