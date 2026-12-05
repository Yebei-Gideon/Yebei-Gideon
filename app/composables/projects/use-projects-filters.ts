import { refDebounced } from '@vueuse/core';

import {
  DEFAULT_PROJECT_FILTERS,
  extractUniqueTechnologies,
  filterAndSortProjects,
} from '~/utils/projects/project-filters';

import type {
  Project,
  ProjectCategory,
  ProjectFilterState,
  ProjectSortOption,
  ProjectStatus,
  ProjectType,
} from '~/types/project';

const VALID_CATEGORIES = new Set<string>([
  'all',
  'web-development',
  'backend',
  'embedded-systems',
  'iot',
  'cybersecurity',
  'open-source',
  'software-development',
  'other',
]);

const VALID_STATUSES = new Set<string>([
  'all',
  'completed',
  'in-progress',
  'experimental',
  'archived',
]);

const VALID_TYPES = new Set<string>([
  'all',
  'personal',
  'professional',
  'open-source',
  'academic',
  'experimental',
]);

const VALID_SORTS = new Set<string>([
  'featured',
  'newest',
  'oldest',
  'alphabetical',
]);

export function useProjectFilters(
  sourceProjects: Ref<Project[] | null | undefined>,
  pageSize = 6,
) {
  const route = useRoute();
  const router = useRouter();

  const searchInput = ref(
    typeof route.query.q === 'string'
      ? route.query.q
      : DEFAULT_PROJECT_FILTERS.search,
  );
  const debouncedSearch = refDebounced(searchInput, 180);

  const category = ref<ProjectCategory | 'all'>(
    typeof route.query.category === 'string' && VALID_CATEGORIES.has(route.query.category)
      ? (route.query.category as ProjectCategory | 'all')
      : DEFAULT_PROJECT_FILTERS.category,
  );

  const status = ref<ProjectStatus | 'all'>(
    typeof route.query.status === 'string' && VALID_STATUSES.has(route.query.status)
      ? (route.query.status as ProjectStatus | 'all')
      : DEFAULT_PROJECT_FILTERS.status,
  );

  const technology = ref<string | 'all'>(
    typeof route.query.tech === 'string' && route.query.tech.trim()
      ? route.query.tech.trim()
      : DEFAULT_PROJECT_FILTERS.technology,
  );

  const type = ref<ProjectType | 'all'>(
    typeof route.query.type === 'string' && VALID_TYPES.has(route.query.type)
      ? (route.query.type as ProjectType | 'all')
      : DEFAULT_PROJECT_FILTERS.type,
  );

  const sort = ref<ProjectSortOption>(
    typeof route.query.sort === 'string' && VALID_SORTS.has(route.query.sort)
      ? (route.query.sort as ProjectSortOption)
      : DEFAULT_PROJECT_FILTERS.sort,
  );

  const currentPage = ref(
    typeof route.query.page === 'string' && Number.parseInt(route.query.page, 10) > 0
      ? Number.parseInt(route.query.page, 10)
      : 1,
  );

  const filterState = computed<ProjectFilterState>(() => ({
    search: debouncedSearch.value,
    category: category.value,
    status: status.value,
    technology: technology.value,
    type: type.value,
    sort: sort.value,
  }));

  const availableTechnologies = computed(() =>
    extractUniqueTechnologies(sourceProjects.value ?? []));

  const filteredProjects = computed(() =>
    filterAndSortProjects(sourceProjects.value ?? [], filterState.value));

  const totalCount = computed(() => filteredProjects.value.length);
  const totalPages = computed(() =>
    Math.max(1, Math.ceil(totalCount.value / pageSize)));

  const paginatedProjects = computed(() => {
    const safePage = Math.min(currentPage.value, totalPages.value);
    const start = (safePage - 1) * pageSize;
    return filteredProjects.value.slice(start, start + pageSize);
  });

  const activeFilterCount = computed(() => {
    let count = 0;
    if (searchInput.value.trim())
      count++;
    if (category.value !== 'all')
      count++;
    if (status.value !== 'all')
      count++;
    if (technology.value !== 'all')
      count++;
    if (type.value !== 'all')
      count++;
    return count;
  });

  const hasActiveFilters = computed(() => activeFilterCount.value > 0);

  // Reset pagination to page 1 when filter criteria change
  watch([
    debouncedSearch,
    category,
    status,
    technology,
    type,
    sort,
  ], () => {
    currentPage.value = 1;
  });

  // Synchronize non-default filter state to URL query parameters
  watch(
    [
      debouncedSearch,
      category,
      status,
      technology,
      type,
      sort,
      currentPage,
    ],
    () => {
      if (!import.meta.client)
        return;

      const nextQuery: Record<string, string> = {};
      if (debouncedSearch.value.trim())
        nextQuery.q = debouncedSearch.value.trim();
      if (category.value !== 'all')
        nextQuery.category = category.value;
      if (status.value !== 'all')
        nextQuery.status = status.value;
      if (technology.value !== 'all')
        nextQuery.tech = technology.value;
      if (type.value !== 'all')
        nextQuery.type = type.value;
      if (sort.value !== 'featured')
        nextQuery.sort = sort.value;
      if (currentPage.value > 1)
        nextQuery.page = String(currentPage.value);

      router.replace({ query: nextQuery });
    },
  );

  function resetFilters() {
    searchInput.value = DEFAULT_PROJECT_FILTERS.search;
    category.value = DEFAULT_PROJECT_FILTERS.category;
    status.value = DEFAULT_PROJECT_FILTERS.status;
    technology.value = DEFAULT_PROJECT_FILTERS.technology;
    type.value = DEFAULT_PROJECT_FILTERS.type;
    sort.value = DEFAULT_PROJECT_FILTERS.sort;
    currentPage.value = 1;
  }

  return {
    searchInput,
    debouncedSearch,
    category,
    status,
    technology,
    type,
    sort,
    currentPage,
    pageSize,
    availableTechnologies,
    filteredProjects,
    paginatedProjects,
    totalCount,
    totalPages,
    activeFilterCount,
    hasActiveFilters,
    resetFilters,
  };
}
