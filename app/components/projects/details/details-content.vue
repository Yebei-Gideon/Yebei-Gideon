<script setup lang="ts">
import { useMdcProseComponents } from '~/composables/content/use-mdc-components';
import { useEditorialMotion } from '~/utils/motion/presets';

import type { Project } from '~/types/project';

defineOptions({
  name: 'ProjectsDetailsContent',
});

withDefaults(defineProps<{
  project: Project;
  index?: string;
}>(), {
  index: '04',
});

const mdcComponents = useMdcProseComponents();
const { fadeUp } = useEditorialMotion();
</script>

<template>
  <section
    aria-labelledby="case-study-docs-heading"
    class="pt-8 sm:pt-10 md:pt-12"
  >
    <div
      v-motion="fadeUp(0)"
      class="border-y border-x-0 sm:border border-default bg-transparent"
    >
      <div class="px-4 py-3 sm:px-8 md:px-10 border-b border-default bg-muted/20 flex items-center justify-between gap-4">
        <h2
          id="case-study-docs-heading"
          class="font-mono text-[11px] sm:text-xs uppercase tracking-widest text-highlighted flex items-center gap-2"
        >
          <span class="text-primary font-bold">{{ index }} //</span>
          <span>Technical Case Study</span>
        </h2>

        <span
          aria-hidden="true"
          class="size-2 bg-primary shrink-0"
        />
      </div>

      <div class="px-4 py-8 sm:px-8 sm:py-10 md:px-12 md:py-12">
        <article
          data-project-case-study
          class="w-full"
        >
          <ContentRenderer
            :value="project"
            :components="mdcComponents"
          />
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
@reference '~/assets/css/main.css';

[data-project-case-study] :deep(h2) {
  font-family: var(--font-display);
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--ui-text-highlighted);
  margin-top: 2.5rem;
  margin-bottom: 0.875rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid var(--ui-border);
}

[data-project-case-study] :deep(h2:first-child) {
  margin-top: 0;
}

[data-project-case-study] :deep(h3) {
  font-family: var(--font-display);
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--ui-text-highlighted);
  margin-top: 1.75rem;
  margin-bottom: 0.625rem;
}

[data-project-case-study] :deep(p) {
  font-size: 0.975rem;
  line-height: 1.75;
  color: var(--ui-text-muted);
  margin-bottom: 1rem;
}

[data-project-case-study] :deep(ul),
[data-project-case-study] :deep(ol) {
  margin-bottom: 1.25rem;
  padding-left: 1.25rem;
  color: var(--ui-text-muted);
}

[data-project-case-study] :deep(ul) {
  list-style-type: square;
}

[data-project-case-study] :deep(ol) {
  list-style-type: decimal;
}

[data-project-case-study] :deep(li) {
  margin-bottom: 0.5rem;
  line-height: 1.7;
}

[data-project-case-study] :deep(strong) {
  color: var(--ui-text-highlighted);
  font-weight: 600;
}

[data-project-case-study] :deep(code) {
  font-family: var(--font-mono);
  font-size: 0.85em;
  padding: 0.125rem 0.375rem;
  background-color: var(--ui-bg-muted);
  border: 1px solid var(--ui-border);
  color: var(--ui-text-highlighted);
}

[data-project-case-study] :deep(pre) {
  margin-bottom: 1.5rem;
  padding: 1rem;
  overflow-x: auto;
  background-color: var(--ui-bg-muted);
  border: 1px solid var(--ui-border);
}

[data-project-case-study] :deep(pre code) {
  padding: 0;
  border: 0;
  background: transparent;
}
</style>
