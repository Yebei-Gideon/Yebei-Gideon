<script setup lang="ts">
import type { ProjectCategory } from '~/types/project';

defineOptions({
  name: 'ProjectsCategoryTabs',
});

const modelValue = defineModel<ProjectCategory | 'all'>({ required: true });

const categories: { value: ProjectCategory | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'web-development', label: 'Web Development' },
  { value: 'backend', label: 'Backend' },
  { value: 'embedded-systems', label: 'Embedded Systems' },
  { value: 'iot', label: 'IoT' },
  { value: 'cybersecurity', label: 'Cybersecurity' },
  { value: 'open-source', label: 'Open Source' },
];
</script>

<template>
  <div
    role="tablist"
    aria-label="Filter projects by category"
    class="flex flex-wrap items-center gap-1.5"
  >
    <button
      v-for="tab in categories"
      :key="tab.value"
      type="button"
      role="tab"
      :aria-selected="modelValue === tab.value"
      class="inline-flex items-center gap-2 min-h-9 px-3 py-1.5 font-mono text-xs uppercase tracking-wider border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      :class="modelValue === tab.value
        ? 'bg-primary/10 text-primary border-primary font-semibold'
        : 'bg-default/40 text-muted border-default hover:text-highlighted hover:border-accented'
      "
      @click="modelValue = tab.value"
    >
      <span
        aria-hidden="true"
        class="size-1.5 shrink-0"
        :class="modelValue === tab.value ? 'bg-primary' : 'bg-muted/50'"
      />
      <span>{{ tab.label }}</span>
    </button>
  </div>
</template>
