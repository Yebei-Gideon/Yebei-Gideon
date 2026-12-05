<script setup lang="ts">
import { formatProjectType } from '~/utils/projects/project-filters';

import type { Project, ProjectLinkType } from '~/types/project';

defineOptions({
  name: 'ProjectsCard',
});

const props = withDefaults(defineProps<{
  project: Project;
  index?: number;
}>(), {
  index: undefined,
});

const displayedTechnologies = computed(() =>
  (props.project.technologies ?? []).slice(0, 6));

function resolveLinkIcon(type: ProjectLinkType): string {
  switch (type) {
    case 'github':
      return 'i-simple-icons-github';
    case 'live':
    case 'demo':
      return 'i-lucide-globe';
    case 'documentation':
      return 'i-lucide-book-open';
    case 'article':
      return 'i-lucide-file-text';
    default:
      return 'i-lucide-link-2';
  }
}
</script>

<template>
  <article class="group flex flex-col justify-between bg-transparent transition-colors hover:bg-default/35">
    <div>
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

      <div class="relative aspect-video w-full overflow-hidden border-b border-default bg-muted/20">
        <NuxtLink
          :to="`/projects/${project.slug}`"
          :aria-label="`Open ${project.title} case study`"
          class="block h-full w-full focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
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
            class="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </NuxtLink>

        <span
          v-if="project.featured"
          class="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2 py-0.5 bg-default/95 backdrop-blur-sm border border-primary/40 font-mono text-[10px] uppercase tracking-wider text-primary pointer-events-none"
        >
          <span
            aria-hidden="true"
            class="size-1.5 bg-primary shrink-0"
          />
          <span>Featured</span>
        </span>
      </div>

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
            class="no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {{ project.title }}
          </NuxtLink>
        </h3>

        <p class="text-sm text-muted leading-relaxed line-clamp-3">
          {{ project.description }}
        </p>
      </div>
    </div>

    <div class="mt-auto">
      <ul
        v-if="displayedTechnologies.length > 0"
        :aria-label="`Technologies used in ${project.title}`"
        class="border-t border-default grid bg-transparent"
        :class="displayedTechnologies.length === 1 ? 'grid-cols-1' : 'grid-cols-2'"
      >
        <li
          v-for="(tech, techIdx) in displayedTechnologies"
          :key="tech.name"
          class="px-4 py-2.5 sm:px-5 flex items-center justify-between gap-2 font-mono text-[11px] border-default"
          :class="[
            tech.primary ? 'bg-primary/5 text-highlighted font-medium' : 'text-muted',
            displayedTechnologies.length > 1 && techIdx % 2 === 1 ? 'border-l' : '',
            displayedTechnologies.length > 1 && techIdx >= 2 ? 'border-t' : '',
            displayedTechnologies.length > 1
              && techIdx === displayedTechnologies.length - 1
              && displayedTechnologies.length % 2 === 1
              ? 'col-span-2'
              : '',
          ]"
        >
          <span class="flex items-center gap-1.5 min-w-0">
            <span
              aria-hidden="true"
              class="size-1.5 shrink-0"
              :class="tech.primary ? 'bg-primary' : 'bg-muted/60'"
            />
            <span class="truncate">{{ tech.name }}</span>
          </span>

          <span
            v-if="tech.primary"
            class="text-[9px] uppercase tracking-wider text-primary shrink-0"
          >
            CORE
          </span>
        </li>
      </ul>

      <div class="border-t border-default bg-muted/10 flex items-stretch justify-between divide-x divide-default">
        <NuxtLink
          :to="`/projects/${project.slug}`"
          class="group/btn flex-1 px-4 py-3 sm:px-6 flex items-center justify-between gap-2 hover:bg-default/40 font-mono text-xs uppercase tracking-wider text-highlighted hover:text-primary transition-colors no-underline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
        >
          <span>View project</span>
          <UIcon
            name="i-lucide-arrow-right"
            class="size-3.5 text-primary transition-transform duration-200 group-hover/btn:translate-x-0.5"
            aria-hidden="true"
          />
        </NuxtLink>

        <div
          v-if="project.links.length > 0"
          class="flex items-stretch divide-x divide-default"
        >
          <UTooltip
            v-for="link in project.links"
            :key="link.url"
            :text="link.label"
          >
            <NuxtLink
              :to="link.url"
              target="_blank"
              rel="noopener noreferrer"
              :aria-label="`${link.label} for ${project.title} (opens in a new tab)`"
              class="inline-flex items-center justify-center w-11 text-muted hover:text-primary hover:bg-primary/10 transition-colors no-underline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
              @click.stop
            >
              <UIcon
                :name="resolveLinkIcon(link.type)"
                class="size-3.5 shrink-0"
                aria-hidden="true"
              />
              <span class="sr-only">{{ link.label }} (opens in a new tab)</span>
            </NuxtLink>
          </UTooltip>
        </div>
      </div>
    </div>
  </article>
</template>
