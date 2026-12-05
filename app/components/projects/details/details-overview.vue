<script setup lang="ts">
import { useEditorialMotion } from '~/utils/motion/presets';

import type { Project } from '~/types/project';

defineOptions({
  name: 'ProjectsDetailsOverview',
});

const props = withDefaults(defineProps<{
  project: Project;
  index?: string;
}>(), {
  index: '02',
});

const { fadeUp } = useEditorialMotion();

function formatDisplayDate(dateStr?: string): string | null {
  if (!dateStr)
    return null;
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime()))
    return dateStr;
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(parsed);
}

const timelineItems = computed(() => {
  const items: { label: string; value: string; icon: string }[] = [];

  if (props.project.startDate) {
    items.push({
      label: 'Started',
      value: formatDisplayDate(props.project.startDate)!,
      icon: 'i-lucide-calendar-plus',
    });
  }

  if (props.project.endDate) {
    items.push({
      label: 'Completed',
      value: formatDisplayDate(props.project.endDate)!,
      icon: 'i-lucide-calendar-check',
    });
  }

  if (props.project.publishedAt) {
    items.push({
      label: 'Documented',
      value: formatDisplayDate(props.project.publishedAt)!,
      icon: 'i-lucide-file-clock',
    });
  }

  return items;
});
</script>

<template>
  <section
    v-if="project.tags.length > 0 || project.collaborators.length > 0 || timelineItems.length > 0"
    aria-labelledby="case-study-context-heading"
    class="pt-6 sm:pt-8"
  >
    <div
      v-motion="fadeUp(0)"
      class="border-y border-x-0 sm:border border-default bg-transparent"
    >
      <div class="px-4 py-3 sm:px-8 md:px-10 border-b border-default bg-muted/20 flex items-center justify-between gap-4">
        <h2
          id="case-study-context-heading"
          class="font-mono text-[11px] sm:text-xs uppercase tracking-widest text-highlighted flex items-center gap-2"
        >
          <span class="text-primary font-bold">{{ index }} //</span>
          <span>Timeline &amp; Classification</span>
        </h2>

        <span
          aria-hidden="true"
          class="size-2 bg-primary shrink-0"
        />
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-default">
        <div class="lg:col-span-5 p-4 sm:p-6 flex flex-col justify-between gap-3.5">
          <div class="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted">
            <UIcon
              name="i-lucide-calendar-range"
              class="size-3.5 text-primary shrink-0"
              aria-hidden="true"
            />
            <span>Timeline &amp; Attribution</span>
          </div>

          <div class="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs">
            <div
              v-for="item in timelineItems"
              :key="item.label"
              class="inline-flex items-center gap-1.5 text-muted"
            >
              <UIcon
                :name="item.icon"
                class="size-3.5 text-muted/80 shrink-0"
                aria-hidden="true"
              />
              <span>{{ item.label }}:</span>
              <strong class="font-semibold text-highlighted">{{ item.value }}</strong>
            </div>

            <div
              v-if="project.collaborators.length > 0"
              class="inline-flex items-center gap-1.5 text-muted"
            >
              <UIcon
                name="i-lucide-users"
                class="size-3.5 text-muted/80 shrink-0"
                aria-hidden="true"
              />
              <span>Team:</span>
              <strong class="font-semibold text-highlighted">{{ project.collaborators.join(', ') }}</strong>
            </div>
          </div>
        </div>

        <div
          v-if="project.tags.length > 0"
          class="lg:col-span-7 p-4 sm:p-6 flex flex-col justify-between gap-3.5"
        >
          <div class="flex items-center justify-between gap-2">
            <span class="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted">
              <UIcon
                name="i-lucide-hash"
                class="size-3.5 text-primary shrink-0"
                aria-hidden="true"
              />
              <span>Classification Tags</span>
            </span>

            <span class="font-mono text-[10px] uppercase tracking-wider text-muted">
              [{{ String(project.tags.length).padStart(2, '0') }}]
            </span>
          </div>

          <ul
            aria-label="Project tags"
            class="flex flex-wrap gap-1.5"
          >
            <li
              v-for="tag in project.tags"
              :key="tag"
            >
              <NuxtLink
                :to="{ path: '/projects/all', query: { q: tag } }"
                class="inline-flex items-center gap-0.5 px-2.5 py-1 bg-default/40 border border-default hover:border-primary hover:text-primary font-mono text-[11px] text-muted transition-colors no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span class="text-primary">#</span>
                <span>{{ tag }}</span>
              </NuxtLink>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
