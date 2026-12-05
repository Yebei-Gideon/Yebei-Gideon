<script setup lang="ts">
defineOptions({
  name: 'ProjectsIntroduction',
});
</script>

<template>
  <div class="border-b border-default bg-transparent">
    <div class="px-4 py-3 sm:px-8 md:px-10 border-b border-default bg-muted/20 flex items-center justify-between gap-4">
      <p class="font-mono text-[11px] sm:text-xs uppercase tracking-widest text-highlighted flex items-center gap-2">
        <span class="text-primary font-bold">01 //</span>
        <span>Directory &amp; Case Studies</span>
      </p>

      <span
        aria-hidden="true"
        class="size-2 bg-primary shrink-0"
      />
    </div>

    <div class="px-4 py-6 sm:px-8 sm:py-8 md:px-10 space-y-2">
      <h2
        id="all-projects-heading"
        class="text-2xl sm:text-3xl lg:text-[2rem] font-bold tracking-tight text-highlighted leading-tight"
      >
        Explore all projects.
      </h2>
      <p class="max-w-2xl text-[15px] sm:text-base text-muted leading-relaxed">
        Explore my work across software development, backend engineering, embedded systems, IoT, and cybersecurity.
      </p>
    </div>
  </div>
</template>
