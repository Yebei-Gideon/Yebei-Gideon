<script setup lang="ts">
import { usePreferredReducedMotion } from '@vueuse/core';

import { useProjects } from '~/composables/projects/use-projects';
import { useProjectFilters } from '~/composables/projects/use-projects-filters';
import { useEditorialMotion } from '~/utils/motion/presets';
import {
  formatProjectCategory,
  formatProjectStatus,
  formatProjectType,
} from '~/utils/projects/project-filters';

const { projects, status: fetchStatus } = useProjects();
const { fadeUp } = useEditorialMotion();

const {
  searchInput,
  category,
  status,
  technology,
  type,
  sort,
  currentPage,
  availableTechnologies,
  paginatedProjects,
  totalCount,
  totalPages,
  activeFilterCount,
  hasActiveFilters,
  resetFilters,
} = useProjectFilters(projects, 6);

const isMobileFiltersOpen = ref(false);
const isDesktopSidebarOpen = ref(true);
const projectsListStartRef = ref<HTMLElement | null>(null);
const preferredMotion = usePreferredReducedMotion();

watch(currentPage, async (newPage, oldPage) => {
  if (newPage === oldPage || !import.meta.client)
    return;

  await nextTick();

  projectsListStartRef.value?.scrollIntoView({
    behavior: preferredMotion.value === 'reduce'
      ? 'auto'
      : 'smooth',
    block: 'start',
  });
});

useSeoMeta({
  title: 'All Projects & Archive | Gideon Yebei',
  description:
    'Search, filter, and explore all software engineering, IoT, embedded systems, cybersecurity, and open-source projects by Gideon Yebei.',
  ogTitle: 'All Projects | Gideon Yebei',
  ogDescription:
    'Complete searchable directory of engineering projects, libraries, and technical case studies.',
  ogType: 'website',
  twitterCard: 'summary_large_image',
});

useHead({
  link: [
    {
      rel: 'canonical',
      href: '/projects/all',
    },
  ],
});
</script>

