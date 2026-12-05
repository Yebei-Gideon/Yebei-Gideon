<script setup lang="ts">
import type { Project } from '~/types/project';

defineOptions({
  name: 'ProjectsGrid',
});

defineProps<{
  projects: Project[];
  loading?: boolean;
}>();

const emit = defineEmits<{
  reset: [];
}>();
</script>

<template>
  <div>
    <div
      v-if="loading"
      class="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0"
    >
      <ProjectsCardSkeleton
        v-for="n in 4"
        :key="n"
        :class="[
          n % 2 === 0 ? 'md:border-l md:border-default' : '',
          n > 2 ? 'md:border-t md:border-default' : '',
        ]"
      />
    </div>

    <div
      v-else-if="projects.length > 0"
      class="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0"
    >
      <ProjectsCard
        v-for="(project, idx) in projects"
        :key="project.slug"
        :project="project"
        :index="idx"
        :class="[
          idx % 2 === 1 ? 'md:border-l md:border-default' : '',
          idx >= 2 ? 'md:border-t md:border-default' : '',
        ]"
      />
    </div>

    <ProjectsEmptyState
      v-else
      @reset="emit('reset')"
    />
  </div>
</template>
