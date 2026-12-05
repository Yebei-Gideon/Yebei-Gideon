<script setup lang="ts">
defineOptions({ name: 'ExperienceHero' });

withDefaults(defineProps<{
  roleCount?: number;
  domainCount?: number;
  focusLabel?: string;
}>(), {
  roleCount: undefined,
  domainCount: undefined,
  focusLabel: 'Full-Stack · Backend · Embedded IoT',
});
</script>

<template>
  <section
    aria-labelledby="experience-heading"
    class="pt-0 sm:pt-6 md:pt-8 lg:pt-12"
  >
    <div class="border-b border-x-0 border-t-0 sm:border border-default bg-transparent">
      <!-- Top Architectural Eyebrow Bar -->
      <div class="px-4 py-2.5 sm:px-8 md:px-12 border-b border-default bg-muted/40 flex items-center justify-between gap-3">
        <div class="flex items-center gap-2 min-w-0">
          <span
            aria-hidden="true"
            class="inline-block size-1.5 bg-primary shrink-0"
          />
          <p class="font-mono text-[11px] sm:text-xs uppercase tracking-widest text-primary font-semibold truncate">
            01 // Career &amp; Experience
          </p>
        </div>

        <span class="hidden sm:inline-block font-mono text-[10.5px] uppercase tracking-wider text-muted shrink-0">
          {{ roleCount !== undefined ? `${String(roleCount).padStart(2, '0')} Documented Roles` : 'Software Engineering' }}
        </span>
      </div>

      <!-- Main Hero Content -->
      <div class="px-4 py-9 sm:px-8 sm:py-12 md:px-12 md:py-14">
        <h1
          id="experience-heading"
          class="max-w-4xl font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-highlighted leading-[1.12]"
        >
          Building, learning and solving real engineering problems.
        </h1>

        <p class="mt-5 max-w-3xl text-[15px] sm:text-lg text-muted leading-relaxed">
          My experience spans software development, backend systems, connected devices and collaborative technical work. This is a record of the roles, initiatives and engineering experiences that have shaped and how I approach building reliable software.
        </p>
      </div>

      <!-- Bottom Bento Strip -->
      <dl class="border-t border-default bg-transparent grid grid-cols-1 sm:grid-cols-3">
        <div class="px-4 py-3 sm:px-8 md:px-12 border-b sm:border-b-0 sm:border-r border-default flex items-center justify-between sm:flex-col sm:items-start gap-1">
          <dt class="font-mono text-[10px] uppercase tracking-wider text-muted">
            Core Domains
          </dt>
          <dd class="font-mono text-xs text-highlighted font-medium">
            {{ domainCount !== undefined ? `${String(domainCount).padStart(2, '0')} Disciplines` : focusLabel }}
          </dd>
        </div>

        <div class="px-4 py-3 sm:px-8 border-b sm:border-b-0 sm:border-r border-default flex items-center justify-between sm:flex-col sm:items-start gap-1">
          <dt class="font-mono text-[10px] uppercase tracking-wider text-muted">
            Track Record
          </dt>
          <dd class="font-mono text-xs text-highlighted font-medium">
            {{ roleCount !== undefined ? `${String(roleCount).padStart(2, '0')} Documented Roles` : 'Production & Open-Source' }}
          </dd>
        </div>

        <div class="px-4 py-3 sm:px-8 md:px-12 flex items-center justify-between sm:flex-col sm:items-start gap-1">
          <dt class="font-mono text-[10px] uppercase tracking-wider text-muted">
            Approach
          </dt>
          <dd class="font-mono text-xs text-primary font-medium">
            Systems-First · Security-Conscious
          </dd>
        </div>
      </dl>
    </div>
  </section>
</template>
