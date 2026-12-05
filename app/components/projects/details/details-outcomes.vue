<script setup lang="ts">
import { useEditorialMotion } from '~/utils/motion/presets';

import type { Project } from '~/types/project';

defineOptions({
  name: 'ProjectsDetailsOutcomes',
});

const props = withDefaults(defineProps<{
  outcomes: NonNullable<Project['outcomes']>;
  index?: string;
}>(), {
  index: '09',
});

const { fadeUp } = useEditorialMotion();

interface OutcomeQuadrant {
  key: string;
  title: string;
  items: string[];
  accent: boolean;
}

const quadrants = computed<OutcomeQuadrant[]>(() =>
  [
    {
      key: 'implemented',
      title: 'Implemented & Verified',
      items: props.outcomes.implemented,
      accent: true,
    },
    {
      key: 'limitations',
      title: 'Known Limitations & Incomplete Work',
      items: props.outcomes.limitations,
      accent: false,
    },
    {
      key: 'lessons',
      title: 'Lessons Learned',
      items: props.outcomes.lessons,
      accent: false,
    },
    {
      key: 'nextSteps',
      title: 'Planned Future Improvements',
      items: props.outcomes.nextSteps,
      accent: false,
    },
  ].filter(q => q.items.length > 0));
</script>

<template>
  <section
    v-if="quadrants.length > 0"
    aria-labelledby="case-study-outcomes-heading"
    class="pt-8 sm:pt-10 md:pt-12"
  >
    <div
      v-motion="fadeUp(0)"
      class="border-y border-x-0 sm:border border-default bg-transparent"
    >
      <div class="px-4 py-3 sm:px-8 md:px-10 border-b border-default bg-muted/20 flex items-center justify-between gap-4">
        <p class="font-mono text-[11px] sm:text-xs uppercase tracking-widest text-highlighted flex items-center gap-2">
          <span class="text-primary font-bold">{{ index }} //</span>
          <span>Status &amp; Verification</span>
        </p>

        <div class="flex items-center gap-3">
          <span class="font-mono text-[10px] uppercase tracking-wider text-muted">
            {{ String(quadrants.length).padStart(2, '0') }} Dimensions
          </span>
          <span
            aria-hidden="true"
            class="size-2 bg-primary shrink-0"
          />
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-default">
        <div class="lg:col-span-4 px-4 py-6 sm:p-7 flex flex-col justify-between gap-4 bg-muted/10">
          <div class="space-y-2">
            <h2
              id="case-study-outcomes-heading"
              class="text-xl sm:text-2xl font-bold tracking-tight text-highlighted leading-snug"
            >
              What the project demonstrates.
            </h2>
            <p class="text-xs sm:text-sm text-muted leading-relaxed">
              Verified capabilities, current boundaries, engineering takeaways, and roadmap priorities.
            </p>
          </div>

          <div class="pt-3 border-t border-default font-mono text-[11px] text-muted flex items-center justify-between">
            <span>Audit Scope</span>
            <span class="text-primary font-semibold">Honest Assessment</span>
          </div>
        </div>

        <div
          class="lg:col-span-8 grid bg-transparent"
          :class="quadrants.length === 1 ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'"
        >
          <div
            v-for="(quadrant, idx) in quadrants"
            :key="quadrant.key"
            class="p-4 sm:p-6 space-y-3 border-default"
            :class="[
              quadrant.accent ? 'bg-primary/5' : '',
              idx > 0 ? 'border-t sm:border-t-0' : '',
              quadrants.length > 1 && idx % 2 === 1 ? 'sm:border-l' : '',
              quadrants.length > 1 && idx >= 2 ? 'sm:border-t' : '',
              quadrants.length > 1 && idx === quadrants.length - 1 && quadrants.length % 2 === 1
                ? 'sm:col-span-2'
                : '',
            ]"
          >
            <div class="flex items-center justify-between gap-2 border-b border-default pb-2.5">
              <h3
                class="font-mono text-xs uppercase tracking-wider font-semibold flex items-center gap-1.5"
                :class="quadrant.accent ? 'text-primary' : 'text-highlighted'"
              >
                <span
                  aria-hidden="true"
                  class="size-1.5 shrink-0"
                  :class="quadrant.accent ? 'bg-primary' : 'bg-muted'"
                />
                <span>{{ quadrant.title }}</span>
              </h3>
              <span class="font-mono text-[10px] text-muted">
                [{{ String(quadrant.items.length).padStart(2, '0') }}]
              </span>
            </div>

            <ul class="space-y-2 text-sm leading-relaxed">
              <li
                v-for="item in quadrant.items"
                :key="item"
                class="flex items-start gap-2.5"
                :class="quadrant.accent ? 'text-default' : 'text-muted'"
              >
                <span
                  class="size-1.5 shrink-0 mt-2"
                  :class="quadrant.accent ? 'bg-primary' : 'bg-muted/70'"
                  aria-hidden="true"
                />
                <span>{{ item }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
