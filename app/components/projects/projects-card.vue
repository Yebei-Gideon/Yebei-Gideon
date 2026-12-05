<script setup lang="ts">
import { formatProjectType } from '~/utils/projects/project-filters';

import type { Project } from '~/types/project';

defineOptions({
  name: 'ProjectsCard',
});

withDefaults(defineProps<{
  project: Project;
  index?: number;
}>(), {
  index: undefined,
});
</script>

<template>
  <article class="group flex flex-col justify-between bg-transparent transition-colors hover:bg-default/35">
    <div>
      <!-- Top Architectural Metadata Bar -->
      <div class="px-4 py-2.5 sm:px-6 border-b border-default bg-muted/15 flex items-center justify-between gap-2">
        <div class="flex items-center gap-2 min-w-0">
          <span
            v-if="index !== undefined"
            class="font-mono text-[11px] font-bold text-primary shrink-0"
          >
            {{ String(index + 1).padStart(2, '0') }} //
          </span>
          <ProjectsSharedCategoryBadge :category="project.category" />
        </div>

        <ProjectsSharedStatusBadge :status="project.status" />
      </div>

      <!-- Framed Cover Preview -->
      <div class="relative aspect-video overflow-hidden border-b border-default bg-muted/20 p-3 sm:p-4">
        <NuxtLink
          :to="`/projects/${project.slug}`"
          :aria-label="`Open ${project.title} case study`"
          class="block h-full w-full overflow-hidden border border-default bg-default/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <NuxtImg
            :src="project.cover.src"
            :alt="project.cover.alt"
            width="640"
            height="360"
            sizes="(max-width: 768px) 100vw, 33vw"
            format="webp"
            quality="85"
            loading="lazy"
            decoding="async"
            class="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </NuxtLink>

        <span
          v-if="project.featured"
          class="absolute top-5 left-5 sm:top-6 sm:left-6 inline-flex items-center gap-1.5 px-2 py-0.5 bg-default/95 backdrop-blur-sm border border-primary/40 font-mono text-[10px] uppercase tracking-wider text-primary"
        >
          <span
            aria-hidden="true"
            class="size-1.5 bg-primary shrink-0"
          />
          <span>Featured</span>
        </span>
      </div>

      <!-- Card Body -->
      <div class="px-4 py-5 sm:px-6 sm:py-6 space-y-2.5">
        <p class="font-mono text-[11px] uppercase tracking-wider text-muted flex items-center gap-1.5">
          <span
            aria-hidden="true"
            class="size-1 bg-primary shrink-0"
          />
          <span>{{ formatProjectType(project.type) }}</span>
        </p>

        <h3 class="text-lg sm:text-xl font-bold tracking-tight text-highlighted group-hover:text-primary transition-colors">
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

    <!-- Card Footer -->
    <div class="mt-auto">
      <ul
        v-if="project.technologies.length > 0"
        :aria-label="`Technologies used in ${project.title}`"
        class="px-4 py-3.5 sm:px-6 border-t border-default flex flex-wrap gap-1.5"
      >
        <li
          v-for="tech in project.technologies.slice(0, 5)"
          :key="tech.name"
        >
          <ProjectsSharedTechnologyBadge
            :name="tech.name"
            :primary="tech.primary"
          />
        </li>
      </ul>

      <div class="px-4 py-3 sm:px-6 border-t border-default bg-muted/10 flex items-center justify-between gap-2">
        <NuxtLink
          :to="`/projects/${project.slug}`"
          class="group/btn inline-flex items-center gap-2 min-h-8 px-3 border border-default bg-default/50 hover:border-primary hover:text-primary font-mono text-xs uppercase tracking-wider text-highlighted transition-colors no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <span>View project</span>
          <UIcon
            name="i-lucide-arrow-right"
            class="size-3.5 text-primary transition-transform duration-200 group-hover/btn:translate-x-0.5"
            aria-hidden="true"
          />
        </NuxtLink>

        <ProjectsSharedExternalLinks
          :links="project.links"
          :project-title="project.title"
          compact
        />
      </div>
    </div>
  </article>
</template>
