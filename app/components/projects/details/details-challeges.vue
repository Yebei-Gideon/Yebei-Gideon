<script setup lang="ts">
import { useEditorialMotion } from '~/utils/motion/presets';

import type { Project } from '~/types/project';

defineOptions({
  name: 'ProjectsDetailsChallenges',
});

withDefaults(defineProps<{
  challenges: Project['challenges'];
  index?: string;
}>(), {
  index: '08',
});

const { fadeUp } = useEditorialMotion();
</script>

<template>
  <section
    v-if="challenges.length > 0"
    aria-labelledby="case-study-challenges-heading"
    class="pt-8 sm:pt-10 md:pt-12"
  >
    <div
      v-motion="fadeUp(0)"
      class="border-y border-x-0 sm:border border-default bg-transparent"
    >
      <div class="px-4 py-3 sm:px-8 md:px-10 border-b border-default bg-muted/20 flex items-center justify-between gap-4">
        <p class="font-mono text-[11px] sm:text-xs uppercase tracking-widest text-highlighted flex items-center gap-2">
          <span class="text-primary font-bold">{{ index }} //</span>
          <span>Engineering Trade-Offs</span>
        </p>

        <div class="flex items-center gap-3">
          <span class="font-mono text-[10px] uppercase tracking-wider text-muted">
            {{ String(challenges.length).padStart(2, '0') }} Decisions
          </span>
          <span
            aria-hidden="true"
            class="size-2 bg-primary shrink-0"
          />
        </div>
      </div>

      <div class="px-4 py-5 sm:px-8 sm:py-6 md:px-10 border-b border-default bg-muted/10 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <h2
          id="case-study-challenges-heading"
          class="text-xl sm:text-2xl font-bold tracking-tight text-highlighted"
        >
          Challenges, decisions, and lessons learned.
        </h2>
        <p class="font-mono text-[11px] uppercase tracking-wider text-muted">
          Problem → Approach → Outcome
        </p>
      </div>

      <div class="divide-y divide-default">
        <article
          v-for="(item, idx) in challenges"
          :key="item.title"
          class="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-default"
        >
          <div class="lg:col-span-4 px-4 py-5 sm:p-7 bg-muted/10 flex flex-col justify-between gap-4">
            <div class="space-y-2">
              <span class="font-mono text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
                <span>{{ String(idx + 1).padStart(2, '0') }} //</span>
                <span>Challenge</span>
              </span>
              <h3 class="text-lg sm:text-xl font-bold text-highlighted leading-snug">
                {{ item.title }}
              </h3>
            </div>

            <div
              v-if="item.improvement"
              class="pt-3 border-t border-default space-y-1 font-mono text-xs"
            >
              <p class="text-[10px] uppercase tracking-wider text-primary font-semibold">
                Next Iteration
              </p>
              <p class="text-muted leading-relaxed">
                {{ item.improvement }}
              </p>
            </div>
          </div>

          <dl class="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 bg-transparent text-sm leading-relaxed">
            <div class="p-4 sm:p-6 space-y-1.5">
              <dt class="font-mono text-[11px] uppercase tracking-wider text-highlighted font-semibold flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  class="size-1.5 bg-muted shrink-0"
                />
                <span>01 · Problem &amp; Constraint</span>
              </dt>
              <dd class="text-muted">
                {{ item.problem }}
              </dd>
            </div>

            <div class="p-4 sm:p-6 space-y-1.5 border-t sm:border-t-0 sm:border-l border-default">
              <dt class="font-mono text-[11px] uppercase tracking-wider text-highlighted font-semibold flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  class="size-1.5 bg-primary shrink-0"
                />
                <span>02 · Approach Taken</span>
              </dt>
              <dd class="text-muted">
                {{ item.approach }}
              </dd>
            </div>

            <div
              v-if="item.tradeOffs"
              class="p-4 sm:p-6 space-y-1.5 border-t border-default"
            >
              <dt class="font-mono text-[11px] uppercase tracking-wider text-highlighted font-semibold flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  class="size-1.5 bg-muted shrink-0"
                />
                <span>03 · Trade-Offs</span>
              </dt>
              <dd class="text-muted">
                {{ item.tradeOffs }}
              </dd>
            </div>

            <div
              class="p-4 sm:p-6 space-y-1.5 border-t border-default bg-primary/5"
              :class="item.tradeOffs ? 'sm:border-l' : 'sm:col-span-2'"
            >
              <dt class="font-mono text-[11px] uppercase tracking-wider text-primary font-semibold flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  class="size-1.5 bg-primary shrink-0"
                />
                <span>{{ item.tradeOffs ? '04' : '03' }} · Verified Outcome</span>
              </dt>
              <dd class="text-default">
                {{ item.outcome }}
              </dd>
            </div>
          </dl>
        </article>
      </div>
    </div>
  </section>
</template>
