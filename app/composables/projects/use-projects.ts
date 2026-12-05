import type { Project } from '~/types/project';

export function useProjects() {
  const { data: projects, status, error, refresh } = useAsyncData<Project[]>(
    'published-projects',
    () =>
      queryCollection('projects')
        .where('visibility', '=', 'published')
        .order('publishedAt', 'DESC')
        .all(),
  );

  const featuredProjects = computed<Project[]>(() =>
    (projects.value ?? [])
      .filter(project => project.visibility === 'published' && project.featured)
      .sort((a, b) => (a.featuredOrder ?? 999) - (b.featuredOrder ?? 999)));

  return {
    projects,
    featuredProjects,
    status,
    error,
    refresh,
  };
}
