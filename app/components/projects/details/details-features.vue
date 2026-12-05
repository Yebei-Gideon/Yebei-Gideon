<script setup lang="ts">
import { useEditorialMotion } from '~/utils/motion/presets';

import type {
  Project,
  ProjectFeatureStatus,
} from '~/types/project';

defineOptions({
  name: 'ProjectsDetailsFeatures',
});

const props = withDefaults(defineProps<{
  features: Project['features'];
  index?: string;
}>(), {
  index: '07',
});

const { fadeUp } = useEditorialMotion();

const statusSummary = computed(() => {
  const implemented = props.features.filter(f => f.status === 'implemented').length;
  const partial = props.features.filter(f => f.status === 'partial').length;
  const planned = props.features.filter(f => f.status === 'planned').length;
  return { implemented, partial, planned };
});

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
        label: 'Partial',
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
          <span class="font-mono text-[10px] uppercase tracking-wider text-muted">
            {{ String(features.length).padStart(2, '0') }} Capabilities
          </span>
          <span
            aria-hidden="true"
            class="size-2 bg-primary shrink-0"
          />
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-default">
        <div class="lg:col-span-4 px-4 py-6 sm:p-7 flex flex-col justify-between gap-5 bg-muted/10">
          <div class="space-y-2">
            <h2
              id="case-study-features-heading"
              class="text-xl sm:text-2xl font-bold tracking-tight text-highlighted leading-snug"
            >
              What the system does.
            </h2>
            <p class="text-xs sm:text-sm text-muted leading-relaxed">
              Functional modules and delivery status across the current release.
            </p>
          </div>

          <dl class="grid grid-cols-3 border border-default divide-x divide-default font-mono bg-default/30">
            <div class="p-2.5 text-center">
              <dt class="text-[9px] uppercase tracking-wider text-muted">
                Done
              </dt>
              <dd class="text-sm font-bold text-primary mt-0.5">
                {{ String(statusSummary.implemented).padStart(2, '0') }}
              </dd>
            </div>
            <div class="p-2.5 text-center">
              <dt class="text-[9px] uppercase tracking-wider text-muted">
                Partial
              </dt>
              <dd class="text-sm font-bold text-highlighted mt-0.5">
                {{ String(statusSummary.partial).padStart(2, '0') }}
              </dd>
            </div>
            <div class="p-2.5 text-center">
              <dt class="text-[9px] uppercase tracking-wider text-muted">
                Planned
              </dt>
              <dd class="text-sm font-bold text-muted mt-0.5">
                {{ String(statusSummary.planned).padStart(2, '0') }}
              </dd>
            </div>
          </dl>
        </div>

        <div class="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 bg-transparent">
          <article
            v-for="(feature, idx) in features"
            :key="feature.title"
            class="p-4 sm:p-6 flex flex-col justify-between gap-3 border-default hover:bg-default/30 transition-colors"
            :class="[
              idx > 0 ? 'border-t sm:border-t-0' : '',
              idx % 2 === 1 ? 'sm:border-l' : '',
              idx >= 2 ? 'sm:border-t' : '',
              idx === features.length - 1 && features.length % 2 === 1
                ? 'sm:col-span-2'
                : '',
            ]"
          >
            <div class="space-y-2.5">
              <div class="flex items-center justify-between gap-2">
                <div class="flex items-center gap-2 font-mono text-xs">
                  <UIcon
                    :name="feature.icon ?? 'i-lucide-check-square'"
                    class="size-4 text-primary shrink-0"
                    aria-hidden="true"
                  />
                  <span class="font-bold text-primary">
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

              <h3 class="text-base sm:text-lg font-bold text-highlighted leading-snug">
                {{ feature.title }}
              </h3>

              <p class="text-sm text-muted leading-relaxed">
                {{ feature.description }}
              </p>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
