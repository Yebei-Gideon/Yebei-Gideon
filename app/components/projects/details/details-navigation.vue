<script setup lang="ts">
import { useEditorialMotion } from '~/utils/motion/presets';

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
      class="grid grid-cols-1 md:grid-cols-3 border-y border-x-0 sm:border border-default divide-y md:divide-y-0 md:divide-x divide-default bg-transparent"
    >
      <div class="px-4 py-5 sm:px-6 sm:py-6 flex items-center hover:bg-default/35 transition-colors">
        <NuxtLink
          v-if="previousProject"
          :to="`/projects/${previousProject.slug}`"
          class="group flex flex-col gap-1 w-full no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <span class="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted group-hover:text-primary transition-colors">
            <UIcon
              name="i-lucide-arrow-left"
              class="size-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            <span>Previous project</span>
          </span>
          <span class="text-sm font-bold text-highlighted group-hover:text-primary transition-colors line-clamp-1">
            {{ previousProject.title }}
          </span>
        </NuxtLink>
        <span
          v-else
          class="font-mono text-xs uppercase tracking-wider text-muted"
        >
          Start of portfolio
        </span>
      </div>

      <div class="px-4 py-5 sm:px-6 sm:py-6 flex items-center justify-start md:justify-center hover:bg-default/35 transition-colors">
        <NuxtLink
          to="/projects/all"
          class="inline-flex items-center gap-2 min-h-10 font-mono text-xs uppercase tracking-wider text-highlighted hover:text-primary transition-colors no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <UIcon
            name="i-lucide-layout-grid"
            class="size-4 text-primary"
            aria-hidden="true"
          />
          <span>All projects</span>
        </NuxtLink>
      </div>

      <div class="px-4 py-5 sm:px-6 sm:py-6 flex items-center justify-start md:justify-end md:text-right hover:bg-default/35 transition-colors">
        <NuxtLink
          v-if="nextProject"
          :to="`/projects/${nextProject.slug}`"
          class="group flex flex-col md:items-end gap-1 w-full no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <span class="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted group-hover:text-primary transition-colors">
            <span>Next project</span>
            <UIcon
              name="i-lucide-arrow-right"
              class="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
          <span class="text-sm font-bold text-highlighted group-hover:text-primary transition-colors line-clamp-1">
            {{ nextProject.title }}
          </span>
        </NuxtLink>
        <span
          v-else
          class="font-mono text-xs uppercase tracking-wider text-muted"
        >
          End of portfolio
        </span>
      </div>
    </div>
  </nav>
</template>
