<script setup lang="ts">
import { useEventListener, usePreferredReducedMotion } from '@vueuse/core';

defineOptions({ name: 'ResumeEducation' });

const props = defineProps<{
  entries: Array<{
    institution: string;
    program: string;
    period?: string;
    location?: string;
    statusNote?: string;
    logo?: string;
    icon?: string;
    summary?: string;
    activities?: string;
    details?: string[];
    skills?: string[];
    credentials?: Array<{
      title: string;
      issuer?: string;
      url?: string;
    }>;
  }>;
}>();

const timelineRef = ref<HTMLElement | null>(null);
const nodeRefs = ref<HTMLElement[]>([]);
const scrollProgress = ref(0);
const activeNodes = ref<boolean[]>([]);

const preferredMotion = usePreferredReducedMotion();
const isReducedMotion = computed(() => preferredMotion.value === 'reduce');

function setNodeRef(el: Element | ComponentPublicInstance | null, idx: number) {
  if (el instanceof HTMLElement)
    nodeRefs.value[idx] = el;
}

function updateTimelineProgress() {
  if (typeof window === 'undefined' || !timelineRef.value)
    return;

  if (isReducedMotion.value) {
    scrollProgress.value = 1;
    activeNodes.value = props.entries.map(() => true);
    return;
  }

  const rect = timelineRef.value.getBoundingClientRect();
  if (rect.height <= 0)
    return;

  // Trigger beam fills as the timeline crosses ~68% down the viewport
  const triggerY = window.innerHeight * 0.68;
  const rawProgress = (triggerY - rect.top) / rect.height;
  const clamped = Math.min(1, Math.max(0, rawProgress));
  scrollProgress.value = clamped;

  const filledBottomY = rect.top + rect.height * clamped;
  activeNodes.value = props.entries.map((_, idx) => {
    if (idx === 0)
      return true;
    const nodeEl = nodeRefs.value[idx];
    if (!nodeEl)
      return false;
    const nodeTop = nodeEl.getBoundingClientRect().top;
    return filledBottomY >= nodeTop - 2;
  });
}

let rafId: number | null = null;
function scheduleUpdate() {
  if (typeof window === 'undefined' || rafId !== null)
    return;
  rafId = window.requestAnimationFrame(() => {
    rafId = null;
    updateTimelineProgress();
  });
}

