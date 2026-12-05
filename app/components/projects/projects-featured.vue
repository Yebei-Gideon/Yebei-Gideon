<script setup lang="ts">
import { useEditorialMotion } from '~/utils/motion/presets';

import type { Project } from '~/types/project';

defineOptions({
  name: 'ProjectsFeatured',
});

const props = defineProps<{
  projects: Project[];
}>();

const displayedProjects = computed(() => props.projects.slice(0, 3));
const { fadeUp } = useEditorialMotion();
</script>

<template>
  <section
    v-if="displayedProjects.length > 0"
    aria-labelledby="featured-projects-heading"
    class="pt-8 sm:pt-10 md:pt-12 lg:pt-16"
  >
    <div class="border-y border-x-0 sm:border border-default bg-transparent">
      <!-- Top Architectural Status Bar -->
      <div
        v-motion="fadeUp(0)"
        class="px-4 py-3 sm:px-8 md:px-10 border-b border-default bg-muted/20 flex items-center justify-between gap-4"
      >
        <p class="font-mono text-[11px] sm:text-xs uppercase tracking-widest text-highlighted flex items-center gap-2">
          <span class="text-primary font-bold">01 //</span>
          <span>Featured Systems</span>
        </p>

        <div class="flex items-center gap-3">
          <span class="font-mono text-[10px] uppercase tracking-wider text-muted">
            {{ String(displayedProjects.length).padStart(2, '0') }} Selected
          </span>
          <span
            aria-hidden="true"
            class="size-2 bg-primary shrink-0"
          />
        </div>
      </div>

      <!-- Section Heading Sub-Banner -->
      <div
        v-motion="fadeUp(40)"
        class="px-4 py-6 sm:px-8 sm:py-7 md:px-10 border-b border-default flex flex-col sm:flex-row sm:items-end justify-between gap-3"
      >
        <h2
          id="featured-projects-heading"
          class="text-2xl sm:text-3xl lg:text-[2rem] font-bold tracking-tight text-highlighted leading-tight"
        >
          Selected engineering work.
        </h2>

        <p class="font-mono text-xs text-muted">
          Production platforms &amp; architectural case studies
        </p>
      </div>

      <!-- Featured Project Rows -->
      <div class="divide-y divide-default">
        <article
          v-for="(project, idx) in displayedProjects"
          :key="project.slug"
          v-motion="fadeUp(60 + idx * 55)"
          class="group grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-default transition-colors hover:bg-default/35"
        >
          <!-- Left Column: Framed Editorial Preview -->
          <div class="lg:col-span-5 bg-muted/15 flex flex-col justify-between p-4 sm:p-6 lg:p-7 gap-3">
            <div class="flex items-center justify-between font-mono text-[11px] text-muted">
              <span class="flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  class="size-1.5 bg-primary"
                />
                <span>FIG. {{ String(idx + 1).padStart(2, '0') }}</span>
              </span>
              <span class="uppercase tracking-wider truncate max-w-[14rem]">
                {{ project.slug }}
              </span>
            </div>

            <NuxtLink
              :to="`/projects/${project.slug}`"
              :aria-label="`Read ${project.title} case study`"
              class="block w-full aspect-video overflow-hidden border border-default bg-default/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <NuxtImg
                :src="project.cover.src"
                :alt="project.cover.alt"
                width="960"
                height="540"
                sizes="(max-width: 1024px) 100vw, 42vw"
                format="webp"
                quality="85"
                loading="lazy"
                decoding="async"
                class="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </NuxtLink>
          </div>

          <!-- Right Column: Structured Case-Study Breakdown -->
          <div class="lg:col-span-7 flex flex-col justify-between">
            <!-- Metadata Header Bar -->
            <div class="px-4 py-3 sm:px-8 border-b border-default bg-muted/10 flex flex-wrap items-center justify-between gap-2">
              <div class="flex flex-wrap items-center gap-2.5">
                <span class="font-mono text-xs font-bold text-primary">
                  {{ String(idx + 1).padStart(2, '0') }} //
                </span>
                <ProjectsSharedCategoryBadge :category="project.category" />
              </div>

              <div class="flex items-center gap-2">
                <ProjectsSharedStatusBadge :status="project.status" />
                <ProjectsSharedExternalLinks
                  :links="project.links"
                  :project-title="project.title"
                  compact
                />
              </div>
            </div>

            <!-- Main Description Body -->
            <div class="px-4 py-6 sm:px-8 sm:py-7 space-y-3 flex-1">
              <h3 class="text-xl sm:text-2xl font-bold tracking-tight text-highlighted group-hover:text-primary transition-colors">
                <NuxtLink
                  :to="`/projects/${project.slug}`"
                  class="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  {{ project.title }}
                </NuxtLink>
              </h3>

              <p class="text-sm sm:text-[15px] text-muted leading-relaxed">
                {{ project.description }}
              </p>
            </div>

            <!-- Footer Bar: Stack + Case Study Action -->
            <div class="px-4 py-4 sm:px-8 border-t border-default bg-muted/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <ul
                v-if="project.technologies.length > 0"
                :aria-label="`Technologies used in ${project.title}`"
                class="flex flex-wrap gap-1.5"
              >
                <li
                  v-for="tech in project.technologies"
                  :key="tech.name"
                >
                  <ProjectsSharedTechnologyBadge
                    :name="tech.name"
                    :primary="tech.primary"
                  />
                </li>
              </ul>

              <NuxtLink
                :to="`/projects/${project.slug}`"
                class="inline-flex items-center gap-2 shrink-0 min-h-9 px-3 border border-default bg-default/50 hover:border-primary hover:text-primary font-mono text-xs uppercase tracking-wider text-highlighted transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span>Case study</span>
                <UIcon
                  name="i-lucide-arrow-right"
                  class="size-3.5 text-primary transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </NuxtLink>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
