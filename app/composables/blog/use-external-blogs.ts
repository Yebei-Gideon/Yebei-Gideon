export interface ExternalBlogAuthor {
  name: string;
  title?: string;
  avatar?: {
    src: string;
    alt: string;
  };
  slug: string;
}

export interface ExternalBlogTag {
  name: string;
  slug: string;
}

export interface ExternalBlogCover {
  src: string;
  alt: string;
  caption?: string;
}

export interface ExternalBlogPost {
  title: string;
  description: string;
  featured: boolean;
  slug: string;
  path: string;
  date: string;
  updatedAt?: string;
  category: string;
  coverImage?: ExternalBlogCover;
  readingTime?: string | null;
  author?: ExternalBlogAuthor | null;
  tags: ExternalBlogTag[];
  url: string;
  coverUrl?: string;
}
const { public: { blogUrl } } = useRuntimeConfig();
const BLOG_SITE_ORIGIN = (blogUrl as string).replace(/\/$/, ''); // Remove trailing slash if present
const FEATURED_BLOGS_ENDPOINT = `${BLOG_SITE_ORIGIN}/api/featured-blogs`;

function resolveExternalUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl))
    return pathOrUrl;
  const normalizedPath = pathOrUrl.startsWith('/')
    ? pathOrUrl
    : `/${pathOrUrl}`;
  return `${BLOG_SITE_ORIGIN}${normalizedPath}`;
}

export function useExternalFeaturedBlogs(limit = 4) {
  const { data, pending, error, refresh } = useAsyncData<ExternalBlogPost[]>(
    `external-featured-blogs-${limit}`,
    async () => {
      const response = await $fetch<Omit<ExternalBlogPost, 'url' | 'coverUrl'>[]>(
        FEATURED_BLOGS_ENDPOINT,
        {
          query: { limit },
        },
      );

      return (response ?? []).map((post) => {
        const postPath = post.path || `/blogs/${post.slug}`;
        return {
          ...post,
          tags: Array.isArray(post.tags)
            ? post.tags
            : [],
          url: resolveExternalUrl(postPath),
          coverUrl: post.coverImage?.src
            ? resolveExternalUrl(post.coverImage.src)
            : undefined,
        };
      });
    },
    {
      default: () => [],
    },
  );

  return {
    blogs: data,
    pending,
    error,
    refresh,
    blogSiteUrl: BLOG_SITE_ORIGIN,
    allBlogsUrl: `${BLOG_SITE_ORIGIN}/blogs`,
  };
}
