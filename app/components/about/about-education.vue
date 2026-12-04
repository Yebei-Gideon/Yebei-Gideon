<script setup lang="ts">
import { usePreferredReducedMotion } from '@vueuse/core';

defineOptions({
  name: 'AboutEducation',
});

interface AcademicRecord {
  index: string;
  type: string;
  qualification: string;
  institution: string;
  period: string;
  focus: string;
  areas: string[];
}

const education = {
  eyebrow: '08 // Education & Training',
  heading: 'Computer Science degree and software engineering training.',
  summary:
    'Formal Computer Science coursework at Kenyatta University paired with intensive software engineering training at ALX SE.',
  records: [
    {
      index: '01',
      type: 'Degree',
      qualification: 'B.Sc. in Computer Science',
      institution: 'Kenyatta University · Nairobi',
      period: 'Sep 2022 - Dec 2026',
      focus:
        'Theoretical and applied computing foundation covering algorithm analysis, operating systems, computer networks, relational databases, and software engineering principles.',
      areas: [
        'Algorithms & Data Structures',
        'Operating Systems',
        'Computer Networks',
        'Relational Databases',
        'Software Engineering',
        'Systems Programming',
      ],
    },
    {
      index: '02',
      type: 'Program',
      qualification: 'Software Engineering',
      institution: 'ALX SE',
      period: 'Nov 2023 - Sep 2024',
      focus:
        'Intensive project-based software engineering program focused on low-level programming, Unix/Linux system administration, version control, and backend service development.',
      areas: [
        'C & Python Programming',
        'Linux Administration',
        'Git & CI Workflows',
        'REST API Architecture',
        'Shell Scripting',
        'Data Persistence',
      ],
    },
  ] satisfies AcademicRecord[],
};

function getAreaCellClass(idx: number, total: number): string {
  const classes: string[] = [];

  if (total >= 2) {
    if (idx % 2 === 1)
      classes.push('border-l border-default');
    if (idx >= 2)
      classes.push('border-t border-default');
    if (total % 2 === 1 && idx === total - 1)
      classes.push('col-span-2');
  }

  return classes.join(' ');
}

const preferredMotion = usePreferredReducedMotion();
const reduceMotion = computed(() => preferredMotion.value === 'reduce');

function reveal(delayMs: number) {
  if (reduceMotion.value) {
    return {
      initial: { opacity: 1, y: 0 },
      visibleOnce: { opacity: 1, y: 0 },
    };
  }

  return {
    initial: { opacity: 0, y: 12 },
    visibleOnce: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 280,
        damping: 28,
        mass: 0.9,
        delay: delayMs,
      },
    },
  };
}
</script>

<template>
  <section
    aria-labelledby="about-education-heading"
    class="pt-8 sm:pt-10 md:pt-12 lg:pt-16"
  >
    <div class="border-y border-x-0 sm:border border-default bg-transparent text-left">
      <div
        v-motion="reveal(0)"
        class="px-4 py-5 sm:px-8 sm:py-7 md:px-10 border-b border-default flex flex-col lg:flex-row lg:items-end justify-between gap-6"
      >
        <div class="max-w-2xl space-y-1.5">
          <p class="font-mono text-[11px] sm:text-xs uppercase tracking-wider text-primary font-medium">
            {{ education.eyebrow }}
          </p>
          <h2
            id="about-education-heading"
            class="font-display text-2xl sm:text-3xl font-bold tracking-tight text-highlighted leading-tight"
          >
            {{ education.heading }}
          </h2>
        </div>

        <p class="max-w-md text-sm text-muted leading-relaxed">
          {{ education.summary }}
        </p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-default">
        <article
          v-for="(record, idx) in education.records"
          :key="record.index"
          v-motion="reveal(60 + idx * 55)"
          class="px-4 py-6 sm:p-8 md:p-10 flex flex-col justify-between gap-6"
        >
          <div class="space-y-3.5">
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-default pb-3 font-mono text-xs">
              <div class="flex items-center gap-2">
                <span class="font-semibold text-primary">
                  {{ record.index }} //
                </span>
                <span class="uppercase tracking-wider font-medium text-highlighted">
                  {{ record.type }}
                </span>
              </div>

              <time class="text-[11px] tracking-wider text-muted">
                {{ record.period }}
              </time>
            </div>

            <div class="space-y-1">
              <h3 class="font-display text-lg sm:text-xl font-bold text-highlighted">
                {{ record.qualification }}
              </h3>
              <p class="font-mono text-xs uppercase tracking-wider text-primary">
                {{ record.institution }}
              </p>
            </div>

            <p class="text-sm text-muted leading-relaxed">
              {{ record.focus }}
            </p>
          </div>

          <div class="border border-default bg-transparent">
            <div class="px-3 py-1.5 border-b border-default flex items-center justify-between gap-2">
              <span class="font-mono text-[10px] uppercase tracking-wider font-semibold text-muted">
                Core Areas
              </span>
              <span class="font-mono text-[10px] text-muted">
                {{ String(record.areas.length).padStart(2, '0') }}
              </span>
            </div>

            <ul
              :aria-label="`${record.qualification} core areas`"
              class="grid grid-cols-2"
            >
              <li
                v-for="(area, aIdx) in record.areas"
                :key="area"
                class="px-3 py-2 font-mono text-[11px] text-highlighted truncate"
                :class="getAreaCellClass(aIdx, record.areas.length)"
              >
                <span class="truncate">{{ area }}</span>
              </li>
            </ul>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
