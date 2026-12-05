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
          <span class="font-mono text-[10px] uppercase tracking-wider text-muted hidden sm:inline">
            [{{ String(challenges.length).padStart(2, '0') }}]
          </span>
          <span
            aria-hidden="true"
            class="size-2 bg-primary shrink-0"
          />
        </div>
      </div>

      <div class="px-4 py-6 sm:px-8 sm:py-8 md:px-10 border-b border-default">
        <h2
          id="case-study-challenges-heading"
          class="text-2xl sm:text-3xl font-bold tracking-tight text-highlighted"
        >
          Challenges, decisions, and lessons learned.
        </h2>
      </div>

      <div class="divide-y divide-default">
        <article
          v-for="(item, idx) in challenges"
          :key="item.title"
          class="px-4 py-7 sm:p-8 md:p-10 space-y-5"
        >
          <div class="space-y-1.5">
            <span class="font-mono text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
              <span>{{ String(idx + 1).padStart(2, '0') }} //</span>
              <span>Challenge</span>
            </span>
            <h3 class="text-lg sm:text-xl font-bold text-highlighted">
              {{ item.title }}
            </h3>
          </div>

          <dl class="grid grid-cols-1 md:grid-cols-2 border border-default divide-y md:divide-y-0 bg-transparent text-sm leading-relaxed">
            <div class="p-4 sm:p-5 bg-muted/10 space-y-1.5">
              <dt class="font-mono text-[11px] uppercase tracking-wider text-highlighted font-semibold flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  class="size-1.5 bg-muted shrink-0"
                />
                <span>Problem &amp; Constraint</span>
              </dt>
              <dd class="text-muted">
                {{ item.problem }}
              </dd>
            </div>

            <div class="p-4 sm:p-5 bg-muted/10 space-y-1.5 md:border-l md:border-default">
              <dt class="font-mono text-[11px] uppercase tracking-wider text-highlighted font-semibold flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  class="size-1.5 bg-primary shrink-0"
                />
                <span>Approach Taken</span>
              </dt>
              <dd class="text-muted">
                {{ item.approach }}
              </dd>
            </div>

            <div
              v-if="item.tradeOffs"
              class="p-4 sm:p-5 bg-muted/10 space-y-1.5 md:border-t md:border-default"
            >
              <dt class="font-mono text-[11px] uppercase tracking-wider text-highlighted font-semibold flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  class="size-1.5 bg-muted shrink-0"
                />
                <span>Trade-Offs</span>
              </dt>
              <dd class="text-muted">
                {{ item.tradeOffs }}
              </dd>
            </div>

            <div
              class="p-4 sm:p-5 bg-muted/10 space-y-1.5 md:border-t md:border-default"
              :class="item.tradeOffs ? 'md:border-l' : 'md:col-span-2'"
            >
              <dt class="font-mono text-[11px] uppercase tracking-wider text-primary font-semibold flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  class="size-1.5 bg-primary shrink-0"
                />
                <span>Current Outcome</span>
              </dt>
              <dd class="text-default">
                {{ item.outcome }}
              </dd>
            </div>
          </dl>

          <p
            v-if="item.improvement"
            class="font-mono text-xs text-muted border-t border-default pt-3.5 flex items-start gap-2"
          >
            <span
              aria-hidden="true"
              class="size-1.5 bg-primary shrink-0 mt-1.5"
            />
            <span><strong class="text-highlighted uppercase">Planned Improvement:</strong> {{ item.improvement }}</span>
          </p>
        </article>
      </div>
    </div>
  </section>
</template>
