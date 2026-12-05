import type { ProjectsCollectionItem } from '@nuxt/content';

export type Project = ProjectsCollectionItem;

export type ProjectStatus
  = | 'completed'
    | 'in-progress'
    | 'experimental'
    | 'archived';

export type ProjectVisibility
  = | 'published'
    | 'draft'
    | 'archived';

export type ProjectCategory
  = | 'web-development'
    | 'backend'
    | 'embedded-systems'
    | 'iot'
    | 'cybersecurity'
    | 'open-source'
    | 'software-development'
    | 'other';

export type ProjectType
  = | 'personal'
    | 'professional'
    | 'open-source'
    | 'academic'
    | 'experimental';

export type ProjectFeatureStatus
  = | 'implemented'
    | 'partial'
    | 'planned';

export type ProjectTechnologyCategory
  = | 'language'
    | 'frontend'
    | 'backend'
    | 'database'
    | 'embedded'
    | 'infrastructure'
    | 'security'
    | 'tooling'
    | 'other';

export type ProjectLinkType
  = | 'live'
    | 'github'
    | 'documentation'
    | 'demo'
    | 'article'
    | 'other';

export type ProjectSortOption
  = | 'featured'
    | 'newest'
    | 'oldest'
    | 'alphabetical';

export interface ProjectFilterState {
  search: string;
  category: ProjectCategory | 'all';
  status: ProjectStatus | 'all';
  technology: string | 'all';
  type: ProjectType | 'all';
  sort: ProjectSortOption;
}