<template>
  <UContainer class="max-w-7xl px-0 sm:px-6 lg:px-8">
    <section
      aria-labelledby="all-projects-page-heading"
      class="pt-0 sm:pt-6 md:pt-8 lg:pt-12"
    >
      <div class="border-y border-x-0 border-t-0 sm:border border-default bg-transparent">
        <!-- Top Architectural Breadcrumb & Status Bar -->
        <div
          v-motion="fadeUp(0)"
          class="px-4 py-3 sm:px-8 md:px-10 border-b border-default bg-muted/20 flex items-center justify-between gap-4"
        >
          <nav
            aria-label="Breadcrumb"
            class="flex flex-wrap items-center gap-2 font-mono text-[11px] sm:text-xs uppercase tracking-widest text-muted"
          >
            <span class="text-primary font-bold">00 //</span>
            <NuxtLink
              to="/"
              class="hover:text-primary transition-colors no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Home
            </NuxtLink>
            <span aria-hidden="true">/</span>
            <NuxtLink
              to="/projects"
              class="hover:text-primary transition-colors no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Projects
            </NuxtLink>
            <span aria-hidden="true">/</span>
            <span
              aria-current="page"
              class="text-highlighted font-semibold"
            >
              All Projects
            </span>
          </nav>

          <div class="flex items-center gap-3 shrink-0">
            <span class="font-mono text-[10px] uppercase tracking-wider text-muted hidden sm:inline">
              <strong class="text-highlighted">{{ String(totalCount).padStart(2, '0') }}</strong> Indexed
            </span>
            <span
              aria-hidden="true"
              class="size-2 bg-primary shrink-0"
            />
          </div>
        </div>

        <!-- Directory Header -->
        <div
          v-motion="fadeUp(40)"
          class="px-4 py-7 sm:px-8 sm:py-9 md:px-10 border-b border-default flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div class="space-y-2.5 max-w-2xl">
            <p class="font-mono text-[11px] sm:text-xs uppercase tracking-widest text-primary">
              Complete Project Archive
            </p>
            <h1
              id="all-projects-page-heading"
              class="text-2xl sm:text-4xl font-bold tracking-tight text-highlighted leading-tight"
            >
              Explore all projects.
            </h1>
            <p class="text-sm sm:text-base text-muted leading-relaxed">
              Filter by engineering domain, development status, technology stack, or project type across all published case studies.
            </p>
          </div>

          <NuxtLink
            to="/projects"
            class="group/back inline-flex items-center justify-center gap-2.5 self-start md:self-auto min-h-10 px-4 border border-default bg-default/40 text-highlighted hover:border-primary hover:text-primary hover:bg-primary/5 font-mono text-xs uppercase tracking-wider transition-colors no-underline shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <UIcon
              name="i-lucide-arrow-left"
              class="size-3.5 text-primary shrink-0 transition-transform duration-200 group-hover/back:-translate-x-0.5"
              aria-hidden="true"
            />
            <span>Featured overview</span>
          </NuxtLink>
        </div>

        <!-- Sticky Unified Control Bar -->
        <div class="sticky top-16 z-30 border-b border-default bg-default/90 backdrop-blur-md">
          <div class="grid grid-cols-1 lg:grid-cols-12 lg:divide-x lg:divide-default">
            <!-- Left Header Cell (Desktop Collapsible Sidebar Header) -->
            <div
              v-if="isDesktopSidebarOpen"
              class="hidden lg:flex lg:col-span-4 xl:col-span-3 px-5 py-3.5 items-center justify-between gap-2 bg-muted/15"
            >
              <div class="flex items-center gap-2 min-w-0">
                <span
                  aria-hidden="true"
                  class="size-1.5 bg-primary shrink-0"
                />
                <span class="font-mono text-xs uppercase tracking-wider font-semibold text-highlighted truncate">
                  Filter &amp; Search
                </span>
                <span
                  v-if="activeFilterCount > 0"
                  class="inline-flex items-center px-1.5 py-0.5 border border-primary/40 bg-primary/10 font-mono text-[10px] font-semibold text-primary shrink-0"
                >
                  {{ String(activeFilterCount).padStart(2, '0') }}
                </span>
              </div>

              <div class="flex items-center gap-1 shrink-0">
                <UButton
                  v-if="hasActiveFilters"
                  type="button"
                  color="neutral"
                  variant="ghost"
                  size="xs"
                  icon="i-lucide-rotate-ccw"
                  class="rounded-none font-mono text-[11px] uppercase tracking-wider"
                  @click="resetFilters"
                >
                  Reset
                </UButton>

                <UButton
                  type="button"
                  color="neutral"
                  variant="ghost"
                  size="xs"
                  icon="i-lucide-panel-left-close"
                  aria-label="Collapse filter sidebar"
                  title="Collapse filter sidebar"
                  class="rounded-none"
                  @click="isDesktopSidebarOpen = false"
                />
              </div>
            </div>

            <!-- Right Header Cell: Mobile Drawer Trigger, Result Count & Sort -->
            <div
              class="px-4 py-3 sm:px-6 sm:py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3"
              :class="isDesktopSidebarOpen ? 'lg:col-span-8 xl:col-span-9' : 'lg:col-span-12'"
            >
              <div class="flex items-center justify-between sm:justify-start gap-3">
                <!-- Desktop Expand Sidebar Button (Shown when collapsed) -->
                <UButton
                  v-if="!isDesktopSidebarOpen"
                  type="button"
                  color="neutral"
                  variant="outline"
                  size="md"
                  icon="i-lucide-panel-left-open"
                  class="hidden lg:inline-flex rounded-none font-mono text-xs uppercase tracking-wider min-h-10"
                  @click="isDesktopSidebarOpen = true"
                >
                  <span>Filter &amp; Search</span>
                  <span
                    v-if="activeFilterCount > 0"
                    class="ml-1.5 inline-flex items-center px-1.5 py-0.5 border border-primary/40 bg-primary/10 font-mono text-[10px] font-semibold text-primary"
                  >
                    {{ String(activeFilterCount).padStart(2, '0') }}
                  </span>
                </UButton>

                <!-- Mobile Filter Drawer Trigger -->
                <USlideover
                  v-model:open="isMobileFiltersOpen"
                  side="left"
                  title="Filter & Search"
                  description="Filter by keyword, domain, status, technology, or type."
                  :ui="{
                    content: 'w-full max-w-xs sm:max-w-sm rounded-none border-r border-default bg-default divide-y divide-default',
                    header: 'px-4 py-4 sm:px-5',
                    title: 'font-mono text-xs uppercase tracking-wider font-semibold text-highlighted',
                    description: 'font-mono text-[11px] text-muted mt-1',
                    body: 'p-0 overflow-y-auto',
                    footer: 'px-4 py-3 sm:px-5 bg-default',
                  }"
                >
                  <UButton
                    type="button"
                    color="neutral"
                    variant="outline"
                    size="sm"
                    icon="i-lucide-sliders-horizontal"
                    class="lg:hidden rounded-none font-mono text-xs uppercase tracking-wider min-h-9"
                  >
                    <span>Filters</span>
                    <span
                      v-if="activeFilterCount > 0"
                      class="ml-1.5 inline-flex items-center px-1.5 py-0.5 border border-primary/40 bg-primary/10 font-mono text-[10px] font-semibold text-primary"
                    >
                      {{ String(activeFilterCount).padStart(2, '0') }}
                    </span>
                  </UButton>

                  <template #body>
                    <ProjectsFilters
                      v-model:search="searchInput"
                      v-model:category="category"
                      v-model:status="status"
                      v-model:technology="technology"
                      v-model:type="type"
                      :available-technologies="availableTechnologies"
                      :active-filter-count="activeFilterCount"
                      :has-active-filters="hasActiveFilters"
                      @reset="resetFilters"
                    />
                  </template>

                  <template #footer>
                    <div class="flex items-center justify-between gap-2 w-full">
                      <UButton
                        v-if="hasActiveFilters"
                        type="button"
                        color="neutral"
                        variant="ghost"
                        size="sm"
                        icon="i-lucide-rotate-ccw"
                        class="rounded-none font-mono text-xs uppercase tracking-wider"
                        @click="resetFilters"
                      >
                        Reset
                      </UButton>
                      <UButton
                        type="button"
                        color="primary"
                        variant="solid"
                        size="sm"
                        class="ml-auto rounded-none font-mono text-xs uppercase tracking-wider min-h-9"
                        @click="isMobileFiltersOpen = false"
                      >
                        Show {{ totalCount }} {{ totalCount === 1 ? 'project' : 'projects' }}
                      </UButton>
                    </div>
                  </template>
                </USlideover>

                <p
                  aria-live="polite"
                  class="font-mono text-xs text-muted"
                >
                  Showing <strong class="text-highlighted">{{ totalCount }}</strong>
                  {{ totalCount === 1 ? 'project' : 'projects' }}
                </p>
              </div>

              <ProjectsSort
                v-model="sort"
                class="w-full sm:w-auto justify-between sm:justify-end"
              />
            </div>
          </div>
        </div>

        <!-- Sticky Sidebar + Main Catalogue Grid -->
        <div class="grid grid-cols-1 lg:grid-cols-12 lg:divide-x lg:divide-default">
          <!-- Desktop Sticky Collapsible Filter Sidebar -->
          <div
            v-if="isDesktopSidebarOpen"
            class="hidden lg:block lg:col-span-4 xl:col-span-3 bg-muted/10"
          >
            <div class="sticky top-[7.75rem] max-h-[calc(100vh-8.25rem)] overflow-y-auto">
              <ProjectsFilters
                v-model:search="searchInput"
                v-model:category="category"
                v-model:status="status"
                v-model:technology="technology"
                v-model:type="type"
                :available-technologies="availableTechnologies"
                :active-filter-count="activeFilterCount"
                :has-active-filters="hasActiveFilters"
                @reset="resetFilters"
              />
            </div>
          </div>

          <!-- Main Results Area -->
          <div
            ref="projectsListStartRef"
            class="flex flex-col justify-between scroll-mt-36 sm:scroll-mt-32"
            :class="isDesktopSidebarOpen ? 'lg:col-span-8 xl:col-span-9' : 'lg:col-span-12'"
          >
            <div>
              <!-- Active Filter Removable Tags -->
              <div
                v-if="hasActiveFilters"
                class="px-4 py-3 sm:px-6 border-b border-default bg-muted/15 flex flex-wrap items-center gap-2"
              >
                <span class="font-mono text-[10px] uppercase tracking-widest text-muted mr-1">
                  Active:
                </span>

                <span
                  v-if="searchInput.trim().length > 0"
                  class="inline-flex items-center gap-1.5 px-2 py-0.5 border border-primary/40 bg-primary/10 font-mono text-[11px] text-primary"
                >
                  <span>"{{ searchInput.trim() }}"</span>
                  <button
                    type="button"
                    aria-label="Remove search filter"
                    class="hover:text-highlighted cursor-pointer"
                    @click="searchInput = ''"
                  >
                    <UIcon
                      name="i-lucide-x"
                      class="size-3"
                    />
                  </button>
                </span>

                <span
                  v-if="category !== 'all'"
                  class="inline-flex items-center gap-1.5 px-2 py-0.5 border border-primary/40 bg-primary/10 font-mono text-[11px] text-primary"
                >
                  <span>{{ formatProjectCategory(category) }}</span>
                  <button
                    type="button"
                    aria-label="Remove domain filter"
                    class="hover:text-highlighted cursor-pointer"
                    @click="category = 'all'"
                  >
                    <UIcon
                      name="i-lucide-x"
                      class="size-3"
                    />
                  </button>
                </span>

                <span
                  v-if="status !== 'all'"
                  class="inline-flex items-center gap-1.5 px-2 py-0.5 border border-primary/40 bg-primary/10 font-mono text-[11px] text-primary"
                >
                  <span>{{ formatProjectStatus(status) }}</span>
                  <button
                    type="button"
                    aria-label="Remove status filter"
                    class="hover:text-highlighted cursor-pointer"
                    @click="status = 'all'"
                  >
                    <UIcon
                      name="i-lucide-x"
                      class="size-3"
                    />
                  </button>
                </span>

                <span
                  v-if="technology !== 'all'"
                  class="inline-flex items-center gap-1.5 px-2 py-0.5 border border-primary/40 bg-primary/10 font-mono text-[11px] text-primary"
                >
                  <span>{{ technology }}</span>
                  <button
                    type="button"
                    aria-label="Remove technology filter"
                    class="hover:text-highlighted cursor-pointer"
                    @click="technology = 'all'"
                  >
                    <UIcon
                      name="i-lucide-x"
                      class="size-3"
                    />
                  </button>
                </span>

                <span
                  v-if="type !== 'all'"
                  class="inline-flex items-center gap-1.5 px-2 py-0.5 border border-primary/40 bg-primary/10 font-mono text-[11px] text-primary"
                >
                  <span>{{ formatProjectType(type) }}</span>
                  <button
                    type="button"
                    aria-label="Remove type filter"
                    class="hover:text-highlighted cursor-pointer"
                    @click="type = 'all'"
                  >
                    <UIcon
                      name="i-lucide-x"
                      class="size-3"
                    />
                  </button>
                </span>

                <UButton
                  type="button"
                  color="neutral"
                  variant="ghost"
                  size="xs"
                  icon="i-lucide-rotate-ccw"
                  class="rounded-none font-mono text-[11px] uppercase tracking-wider"
                  @click="resetFilters"
                >
                  Clear all ({{ activeFilterCount }})
                </UButton>
              </div>

              <!-- Filtered Project Grid -->
              <ProjectsGrid
                :projects="paginatedProjects"
                :loading="fetchStatus === 'pending'"
                @reset="resetFilters"
              />
            </div>

            <!-- Pagination -->
            <ProjectsPagination
              v-model="currentPage"
              :total-pages="totalPages"
            />
          </div>
        </div>
      </div>
    </section>

    <ProjectsCta index="01" />
  </UContainer>
</template>
