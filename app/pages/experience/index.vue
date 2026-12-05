<script setup lang="ts">
import { useEditorialMotion } from '~/utils/motion/presets';

const { entries, grouped } = await useExperienceEntries();
const { fadeUp } = useEditorialMotion();

useSeoMeta({
  title: 'Experience & Career Journey - Yebei Gideon',
  description: 'Professional software engineering experience, technical leadership at NOVA-RYZEX, and systems & IoT engineering work.',
});

useSchemaOrg([
  defineWebPage({
    name: 'Experience & Career Journey - Yebei Gideon',
    description: 'Record of software development, leadership, and technical engineering engagements.',
  }),
  defineBreadcrumb({
    itemListElement: [
      { name: 'Home', item: '/' },
      { name: 'Experience' },
    ],
  }),
]);
</script>

<template>
  <UContainer class="max-w-7xl px-0 sm:px-6 lg:px-8 pb-20">
    <ExperienceHero
      v-motion="fadeUp(0)"
      :role-count="entries.length"
      :domain-count="6"
    />

    <ExperienceOverview v-motion="fadeUp(60)" />

    <!-- Professional Experience Timeline -->
    <section
      v-if="grouped.professional.length > 0"
      v-motion="fadeUp(100)"
      aria-labelledby="professional-timeline-heading"
      class="pt-10 sm:pt-12"
    >
      <div class="border-y border-x-0 sm:border border-default bg-transparent">
        <div class="px-4 py-3 sm:px-8 border-b border-default bg-muted/40 flex items-center justify-between gap-3">
          <div class="flex items-center gap-2 min-w-0">
            <span
              aria-hidden="true"
              class="inline-block size-1.5 bg-primary shrink-0"
            />
            <p class="font-mono text-xs uppercase tracking-widest text-primary font-semibold truncate">
              03 // Work History
            </p>
          </div>
          <span class="font-mono text-[10.5px] uppercase tracking-wider text-muted shrink-0">
            {{ String(grouped.professional.length).padStart(2, '0') }} {{ grouped.professional.length === 1 ? 'Role' : 'Roles' }}
          </span>
        </div>

        <div class="px-4 py-6 sm:px-8 sm:py-8">
          <h2
            id="professional-timeline-heading"
            class="font-display text-2xl sm:text-3xl font-bold text-highlighted mb-6"
          >
            Professional Experience
          </h2>

          <ol class="ml-1.5">
            <ExperienceTimelineItem
              v-for="entry in grouped.professional"
              :key="entry.path"
              :entry="entry"
            />
          </ol>
        </div>
      </div>
    </section>

    <!-- Leadership & Open-Source Involvement -->
    <section
      v-if="grouped.leadership.length > 0"
      v-motion="fadeUp(140)"
      aria-labelledby="leadership-timeline-heading"
      class="pt-10 sm:pt-12"
    >
      <div class="border-y border-x-0 sm:border border-default bg-transparent">
        <div class="px-4 py-3 sm:px-8 border-b border-default bg-muted/40 flex items-center justify-between gap-3">
          <div class="flex items-center gap-2 min-w-0">
            <span
              aria-hidden="true"
              class="inline-block size-1.5 bg-primary shrink-0"
            />
            <p class="font-mono text-xs uppercase tracking-widest text-primary font-semibold truncate">
              04 // Community &amp; Initiatives
            </p>
          </div>
          <span class="font-mono text-[10.5px] uppercase tracking-wider text-muted shrink-0">
            {{ String(grouped.leadership.length).padStart(2, '0') }} {{ grouped.leadership.length === 1 ? 'Initiative' : 'Initiatives' }}
          </span>
        </div>

        <div class="px-4 py-6 sm:px-8 sm:py-8">
          <h2
            id="leadership-timeline-heading"
            class="font-display text-2xl sm:text-3xl font-bold text-highlighted mb-6"
          >
            Leadership &amp; Open-Source Involvement
          </h2>

          <ol class="ml-1.5">
            <ExperienceTimelineItem
              v-for="entry in grouped.leadership"
              :key="entry.path"
              :entry="entry"
            />
          </ol>
        </div>
      </div>
    </section>

    <ExperienceTechnicalEngagements />
    <ExperienceSkills />
    <ExperienceEngineeringApproach />
    <ExperienceCta />
  </UContainer>
</template>
