<script setup lang="ts">
defineOptions({ name: 'ExperienceOverview' });

const themes = [
  {
    title: 'Software Engineering',
    description: 'Structuring maintainable applications with clear boundaries, type safety, and predictable state.',
  },
  {
    title: 'Web and Backend Development',
    description: 'Building full-stack web interfaces, operational dashboards, and validated REST APIs.',
  },
  {
    title: 'Systems Engineering',
    description: 'Working across Linux environments, containerized deployments, and reliable service workflows.',
  },
  {
    title: 'Embedded IoT',
    description: 'Integrating microcontroller hardware, telemetry pipelines, and over-the-air update workflows.',
  },
  {
    title: 'Cybersecurity',
    description: 'Applying authentication, authorization, input validation, and firmware integrity verification.',
  },
  {
    title: 'Technical Leadership & Collaboration',
    description: 'Leading peer developer initiatives, open-source collaboration, and practical knowledge sharing.',
  },
];

function getThemeCellClasses(idx: number, total: number): string {
  const classes: string[] = [];

  // Top borders per breakpoint (1 col -> md: 2 cols -> lg: 3 cols)
  if (idx >= 1)
    classes.push('max-md:border-t');
  if (idx >= 2)
    classes.push('md:max-lg:border-t');
  if (idx >= 3)
    classes.push('lg:border-t');

  // Right borders for non-trailing columns
  const isTrailingMd = (idx % 2 === 1) || (idx === total - 1);
  if (!isTrailingMd)
    classes.push('md:max-lg:border-r');

  const isTrailingLg = (idx % 3 === 2) || (idx === total - 1);
  if (!isTrailingLg)
    classes.push('lg:border-r');

  return classes.join(' ');
}
</script>

<template>
  <section
    aria-labelledby="career-themes-heading"
    class="pt-8 sm:pt-10"
  >
    <div class="border-y border-x-0 sm:border border-default bg-transparent">
      <!-- Section Header Bar -->
      <div class="px-4 py-3 sm:px-8 border-b border-default bg-muted/40 flex items-center justify-between gap-3">
        <div class="flex items-center gap-2 min-w-0">
          <span
            aria-hidden="true"
            class="inline-block size-1.5 bg-primary shrink-0"
          />
          <h2
            id="career-themes-heading"
            class="font-mono text-xs uppercase tracking-widest text-primary font-semibold truncate"
          >
            02 // Areas of Engineering Involvement
          </h2>
        </div>

        <span class="font-mono text-[10.5px] uppercase tracking-wider text-muted hidden sm:inline shrink-0">
          {{ String(themes.length).padStart(2, '0') }} Practice Domains
        </span>
      </div>

      <!-- Transparent 3x2 Responsive Bento -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 bg-transparent">
        <article
          v-for="(theme, idx) in themes"
          :key="theme.title"
          class="p-5 sm:p-6 bg-transparent border-default space-y-2.5 transition-colors duration-200 hover:bg-muted/25"
          :class="getThemeCellClasses(idx, themes.length)"
        >
          <div class="flex items-center justify-between gap-2">
            <span class="font-mono text-[11px] font-semibold text-primary">
              {{ String(idx + 1).padStart(2, '0') }} //
            </span>
            <span
              aria-hidden="true"
              class="inline-block size-1 bg-primary shrink-0"
            />
          </div>

          <h3 class="font-display text-base font-bold text-highlighted">
            {{ theme.title }}
          </h3>

          <p class="text-sm text-muted leading-relaxed">
            {{ theme.description }}
          </p>
        </article>
      </div>
    </div>
  </section>
</template>
