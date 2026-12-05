<script setup lang="ts">
import { formatDisplayUrl } from '~/utils/resume/resume-formatting';

import type { NormalizedResumeProject } from '~/utils/resume/resume-formatting';

defineOptions({ name: 'ResumeProjectItem' });

defineProps<{
  project: NormalizedResumeProject;
  index?: number;
}>();

function getLinkIcon(type: string): string {
  switch (type) {
    case 'github':
      return 'i-simple-icons-github';
    case 'live':
    case 'demo':
      return 'i-lucide-globe';
    case 'documentation':
      return 'i-lucide-book-open';
    case 'article':
      return 'i-lucide-file-text';
    default:
      return 'i-lucide-arrow-up-right';
  }
}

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
  <article class="resume-entry space-y-2.5">
    <!-- Numbered Title & Role on Separate Lines -->
    <div class="space-y-1">
      <h3 class="font-display text-sm sm:text-base font-bold text-highlighted">
        <span
          v-if="typeof index === 'number'"
          class="font-mono text-xs sm:text-sm font-semibold text-primary mr-1.5"
        >
          {{ String(index + 1).padStart(2, '0') }} //
        </span>
        <span>{{ project.title }}</span>
        <span
          v-if="project.context"
          class="ml-1.5 font-mono text-[11px] font-semibold uppercase text-primary"
        >
          [{{ project.context }}]
        </span>
      </h3>

      <div
        v-if="project.role || project.period"
        class="flex flex-wrap items-center gap-2 font-mono text-xs text-muted"
      >
        <span
          v-if="project.role"
          class="font-medium text-toned"
        >{{ project.role }}</span>
        <span v-if="project.role && project.period">·</span>
        <span v-if="project.period">{{ project.period }}</span>
      </div>
    </div>

    <!-- Project Links (Each on Its Own Line) -->
    <ul
      v-if="project.links.length > 0"
      class="space-y-1 font-mono text-[11px] text-muted"
    >
      <li
        v-for="link in project.links"
        :key="`${link.type}-${link.url}`"
      >
        <a
          :href="link.url"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 hover:text-primary transition-colors underline-offset-4 hover:underline"
        >
          <UIcon
            :name="getLinkIcon(link.type)"
            mode="svg"
            class="size-3 text-primary shrink-0"
            aria-hidden="true"
          />
          <span class="uppercase text-[10px] tracking-wider text-muted font-semibold">{{ link.label }}:</span>
          <span class="text-highlighted">{{ formatDisplayUrl(link.url) }}</span>
        </a>
      </li>
    </ul>

    <p
      v-if="project.summary"
      class="text-xs sm:text-sm text-default leading-relaxed"
    >
      {{ project.summary }}
    </p>

    <ul
      v-if="project.highlights.length > 0"
      class="pl-4 list-disc space-y-1 text-xs sm:text-sm text-default leading-relaxed marker:text-primary"
    >
      <li
        v-for="(bullet, idx) in project.highlights"
        :key="idx"
      >
        {{ bullet }}
      </li>
    </ul>

    <!-- Transparent Bento Grid Project Stack (Zero Stray Empty Cells) -->
    <div
      v-if="project.technologies.length > 0"
      class="resume-project-stack border border-default bg-transparent mt-2.5"
    >
      <div class="px-3.5 py-2 bg-muted/40 border-b border-default flex items-center justify-between gap-2">
        <div class="flex items-center gap-2">
          <span
            aria-hidden="true"
            class="no-print inline-block size-1.5 bg-primary shrink-0"
          />
          <span class="font-mono text-[11px] uppercase tracking-wider font-semibold text-highlighted">
            Stack
          </span>
        </div>

        <span class="no-print font-mono text-[10px] text-muted">
          {{ String(project.technologies.length).padStart(2, '0') }}
        </span>
      </div>

      <ul
        class="resume-project-stack-grid grid bg-transparent"
        :class="project.technologies.length === 1
          ? 'grid-cols-1'
          : project.technologies.length === 2
            ? 'grid-cols-2'
            : 'grid-cols-2 sm:grid-cols-3 print:grid-cols-3'"
      >
        <li
          v-for="(tech, idx) in project.technologies"
          :key="tech"
          class="bg-transparent border-default px-3 py-1.5 font-mono text-[11px] text-highlighted flex items-center"
          :class="getStackCellClasses(idx, project.technologies.length)"
        >
          <span>{{ tech }}</span>
          <span
            v-if="idx < project.technologies.length - 1"
            class="sr-only"
          >, </span>
        </li>
      </ul>
    </div>
  </article>
</template>
