<script setup lang="ts">
import { useEventListener, usePreferredReducedMotion } from '@vueuse/core';

import { formatExperienceDateRange } from '~/utils/experience/experience-dates';
import {
  formatEmploymentType,
  formatExperienceType,
  formatWorkMode,
} from '~/utils/experience/experience-metadata';

defineOptions({ name: 'ExperienceTimelineItem' });

const props = defineProps<{
  entry: {
    path: string;
    title: string;
    organization: string;
    role: string;
    description: string;
    type?: string;
    employmentType?: string;
    location?: string;
    workMode?: string;
    startDate?: string;
    endDate?: string;
    current?: boolean;
    datePrecision?: 'day' | 'month' | 'year';
    organizationWebsite?: string;
    responsibilities?: string[];
    contributions?: string[];
    technologies?: string[];
    relatedProjects?: string[];
    hasDetailPage?: boolean;
  };
}>();

const itemRef = ref<HTMLElement | null>(null);
const nodeRef = ref<HTMLElement | null>(null);
const segmentProgress = ref(0);
const isNodeActive = ref(false);

const preferredMotion = usePreferredReducedMotion();
const isReducedMotion = computed(() => preferredMotion.value === 'reduce');

function updateScrollProgress() {
  if (typeof window === 'undefined' || !itemRef.value)
    return;

  if (isReducedMotion.value) {
    segmentProgress.value = 1;
    isNodeActive.value = true;
    return;
  }

  const rect = itemRef.value.getBoundingClientRect();
  if (rect.height <= 0)
    return;

  const triggerY = window.innerHeight * 0.68;
  const nodeTop = nodeRef.value
    ? nodeRef.value.getBoundingClientRect().top
    : rect.top;

  isNodeActive.value = Boolean(props.entry.current) || triggerY >= nodeTop - 2;

  const rawProgress = (triggerY - rect.top) / rect.height;
  segmentProgress.value = Math.min(1, Math.max(0, rawProgress));
}

let rafId: number | null = null;
function scheduleUpdate() {
  if (typeof window === 'undefined' || rafId !== null)
    return;
  rafId = window.requestAnimationFrame(() => {
    rafId = null;
    updateScrollProgress();
  });
}

onMounted(() => {
  isNodeActive.value = Boolean(props.entry.current);
  updateScrollProgress();
});

onBeforeUnmount(() => {
  if (typeof window !== 'undefined' && rafId !== null)
    window.cancelAnimationFrame(rafId);
});

useEventListener(typeof window !== 'undefined'
  ? window
  : undefined, 'scroll', scheduleUpdate, { passive: true });
useEventListener(typeof window !== 'undefined'
  ? window
  : undefined, 'resize', scheduleUpdate, { passive: true });

const dateLabel = computed(() =>
  formatExperienceDateRange({
    startDate: props.entry.startDate,
    endDate: props.entry.endDate,
    current: props.entry.current,
    datePrecision: props.entry.datePrecision,
  }));

const employmentLabel = computed(() => formatEmploymentType(props.entry.employmentType));
const workModeLabel = computed(() => formatWorkMode(props.entry.workMode));

const combinedDetails = computed(() => {
  const resp = props.entry.responsibilities ?? [];
  const contrib = props.entry.contributions ?? [];
  return resp.length > 0
    ? resp
    : contrib;
});

function getTechCellClasses(idx: number, total: number): string {
  if (total <= 1)
    return '';

  const classes: string[] = [];

  if (total === 2) {
    if (idx === 0)
      classes.push('border-r');
    return classes.join(' ');
  }

  const rem2 = total % 2;
  const rem3 = total % 3;
  const isLastOddMobile = rem2 === 1 && idx === total - 1;

  if (isLastOddMobile)
    classes.push('max-sm:col-span-2');

  if (rem3 === 1 && idx === total - 1)
    classes.push('sm:col-span-3');
  else if (rem3 === 2 && idx === total - 1)
    classes.push('sm:col-span-2');

  if (idx >= 2)
    classes.push('max-sm:border-t');
  if (idx >= 3)
    classes.push('sm:border-t');

  if (idx % 2 === 0 && !isLastOddMobile)
    classes.push('max-sm:border-r');

  const isTrailingDesktop = (idx % 3 === 2) || (idx === total - 1);
  if (!isTrailingDesktop)
    classes.push('sm:border-r');

  return classes.join(' ');
}
</script>

