import type { BlogSortOption } from '~/utils/blog/article-filters';

export function useBlogFilters() {
  const route = useRoute();
  const router = useRouter();

  const selectedType = ref<string>(String(route.query.type ?? 'all'));
  const selectedCategory = ref<string>(String(route.query.category ?? 'all'));
  const selectedTag = ref<string>(String(route.query.tag ?? 'all'));
  const selectedDifficulty = ref<string>(String(route.query.difficulty ?? 'all'));
  const sortBy = ref<BlogSortOption>((route.query.sort as BlogSortOption) || 'newest');
  const searchQuery = ref<string>(String(route.query.q ?? ''));
  const currentPage = ref<number>(Math.max(1, Number(route.query.page ?? 1) || 1));

  watch(
    [
      selectedType,
      selectedCategory,
      selectedTag,
      selectedDifficulty,
      sortBy,
      searchQuery,
      currentPage,
    ],
    () => {
      const query: Record<string, string> = {};
      if (selectedType.value !== 'all')
        query.type = selectedType.value;
      if (selectedCategory.value !== 'all')
        query.category = selectedCategory.value;
      if (selectedTag.value !== 'all')
        query.tag = selectedTag.value;
      if (selectedDifficulty.value !== 'all')
        query.difficulty = selectedDifficulty.value;
      if (sortBy.value !== 'newest')
        query.sort = sortBy.value;
      if (searchQuery.value.trim())
        query.q = searchQuery.value.trim();
      if (currentPage.value > 1)
        query.page = String(currentPage.value);

      router.replace({ query });
    },
  );

  watch([
    selectedType,
    selectedCategory,
    selectedTag,
    selectedDifficulty,
    sortBy,
    searchQuery,
  ], () => {
    currentPage.value = 1;
  });

  const hasActiveFilters = computed(() =>
    selectedType.value !== 'all'
    || selectedCategory.value !== 'all'
    || selectedTag.value !== 'all'
    || selectedDifficulty.value !== 'all'
    || searchQuery.value.trim().length > 0);

  function resetFilters() {
    selectedType.value = 'all';
    selectedCategory.value = 'all';
    selectedTag.value = 'all';
    selectedDifficulty.value = 'all';
    sortBy.value = 'newest';
    searchQuery.value = '';
    currentPage.value = 1;
  }

  return {
    selectedType,
    selectedCategory,
    selectedTag,
    selectedDifficulty,
    sortBy,
    searchQuery,
    currentPage,
    hasActiveFilters,
    resetFilters,
  };
}
