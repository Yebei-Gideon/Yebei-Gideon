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

const hasAnyOutcome = computed(() =>
  props.outcomes.implemented.length > 0
  || props.outcomes.limitations.length > 0
  || props.outcomes.lessons.length > 0
  || props.outcomes.nextSteps.length > 0);
</script>

<template>
  <section
    v-if="hasAnyOutcome"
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

        <span
          aria-hidden="true"
          class="size-2 bg-primary shrink-0"
        />
      </div>

      <div class="px-4 py-6 sm:px-8 sm:py-8 md:px-10 border-b border-default">
        <h2
          id="case-study-outcomes-heading"
          class="text-2xl sm:text-3xl font-bold tracking-tight text-highlighted"
        >
          What the project demonstrates.
        </h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0">
        <div
          v-if="outcomes.implemented.length > 0"
          class="px-4 py-6 sm:p-8 space-y-3"
        >
          <h3 class="font-mono text-xs uppercase tracking-wider font-semibold text-primary">
            Implemented &amp; Verified
          </h3>
          <ul class="space-y-2 text-sm text-default leading-relaxed">
            <li
              v-for="item in outcomes.implemented"
              :key="item"
              class="flex items-start gap-2.5"
            >
              <span
                class="size-1.5 bg-primary shrink-0 mt-2"
                aria-hidden="true"
              />
              <span>{{ item }}</span>
            </li>
          </ul>
        </div>

        <div
          v-if="outcomes.limitations.length > 0"
          class="px-4 py-6 sm:p-8 space-y-3 md:border-l md:border-default"
        >
          <h3 class="font-mono text-xs uppercase tracking-wider font-semibold text-highlighted">
            Known Limitations &amp; Incomplete Work
          </h3>
          <ul class="space-y-2 text-sm text-muted leading-relaxed">
            <li
              v-for="item in outcomes.limitations"
              :key="item"
              class="flex items-start gap-2.5"
            >
              <span
                class="size-1.5 bg-muted shrink-0 mt-2"
                aria-hidden="true"
              />
              <span>{{ item }}</span>
            </li>
          </ul>
        </div>

        <div
          v-if="outcomes.lessons.length > 0"
          class="px-4 py-6 sm:p-8 space-y-3 md:border-t md:border-default"
        >
          <h3 class="font-mono text-xs uppercase tracking-wider font-semibold text-highlighted">
            Lessons Learned
          </h3>
          <ul class="space-y-2 text-sm text-muted leading-relaxed">
            <li
              v-for="item in outcomes.lessons"
              :key="item"
              class="flex items-start gap-2.5"
            >
              <span
                class="size-1.5 bg-primary shrink-0 mt-2"
                aria-hidden="true"
              />
              <span>{{ item }}</span>
            </li>
          </ul>
        </div>

        <div
          v-if="outcomes.nextSteps.length > 0"
          class="px-4 py-6 sm:p-8 space-y-3 md:border-t md:border-l md:border-default"
        >
          <h3 class="font-mono text-xs uppercase tracking-wider font-semibold text-highlighted">
            Planned Future Improvements
          </h3>
          <ul class="space-y-2 text-sm text-muted leading-relaxed">
            <li
              v-for="item in outcomes.nextSteps"
              :key="item"
              class="flex items-start gap-2.5"
            >
              <span
                class="size-1.5 bg-primary shrink-0 mt-2"
                aria-hidden="true"
              />
              <span>{{ item }}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
