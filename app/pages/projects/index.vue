<script setup lang="ts">
import { useProjects } from '~/composables/projects/use-projects';
import { useEditorialMotion } from '~/utils/motion/presets';
import { formatProjectCategory } from '~/utils/projects/project-filters';

const { projects, featuredProjects } = useProjects();
const { fadeUp } = useEditorialMotion();
const { public: { siteUrl } } = useRuntimeConfig();

const canonicalUrl = computed(() => `${String(siteUrl || 'https://nodewave.net').replace(/\/$/, '')}/projects`);

const recentFeaturedProjects = computed(() =>
  [
    ...(featuredProjects.value ?? []),
  ].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  ));

const totalPublishedCount = computed(() => (projects.value ?? []).length);

const domainBreakdown = computed(() => {
  const counts = new Map<string, number>();
  for (const project of projects.value ?? []) {
    const label = formatProjectCategory(project.category);
    counts.set(label, (counts.get(label) ?? 0) + 1);
  }
  return Array.from(counts.entries()).map(([label, count]) => ({
    label,
    count,
  }));
});

useSeoMeta({
  title: 'Projects & Engineering Portfolio | Gideon Yebei',
  description:
    'Selected software engineering, backend systems, embedded IoT, and open-source case studies by Gideon Yebei.',
  ogTitle: 'Projects & Engineering Portfolio | Gideon Yebei',
  ogDescription:
    'Explore featured engineering systems and browse the full project archive.',
  ogType: 'website',
  twitterCard: 'summary_large_image',
});

useHead({
  link: [
    {
      rel: 'canonical',
      href: canonicalUrl,
    },
  ],
});
</script>

<template>
  <UContainer class="max-w-7xl px-0 sm:px-6 lg:px-8">
    <ProjectsHero />

    <!-- 01 // Portfolio Archive Index & Domain Matrix -->
    <section
      aria-labelledby="archive-index-heading"
      class="pt-8 sm:pt-10"
    >
      <div
        v-motion="fadeUp(0)"
        class="border-y border-x-0 sm:border border-default bg-transparent"
      >
        <!-- Top Architectural Status Bar -->
        <div class="px-4 py-3 sm:px-8 md:px-10 border-b border-default bg-muted/20 flex items-center justify-between gap-4">
          <h2
            id="archive-index-heading"
            class="font-mono text-[11px] sm:text-xs uppercase tracking-widest text-highlighted flex items-center gap-2"
          >
            <span class="text-primary font-bold">01 //</span>
            <span>Archive Index</span>
          </h2>

          <div class="flex items-center gap-3">
            <span class="font-mono text-[10px] uppercase tracking-wider text-muted">
              <strong class="text-highlighted">{{ String(totalPublishedCount).padStart(2, '0') }}</strong> Published Case Studies
            </span>
            <span
              aria-hidden="true"
              class="size-2 bg-primary shrink-0"
            />
          </div>
        </div>

        <!-- Domain Breakdown + Full Catalogue Action -->
        <div class="px-4 py-6 sm:px-8 md:px-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div class="flex flex-wrap items-center gap-2">
            <NuxtLink
              v-for="domain in domainBreakdown"
              :key="domain.label"
              to="/projects/all"
              :icon="false"
              :underline="false"
              class="inline-flex items-center gap-2 px-3 py-1.5 bg-default/40 border border-default hover:border-primary hover:text-primary font-mono text-xs text-highlighted transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span
                aria-hidden="true"
                class="size-1.5 bg-primary shrink-0"
              />
              <span>{{ domain.label }}</span>
              <span class="text-primary font-semibold">[{{ String(domain.count).padStart(2, '0') }}]</span>
            </NuxtLink>
          </div>

          <NuxtLink
            to="/projects/all"
            :icon="false"
            :underline="false"
            class="group/all inline-flex items-center justify-center gap-2.5 w-full sm:w-auto min-h-11 px-5 border border-primary bg-primary text-inverted font-mono text-xs font-semibold uppercase tracking-wider hover:bg-primary/90 transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <UIcon
              name="i-lucide-layers"
              class="size-3.5 shrink-0"
              aria-hidden="true"
            />
            <span>Browse &amp; Filter All ({{ totalPublishedCount }})</span>
            <UIcon
              name="i-lucide-arrow-right"
              class="size-3.5 shrink-0 transition-transform duration-200 group-hover/all:translate-x-0.5"
              aria-hidden="true"
            />
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- 02 // Featured Case Studies -->
    <ProjectsFeatured
      v-if="recentFeaturedProjects.length > 0"
      :projects="recentFeaturedProjects"
    />

    <!-- 03 // Collaboration CTA -->
    <ProjectsCta />
  </UContainer>
</template>
