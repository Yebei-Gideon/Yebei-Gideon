<script setup lang="ts">
import { formatProjectStatus } from '~/utils/projects/project-filters';

import type { ProjectStatus } from '~/types/project';

defineOptions({
  name: 'ProjectsSharedStatusBadge',
});

const props = defineProps<{
  status: ProjectStatus;
}>();

const statusConfig = computed(() => {
  switch (props.status) {
    case 'completed':
      return {
        wrapper: 'border-success/40 bg-success/10 text-success',
        dot: 'bg-success',
        pulse: false,
      };
    case 'in-progress':
      return {
        wrapper: 'border-primary/40 bg-primary/10 text-primary',
        dot: 'bg-primary',
        pulse: true,
      };
    case 'experimental':
      return {
        wrapper: 'border-warning/40 bg-warning/10 text-warning',
        dot: 'bg-warning',
        pulse: false,
      };
    case 'archived':
    default:
      return {
        wrapper: 'border-default bg-muted/25 text-muted',
        dot: 'bg-muted',
        pulse: false,
      };
  }
});
</script>

<template>
  <span
    class="inline-flex items-center gap-1.5 px-2 py-0.5 border font-mono text-[10px] sm:text-[11px] font-medium uppercase tracking-wider"
    :class="statusConfig.wrapper"
  >
    <span
      class="relative flex size-1.5 shrink-0"
      aria-hidden="true"
    >
      <span
        v-if="statusConfig.pulse"
        class="absolute inline-flex h-full w-full animate-ping opacity-75"
        :class="statusConfig.dot"
      />
      <span
        class="relative inline-flex size-1.5"
        :class="statusConfig.dot"
      />
    </span>
    <span>{{ formatProjectStatus(status) }}</span>
  </span>
</template>
