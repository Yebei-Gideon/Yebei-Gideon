<script setup lang="ts">
defineOptions({ name: 'ExperienceTechnicalEngagements' });

const { data: featuredProjects } = await useAsyncData('experience-technical-engagements', () =>
  queryCollection('projects')
    .where('visibility', '=', 'published')
    .all());

const engagementProjects = computed(() =>
  (featuredProjects.value ?? []).filter(proj =>
    [
      'academic',
      'experimental',
      'personal',
      'open-source',
    ].includes(proj.type)).slice(0, 4));

function getEngagementCellClasses(idx: number, total: number): string {
  const classes: string[] = [];
  const isLastOdd = total % 2 === 1 && idx === total - 1;

  if (isLastOdd)
    classes.push('md:col-span-2');
  if (idx >= 1)
    classes.push('max-md:border-t');
  if (idx >= 2)
    classes.push('md:border-t');
  if (idx % 2 === 0 && !isLastOdd)
    classes.push('md:border-r');

  return classes.join(' ');
}
</script>

<template>
  <section
    v-if="engagementProjects.length > 0"
    aria-labelledby="technical-engagements-heading"
    class="pt-10 sm:pt-12"
  >
    <div class="border-y border-x-0 sm:border border-default bg-transparent">
      <!-- Top Architectural Eyebrow Bar -->
      <div class="px-4 py-3 sm:px-8 border-b border-default bg-muted/40 flex items-center justify-between gap-3">
        <div class="flex items-center gap-2 min-w-0">
          <span
            aria-hidden="true"
            class="inline-block size-1.5 bg-primary shrink-0"
          />
          <p class="font-mono text-xs uppercase tracking-widest text-primary font-semibold truncate">
            05 // Project-Based &amp; Academic Work
          </p>
        </div>

        <span class="font-mono text-[10.5px] uppercase tracking-wider text-muted shrink-0">
          {{ String(engagementProjects.length).padStart(2, '0') }} Case {{ engagementProjects.length === 1 ? 'Study' : 'Studies' }}
        </span>
      </div>

      <!-- Section Intro -->
      <div class="px-4 py-6 sm:px-8 sm:py-7 border-b border-default space-y-2">
        <h2
          id="technical-engagements-heading"
          class="font-display text-2xl sm:text-3xl font-bold text-highlighted"
        >
          Selected Technical Engagements
        </h2>
        <p class="max-w-3xl text-sm text-muted leading-relaxed">
          Independent, academic, and experimental engineering builds documented as full technical case studies distinct from formal employment roles.
        </p>
      </div>

      <!-- Transparent 2-Column Bento Matrix -->
      <div class="grid grid-cols-1 md:grid-cols-2 bg-transparent">
        <NuxtLink
          v-for="(project, idx) in engagementProjects"
          :key="project.path"
          :to="project.path"
          class="group bg-transparent border-default p-5 sm:p-6 transition-colors duration-200 hover:bg-muted/25 flex flex-col justify-between space-y-5"
          :class="getEngagementCellClasses(idx, engagementProjects.length)"
        >
          <div class="space-y-2.5">
            <div class="flex items-center justify-between gap-2 font-mono text-[10.5px] uppercase tracking-wider">
              <span class="px-2 py-0.5 border border-primary/40 bg-primary/10 text-primary font-semibold">
                {{ project.type }}
              </span>
              <span class="text-muted truncate">{{ project.category }}</span>
            </div>

            <h3 class="font-display text-lg sm:text-xl font-bold text-highlighted group-hover:text-primary transition-colors">
              {{ project.title }}
            </h3>

            <p class="text-xs sm:text-sm text-muted leading-relaxed line-clamp-2">
              {{ project.description }}
            </p>
          </div>

          <div class="pt-3 border-t border-default/60 flex items-center justify-between gap-2">
            <span class="font-mono text-[10.5px] uppercase tracking-wider text-muted">
              {{ String(idx + 1).padStart(2, '0') }} // Case Study
            </span>
            <span class="inline-flex items-center gap-1 font-mono text-xs font-semibold text-primary uppercase tracking-wider">
              Inspect
              <UIcon
                name="i-lucide-arrow-up-right"
                mode="svg"
                class="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </span>
          </div>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
