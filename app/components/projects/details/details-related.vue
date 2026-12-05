<script setup lang="ts">
import { useEditorialMotion } from '~/utils/motion/presets';

import type { Project } from '~/types/project';

defineOptions({
  name: 'ProjectsDetailsRelated',
});

withDefaults(defineProps<{
  projects: Project[];
  index?: string;
}>(), {
  index: '11',
});

const { fadeUp } = useEditorialMotion();
</script>

<template>
  <section
    v-if="projects.length > 0"
    aria-labelledby="related-projects-heading"
    class="pt-8 sm:pt-10 md:pt-12"
  >
    <div
      v-motion="fadeUp(0)"
      class="border-y border-x-0 sm:border border-default bg-transparent"
    >
      <div class="px-4 py-3 sm:px-8 md:px-10 border-b border-default bg-muted/20 flex items-center justify-between gap-4">
        <p class="font-mono text-[11px] sm:text-xs uppercase tracking-widest text-highlighted flex items-center gap-2">
          <span class="text-primary font-bold">{{ index }} //</span>
          <span>Related Systems</span>
        </p>

        <span
          aria-hidden="true"
          class="size-2 bg-primary shrink-0"
        />
      </div>

      <div class="px-4 py-6 sm:px-8 sm:py-8 md:px-10 border-b border-default">
        <h2
          id="related-projects-heading"
          class="text-2xl sm:text-3xl font-bold tracking-tight text-highlighted"
        >
          Explore more engineering work.
        </h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0">
        <ProjectsCard
          v-for="(item, idx) in projects"
          :key="item.slug"
          :project="item"
          :index="idx"
          :class="[
            idx % 2 === 1 ? 'md:border-l md:border-default' : '',
            idx >= 2 ? 'md:border-t md:border-default' : '',
          ]"
        />
      </div>
    </div>
  </section>
</template>
