<script setup lang="ts">
import { useProjects } from '~/composables/projects/use-projects';
import { formatProjectCategory } from '~/utils/projects/project-filters';

const { projects, featuredProjects } = useProjects();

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
      href: '/projects',
    },
  ],
});
</script>

<template>
  <UContainer class="max-w-7xl px-0 sm:px-6 lg:px-8">
    <ProjectsHero />

    <!-- Portfolio Snapshot & Quick Catalogue Entry -->
    <section
      aria-label="Portfolio overview"
      class="pt-8 sm:pt-10"
    >
      <div class="border-y border-x-0 sm:border border-default px-4 py-6 sm:px-8 md:px-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div class="space-y-2">
          <p class="font-mono text-[11px] uppercase tracking-widest text-muted">
            Archive Index · <strong class="text-highlighted">{{ totalPublishedCount }}</strong> Published Case Studies
          </p>
          <div class="flex flex-wrap items-center gap-2">
            <NuxtLink
              v-for="domain in domainBreakdown"
              :key="domain.label"
              to="/projects/all"
              class="inline-flex items-center gap-1.5 px-2.5 py-1 bg-default/40 border border-default hover:border-primary/50 font-mono text-xs text-default transition-colors"
            >
              <span>{{ domain.label }}</span>
              <span class="text-primary font-semibold">({{ domain.count }})</span>
            </NuxtLink>
          </div>
        </div>

        <UButton
          to="/projects/all"
          color="primary"
          variant="solid"
          size="lg"
          icon="i-lucide-layers"
          trailing-icon="i-lucide-arrow-right"
          class="w-full sm:w-auto justify-center rounded-none font-mono text-xs uppercase tracking-wider min-h-11 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Browse &amp; Filter All ({{ totalPublishedCount }})
        </UButton>
      </div>
    </section>

    <!-- Featured Most Recent Case Studies -->
    <ProjectsFeatured
      v-if="recentFeaturedProjects.length > 0"
      :projects="recentFeaturedProjects"
    />

    <ProjectsCta />
  </UContainer>
</template>
