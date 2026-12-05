export type BlogSortOption = 'newest' | 'oldest' | 'updated' | 'featured';

export interface FilterableArticle {
  path: string;
  title: string;
  description: string;
  articleType?: string;
  category?: string;
  tags?: string[];
  difficulty?: string;
  featured?: boolean;
  pinned?: number;
  publishedAt?: string;
  updatedAt?: string;
  visibility?: string;
}

export interface ArticleFilterCriteria {
  type?: string;
  category?: string;
  tag?: string;
  difficulty?: string;
  query?: string;
  sort?: BlogSortOption;
}

export function filterAndSortArticles<T extends FilterableArticle>(
  articles: T[],
  criteria: ArticleFilterCriteria,
): T[] {
  const normalizedQuery = criteria.query?.trim().toLowerCase() ?? '';

  const filtered = articles.filter((article) => {
    if (article.visibility && article.visibility !== 'published')
      return false;

    if (criteria.type && criteria.type !== 'all' && article.articleType !== criteria.type)
      return false;

    if (criteria.category && criteria.category !== 'all' && article.category !== criteria.category)
      return false;

    if (criteria.tag && criteria.tag !== 'all' && !(article.tags ?? []).includes(criteria.tag))
      return false;

    if (criteria.difficulty && criteria.difficulty !== 'all' && article.difficulty !== criteria.difficulty)
      return false;

    if (normalizedQuery) {
      const haystack = [
        article.title,
        article.description,
        article.category ?? '',
        ...(article.tags ?? []),
      ]
        .join(' ')
        .toLowerCase();

      if (!haystack.includes(normalizedQuery))
        return false;
    }

    return true;
  });

  const sortMode = criteria.sort ?? 'newest';

  return [...filtered].sort((a, b) => {
    if (sortMode === 'featured') {
      const pinDiff = (b.pinned ?? 0) - (a.pinned ?? 0);
      if (pinDiff !== 0)
        return pinDiff;
      if (Boolean(b.featured) !== Boolean(a.featured)) {
        return b.featured
          ? 1
          : -1;
      }
    }

    if (sortMode === 'updated') {
      const dateA = new Date(a.updatedAt ?? a.publishedAt ?? 0).getTime();
      const dateB = new Date(b.updatedAt ?? b.publishedAt ?? 0).getTime();
      return dateB - dateA;
    }

    const timeA = new Date(a.publishedAt ?? 0).getTime();
    const timeB = new Date(b.publishedAt ?? 0).getTime();

    return sortMode === 'oldest'
      ? timeA - timeB
      : timeB - timeA;
  });
}

export function resolveRelatedArticles<T extends FilterableArticle>(
  current: T,
  candidates: T[],
  limit = 3,
): T[] {
  const publishedOthers = candidates.filter(
    item => item.path !== current.path && item.visibility === 'published',
  );

  const explicitRefs = new Set((current as T & { relatedArticles?: string[] }).relatedArticles ?? []);
  const explicitMatches = publishedOthers.filter(item => explicitRefs.has(item.path));

  if (explicitMatches.length >= limit)
    return explicitMatches.slice(0, limit);

  const currentTags = new Set(current.tags ?? []);
  const remaining = publishedOthers
    .filter(item => !explicitRefs.has(item.path))
    .map((item) => {
      const sharedTags = (item.tags ?? []).filter(tag => currentTags.has(tag)).length;
      const sameCategory = item.category === current.category
        ? 2
        : 0;
      return { item, score: sharedTags * 3 + sameCategory };
    })
    .filter(entry => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .map(entry => entry.item);

  return [
    ...explicitMatches,
    ...remaining,
  ].slice(0, limit);
}
