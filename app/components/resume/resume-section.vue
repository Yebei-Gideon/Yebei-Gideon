<script setup lang="ts">
defineOptions({ name: 'ResumeSection' });

defineProps<{
  id: string;
  index?: string;
  title: string;
}>();
</script>

<template>
  <section
    :aria-labelledby="`resume-sec-${id}`"
    class="resume-section pt-6 first:pt-0 border-t first:border-t-0 border-default"
  >
    <div class="pb-2 mb-4 border-b border-default flex items-center justify-between gap-4">
      <h2
        :id="`resume-sec-${id}`"
        class="resume-section-heading font-display text-sm sm:text-base font-bold uppercase tracking-wider text-highlighted flex items-center gap-2"
      >
        <span
          v-if="index"
          aria-hidden="true"
          class="no-print font-mono text-xs text-primary font-semibold"
        >
          {{ index }} //
        </span>
        <span>{{ title }}</span>
      </h2>

      <span
        aria-hidden="true"
        class="no-print inline-block h-1.5 w-1.5 bg-primary shrink-0"
      />
    </div>

    <slot />
  </section>
</template>
