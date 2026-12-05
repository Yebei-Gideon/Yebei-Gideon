<script setup lang="ts">
import { formatProjectCategory } from '~/utils/projects/project-filters';

import type { ProjectCategory } from '~/types/project';

defineOptions({
  name: 'ProjectsSharedCategoryBadge',
});

const props = defineProps<{
  category: ProjectCategory;
}>();

const categoryIcon = computed(() => {
  switch (props.category) {
    case 'iot':
    case 'embedded-systems':
      return 'i-lucide-cpu';
    case 'cybersecurity':
      return 'i-lucide-shield-check';
    case 'backend':
      return 'i-lucide-server';
    case 'web-development':
      return 'i-lucide-globe';
    case 'open-source':
      return 'i-lucide-git-branch';
    case 'software-development':
      return 'i-lucide-code-2';
    case 'other':
    default:
      return 'i-lucide-layers';
  }
});
</script>

<template>
  <span class="inline-flex items-center gap-1.5 px-2 py-0.5 border border-primary/35 bg-primary/10 font-mono text-[10px] sm:text-[11px] font-medium uppercase tracking-wider text-primary">
    <UIcon
      :name="categoryIcon"
      class="size-3 shrink-0"
      aria-hidden="true"
    />
    <span>{{ formatProjectCategory(category) }}</span>
  </span>
</template>
