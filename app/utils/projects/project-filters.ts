import type {
  Project,
  ProjectCategory,
  ProjectFilterState,
  ProjectSortOption,
  ProjectStatus,
  ProjectType,
} from '~/types/project';

export const DEFAULT_PROJECT_FILTERS: ProjectFilterState = {
  search: '',
  category: 'all',
  status: 'all',
  technology: 'all',
  type: 'all',
  sort: 'featured',
};

export const PROJECT_CATEGORY_LABELS: Record<ProjectCategory, string> = {
  'web-development': 'Web Development',
  'backend': 'Backend',
  'embedded-systems': 'Embedded Systems',
  'iot': 'IoT',
  'cybersecurity': 'Cybersecurity',
  'open-source': 'Open Source',
  'software-development': 'Software Development',
  'other': 'Other',
};

export const PROJECT_STATUS_LABELS: Record<ProjectStatus, string> = {
  'completed': 'Completed',
  'in-progress': 'In Progress',
  'experimental': 'Experimental',
  'archived': 'Archived',
};

export const PROJECT_TYPE_LABELS: Record<ProjectType, string> = {
  'personal': 'Personal',
  'professional': 'Professional',
  'open-source': 'Open Source',
  'academic': 'Academic',
  'experimental': 'Experimental',
};

export const PROJECT_SORT_LABELS: Record<ProjectSortOption, string> = {
  featured: 'Featured',
  newest: 'Newest first',
  oldest: 'Oldest first',
  alphabetical: 'Alphabetical (A–Z)',
};

export function formatProjectCategory(category: ProjectCategory): string {
  return PROJECT_CATEGORY_LABELS[category] ?? category;
}

export function formatProjectStatus(status: ProjectStatus): string {
  return PROJECT_STATUS_LABELS[status] ?? status;
}

export function formatProjectType(type: ProjectType): string {
  return PROJECT_TYPE_LABELS[type] ?? type;
}

export function extractUniqueTechnologies(projects: readonly Project[]): string[] {
  const techSet = new Set<string>();
  for (const project of projects) {
    if (project.visibility !== 'published')
      continue;
    for (const tech of project.technologies ?? []) {
      if (tech.name.trim()) {
        techSet.add(tech.name.trim());
      }
    }
  }
  return Array.from(techSet).sort((a, b) => a.localeCompare(b));
}

export function matchesSearchQuery(project: Project, rawQuery: string): boolean {
  const query = rawQuery.trim().toLowerCase();
  if (!query)
    return true;

  const searchableTokens: string[] = [
    project.title,
    project.description,
    project.slug,
    project.category,
    formatProjectCategory(project.category),
    project.type,
    formatProjectType(project.type),
    project.status,
    formatProjectStatus(project.status),
    project.role,
    project.domain ?? '',
    ...(project.tags ?? []),
    ...(project.technologies ?? []).map(t => t.name),
  ];

  return searchableTokens.some(token =>
    token.toLowerCase().includes(query));
}

export function sortProjects(
  projects: readonly Project[],
  sortBy: ProjectSortOption,
): Project[] {
  const copy = [...projects];

  switch (sortBy) {
    case 'newest':
      return copy.sort((a, b) =>
        (b.publishedAt ?? '').localeCompare(a.publishedAt ?? ''));

    case 'oldest':
      return copy.sort((a, b) =>
        (a.publishedAt ?? '').localeCompare(b.publishedAt ?? ''));

    case 'alphabetical':
      return copy.sort((a, b) =>
        a.title.localeCompare(b.title));

    case 'featured':
    default:
      return copy.sort((a, b) => {
        if (a.featured && !b.featured)
          return -1;
        if (!a.featured && b.featured)
          return 1;
        if (a.featured && b.featured) {
          const orderDiff = (a.featuredOrder ?? 999) - (b.featuredOrder ?? 999);
          if (orderDiff !== 0)
            return orderDiff;
        }
        return (b.publishedAt ?? '').localeCompare(a.publishedAt ?? '');
      });
  }
}

export function filterAndSortProjects(
  projects: readonly Project[],
  filters: ProjectFilterState,
): Project[] {
  const filtered = projects.filter((project) => {
    // Enforce visibility boundary at utility level
    if (project.visibility !== 'published')
      return false;

    if (filters.category !== 'all' && project.category !== filters.category)
      return false;

    if (filters.status !== 'all' && project.status !== filters.status)
      return false;

    if (filters.type !== 'all' && project.type !== filters.type)
      return false;

    if (filters.technology !== 'all') {
      const targetTech = filters.technology.toLowerCase();
      const hasTech = (project.technologies ?? []).some(
        tech => tech.name.toLowerCase() === targetTech,
      );
      if (!hasTech)
        return false;
    }

    if (!matchesSearchQuery(project, filters.search))
      return false;

    return true;
  });

  return sortProjects(filtered, filters.sort);
}

export function selectRelatedProjects(
  currentProject: Project,
  allProjects: readonly Project[],
  limit = 3,
): Project[] {
  const published = allProjects.filter(
    item => item.visibility === 'published' && item.slug !== currentProject.slug,
  );

  if (published.length === 0)
    return [];

  const explicitSlugs = new Set(currentProject.relatedProjects ?? []);
  const explicitMatches = published.filter(item => explicitSlugs.has(item.slug));

  if (explicitMatches.length >= limit) {
    return explicitMatches.slice(0, limit);
  }

  const currentTechNames = new Set(
    (currentProject.technologies ?? []).map(t => t.name.toLowerCase()),
  );
  const currentTags = new Set(
    (currentProject.tags ?? []).map(t => t.toLowerCase()),
  );

  const remaining = published
    .filter(item => !explicitSlugs.has(item.slug))
    .map((candidate) => {
      let score = 0;
      if (candidate.category === currentProject.category)
        score += 4;
      if (candidate.type === currentProject.type)
        score += 1;

      for (const tech of candidate.technologies ?? []) {
        if (currentTechNames.has(tech.name.toLowerCase()))
          score += 2;
      }

      for (const tag of candidate.tags ?? []) {
        if (currentTags.has(tag.toLowerCase()))
          score += 1;
      }

      return { candidate, score };
    })
    .sort((a, b) => b.score - a.score)
    .map(entry => entry.candidate);

  return [
    ...explicitMatches,
    ...remaining,
  ].slice(0, limit);
}
