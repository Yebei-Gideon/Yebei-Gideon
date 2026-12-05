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

const contextItems = computed(() => {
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

  if (props.project.collaborators.length > 0) {
    items.push({
      label: 'Team',
      value: props.project.collaborators.join(', '),
      icon: 'i-lucide-users',
    });
  }

  return items;
});
</script>

<template>
  <section
    v-if="project.tags.length > 0 || contextItems.length > 0"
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

      <div
        class="grid grid-cols-1 divide-y lg:divide-y-0 lg:divide-x divide-default"
        :class="project.tags.length > 0 && contextItems.length > 0 ? 'lg:grid-cols-12' : 'lg:grid-cols-1'"
      >
        <div
          v-if="contextItems.length > 0"
          class="flex flex-col"
          :class="project.tags.length > 0 ? 'lg:col-span-5' : ''"
        >
          <div class="px-4 py-2.5 sm:px-5 border-b border-default bg-muted/10 flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-muted">
            <span class="flex items-center gap-1.5">
              <UIcon
                name="i-lucide-calendar-range"
                class="size-3.5 text-primary shrink-0"
                aria-hidden="true"
              />
              <span>Timeline &amp; Attribution</span>
            </span>
            <span class="text-[10px]">
              [{{ String(contextItems.length).padStart(2, '0') }}]
            </span>
          </div>

          <dl
            class="grid flex-1 bg-transparent font-mono text-xs"
            :class="contextItems.length === 1 ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'"
          >
            <div
              v-for="(item, idx) in contextItems"
              :key="item.label"
              class="p-4 sm:px-5 flex flex-col justify-center gap-1 border-default"
              :class="[
                idx > 0 ? 'border-t sm:border-t-0' : '',
                contextItems.length > 1 && idx % 2 === 1 ? 'sm:border-l' : '',
                contextItems.length > 1 && idx >= 2 ? 'sm:border-t' : '',
                contextItems.length > 1
                  && idx === contextItems.length - 1
                  && contextItems.length % 2 === 1
                  ? 'sm:col-span-2'
                  : '',
              ]"
            >
              <dt class="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-muted">
                <UIcon
                  :name="item.icon"
                  class="size-3 text-primary shrink-0"
                  aria-hidden="true"
                />
                <span>{{ item.label }}</span>
              </dt>
              <dd class="font-semibold text-highlighted truncate">
                {{ item.value }}
              </dd>
            </div>
          </dl>
        </div>

        <div
          v-if="project.tags.length > 0"
          class="flex flex-col"
          :class="contextItems.length > 0 ? 'lg:col-span-7' : ''"
        >
          <div class="px-4 py-2.5 sm:px-5 border-b border-default bg-muted/10 flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-muted">
            <span class="inline-flex items-center gap-1.5">
              <UIcon
                name="i-lucide-hash"
                class="size-3.5 text-primary shrink-0"
                aria-hidden="true"
              />
              <span>Classification Tags</span>
            </span>

            <span class="text-[10px]">
              [{{ String(project.tags.length).padStart(2, '0') }}]
            </span>
          </div>

          <ul
            aria-label="Project tags"
            class="grid grid-cols-2 sm:grid-cols-3 flex-1 bg-transparent"
          >
            <li
              v-for="(tag, idx) in project.tags"
              :key="tag"
              class="border-default flex"
              :class="[
                idx % 2 === 1 ? 'max-sm:border-l' : '',
                idx >= 2 ? 'max-sm:border-t' : '',
                idx % 3 !== 0 ? 'sm:border-l' : '',
                idx >= 3 ? 'sm:border-t' : '',
                idx === project.tags.length - 1 && project.tags.length % 2 === 1
                  ? 'max-sm:col-span-2'
                  : '',
                idx === project.tags.length - 1 && project.tags.length % 3 === 1
                  ? 'sm:col-span-3'
                  : '',
                idx === project.tags.length - 1 && project.tags.length % 3 === 2
                  ? 'sm:col-span-2'
                  : '',
              ]"
            >
              <NuxtLink
                :to="{ path: '/projects/all', query: { q: tag } }"
                class="group/tag flex-1 px-4 py-3 sm:px-5 flex items-center justify-between gap-2 bg-transparent hover:bg-default/40 font-mono text-[11px] text-muted hover:text-primary transition-colors no-underline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
              >
                <span class="flex items-center gap-1 min-w-0">
                  <span class="text-primary font-bold">#</span>
                  <span class="truncate">{{ tag }}</span>
                </span>
                <UIcon
                  name="i-lucide-arrow-up-right"
                  class="size-3 text-muted/60 group-hover/tag:text-primary shrink-0 transition-transform duration-200 group-hover/tag:translate-x-0.5 group-hover/tag:-translate-y-0.5"
                  aria-hidden="true"
                />
              </NuxtLink>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
