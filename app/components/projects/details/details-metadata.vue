<script setup lang="ts">
import { useEditorialMotion } from '~/utils/motion/presets';
import {
  formatProjectCategory,
  formatProjectStatus,
  formatProjectType,
} from '~/utils/projects/project-filters';

import type { Project } from '~/types/project';

defineOptions({
  name: 'ProjectsDetailsMetadata',
});

const props = withDefaults(defineProps<{
  project: Project;
  index?: string;
}>(), {
  index: '01',
});

const { fadeUp } = useEditorialMotion();

const primaryTechItems = computed(() => {
  const primaries = (props.project.technologies ?? []).filter(t => t.primary);
  return primaries.length > 0
    ? primaries
    : (props.project.technologies ?? []).slice(0, 4);
});
</script>

<template>
  <section
    aria-labelledby="project-specifications-heading"
    class="pt-6 sm:pt-8"
  >
    <div
      v-motion="fadeUp(0)"
      class="border-y border-x-0 sm:border border-default bg-transparent"
    >
      <div class="px-4 py-3 sm:px-8 md:px-10 border-b border-default bg-muted/20 flex items-center justify-between gap-4">
        <h2
          id="project-specifications-heading"
          class="font-mono text-[11px] sm:text-xs uppercase tracking-widest text-highlighted flex items-center gap-2"
        >
          <span class="text-primary font-bold">{{ index }} //</span>
          <span>Project Specifications</span>
        </h2>

        <span
          aria-hidden="true"
          class="size-2 bg-primary shrink-0"
        />
      </div>

      <dl class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 bg-transparent">
        <div class="p-4 sm:p-5 flex flex-col justify-between gap-2.5">
          <dt class="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted">
            <UIcon
              name="i-lucide-briefcase"
              class="size-3.5 text-primary shrink-0"
              aria-hidden="true"
            />
            <span>Project Type</span>
          </dt>
          <dd class="flex items-center justify-between gap-2">
            <span class="text-sm sm:text-[15px] font-bold text-highlighted">
              {{ formatProjectType(project.type) }}
            </span>
            <span class="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 border border-default bg-default/40 text-muted">
              {{ formatProjectStatus(project.status) }}
            </span>
          </dd>
        </div>

        <div class="p-4 sm:p-5 flex flex-col justify-between gap-2.5 sm:border-l sm:border-default">
          <dt class="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted">
            <UIcon
              name="i-lucide-user-cog"
              class="size-3.5 text-primary shrink-0"
              aria-hidden="true"
            />
            <span>Role</span>
          </dt>
          <dd class="text-sm sm:text-[15px] font-bold text-highlighted leading-snug">
            {{ project.role }}
          </dd>
        </div>

        <div class="p-4 sm:p-5 flex flex-col justify-between gap-2.5 sm:border-t sm:border-default lg:border-t-0 lg:border-l">
          <dt class="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted">
            <UIcon
              name="i-lucide-layers"
              class="size-3.5 text-primary shrink-0"
              aria-hidden="true"
            />
            <span>Domain</span>
          </dt>
          <dd class="text-sm sm:text-[15px] font-bold text-highlighted leading-snug">
            {{ project.domain ?? formatProjectCategory(project.category) }}
          </dd>
        </div>

        <div class="p-4 sm:p-5 flex flex-col justify-between gap-2.5 sm:border-t sm:border-l sm:border-default lg:border-t-0">
          <dt class="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted">
            <UIcon
              name="i-lucide-cpu"
              class="size-3.5 text-primary shrink-0"
              aria-hidden="true"
            />
            <span>Core Stack</span>
          </dt>
          <dd class="flex flex-wrap gap-1">
            <ProjectsSharedTechnologyBadge
              v-for="tech in primaryTechItems"
              :key="tech.name"
              :name="tech.name"
              :primary="tech.primary"
            />
          </dd>
        </div>
      </dl>
    </div>
  </section>
</template>
