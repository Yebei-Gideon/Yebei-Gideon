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
            class="font-mono text-[10px] uppercase tracking-wider text-muted hidden sm:inline"
          >
            [{{ String(architecture.layers.length).padStart(2, '0') }} Layers]
          </span>
          <span
            aria-hidden="true"
            class="size-2 bg-primary shrink-0"
          />
        </div>
      </div>

      <div class="px-4 py-6 sm:px-8 sm:py-8 md:px-10 border-b border-default space-y-2">
        <h2
          id="case-study-architecture-heading"
          class="text-2xl sm:text-3xl font-bold tracking-tight text-highlighted"
        >
          How the system is structured.
        </h2>
        <p
          v-if="architecture.summary"
          class="max-w-3xl text-sm sm:text-base text-muted leading-relaxed"
        >
          {{ architecture.summary }}
        </p>
      </div>

      <figure
        v-if="architecture.diagramSrc"
        class="border-b border-default bg-muted/15"
      >
        <div class="p-4 sm:p-8 flex items-center justify-center">
          <div class="w-full overflow-hidden border border-default bg-default/40">
            <NuxtImg
              :src="architecture.diagramSrc"
              :alt="architecture.diagramAlt ?? 'System architecture diagram'"
              format="webp"
              loading="lazy"
              class="w-full max-h-[28rem] object-contain p-4 sm:p-6"
            />
          </div>
        </div>
        <figcaption
          v-if="architecture.diagramCaption"
          class="px-4 py-3 sm:px-8 border-t border-default bg-muted/10 font-mono text-xs text-muted flex items-center gap-2"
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
        <div
          v-for="(item, idx) in architecture.layers"
          :key="item.layer"
          class="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-default"
        >
          <div class="md:col-span-4 px-4 py-4 sm:px-8 sm:py-5 bg-muted/10 flex flex-col justify-center gap-1">
            <span class="font-mono text-[11px] uppercase tracking-wider text-primary flex items-center gap-1.5">
              <span class="font-bold">{{ String(idx + 1).padStart(2, '0') }} //</span>
              <span>{{ item.layer }}</span>
            </span>
            <h3 class="font-bold text-base text-highlighted">
              {{ item.component }}
            </h3>
          </div>

          <div class="md:col-span-8 px-4 py-4 sm:px-8 sm:py-5 flex items-center text-sm sm:text-[15px] text-muted leading-relaxed">
            {{ item.responsibilities }}
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
