<script setup lang="ts">
defineOptions({
  name: 'ProjectsCardSkeleton',
});
</script>

<template>
  <div
    aria-hidden="true"
    class="flex flex-col justify-between bg-transparent"
  >
    <div>
      <!-- Metadata Bar Skeleton -->
      <div class="px-4 py-2.5 sm:px-6 border-b border-default bg-muted/15 flex items-center justify-between">
        <div class="h-4 w-28 bg-muted animate-pulse" />
        <div class="h-4 w-20 bg-muted animate-pulse" />
      </div>

      <!-- Framed Cover Skeleton -->
      <div class="aspect-video border-b border-default bg-muted/20 p-3 sm:p-4">
        <div class="h-full w-full border border-default bg-muted/50 animate-pulse" />
      </div>

      <!-- Body Skeleton -->
      <div class="px-4 py-5 sm:px-6 sm:py-6 space-y-2.5">
        <div class="h-3.5 w-24 bg-muted animate-pulse" />
        <div class="h-6 w-3/4 bg-muted animate-pulse" />
        <div class="h-4 w-full bg-muted animate-pulse" />
        <div class="h-4 w-5/6 bg-muted animate-pulse" />
      </div>
    </div>

    <!-- Footer Skeleton -->
    <div class="mt-auto">
      <div class="px-4 py-3.5 sm:px-6 border-t border-default flex gap-1.5">
        <div class="h-5 w-16 bg-muted animate-pulse" />
        <div class="h-5 w-20 bg-muted animate-pulse" />
        <div class="h-5 w-14 bg-muted animate-pulse" />
      </div>
      <div class="px-4 py-3 sm:px-6 border-t border-default bg-muted/10 flex items-center justify-between">
        <div class="h-8 w-28 bg-muted animate-pulse" />
        <div class="flex gap-1.5">
          <div class="size-8 bg-muted animate-pulse" />
          <div class="size-8 bg-muted animate-pulse" />
        </div>
      </div>
    </div>
  </div>
</template>