onMounted(() => {
  activeNodes.value = props.entries.map((_, idx) => idx === 0);
  updateTimelineProgress();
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

watch(() => props.entries.length, () => {
  nextTick(updateTimelineProgress);
});

function getSkillCellClasses(idx: number, total: number): string {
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
  <ol
    ref="timelineRef"
    class="resume-timeline relative ml-2.5 border-l border-default space-y-6"
  >
    <!-- Scroll-Driven Vertical Fill Beam -->
    <span
      aria-hidden="true"
      class="no-print pointer-events-none absolute -left-px top-0 bottom-0 w-0.5 bg-primary origin-top will-change-transform"
      :style="{ transform: `scaleY(${scrollProgress})` }"
    />

    <li
      v-for="(edu, idx) in entries"
      :key="`${edu.institution}-${edu.program}`"
      class="resume-entry relative pl-6"
    >
      <!-- Timeline Node Marker -->
      <span
        :ref="(el) => setNodeRef(el, idx)"
        aria-hidden="true"
        class="resume-timeline-node absolute -left-[5.5px] top-1.5 size-2.5 border border-primary transition-colors duration-300"
        :class="idx === 0 || activeNodes[idx] ? 'bg-primary' : 'bg-default'"
      />

      <div class="space-y-2">
        <!-- Header Row: Institution + Program + Period -->
        <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-1.5">
          <div class="flex items-start gap-2.5">
            <img
              v-if="edu.logo"
              :src="edu.logo"
              :alt="`${edu.institution} logo`"
              class="size-7 object-contain border border-default bg-muted/40 p-0.5 shrink-0 mt-0.5"
            >
            <div
              v-else
              class="size-7 border border-default bg-muted/40 flex items-center justify-center shrink-0 mt-0.5"
            >
              <UIcon
                :name="edu.icon || 'i-lucide-graduation-cap'"
                mode="svg"
                class="size-3.5 text-primary"
                aria-hidden="true"
              />
            </div>

            <div>
              <h3 class="font-display text-sm sm:text-base font-bold text-highlighted leading-snug">
                {{ edu.institution }}
              </h3>
              <p class="font-mono text-xs text-toned font-medium">
                {{ edu.program }}
                <span
                  v-if="edu.location"
                  class="text-muted font-normal"
                > · {{ edu.location }}</span>
              </p>
            </div>
          </div>

          <div
            v-if="edu.period || edu.statusNote"
            class="font-mono text-[11px] text-muted shrink-0 sm:text-right"
          >
            <span v-if="edu.period">{{ edu.period }}</span>
            <span
              v-if="edu.statusNote"
              class="ml-1.5 inline-block px-1.5 py-0.5 text-[10px] uppercase tracking-wider font-semibold text-primary border border-primary/40 bg-primary/5"
            >
              {{ edu.statusNote }}
            </span>
          </div>
        </div>

        <!-- Activities & Societies -->
        <p
          v-if="edu.activities"
          class="font-mono text-[11px] text-muted"
        >
          <span class="uppercase tracking-wider font-semibold text-toned">Activities & Societies: </span>
          <span>{{ edu.activities }}</span>
        </p>

        <!-- Summary -->
        <p
          v-if="edu.summary"
          class="text-xs sm:text-sm text-default leading-relaxed"
        >
          {{ edu.summary }}
        </p>

        <!-- Optional Details -->
        <ul
          v-if="edu.details && edu.details.length > 0"
          class="pl-4 list-disc space-y-1 text-xs sm:text-sm text-default marker:text-primary"
        >
          <li
            v-for="(detail, dIdx) in edu.details"
            :key="dIdx"
          >
            {{ detail }}
          </li>
        </ul>

        <!-- Certificate / Credential Callouts -->
        <div
          v-if="edu.credentials && edu.credentials.length > 0"
          class="flex flex-wrap gap-2 pt-0.5"
        >
          <div
            v-for="cred in edu.credentials"
            :key="cred.title"
            class="inline-flex items-center gap-1.5 px-2.5 py-1 border border-default bg-muted/40 font-mono text-[11px] text-highlighted"
          >
            <UIcon
              name="i-lucide-award"
              mode="svg"
              class="size-3.5 text-primary shrink-0"
              aria-hidden="true"
            />
            <a
              v-if="cred.url"
              :href="cred.url"
              target="_blank"
              rel="noopener noreferrer"
              class="hover:text-primary underline-offset-4 hover:underline"
            >
              {{ cred.title }}
            </a>
            <span v-else>{{ cred.title }}</span>
          </div>
        </div>

        <!-- Transparent Bento Grid of Acquired Skills -->
        <div
          v-if="edu.skills && edu.skills.length > 0"
          class="resume-project-stack border border-default bg-transparent mt-2"
        >
          <ul
            class="resume-project-stack-grid grid bg-transparent"
            :class="edu.skills.length === 1
              ? 'grid-cols-1'
              : edu.skills.length === 2
                ? 'grid-cols-2'
                : 'grid-cols-2 sm:grid-cols-3 print:grid-cols-3'"
          >
            <li
              v-for="(skill, sIdx) in edu.skills"
              :key="skill"
              class="bg-transparent border-default px-2.5 py-1 font-mono text-[10.5px] text-highlighted flex items-center"
              :class="getSkillCellClasses(sIdx, edu.skills.length)"
            >
              <span>{{ skill }}</span>
              <span
                v-if="sIdx < edu.skills.length - 1"
                class="sr-only"
              >, </span>
            </li>
          </ul>
        </div>
      </div>
    </li>
  </ol>
</template>
