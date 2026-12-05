<script setup lang="ts">
defineOptions({
  name: 'ProjectsEmptyState',
});

const emit = defineEmits<{
  reset: [];
}>();
</script>

<template>
  <div class="px-4 py-16 sm:px-8 sm:py-20 text-center flex flex-col items-center justify-center space-y-5 bg-transparent">
    <div class="inline-flex items-center gap-2 px-3 py-1 border border-default bg-muted/20 font-mono text-[11px] uppercase tracking-widest text-muted">
      <span
        aria-hidden="true"
        class="size-1.5 bg-primary shrink-0"
      />
      <span>00 // Empty Query Result</span>
    </div>

    <div class="size-12 border border-default bg-default/40 flex items-center justify-center">
      <UIcon
        name="i-lucide-folder-search"
        class="size-5 text-primary"
        aria-hidden="true"
      />
    </div>

    <div class="space-y-1.5 max-w-md">
      <h3 class="text-lg sm:text-xl font-bold tracking-tight text-highlighted">
        No matching projects found
      </h3>
      <p class="text-sm text-muted leading-relaxed">
        No published projects match the current combination of search terms and filters. Reset your filters to view the full portfolio.
      </p>
    </div>

    <div class="pt-1">
      <UButton
        type="button"
        color="primary"
        variant="outline"
        size="lg"
        icon="i-lucide-rotate-ccw"
        class="rounded-none font-mono text-xs uppercase tracking-wider min-h-11 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        @click="emit('reset')"
      >
        Reset all filters
      </UButton>
    </div>
  </div>
</template>
