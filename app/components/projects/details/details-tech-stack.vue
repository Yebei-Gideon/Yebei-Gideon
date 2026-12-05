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
          <span class="font-mono text-[10px] uppercase tracking-wider text-muted">
            {{ String(technologies.length).padStart(2, '0') }} Tools · {{ String(groupedTechnologies.length).padStart(2, '0') }} Layers
          </span>
          <span
            aria-hidden="true"
            class="size-2 bg-primary shrink-0"
          />
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-default">
        <div class="lg:col-span-4 px-4 py-5 sm:p-7 flex flex-col justify-between gap-4 bg-muted/10">
          <div class="space-y-2">
            <h2
              id="case-study-stack-heading"
              class="text-xl sm:text-2xl font-bold tracking-tight text-highlighted leading-snug"
            >
              Technologies and engineering tools.
            </h2>
            <p class="text-xs sm:text-sm text-muted leading-relaxed">
              Core languages, frameworks, runtime layers, and hardware platforms powering this system.
            </p>
          </div>

          <div class="flex items-center gap-4 pt-2 border-t border-default font-mono text-[10px] uppercase tracking-wider text-muted">
            <span class="inline-flex items-center gap-1.5 text-highlighted">
              <span
                aria-hidden="true"
                class="size-1.5 bg-primary shrink-0"
              />
              <span>Primary</span>
            </span>
            <span class="inline-flex items-center gap-1.5">
              <span
                aria-hidden="true"
                class="size-1.5 bg-muted/60 shrink-0"
              />
              <span>Supporting</span>
            </span>
          </div>
        </div>

        <div class="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 bg-transparent">
          <div
            v-for="(group, idx) in groupedTechnologies"
            :key="group.category"
            class="flex flex-col justify-between border-default"
            :class="[
              idx > 0 ? 'border-t sm:border-t-0' : '',
              idx % 2 === 1 ? 'sm:border-l' : '',
              idx >= 2 ? 'sm:border-t' : '',
              idx === groupedTechnologies.length - 1 && groupedTechnologies.length % 2 === 1
                ? 'sm:col-span-2'
                : '',
            ]"
          >
            <div class="px-4 py-2.5 sm:px-5 border-b border-default bg-muted/10 flex items-center justify-between gap-2">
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
              class="grid bg-transparent flex-1"
              :class="group.items.length === 1 ? 'grid-cols-1' : 'grid-cols-2'"
            >
              <li
                v-for="(tech, techIdx) in group.items"
                :key="tech.name"
                class="px-4 py-3 sm:px-5 flex items-center justify-between gap-2 font-mono text-xs border-default transition-colors hover:bg-default/35"
                :class="[
                  tech.primary ? 'bg-primary/5 text-highlighted font-medium' : 'text-muted',
                  group.items.length > 1 && techIdx % 2 === 1 ? 'border-l' : '',
                  group.items.length > 1 && techIdx >= 2 ? 'border-t' : '',
                  group.items.length > 1
                    && techIdx === group.items.length - 1
                    && group.items.length % 2 === 1
                    ? 'col-span-2'
                    : '',
                ]"
              >
                <span class="flex items-center gap-2 min-w-0">
                  <span
                    aria-hidden="true"
                    class="size-1.5 shrink-0"
                    :class="tech.primary ? 'bg-primary' : 'bg-muted/60'"
                  />
                  <span class="truncate">{{ tech.name }}</span>
                </span>

                <span
                  v-if="tech.primary"
                  class="text-[10px] uppercase tracking-wider text-primary shrink-0"
                >
                  CORE
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
