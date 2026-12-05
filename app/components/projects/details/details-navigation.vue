<script setup lang="ts">
import { useEditorialMotion } from '~/utils/motion/presets';
import { formatProjectCategory } from '~/utils/projects/project-filters';

import type { Project } from '~/types/project';

defineOptions({
  name: 'ProjectsDetailsNavigation',
});

defineProps<{
  previousProject: Project | null;
  nextProject: Project | null;
}>();

const { fadeUp } = useEditorialMotion();
</script>

<template>
  <nav
    aria-label="Case study pagination"
    class="py-8 sm:py-10 md:py-12 lg:py-16"
  >
    <div
      v-motion="fadeUp(0)"
      class="border-y border-x-0 sm:border border-default bg-transparent"
    >
      <div class="px-4 py-2.5 sm:px-8 border-b border-default bg-muted/20 flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-widest text-muted">
        <span>Case Study Traversal</span>
        <span
          aria-hidden="true"
          class="size-1.5 bg-primary shrink-0"
        />
      </div>

      <div class="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-default">
        <div class="md:col-span-5 flex">
          <NuxtLink
            v-if="previousProject"
            :to="`/projects/${previousProject.slug}`"
            class="group/prev flex-1 px-4 py-5 sm:px-6 sm:py-6 flex items-center justify-between gap-4 bg-transparent hover:bg-default/40 transition-colors no-underline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
          >
            <div class="min-w-0 space-y-1">
              <span class="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted group-hover/prev:text-primary transition-colors">
                <UIcon
                  name="i-lucide-arrow-left"
                  class="size-3.5 transition-transform duration-200 group-hover/prev:-translate-x-0.5"
                  aria-hidden="true"
                />
                <span>Previous</span>
                <span class="text-dimmed">·</span>
                <span class="truncate">{{ formatProjectCategory(previousProject.category) }}</span>
              </span>
              <p class="text-sm sm:text-base font-bold text-highlighted group-hover/prev:text-primary transition-colors line-clamp-1">
                {{ previousProject.title }}
              </p>
            </div>
          </NuxtLink>

          <div
            v-else
            class="flex-1 px-4 py-5 sm:px-6 sm:py-6 flex items-center gap-2.5 bg-muted/10 font-mono text-xs uppercase tracking-wider text-muted"
          >
            <span
              aria-hidden="true"
              class="size-1.5 bg-muted/60 shrink-0"
            />
            <span>Start of archive</span>
          </div>
        </div>

        <NuxtLink
          to="/projects/all"
          class="group/index md:col-span-2 px-4 py-4 sm:px-4 sm:py-6 flex md:flex-col items-center justify-between md:justify-center gap-2 bg-muted/10 hover:bg-default/40 transition-colors no-underline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
        >
          <UIcon
            name="i-lucide-layout-grid"
            class="size-4 text-primary shrink-0 transition-transform duration-200 group-hover/index:scale-110"
            aria-hidden="true"
          />
          <span class="font-mono text-[11px] font-semibold uppercase tracking-wider text-highlighted group-hover/index:text-primary transition-colors">
            All Index
          </span>
        </NuxtLink>

        <div class="md:col-span-5 flex">
          <NuxtLink
            v-if="nextProject"
            :to="`/projects/${nextProject.slug}`"
            class="group/next flex-1 px-4 py-5 sm:px-6 sm:py-6 flex items-center justify-between md:justify-end gap-4 md:text-right bg-transparent hover:bg-default/40 transition-colors no-underline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
          >
            <div class="min-w-0 space-y-1">
              <span class="inline-flex items-center md:justify-end gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted group-hover/next:text-primary transition-colors">
                <span class="truncate">{{ formatProjectCategory(nextProject.category) }}</span>
                <span class="text-dimmed">·</span>
                <span>Next</span>
                <UIcon
                  name="i-lucide-arrow-right"
                  class="size-3.5 transition-transform duration-200 group-hover/next:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
              <p class="text-sm sm:text-base font-bold text-highlighted group-hover/next:text-primary transition-colors line-clamp-1">
                {{ nextProject.title }}
              </p>
            </div>
          </NuxtLink>

          <div
            v-else
            class="flex-1 px-4 py-5 sm:px-6 sm:py-6 flex items-center md:justify-end gap-2.5 bg-muted/10 font-mono text-xs uppercase tracking-wider text-muted"
          >
            <span>End of archive</span>
            <span
              aria-hidden="true"
              class="size-1.5 bg-muted/60 shrink-0"
            />
          </div>
        </div>
      </div>
    </div>
  </nav>
</template>