<template>
  <li
    ref="itemRef"
    class="relative pl-6 sm:pl-8 pb-8 last:pb-0 border-l border-default"
  >
    <!-- Scroll-Driven Vertical Segment Fill Beam -->
    <span
      aria-hidden="true"
      class="pointer-events-none absolute -left-px top-0 bottom-0 w-0.5 bg-primary origin-top will-change-transform"
      :style="{ transform: `scaleY(${segmentProgress})` }"
    />

    <!-- Timeline Node Marker -->
    <span
      ref="nodeRef"
      aria-hidden="true"
      class="absolute -left-[5.5px] top-1.5 size-2.5 border border-primary transition-colors duration-300"
      :class="isNodeActive ? 'bg-primary' : 'bg-default'"
    />

    <article class="border border-default bg-transparent transition-colors duration-200 hover:bg-muted/20">
      <!-- Top Metadata Strip -->
      <div class="px-4 py-2.5 sm:px-7 border-b border-default bg-muted/40 flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap items-center gap-2 font-mono text-[10.5px] uppercase tracking-wider">
          <span class="px-2 py-0.5 border border-primary/40 bg-primary/10 text-primary font-semibold">
            {{ formatExperienceType(entry.type) }}
          </span>
          <span
            v-if="employmentLabel"
            class="px-2 py-0.5 border border-default bg-transparent text-toned"
          >
            {{ employmentLabel }}
          </span>
          <span
            v-if="entry.current"
            class="inline-flex items-center gap-1.5 px-2 py-0.5 border border-primary/40 bg-primary/10 text-primary font-semibold"
          >
            <span
              aria-hidden="true"
              class="inline-block size-1.5 bg-primary"
            />
            Current
          </span>
        </div>

        <div
          v-if="dateLabel"
          class="font-mono text-[11px] text-highlighted font-medium"
        >
          {{ dateLabel }}
        </div>
      </div>

      <!-- Main Body -->
      <div class="p-5 sm:p-7 space-y-5">
        <div class="space-y-1.5">
          <h3 class="font-display text-xl sm:text-2xl font-bold text-highlighted">
            {{ entry.role }}
          </h3>

          <div class="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-muted">
            <a
              v-if="entry.organizationWebsite"
              :href="entry.organizationWebsite"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1 font-semibold text-highlighted hover:text-primary transition-colors underline-offset-4 hover:underline"
            >
              <span>{{ entry.organization }}</span>
              <UIcon
                name="i-lucide-arrow-up-right"
                mode="svg"
                class="size-3.5 text-primary shrink-0"
                aria-hidden="true"
              />
            </a>
            <span
              v-else
              class="font-semibold text-highlighted"
            >
              {{ entry.organization }}
            </span>

            <template v-if="entry.location">
              <span aria-hidden="true">·</span>
              <span>{{ entry.location }}</span>
            </template>

            <template v-if="workModeLabel">
              <span aria-hidden="true">·</span>
              <span>{{ workModeLabel }}</span>
            </template>
          </div>
        </div>

        <p class="text-sm sm:text-[15px] text-default leading-relaxed">
          {{ entry.description }}
        </p>

        <div
          v-if="combinedDetails.length > 0"
          class="space-y-2"
        >
          <p class="font-mono text-[11px] uppercase tracking-wider font-semibold text-highlighted">
            Key Responsibilities &amp; Focus
          </p>
          <ul class="pl-5 list-[square] space-y-1.5 text-sm text-muted leading-relaxed marker:text-primary">
            <li
              v-for="item in combinedDetails"
              :key="item"
            >
              {{ item }}
            </li>
          </ul>
        </div>

        <!-- Transparent Bento Matrix for Technologies -->
        <div
          v-if="entry.technologies?.length"
          class="border border-default bg-transparent"
        >
          <div class="px-3.5 py-2 border-b border-default bg-muted/40 flex items-center justify-between gap-2">
            <span class="font-mono text-[10.5px] uppercase tracking-wider font-semibold text-highlighted">
              Stack &amp; Tooling
            </span>
            <span class="font-mono text-[10px] text-muted">
              {{ String(entry.technologies.length).padStart(2, '0') }}
            </span>
          </div>

          <ul
            class="grid bg-transparent"
            :class="entry.technologies.length === 1
              ? 'grid-cols-1'
              : entry.technologies.length === 2
                ? 'grid-cols-2'
                : 'grid-cols-2 sm:grid-cols-3'"
          >
            <li
              v-for="(tech, idx) in entry.technologies"
              :key="tech"
              class="bg-transparent border-default px-3 py-1.5 font-mono text-[11px] text-highlighted flex items-center"
              :class="getTechCellClasses(idx, entry.technologies.length)"
            >
              {{ tech }}
            </li>
          </ul>
        </div>
      </div>

      <!-- Footer Links Bar -->
      <div
        v-if="entry.hasDetailPage || entry.relatedProjects?.length"
        class="px-5 py-3.5 sm:px-7 border-t border-default bg-muted/20 flex flex-wrap items-center justify-between gap-3"
      >
        <div class="flex flex-wrap items-center gap-3">
          <NuxtLink
            v-for="proj in entry.relatedProjects"
            :key="proj"
            :to="`/projects/${proj}`"
            class="inline-flex items-center gap-1 font-mono text-xs text-muted hover:text-primary transition-colors"
          >
            <span>Project: {{ proj }}</span>
            <UIcon
              name="i-lucide-arrow-up-right"
              mode="svg"
              class="size-3.5 shrink-0"
              aria-hidden="true"
            />
          </NuxtLink>
        </div>

        <NuxtLink
          v-if="entry.hasDetailPage"
          :to="entry.path"
          class="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider font-semibold text-primary hover:underline underline-offset-4"
        >
          <span>Role Details</span>
          <UIcon
            name="i-lucide-arrow-right"
            mode="svg"
            class="size-3.5 shrink-0"
            aria-hidden="true"
          />
        </NuxtLink>
      </div>
    </article>
  </li>
</template>
