<script setup lang="ts">
import {
  PROJECT_STATUS_LABELS,
  PROJECT_TYPE_LABELS,
} from '~/utils/projects/project-filters';

import type {
  ProjectCategory,
  ProjectStatus,
  ProjectType,
} from '~/types/project';

defineOptions({
  name: 'ProjectsFilters',
});

const props = defineProps<{
  availableTechnologies: string[];
  activeFilterCount: number;
  hasActiveFilters: boolean;
}>();

const emit = defineEmits<{
  reset: [];
}>();

const search = defineModel<string>('search', { required: true });
const category = defineModel<ProjectCategory | 'all'>('category', { required: true });
const status = defineModel<ProjectStatus | 'all'>('status', { required: true });
const technology = defineModel<string | 'all'>('technology', { required: true });
const type = defineModel<ProjectType | 'all'>('type', { required: true });

const categoryItems: { value: ProjectCategory | 'all'; label: string }[] = [
  { value: 'all', label: 'All Domains' },
  { value: 'web-development', label: 'Web Development' },
  { value: 'backend', label: 'Backend' },
  { value: 'embedded-systems', label: 'Embedded Systems' },
  { value: 'iot', label: 'IoT' },
  { value: 'cybersecurity', label: 'Cybersecurity' },
  { value: 'open-source', label: 'Open Source' },
];

const statusItems = computed(() => [
  { label: 'All Statuses', value: 'all' },
  ...(Object.keys(PROJECT_STATUS_LABELS) as ProjectStatus[]).map(val => ({
    label: PROJECT_STATUS_LABELS[val],
    value: val,
  })),
]);

const typeItems = computed(() => [
  { label: 'All Types', value: 'all' },
  ...(Object.keys(PROJECT_TYPE_LABELS) as ProjectType[]).map(val => ({
    label: PROJECT_TYPE_LABELS[val],
    value: val,
  })),
]);

const technologyItems = computed(() => [
  { label: 'All Technologies', value: 'all' },
  ...props.availableTechnologies.map(tech => ({
    label: tech,
    value: tech,
  })),
]);

const filterSections = [
  {
    label: '02 // Domain',
    slot: 'domain',
  },
  {
    label: '03 // Status',
    slot: 'status',
  },
  {
    label: '04 // Technology',
    slot: 'technology',
  },
  {
    label: '05 // Project Type',
    slot: 'type',
  },
];
</script>

<template>
  <aside
    aria-label="Filter and search projects"
    class="flex flex-col divide-y divide-default bg-transparent"
  >
    <!-- 01 // Keyword Search Cell -->
    <div class="p-4 sm:p-5 space-y-3">
      <div class="flex items-center justify-between gap-2">
        <label
          for="project-sidebar-search"
          class="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-highlighted font-semibold"
        >
          <span class="text-primary font-bold">01 //</span>
          <span>Keyword Search</span>
        </label>

        <UButton
          v-if="hasActiveFilters"
          type="button"
          color="neutral"
          variant="ghost"
          size="xs"
          icon="i-lucide-rotate-ccw"
          class="rounded-none font-mono text-[10px] uppercase tracking-wider"
          @click="emit('reset')"
        >
          Reset ({{ String(activeFilterCount).padStart(2, '0') }})
        </UButton>
      </div>

      <UInput
        id="project-sidebar-search"
        v-model="search"
        type="search"
        icon="i-lucide-search"
        size="md"
        placeholder="Title, stack, tags..."
        class="w-full"
        :ui="{
          base: 'rounded-none bg-default/50 font-mono text-xs min-h-10',
        }"
      >
        <template
          v-if="search.length > 0"
          #trailing
        >
          <UButton
            type="button"
            color="neutral"
            variant="ghost"
            icon="i-lucide-x"
            size="xs"
            aria-label="Clear search query"
            class="rounded-none"
            @click="search = ''"
          />
        </template>
      </UInput>
    </div>

    <!-- Collapsible Facet Groups -->
    <UAccordion
      type="multiple"
      :items="filterSections"
      :default-value="['0', '1', '2', '3']"
      :ui="{
        root: 'divide-y divide-default',
        item: 'px-4 sm:px-5',
        trigger: 'py-3.5 font-mono text-[11px] uppercase tracking-widest font-semibold text-highlighted hover:text-primary',
        content: 'pb-4',
      }"
    >
      <!-- Domain Filter -->
      <template #domain>
        <URadioGroup
          v-model="category"
          :items="categoryItems"
          value-key="value"
          label-key="label"
          size="sm"
          color="primary"
          :ui="{
            fieldset: 'space-y-2',
            label: 'font-mono text-xs text-default cursor-pointer',
          }"
        />
      </template>

      <!-- Status Filter -->
      <template #status>
        <URadioGroup
          v-model="status"
          :items="statusItems"
          value-key="value"
          label-key="label"
          size="sm"
          color="primary"
          :ui="{
            fieldset: 'space-y-2',
            label: 'font-mono text-xs text-default cursor-pointer',
          }"
        />
      </template>

      <!-- Technology Selector -->
      <template #technology>
        <USelect
          v-model="technology"
          :items="technologyItems"
          value-key="value"
          label-key="label"
          size="md"
          icon="i-lucide-cpu"
          aria-label="Filter by technology"
          class="w-full font-mono text-xs"
          :ui="{
            base: 'rounded-none bg-default/50 min-h-10',
          }"
        />
      </template>

      <!-- Project Type Filter -->
      <template #type>
        <URadioGroup
          v-model="type"
          :items="typeItems"
          value-key="value"
          label-key="label"
          size="sm"
          color="primary"
          :ui="{
            fieldset: 'space-y-2',
            label: 'font-mono text-xs text-default cursor-pointer',
          }"
        />
      </template>
    </UAccordion>
  </aside>
</template>
