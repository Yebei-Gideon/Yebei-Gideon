<script setup lang="ts">
import { useEventListener, usePreferredReducedMotion } from '@vueuse/core';

import { formatDisplayUrl } from '~/utils/resume/resume-formatting';

import type { NormalizedResumeRole } from '~/utils/resume/resume-formatting';

defineOptions({ name: 'ResumeExperienceItem' });

const props = defineProps<{
  item: NormalizedResumeRole;
  isCurrent?: boolean;
}>();

const entryRef = ref<HTMLElement | null>(null);
const nodeRef = ref<HTMLElement | null>(null);
const segmentProgress = ref(0);
const isNodeActive = ref(false);

const preferredMotion = usePreferredReducedMotion();
const isReducedMotion = computed(() => preferredMotion.value === 'reduce');

const isHighlightedRole = computed(() =>
  Boolean(props.isCurrent || props.item.period?.toLowerCase().includes('present')));

function updateScrollProgress() {
  if (typeof window === 'undefined' || !entryRef.value)
    return;

  if (isReducedMotion.value) {
    segmentProgress.value = 1;
    isNodeActive.value = true;
    return;
  }

  const rect = entryRef.value.getBoundingClientRect();
  if (rect.height <= 0)
    return;

  const triggerY = window.innerHeight * 0.68;
  const nodeTop = nodeRef.value
    ? nodeRef.value.getBoundingClientRect().top
    : rect.top;

  isNodeActive.value = isHighlightedRole.value || triggerY >= nodeTop - 2;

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
  isNodeActive.value = isHighlightedRole.value;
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

function getStackCellClasses(idx: number, total: number): string {
  if (total <= 1)
    return '';

  const classes: string[] = [];

  if (total === 2) {
    if (idx === 0)
      classes.push('border-r');
    return classes.join(' ');
  }

  // 2 cols on mobile (<sm), 3 cols on sm+ and print
  const rem2 = total % 2;
  const rem3 = total % 3;
  const isLastOddMobile = rem2 === 1 && idx === total - 1;

  if (isLastOddMobile)
    classes.push('max-sm:col-span-2');

  if (rem3 === 1 && idx === total - 1)
    classes.push('sm:col-span-3 print:col-span-3');
  else if (rem3 === 2 && idx === total - 1)
    classes.push('sm:col-span-2 print:col-span-2');

  // Top borders (row 2+)
  if (idx >= 2)
    classes.push('max-sm:border-t');
  if (idx >= 3)
    classes.push('sm:border-t print:border-t');

  // Right borders (non-trailing cells in each row)
  if (idx % 2 === 0 && !isLastOddMobile)
    classes.push('max-sm:border-r');

  const isTrailingDesktop = (idx % 3 === 2) || (idx === total - 1);
  if (!isTrailingDesktop)
    classes.push('sm:border-r print:border-r');

  return classes.join(' ');
}
</script>

<template>
  <article
    ref="entryRef"
    class="resume-entry relative pl-6"
  >
    <!-- Scroll-Driven Vertical Segment Fill Beam -->
    <span
      aria-hidden="true"
      class="no-print pointer-events-none absolute -left-px top-0 -bottom-6 w-0.5 bg-primary origin-top will-change-transform"
      :style="{ transform: `scaleY(${segmentProgress})` }"
    />

    <!-- Timeline Node Marker -->
    <span
      ref="nodeRef"
      aria-hidden="true"
      class="resume-timeline-node absolute -left-[5.5px] top-1.5 size-2.5 border border-primary transition-colors duration-300"
      :class="isNodeActive ? 'bg-primary' : 'bg-default'"
    />

    <div class="space-y-2">
      <!-- Role, Organization & Employment Type -->
      <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-1">
        <div class="space-y-0.5">
          <h3 class="font-display text-sm sm:text-base font-bold text-highlighted">
            {{ item.role }}
          </h3>

          <div class="flex flex-wrap items-center gap-1.5 font-mono text-xs text-toned">
            <a
              v-if="item.organizationUrl"
              :href="item.organizationUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="font-semibold text-highlighted hover:text-primary transition-colors underline-offset-4 hover:underline"
            >
              {{ item.organization }} ({{ formatDisplayUrl(item.organizationUrl) }})
            </a>
            <span
              v-else
              class="font-semibold text-highlighted"
            >{{ item.organization }}</span>

            <span v-if="item.employmentType">· {{ item.employmentType }}</span>
          </div>
        </div>

        <div
          v-if="item.period || item.location || item.workMode"
          class="font-mono text-[11px] text-muted shrink-0 sm:text-right space-y-0.5"
        >
          <div v-if="item.period">
            {{ item.period }}
          </div>
          <div v-if="item.location || item.workMode">
            <span v-if="item.location">{{ item.location }}</span>
            <span v-if="item.location && item.workMode"> · </span>
            <span
              v-if="item.workMode"
              class="capitalize"
            >{{ item.workMode }}</span>
          </div>
        </div>
      </div>

      <p
        v-if="item.summary"
        class="text-xs sm:text-sm text-default leading-relaxed"
      >
        {{ item.summary }}
      </p>

      <ul
        v-if="item.highlights.length > 0"
        class="pl-4 list-disc space-y-1 text-xs sm:text-sm text-default leading-relaxed marker:text-primary"
      >
        <li
          v-for="(bullet, idx) in item.highlights"
          :key="idx"
        >
          {{ bullet }}
        </li>
      </ul>

      <!-- Attached Links (e.g., Featured Repositories or Platforms) -->
      <ul
        v-if="item.links?.length > 0"
        class="space-y-1 font-mono text-[11px] text-muted"
      >
        <li
          v-for="link in item.links"
          :key="link.url"
        >
          <a
            :href="link.url"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 hover:text-primary underline-offset-4 hover:underline"
          >
            <UIcon
              :name="link.type === 'github' ? 'i-simple-icons-github' : 'i-lucide-globe'"
              mode="svg"
              class="size-3 text-primary shrink-0"
              aria-hidden="true"
            />
            <span class="uppercase text-[10px] tracking-wider font-semibold">{{ link.label }}:</span>
            <span class="text-highlighted">{{ formatDisplayUrl(link.url) }}</span>
          </a>
        </li>
      </ul>

      <!-- Transparent Bento Grid Technologies / Skills -->
      <div
        v-if="item.technologies.length > 0"
        class="resume-project-stack border border-default bg-transparent mt-2"
      >
        <ul
          class="resume-project-stack-grid grid bg-transparent"
          :class="item.technologies.length === 1
            ? 'grid-cols-1'
            : item.technologies.length === 2
              ? 'grid-cols-2'
              : 'grid-cols-2 sm:grid-cols-3 print:grid-cols-3'"
        >
          <li
            v-for="(tech, idx) in item.technologies"
            :key="tech"
            class="bg-transparent border-default px-2.5 py-1 font-mono text-[10.5px] text-highlighted flex items-center"
            :class="getStackCellClasses(idx, item.technologies.length)"
          >
            <span>{{ tech }}</span>
            <span
              v-if="idx < item.technologies.length - 1"
              class="sr-only"
            >, </span>
          </li>
        </ul>
      </div>
    </div>
  </article>
</template>
