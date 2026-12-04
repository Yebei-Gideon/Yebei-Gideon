<script setup lang="ts">
import { usePreferredReducedMotion } from '@vueuse/core';

import { useProjects } from '~/composables/projects/use-projects';
import {
  formatProjectCategory,
  formatProjectType,
} from '~/utils/projects/project-filters';

defineOptions({
  name: 'HomeFeaturedProjects',
});

const { featuredProjects } = useProjects();

function getTechCellClass(idx: number, total: number): string {
  const classes: string[] = [];

  if (total >= 2) {
    if (idx % 2 === 1)
      classes.push('max-sm:border-l max-sm:border-default');
    if (idx >= 2)
      classes.push('max-sm:border-t max-sm:border-default');
    if (total % 2 === 1 && idx === total - 1)
      classes.push('max-sm:col-span-2');
  }

  if (total === 2) {
    if (idx === 1)
      classes.push('sm:border-l sm:border-default');
  } else if (total >= 3) {
    if (idx % 3 !== 0)
      classes.push('sm:border-l sm:border-default');
    if (idx >= 3)
      classes.push('sm:border-t sm:border-default');

    const rem3 = total % 3;
    if (rem3 === 1 && idx === total - 1)
      classes.push('sm:col-span-3');
    else if (rem3 === 2 && idx === total - 1)
      classes.push('sm:col-span-2');
  }

  return classes.join(' ');
}

function getLinkIcon(type: string): string {
  switch (type) {
    case 'github':
      return 'i-simple-icons-github';
    case 'live':
    case 'demo':
      return 'i-lucide-arrow-up-right';
    case 'documentation':
      return 'i-lucide-book-open';
    case 'article':
      return 'i-lucide-file-text';
    default:
      return 'i-lucide-arrow-up-right';
  }
}

const preferredMotion = usePreferredReducedMotion();
const reduceMotion = computed(() => preferredMotion.value === 'reduce');

function reveal(delayMs: number) {
  if (reduceMotion.value) {
    return {
      initial: { opacity: 1, y: 0 },
      visibleOnce: { opacity: 1, y: 0 },
    };
  }

  return {
    initial: { opacity: 0, y: 12 },
    visibleOnce: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 280,
        damping: 28,
        mass: 0.9,
        delay: delayMs,
      },
    },
  };
}
</script>

