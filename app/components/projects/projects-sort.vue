<script setup lang="ts">
import { PROJECT_SORT_LABELS } from '~/utils/projects/project-filters';

import type { ProjectSortOption } from '~/types/project';

defineOptions({
  name: 'ProjectsSort',
});

const modelValue = defineModel<ProjectSortOption>({ required: true });

const sortItems = (Object.keys(PROJECT_SORT_LABELS) as ProjectSortOption[]).map(value => ({
  label: PROJECT_SORT_LABELS[value],
  value,
}));
</script>

<template>
  <div class="flex items-center gap-2">
    <label
      for="project-sort-select"
      class="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted shrink-0"
    >
      <span
        aria-hidden="true"
        class="size-1.5 bg-primary shrink-0"
      />
      <span>Sort:</span>
    </label>
    <USelect
      id="project-sort-select"
      v-model="modelValue"
      :items="sortItems"
      value-key="value"
      label-key="label"
      size="md"
      aria-label="Sort projects"
      class="min-w-44 font-mono text-xs"
      :ui="{
        base: 'rounded-none bg-default/50 min-h-9',
      }"
    />
  </div>
</template>
