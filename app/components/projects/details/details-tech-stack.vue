<script setup lang="ts">
import { useEditorialMotion } from '~/utils/motion/presets';

import type {
  Project,
  ProjectTechnologyCategory,
} from '~/types/project';

defineOptions({
  name: 'ProjectsDetailsTechStack',
});

const props = withDefaults(defineProps<{
  technologies: Project['technologies'];
  index?: string;
}>(), {
  index: '06',
});

const { fadeUp } = useEditorialMotion();

const CATEGORY_ORDER: ProjectTechnologyCategory[] = [
  'frontend',
  'backend',
  'language',
  'database',
  'embedded',
  'infrastructure',
  'security',
  'tooling',
  'other',
];

const CATEGORY_TITLES: Record<ProjectTechnologyCategory, string> = {
  frontend: 'Frontend',
  backend: 'Backend',
  language: 'Languages',
  database: 'Database & ORM',
  embedded: 'Embedded & Hardware',
  infrastructure: 'Infrastructure & Storage',
  security: 'Security',
  tooling: 'Tooling & Runtime',
  other: 'Other',
};

const groupedTechnologies = computed(() => {
  const map = new Map<ProjectTechnologyCategory, Project['technologies']>();
  for (const tech of props.technologies ?? []) {
    const existing = map.get(tech.category) ?? [];
    existing.push(tech);
    map.set(tech.category, existing);
  }

  return CATEGORY_ORDER
    .filter(cat => map.has(cat))
    .map(cat => ({
      category: cat,
      label: CATEGORY_TITLES[cat],
      items: map.get(cat)!,
    }));
});
</script>

<template>
  <section
    v-if="groupedTechnologies.length > 0"
    aria-labelledby="case-study-stack-heading"
    class="pt-8 sm:pt-10 md:pt-12"
  >
    <div
      v-motion="fadeUp(0)"
      class="border-y border-x-0 sm:border border-default bg-transparent"
    >
      <div class="px-4 py-3 sm:px-8 md:px-10 border-b border-default bg-muted/20 flex items-center justify-between gap-4">
        <p class="font-mono text-[11px] sm:text-xs uppercase tracking-widest text-highlighted flex items-center gap-2">
          <span class="text-primary font-bold">{{ index }} //</span>
          <span>Technology Stack</span>
        </p>

        <div class="flex items-center gap-3">
          <span class="font-mono text-[10px] uppercase tracking-wider text-muted hidden sm:inline">
            {{ technologies.length }} {{ technologies.length === 1 ? 'tool' : 'tools' }} · {{ groupedTechnologies.length }} {{ groupedTechnologies.length === 1 ? 'layer' : 'layers' }}
          </span>
          <span
            aria-hidden="true"
            class="size-2 bg-primary shrink-0"
          />
        </div>
      </div>

      <div class="px-4 py-6 sm:px-8 sm:py-8 md:px-10 border-b border-default">
        <h2
          id="case-study-stack-heading"
          class="text-2xl sm:text-3xl font-bold tracking-tight text-highlighted"
        >
          Technologies and engineering tools.
        </h2>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 bg-transparent">
        <div
          v-for="(group, idx) in groupedTechnologies"
          :key="group.category"
          class="p-4 sm:p-6 flex flex-col justify-between gap-3.5 border-default"
          :class="[
            idx > 0 ? 'border-t sm:border-t-0' : '',
            idx % 2 === 1 ? 'sm:border-l' : '',
            idx >= 2 ? 'sm:border-t' : '',
            idx % 3 !== 0 ? 'lg:border-l' : 'lg:border-l-0',
            idx >= 3 ? 'lg:border-t' : 'lg:border-t-0',
          ]"
        >
          <div class="flex items-center justify-between gap-2">
            <h3 class="font-mono text-[11px] uppercase tracking-wider font-semibold text-highlighted flex items-center gap-1.5">
              <span
                aria-hidden="true"
                class="size-1.5 bg-primary shrink-0"
              />
              <span>{{ group.label }}</span>
            </h3>
            <span class="font-mono text-[10px] text-muted">
              [{{ String(idx + 1).padStart(2, '0') }}]
            </span>
          </div>

          <ul
            :aria-label="`${group.label} technologies`"
            class="flex flex-wrap gap-1.5"
          >
            <li
              v-for="tech in group.items"
              :key="tech.name"
            >
              <ProjectsSharedTechnologyBadge
                :name="tech.name"
                :primary="tech.primary"
                size="sm"
              />
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
