import type { Project } from '~/types/project';

export interface ProjectSeoPayload {
  title: string;
  description: string;
  canonicalPath: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  twitterTitle: string;
  twitterDescription: string;
  twitterImage: string;
  keywords: string[];
  articleSchema: Record<string, unknown>;
  breadcrumbSchema: Record<string, unknown>;
}

export function buildProjectSeoPayload(
  project: Project,
  siteUrl = '',
): ProjectSeoPayload {
  const normalizedBase = siteUrl.replace(/\/$/, '');
  const canonicalPath = `/projects/${project.slug}`;
  const fullUrl = normalizedBase
    ? `${normalizedBase}${canonicalPath}`
    : canonicalPath;
  const projectsIndexUrl = normalizedBase
    ? `${normalizedBase}/projects`
    : '/projects';
  const homeUrl = normalizedBase || '/';

  const title = project.seo?.title ?? `${project.title} | Gideon Yebei`;
  const description = project.seo?.description ?? project.description;
  const imageSrc = project.seo?.image ?? project.cover.src;
  const fullImage = imageSrc.startsWith('http') || !normalizedBase
    ? imageSrc
    : `${normalizedBase}${imageSrc}`;

  const keywords = project.seo?.keywords?.length
    ? project.seo.keywords
    : [
        project.title,
        project.category,
        ...(project.tags ?? []),
        ...(project.technologies ?? []).map(t => t.name),
      ];

  const articleSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    'headline': project.title,
    'description': description,
    'image': fullImage,
    'datePublished': project.publishedAt,
    'dateModified': project.updatedAt ?? project.publishedAt,
    'author': {
      '@type': 'Person',
      'name': 'Gideon Yebei',
    },
    'keywords': keywords.join(', '),
    'mainEntityOfPage': {
      '@type': 'WebPage',
      '@id': fullUrl,
    },
  };

  const breadcrumbSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': [
      {
        '@type': 'ListItem',
        'position': 1,
        'name': 'Home',
        'item': homeUrl,
      },
      {
        '@type': 'ListItem',
        'position': 2,
        'name': 'Projects',
        'item': projectsIndexUrl,
      },
      {
        '@type': 'ListItem',
        'position': 3,
        'name': project.title,
        'item': fullUrl,
      },
    ],
  };

  return {
    title,
    description,
    canonicalPath,
    ogTitle: project.seo?.title ?? project.title,
    ogDescription: description,
    ogImage: fullImage,
    twitterTitle: project.title,
    twitterDescription: description,
    twitterImage: fullImage,
    keywords,
    articleSchema,
    breadcrumbSchema,
  };
}
