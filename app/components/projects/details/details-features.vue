<script setup lang="ts">
import { useEditorialMotion } from '~/utils/motion/presets';

import type {
  Project,
  ProjectFeatureStatus,
} from '~/types/project';

defineOptions({
  name: 'ProjectsDetailsFeatures',
});

withDefaults(defineProps<{
  features: Project['features'];
  index?: string;
}>(), {
  index: '07',
});

const { fadeUp } = useEditorialMotion();

function resolveStatusBadge(status: ProjectFeatureStatus) {
  switch (status) {
    case 'implemented':
      return {
        label: 'Implemented',
        classes: 'border-primary/40 bg-primary/10 text-primary',
        dotClass: 'bg-primary',
      };
    case 'partial':
      return {
        label: 'In Progress / Partial',
        classes: 'border-amber-500/40 bg-amber-500/10 text-amber-500',
        dotClass: 'bg-amber-500',
      };
    case 'planned':
    default:
      return {
        label: 'Planned',
        classes: 'border-default bg-default/40 text-muted',
        dotClass: 'bg-muted',
      };
  }
}
</script>

<template>
  <section
    v-if="features.length > 0"
    aria-labelledby="case-study-features-heading"
    class="pt-8 sm:pt-10 md:pt-12"
  >
    <div
      v-motion="fadeUp(0)"
      class="border-y border-x-0 sm:border border-default bg-transparent"
    >
      <div class="px-4 py-3 sm:px-8 md:px-10 border-b border-default bg-muted/20 flex items-center justify-between gap-4">
        <p class="font-mono text-[11px] sm:text-xs uppercase tracking-widest text-highlighted flex items-center gap-2">
          <span class="text-primary font-bold">{{ index }} //</span>
          <span>Capabilities &amp; Implementation Status</span>
        </p>

        <div class="flex items-center gap-3">
          <span class="font-mono text-[10px] uppercase tracking-wider text-muted hidden sm:inline">
            [{{ String(features.length).padStart(2, '0') }}]
          </span>
          <span
            aria-hidden="true"
            class="size-2 bg-primary shrink-0"
          />
        </div>
      </div>

      <div class="px-4 py-6 sm:px-8 sm:py-8 md:px-10 border-b border-default">
        <h2
          id="case-study-features-heading"
          class="text-2xl sm:text-3xl font-bold tracking-tight text-highlighted"
        >
          What the system does.
        </h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 bg-transparent">
        <article
          v-for="(feature, idx) in features"
          :key="feature.title"
          class="px-4 py-6 sm:p-8 space-y-3.5"
          :class="[
            idx % 2 === 1 ? 'md:border-l md:border-default' : '',
            idx >= 2 ? 'md:border-t md:border-default' : '',
          ]"
        >
          <div class="flex items-center justify-between gap-2 border-b border-default pb-3">
            <div class="flex items-center gap-2">
              <UIcon
                :name="feature.icon ?? 'i-lucide-check-square'"
                class="size-4 text-primary shrink-0"
                aria-hidden="true"
              />
              <span class="font-mono text-xs font-bold text-primary">
                {{ String(idx + 1).padStart(2, '0') }} //
              </span>
            </div>

            <span
              class="inline-flex items-center gap-1.5 px-2 py-0.5 border font-mono text-[10px] uppercase tracking-wider font-medium"
              :class="resolveStatusBadge(feature.status).classes"
            >
              <span
                aria-hidden="true"
                class="size-1.5 shrink-0"
                :class="resolveStatusBadge(feature.status).dotClass"
              />
              <span>{{ resolveStatusBadge(feature.status).label }}</span>
            </span>
          </div>

          <h3 class="text-lg font-bold text-highlighted">
            {{ feature.title }}
          </h3>

          <p class="text-sm text-muted leading-relaxed">
            {{ feature.description }}
          </p>
        </article>
      </div>
    </div>
  </section>
</template>
