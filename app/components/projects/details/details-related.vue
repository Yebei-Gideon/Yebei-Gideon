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

        <div class="flex items-center gap-3">
          <span class="font-mono text-[10px] uppercase tracking-wider text-muted">
            [{{ String(projects.length).padStart(2, '0') }}]
          </span>
          <span
            aria-hidden="true"
            class="size-2 bg-primary shrink-0"
          />
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 border-b border-default divide-y lg:divide-y-0 lg:divide-x divide-default bg-muted/10">
        <div class="lg:col-span-8 px-4 py-5 sm:px-8 sm:py-6 flex flex-col justify-center gap-1">
          <h2
            id="related-projects-heading"
            class="text-xl sm:text-2xl font-bold tracking-tight text-highlighted"
          >
            Explore more engineering work.
          </h2>
          <p class="text-xs sm:text-sm text-muted">
            Adjacent systems sharing architectural patterns, domain focus, or core stack layers.
          </p>
        </div>

        <NuxtLink
          to="/projects/all"
          class="group/all lg:col-span-4 px-4 py-4 sm:px-6 flex items-center justify-between gap-4 bg-transparent hover:bg-default/40 transition-colors no-underline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
        >
          <div class="font-mono">
            <p class="text-xs font-semibold uppercase tracking-wider text-primary">
              Full Project Archive
            </p>
            <p class="text-[11px] text-muted mt-0.5">
              Browse &amp; filter all case studies
            </p>
          </div>
          <UIcon
            name="i-lucide-arrow-right"
            class="size-4 text-primary shrink-0 transition-transform duration-200 group-hover/all:translate-x-1"
            aria-hidden="true"
          />
        </NuxtLink>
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
            idx === projects.length - 1 && projects.length % 2 === 1
              ? 'md:col-span-2'
              : '',
          ]"
        />
      </div>
    </div>
  </section>
</template>
