<script setup lang="ts">
import { useEditorialMotion } from '~/utils/motion/presets';

import type { Project, ProjectLinkType } from '~/types/project';

defineOptions({
  name: 'ProjectsDetailsHero',
});

const props = defineProps<{
  project: Project;
}>();

const { fadeUp } = useEditorialMotion();

const links = computed(() => props.project.links ?? []);

const linkGridCols = computed(() => {
  const count = links.value.length;
  if (count === 1)
    return 'grid-cols-1';
  if (count === 2)
    return 'grid-cols-1 sm:grid-cols-2';
  return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';
});

function resolveLinkIcon(type: ProjectLinkType): string {
  switch (type) {
    case 'github':
      return 'i-simple-icons-github';
    case 'live':
    case 'demo':
      return 'i-lucide-globe';
    case 'documentation':
      return 'i-lucide-book-open';
    case 'article':
      return 'i-lucide-file-text';
    default:
      return 'i-lucide-link-2';
  }
}

function formatLinkHost(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}
</script>

<template>
  <section
    aria-labelledby="case-study-heading"
    class="pt-0 sm:pt-6 md:pt-8 lg:pt-12"
  >
    <div class="border-y border-x-0 border-t-0 sm:border border-default bg-transparent">
      <div
        v-motion="fadeUp(0)"
        class="px-4 py-3 sm:px-8 md:px-10 border-b border-default bg-muted/20 flex items-center justify-between gap-4"
      >
        <nav
          aria-label="Breadcrumb"
          class="flex flex-wrap items-center gap-2 font-mono text-[11px] sm:text-xs uppercase tracking-widest text-muted min-w-0"
        >
          <span class="text-primary font-bold">00 //</span>
          <NuxtLink
            to="/"
            class="hover:text-primary transition-colors no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Home
          </NuxtLink>
          <span aria-hidden="true">/</span>
          <NuxtLink
            to="/projects"
            class="hover:text-primary transition-colors no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Projects
          </NuxtLink>
          <span aria-hidden="true">/</span>
          <NuxtLink
            to="/projects/all"
            class="hover:text-primary transition-colors no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            All
          </NuxtLink>
          <span aria-hidden="true">/</span>
          <span
            aria-current="page"
            class="text-highlighted font-semibold truncate max-w-xs sm:max-w-md"
          >
            {{ project.title }}
          </span>
        </nav>

        <span
          aria-hidden="true"
          class="size-2 bg-primary shrink-0"
        />
      </div>

      <div class="px-4 py-8 sm:px-8 sm:py-10 md:px-12 md:py-12 space-y-6">
        <div
          v-motion="fadeUp(40)"
          class="flex flex-wrap items-center gap-3"
        >
          <span class="font-mono text-[11px] sm:text-xs uppercase tracking-widest text-primary">
            Project Details
          </span>
          <span
            class="text-muted"
            aria-hidden="true"
          >·</span>
          <ProjectsSharedStatusBadge :status="project.status" />
          <ProjectsSharedCategoryBadge :category="project.category" />
        </div>

        <h1
          id="case-study-heading"
          v-motion="fadeUp(80)"
          class="max-w-4xl text-[2rem] sm:text-4xl md:text-[2.75rem] lg:text-5xl font-bold tracking-tight text-highlighted leading-[1.12] sm:leading-[1.1]"
        >
          {{ project.title }}
        </h1>

        <p
          v-motion="fadeUp(120)"
          class="max-w-3xl text-[15px] sm:text-lg text-muted leading-relaxed"
        >
          {{ project.description }}
        </p>
      </div>

      <div
        v-if="links.length > 0"
        v-motion="fadeUp(160)"
        class="border-t border-default grid bg-transparent"
        :class="linkGridCols"
      >
        <NuxtLink
          v-for="(link, idx) in links"
          :key="link.url"
          :to="link.url"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="`${link.label} for ${project.title} (opens in a new tab)`"
          class="group/link px-4 py-4 sm:px-6 sm:py-5 flex items-center justify-between gap-4 bg-transparent hover:bg-default/40 transition-colors no-underline border-default focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
          :class="[
            idx > 0 ? 'max-sm:border-t' : '',
            idx % 2 === 1 ? 'sm:border-l' : '',
            idx >= 2 ? 'sm:max-lg:border-t' : '',
            idx > 0 ? 'lg:border-l' : '',
            idx >= 3 ? 'lg:border-t' : '',
          ]"
        >
          <div class="flex items-start gap-3 min-w-0">
            <UIcon
              :name="resolveLinkIcon(link.type)"
              class="size-4 shrink-0 mt-0.5 transition-colors"
              :class="idx === 0 ? 'text-primary' : 'text-muted group-hover/link:text-primary'"
              aria-hidden="true"
            />

            <div class="min-w-0 font-mono">
              <p
                class="text-xs font-semibold uppercase tracking-wider truncate transition-colors"
                :class="idx === 0 ? 'text-primary' : 'text-highlighted group-hover/link:text-primary'"
              >
                {{ link.label }}
              </p>
              <p class="text-[11px] text-muted mt-0.5 truncate">
                {{ formatLinkHost(link.url) }}
              </p>
            </div>
          </div>

          <UIcon
            name="i-lucide-arrow-up-right"
            class="size-4 shrink-0 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
            :class="idx === 0 ? 'text-primary' : 'text-muted group-hover/link:text-primary'"
            aria-hidden="true"
          />
          <span class="sr-only">(opens in a new tab)</span>
        </NuxtLink>
      </div>

      <figure
        v-if="project.cover"
        v-motion="fadeUp(200)"
        class="border-t border-default bg-muted/15"
      >
        <div class="w-full overflow-hidden flex items-center justify-center p-3 sm:p-6 md:p-8">
          <div class="w-full overflow-hidden border border-default bg-default/40">
            <NuxtImg
              :src="project.cover.src"
              :alt="project.cover.alt"
              sizes="sm:100vw md:90vw lg:1280px"
              format="webp"
              loading="eager"
              fetchpriority="high"
              class="w-full h-auto max-h-[44rem] object-contain object-top block"
            />
          </div>
        </div>
        <figcaption
          v-if="project.cover.caption"
          class="px-4 py-3 sm:px-8 border-t border-default bg-muted/10 font-mono text-xs text-muted flex items-center gap-2"
        >
          <span
            aria-hidden="true"
            class="size-1.5 bg-primary shrink-0"
          />
          <span>{{ project.cover.caption }}</span>
        </figcaption>
      </figure>
    </div>
  </section>
</template>
