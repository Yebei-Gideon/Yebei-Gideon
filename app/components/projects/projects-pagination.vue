<script setup lang="ts">
defineOptions({
  name: 'ProjectsPagination',
});

const props = defineProps<{
  totalPages: number;
}>();

const currentPage = defineModel<number>({ required: true });

const pages = computed(() =>
  Array.from({ length: props.totalPages }, (_, i) => i + 1));
</script>

<template>
  <nav
    v-if="totalPages > 1"
    aria-label="Projects pagination"
    class="px-4 py-4 sm:px-6 border-t border-default bg-muted/15 flex items-center justify-between gap-4"
  >
    <UButton
      type="button"
      color="neutral"
      variant="outline"
      size="sm"
      icon="i-lucide-arrow-left"
      :disabled="currentPage <= 1"
      class="rounded-none font-mono text-xs uppercase tracking-wider min-h-9"
      @click="currentPage = Math.max(1, currentPage - 1)"
    >
      Previous
    </UButton>

    <div class="flex items-center gap-1.5">
      <button
        v-for="page in pages"
        :key="page"
        type="button"
        :aria-label="`Page ${page}`"
        :aria-current="currentPage === page ? 'page' : undefined"
        class="size-9 border font-mono text-xs transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        :class="
          currentPage === page
            ? 'border-primary bg-primary/15 text-primary font-bold'
            : 'border-default bg-default/40 text-muted hover:text-highlighted hover:border-accented'
        "
        @click="currentPage = page"
      >
        {{ String(page).padStart(2, '0') }}
      </button>
    </div>

    <UButton
      type="button"
      color="neutral"
      variant="outline"
      size="sm"
      icon="i-lucide-arrow-right"
      trailing
      :disabled="currentPage >= totalPages"
      class="rounded-none font-mono text-xs uppercase tracking-wider min-h-9"
      @click="currentPage = Math.min(totalPages, currentPage + 1)"
    >
      Next
    </UButton>
  </nav>
</template>
