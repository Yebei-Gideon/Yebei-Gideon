<script setup lang="ts">
import { useEditorialMotion } from '~/utils/motion/presets';

import type { Project } from '~/types/project';

defineOptions({
  name: 'ProjectsDetailsArchitecture',
});

withDefaults(defineProps<{
  architecture: NonNullable<Project['architecture']>;
  index?: string;
}>(), {
  index: '05',
});

const { fadeUp } = useEditorialMotion();
</script>

<template>
  <section
    v-if="architecture.layers.length > 0 || architecture.diagramSrc"
    aria-labelledby="case-study-architecture-heading"
    class="pt-8 sm:pt-10 md:pt-12"
  >
    <div
      v-motion="fadeUp(0)"
      class="border-y border-x-0 sm:border border-default bg-transparent"
    >
      <div class="px-4 py-3 sm:px-8 md:px-10 border-b border-default bg-muted/20 flex items-center justify-between gap-4">
        <p class="font-mono text-[11px] sm:text-xs uppercase tracking-widest text-highlighted flex items-center gap-2">
          <span class="text-primary font-bold">{{ index }} //</span>
          <span>System Architecture</span>
        </p>

        <div class="flex items-center gap-3">
          <span
            v-if="architecture.layers.length > 0"
            class="font-mono text-[10px] uppercase tracking-wider text-muted"
          >
            {{ String(architecture.layers.length).padStart(2, '0') }} Layers
          </span>
          <span
            aria-hidden="true"
            class="size-2 bg-primary shrink-0"
          />
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-default">
        <div class="lg:col-span-4 px-4 py-6 sm:p-7 flex flex-col justify-between gap-5 bg-muted/10">
          <div class="space-y-2.5">
            <h2
              id="case-study-architecture-heading"
              class="text-xl sm:text-2xl font-bold tracking-tight text-highlighted leading-snug"
            >
              How the system is structured.
            </h2>
            <p
              v-if="architecture.summary"
              class="text-xs sm:text-sm text-muted leading-relaxed"
            >
              {{ architecture.summary }}
            </p>
          </div>

          <div
            v-if="architecture.layers.length > 0"
            class="pt-4 border-t border-default space-y-2"
          >
            <p class="font-mono text-[10px] uppercase tracking-widest text-muted">
              Stack Topology
            </p>
            <ol class="space-y-1.5 font-mono text-xs">
              <li
                v-for="(item, idx) in architecture.layers"
                :key="item.layer"
                class="flex items-center justify-between gap-2 text-muted"
              >
                <span class="flex items-center gap-2 min-w-0">
                  <span class="text-primary font-bold">{{ String(idx + 1).padStart(2, '0') }}</span>
                  <span class="truncate text-highlighted">{{ item.layer }}</span>
                </span>
                <span class="text-[10px] uppercase tracking-wider shrink-0">
                  L{{ idx + 1 }}
                </span>
              </li>
            </ol>
          </div>
        </div>

        <div class="lg:col-span-8 flex flex-col divide-y divide-default">
          <figure
            v-if="architecture.diagramSrc"
            class="bg-muted/15"
          >
            <div class="p-4 sm:p-6 flex items-center justify-center">
              <div class="w-full overflow-hidden border border-default bg-default/40">
                <NuxtImg
                  :src="architecture.diagramSrc"
                  :alt="architecture.diagramAlt ?? 'System architecture diagram'"
                  format="webp"
                  loading="lazy"
                  class="w-full max-h-[26rem] object-contain p-4 sm:p-6"
                />
              </div>
            </div>
            <figcaption
              v-if="architecture.diagramCaption"
              class="px-4 py-3 sm:px-6 border-t border-default bg-muted/10 font-mono text-xs text-muted flex items-center gap-2"
            >
              <span
                aria-hidden="true"
                class="size-1.5 bg-primary shrink-0"
              />
              <span>{{ architecture.diagramCaption }}</span>
            </figcaption>
          </figure>

          <div
            v-if="architecture.layers.length > 0"
            class="divide-y divide-default"
          >
            <article
              v-for="(item, idx) in architecture.layers"
              :key="item.layer"
              class="p-4 sm:p-6 space-y-2 hover:bg-default/30 transition-colors"
            >
              <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="font-mono text-[11px] uppercase tracking-wider text-primary font-semibold flex items-center gap-1.5">
                  <span class="font-bold">{{ String(idx + 1).padStart(2, '0') }} //</span>
                  <span>{{ item.layer }}</span>
                </span>
                <span class="px-2 py-0.5 border border-default bg-default/40 font-mono text-[10px] uppercase tracking-wider text-muted">
                  Layer {{ String(idx + 1).padStart(2, '0') }}
                </span>
              </div>

              <h3 class="text-base sm:text-lg font-bold text-highlighted">
                {{ item.component }}
              </h3>

              <p class="text-sm text-muted leading-relaxed">
                {{ item.responsibilities }}
              </p>
            </article>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
