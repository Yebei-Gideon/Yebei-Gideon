import type { BlogsCollectionItem } from '@nuxt/content';

export interface BlogArticleItem {
  id: string;
  path: string;
  slug: string;
  title: string;
  description: string;
  articleType: BlogsCollectionItem['articleType'];
  category: string;
  tags: string[];
  featured: boolean;
  pinned?: number;
  visibility: BlogsCollectionItem['visibility'];
  author: string;
  authorRole?: string;
  authorAvatar?: string;
  authorUrl?: string;
  publishedAt?: string;
  updatedAt?: string;
  readingTime?: number;
  language: string;
  cover?: BlogsCollectionItem['cover'];
  difficulty?: BlogsCollectionItem['difficulty'];
  estimatedTime?: string;
  prerequisites: string[];
  keyTakeaways: string[];
  relatedArticles: string[];
  relatedProjects: string[];
  externalResources: BlogsCollectionItem['externalResources'];
  seo?: BlogsCollectionItem['seo'];
  raw: BlogsCollectionItem;
}

function extractSlugFromPath(path: string): string {
  return path.replace(/^\/blogs\//, '').replace(/\/+$/, '');
}

function normalizeBlogItem(item: BlogsCollectionItem): BlogArticleItem {
  const path = item.path || '';
  return {
    id: item.id,
    path,
    slug: extractSlugFromPath(path),
    title: item.title,
    description: item.description,
    articleType: item.articleType ?? 'article',
    category: item.category,
    tags: item.tags ?? [],
    featured: Boolean(item.featured),
    pinned: item.pinned,
    visibility: item.visibility ?? 'draft',
    author: item.author ?? 'Yebei Gideon',
    authorRole: item.authorRole ?? 'Full-Stack & Systems Engineer',
    authorAvatar: item.authorAvatar,
    authorUrl: item.authorUrl,
    publishedAt: item.publishedAt,
    updatedAt: item.updatedAt,
    readingTime: item.readingTime,
    language: item.language ?? 'en',
    cover: item.cover,
    difficulty: item.difficulty,
    estimatedTime: item.estimatedTime,
    prerequisites: item.prerequisites ?? [],
    keyTakeaways: item.keyTakeaways ?? [],
    relatedArticles: item.relatedArticles ?? [],
    relatedProjects: item.relatedProjects ?? [],
    externalResources: item.externalResources ?? [],
    seo: item.seo,
    raw: item,
  };
}

function sortBlogs(items: BlogArticleItem[]): BlogArticleItem[] {
  return [...items].sort((a, b) => {
    const aPinned = a.pinned !== undefined;
    const bPinned = b.pinned !== undefined;
    if (aPinned && bPinned)
      return (a.pinned as number) - (b.pinned as number);
    if (aPinned !== bPinned) {
      return aPinned
        ? -1
        : 1;
    }

    if (a.featured !== b.featured) {
      return a.featured
        ? -1
        : 1;
    }

    const aTime = a.publishedAt
      ? new Date(a.publishedAt).getTime()
      : 0;
    const bTime = b.publishedAt
      ? new Date(b.publishedAt).getTime()
      : 0;
    if (aTime !== bTime)
      return bTime - aTime;

    return a.title.localeCompare(b.title);
  });
}

export function useBlogsContent() {
  const { data: rawBlogs, status, error, refresh } = useAsyncData(
    'blogs-collection',
    () =>
      queryCollection('blogs')
        .where('visibility', '=', 'published')
        .all(),
  );

  const blogs = computed<BlogArticleItem[]>(() => {
    const items = (rawBlogs.value ?? []).map(normalizeBlogItem);
    return sortBlogs(items);
  });

  const featuredBlogs = computed<BlogArticleItem[]>(() =>
    blogs.value.filter(blog => blog.featured || blog.pinned !== undefined));

  const latestBlogs = computed<BlogArticleItem[]>(() =>
    blogs.value.slice(0, 3));

  const categories = computed<string[]>(() => {
    const unique = new Set(blogs.value.map(b => b.category).filter(Boolean));
    return Array.from(unique).sort((a, b) => a.localeCompare(b));
  });

  const tags = computed<string[]>(() => {
    const unique = new Set(blogs.value.flatMap(b => b.tags).filter(Boolean));
    return Array.from(unique).sort((a, b) => a.localeCompare(b));
  });

  function getBlogBySlug(slug: string): ComputedRef<BlogArticleItem | undefined> {
    return computed(() =>
      blogs.value.find(b => b.slug === slug || b.path === `/blogs/${slug}`));
  }

  function getRelatedBlogs(current: BlogArticleItem, limit = 3): BlogArticleItem[] {
    if (current.relatedArticles.length > 0) {
      const explicit = current.relatedArticles
        .map(slug => blogs.value.find(b => b.slug === slug))
        .filter((b): b is BlogArticleItem => Boolean(b && b.slug !== current.slug));

      if (explicit.length >= limit)
        return explicit.slice(0, limit);
    }

    const currentTags = new Set(current.tags.map(t => t.toLowerCase()));
    return blogs.value
      .filter(b => b.slug !== current.slug)
      .map((candidate) => {
        let score = 0;
        if (candidate.category.toLowerCase() === current.category.toLowerCase())
          score += 3;
        for (const tag of candidate.tags) {
          if (currentTags.has(tag.toLowerCase()))
            score += 1;
        }
        return { candidate, score };
      })
      .filter(entry => entry.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
      .map(entry => entry.candidate);
  }

  return {
    blogs,
    featuredBlogs,
    latestBlogs,
    categories,
    tags,
    status,
    error,
    refresh,
    getBlogBySlug,
    getRelatedBlogs,
  };
}