<template>
  <section
    v-if="featuredProjects.length > 0"
    aria-labelledby="projects-heading"
    class="pt-8 sm:pt-10 md:pt-12 lg:pt-16"
  >
    <div class="border-y border-x-0 sm:border border-default bg-transparent">
      <!-- Section Header -->
      <div
        v-motion="reveal(0)"
        class="px-4 py-5 sm:px-8 sm:py-7 md:px-10 border-b border-default flex flex-col lg:flex-row lg:items-end justify-between gap-6 text-left"
      >
        <div class="max-w-2xl space-y-1.5">
          <p class="font-mono text-[11px] sm:text-xs uppercase tracking-wider text-primary font-medium">
            04 // Selected Work
          </p>
          <h2
            id="projects-heading"
            class="font-display text-2xl sm:text-3xl font-bold tracking-tight text-highlighted leading-tight"
          >
            Featured software and embedded engineering projects.
          </h2>
          <p class="text-sm sm:text-base text-muted leading-relaxed">
            Production web applications, backend APIs, and cryptographically signed ESP32 firmware delivery systems.
          </p>
        </div>

        <UButton
          to="/projects"
          color="primary"
          variant="outline"
          size="lg"
          icon="i-lucide-arrow-right"
          trailing
          class="self-start lg:self-auto justify-center rounded-none font-mono text-xs uppercase tracking-wider min-h-11 px-5 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          View All Projects
        </UButton>
      </div>

      <!-- Featured Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 text-left">
        <article
          v-for="(project, idx) in featuredProjects"
          :key="project.slug"
          v-motion="reveal(60 + idx * 55)"
          class="group flex flex-col justify-between"
          :class="[
            idx > 0 ? 'max-md:border-t max-md:border-default' : '',
            idx % 2 === 1 ? 'md:border-l md:border-default' : '',
            idx >= 2 ? 'md:border-t md:border-default' : '',
          ]"
        >
          <div>
            <!-- 16:9 Cover Image -->
            <NuxtLink
              :to="`/projects/${project.slug}`"
              :aria-label="`Read ${project.title} project details`"
              class="relative block aspect-video w-full overflow-hidden border-b border-default focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <NuxtImg
                :src="project.cover.src"
                :alt="project.cover.alt"
                loading="lazy"
                decoding="async"
                class="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <span
                v-if="project.featured"
                class="absolute top-3 left-3 px-2 py-0.5 bg-default/90 border border-default font-mono text-[10px] uppercase tracking-wider text-primary font-semibold"
              >
                Featured
              </span>
            </NuxtLink>

            <!-- Card Body -->
            <div class="px-4 py-6 sm:px-8 sm:pt-6 sm:pb-5 space-y-4">
              <!-- Index + Category · Type + Status Badge -->
              <div class="flex items-center justify-between gap-2 border-b border-default pb-3">
                <div class="flex items-center gap-2 font-mono text-xs min-w-0">
                  <span class="font-semibold text-primary shrink-0">
                    {{ String(idx + 1).padStart(2, '0') }} //
                  </span>
                  <span class="text-muted truncate">
                    {{ formatProjectCategory(project.category) }} · {{ formatProjectType(project.type) }}
                  </span>
                </div>

                <ProjectsSharedStatusBadge :status="project.status" />
              </div>

              <!-- Title & Description -->
              <div class="space-y-2">
                <h3 class="font-display text-lg sm:text-xl font-bold text-highlighted group-hover:text-primary transition-colors">
                  <NuxtLink
                    :to="`/projects/${project.slug}`"
                    class="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    {{ project.title }}
                  </NuxtLink>
                </h3>

                <p class="text-sm text-muted leading-relaxed line-clamp-3">
                  {{ project.description }}
                </p>
              </div>
            </div>
          </div>

          <!-- Card Footer -->
          <div class="px-4 pb-6 sm:px-8 sm:pb-7 space-y-4">
            <div
              v-if="project.technologies.length > 0"
              class="border border-default bg-transparent"
            >
              <div class="px-3 py-1.5 border-b border-default flex items-center justify-between gap-2">
                <span class="font-mono text-[10px] uppercase tracking-wider font-semibold text-muted">
                  Stack
                </span>
                <span class="font-mono text-[10px] text-muted">
                  {{ String(Math.min(project.technologies.length, 6)).padStart(2, '0') }}
                </span>
              </div>

              <ul
                :aria-label="`Technologies used in ${project.title}`"
                class="grid"
                :class="Math.min(project.technologies.length, 6) === 1
                  ? 'grid-cols-1'
                  : Math.min(project.technologies.length, 6) === 2
                    ? 'grid-cols-2'
                    : 'grid-cols-2 sm:grid-cols-3'"
              >
                <li
                  v-for="(tech, tIdx) in project.technologies.slice(0, 6)"
                  :key="tech.name"
                  class="px-3 py-1.5 font-mono text-[11px] flex items-center gap-1.5 truncate"
                  :class="[
                    tech.primary ? 'text-primary font-medium' : 'text-highlighted',
                    getTechCellClass(tIdx, Math.min(project.technologies.length, 6)),
                  ]"
                >
                  <span class="truncate">{{ tech.name }}</span>
                </li>
              </ul>
            </div>

            <div class="border-t border-default pt-3.5">
              <ul
                :aria-label="`Links for ${project.title}`"
                class="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2"
              >
                <li class="min-w-0">
                  <NuxtLink
                    :to="`/projects/${project.slug}`"
                    class="inline-flex items-center gap-1.5 py-0.5 font-mono text-[11px] uppercase tracking-wider font-medium text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <span>View Project Details</span>
                    <UIcon
                      name="i-lucide-arrow-right"
                      class="size-3 shrink-0"
                      aria-hidden="true"
                    />
                  </NuxtLink>
                </li>

                <li
                  v-for="link in project.links"
                  :key="`${link.type}-${link.url}`"
                  class="min-w-0"
                >
                  <NuxtLink
                    v-if="link"
                    :to="link.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-1.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-muted hover:text-highlighted transition-colors max-w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <UIcon
                      :name="getLinkIcon(link.type)"
                      class="size-3 text-primary shrink-0"
                      aria-hidden="true"
                    />
                    <span class="truncate">{{ link.label }}</span>
                    <span class="sr-only">(opens in a new tab)</span>
                  </NuxtLink>
                </li>
              </ul>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
