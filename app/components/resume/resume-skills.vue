<script setup lang="ts">
defineOptions({ name: 'ResumeSkills' });

defineProps<{
  groups: Array<{
    category: string;
    context?: string;
    items: string[];
  }>;
}>();

function isLastOddGroup(idx: number, total: number): boolean {
  return total % 2 === 1 && idx === total - 1;
}

function getSkillCellClasses(sIdx: number, total: number, isFullWidthGroup: boolean): string {
  const classes: string[] = [];

  if (isFullWidthGroup) {
    // 2 cols on mobile (<sm), 4 cols on sm+ and print
    const rem2 = total % 2;
    const rem4 = total % 4;
    const isLastOddMobile = rem2 === 1 && sIdx === total - 1;

    if (isLastOddMobile)
      classes.push('max-sm:col-span-2');

    if (rem4 === 1 && sIdx === total - 1)
      classes.push('sm:col-span-4 print:col-span-4');
    else if (rem4 === 2 && sIdx >= total - 2)
      classes.push('sm:col-span-2 print:col-span-2');
    else if (rem4 === 3 && sIdx === total - 1)
      classes.push('sm:col-span-2 print:col-span-2');

    // Top borders (row 2+)
    if (sIdx >= 2)
      classes.push('max-sm:border-t');
    if (sIdx >= 4)
      classes.push('sm:border-t print:border-t');

    // Right borders (non-trailing cells in each row)
    if (sIdx % 2 === 0 && !isLastOddMobile)
      classes.push('max-sm:border-r');

    const isTrailingDesktop = (sIdx % 4 === 3) || (sIdx === total - 1);
    if (!isTrailingDesktop)
      classes.push('sm:border-r print:border-r');

    return classes.join(' ');
  }

  // Standard 2-column skill grid
  const isLastOdd = total % 2 === 1 && sIdx === total - 1;
  if (isLastOdd)
    classes.push('col-span-2 print:col-span-2');
  if (sIdx >= 2)
    classes.push('border-t');
  if (sIdx % 2 === 0 && !isLastOdd)
    classes.push('border-r');

  return classes.join(' ');
}
</script>

<template>
  <div class="resume-skills-grid border border-default bg-transparent grid grid-cols-1 sm:grid-cols-2">
    <div
      v-for="(group, idx) in groups"
      :key="group.category"
      class="resume-entry flex flex-col justify-start bg-transparent border-default"
      :class="[
        isLastOddGroup(idx, groups.length) ? 'sm:col-span-2 print:col-span-2' : '',
        idx >= 1 ? 'max-sm:border-t' : '',
        idx >= 2 ? 'sm:border-t print:border-t' : '',
        idx % 2 === 0 && !isLastOddGroup(idx, groups.length) ? 'sm:border-r print:border-r' : '',
      ]"
    >
      <!-- Category Header Bar -->
      <div class="px-3.5 py-2 bg-muted/40 border-b border-default flex items-center justify-between gap-2">
        <div class="flex items-center gap-2 min-w-0">
          <span
            aria-hidden="true"
            class="no-print inline-block size-1.5 bg-primary shrink-0"
          />
          <h3 class="font-mono text-[11px] uppercase tracking-wider font-semibold text-highlighted truncate">
            {{ group.category }}
          </h3>
        </div>

        <span
          v-if="group.context"
          class="font-mono text-[10px] text-primary shrink-0"
        >
          {{ group.context }}
        </span>
        <span
          v-else
          class="no-print font-mono text-[10px] text-muted shrink-0"
        >
          {{ String(group.items.length).padStart(2, '0') }}
        </span>
      </div>

      <!-- Transparent Inner Skill Grid -->
      <ul
        class="resume-skill-bento grid bg-transparent"
        :class="isLastOddGroup(idx, groups.length) ? 'grid-cols-2 sm:grid-cols-4 print:grid-cols-4' : 'grid-cols-2'"
      >
        <li
          v-for="(skill, sIdx) in group.items"
          :key="skill"
          class="bg-transparent border-default px-3 py-1.5 font-mono text-[11px] text-highlighted flex items-center"
          :class="getSkillCellClasses(sIdx, group.items.length, isLastOddGroup(idx, groups.length))"
        >
          <span>{{ skill }}</span>
          <span
            v-if="sIdx < group.items.length - 1"
            class="sr-only"
          >, </span>
        </li>
      </ul>
    </div>
  </div>
</template>
