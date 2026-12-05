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
        <div class="flex flex-col justify-between">
          <dt class="px-4 py-2.5 sm:px-5 border-b border-default bg-muted/10 flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-muted">
            <span class="flex items-center gap-1.5">
              <UIcon
                name="i-lucide-briefcase"
                class="size-3.5 text-primary shrink-0"
                aria-hidden="true"
              />
              <span>Project Type</span>
            </span>
            <span class="text-[10px]">[01]</span>
          </dt>
          <dd class="p-4 sm:p-5 flex-1 flex items-center justify-between gap-2">
            <span class="text-sm sm:text-[15px] font-bold text-highlighted">
              {{ formatProjectType(project.type) }}
            </span>
            <span class="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 border border-primary/40 bg-primary/10 text-primary">
              {{ formatProjectStatus(project.status) }}
            </span>
          </dd>
        </div>

        <div class="flex flex-col justify-between sm:border-l sm:border-default">
          <dt class="px-4 py-2.5 sm:px-5 border-b border-default bg-muted/10 flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-muted">
            <span class="flex items-center gap-1.5">
              <UIcon
                name="i-lucide-user-cog"
                class="size-3.5 text-primary shrink-0"
                aria-hidden="true"
              />
              <span>Role</span>
            </span>
            <span class="text-[10px]">[02]</span>
          </dt>
          <dd class="p-4 sm:p-5 flex-1 flex items-center text-sm sm:text-[15px] font-bold text-highlighted leading-snug">
            {{ project.role }}
          </dd>
        </div>

        <div class="flex flex-col justify-between sm:border-t sm:border-default lg:border-t-0 lg:border-l">
          <dt class="px-4 py-2.5 sm:px-5 border-b border-default bg-muted/10 flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-muted">
            <span class="flex items-center gap-1.5">
              <UIcon
                name="i-lucide-layers"
                class="size-3.5 text-primary shrink-0"
                aria-hidden="true"
              />
              <span>Domain</span>
            </span>
            <span class="text-[10px]">[03]</span>
          </dt>
          <dd class="p-4 sm:p-5 flex-1 flex items-center text-sm sm:text-[15px] font-bold text-highlighted leading-snug">
            {{ project.domain ?? formatProjectCategory(project.category) }}
          </dd>
        </div>

        <div class="flex flex-col justify-between sm:border-t sm:border-l sm:border-default lg:border-t-0">
          <dt class="px-4 py-2.5 sm:px-5 border-b border-default bg-muted/10 flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-muted">
            <span class="flex items-center gap-1.5">
              <UIcon
                name="i-lucide-cpu"
                class="size-3.5 text-primary shrink-0"
                aria-hidden="true"
              />
              <span>Core Stack</span>
            </span>
            <span class="text-[10px]">[04]</span>
          </dt>
          <dd class="flex-1 flex flex-col">
            <ul
              v-if="primaryTechItems.length > 0"
              aria-label="Core technologies"
              class="grid flex-1 bg-transparent"
              :class="primaryTechItems.length === 1 ? 'grid-cols-1' : 'grid-cols-2'"
            >
              <li
                v-for="(tech, idx) in primaryTechItems"
                :key="tech.name"
                class="px-3.5 py-2.5 flex items-center gap-1.5 font-mono text-[11px] text-highlighted border-default"
                :class="[
                  tech.primary ? 'bg-primary/5 font-medium' : 'text-muted',
                  primaryTechItems.length > 1 && idx % 2 === 1 ? 'border-l' : '',
                  primaryTechItems.length > 1 && idx >= 2 ? 'border-t' : '',
                  primaryTechItems.length > 1
                    && idx === primaryTechItems.length - 1
                    && primaryTechItems.length % 2 === 1
                    ? 'col-span-2'
                    : '',
                ]"
              >
                <span
                  aria-hidden="true"
                  class="size-1.5 shrink-0"
                  :class="tech.primary ? 'bg-primary' : 'bg-muted/60'"
                />
                <span class="truncate">{{ tech.name }}</span>
              </li>
            </ul>
          </dd>
        </div>
      </dl>
    </div>
  </section>
</template>
