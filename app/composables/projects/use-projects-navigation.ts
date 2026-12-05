import { sortProjects } from '~/utils/projects/project-filters';

import type { Project } from '~/types/project';

export function useProjectNavigation(
  currentSlug: Ref<string>,
  allProjects: Ref<Project[] | null | undefined>,
) {
  const orderedPublished = computed<Project[]>(() => {
    const published = (allProjects.value ?? []).filter(
      item => item.visibility === 'published',
    );
    return sortProjects(published, 'featured');
  });

  const currentIndex = computed(() =>
    orderedPublished.value.findIndex(item => item.slug === currentSlug.value));

  const previousProject = computed<Project | null>(() => {
    if (currentIndex.value <= 0)
      return null;
    return orderedPublished.value[currentIndex.value - 1] ?? null;
  });

  const nextProject = computed<Project | null>(() => {
    if (currentIndex.value < 0 || currentIndex.value >= orderedPublished.value.length - 1)
      return null;
    return orderedPublished.value[currentIndex.value + 1] ?? null;
  });

  return {
    orderedPublished,
    previousProject,
    nextProject,
  };
}
