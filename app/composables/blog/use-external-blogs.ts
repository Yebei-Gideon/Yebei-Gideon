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

function resolveExternalUrl(origin: string, pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl))
    return pathOrUrl;
  const normalizedPath = pathOrUrl.startsWith('/')
    ? pathOrUrl
    : `/${pathOrUrl}`;
  return `${origin}${normalizedPath}`;
}

export function useExternalFeaturedBlogs(limit = 4) {
  const { public: { blogUrl } } = useRuntimeConfig();
  const blogSiteOrigin = String(blogUrl ?? 'https://nodewaveblog.vercel.app').replace(/\/$/, '');
  const featuredBlogsEndpoint = `${blogSiteOrigin}/api/featured-blogs`;

  const { data, pending, error, refresh } = useAsyncData<ExternalBlogPost[]>(
    `external-featured-blogs-${limit}`,
    async () => {
      const response = await $fetch<Omit<ExternalBlogPost, 'url' | 'coverUrl'>[]>(
        featuredBlogsEndpoint,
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
          url: resolveExternalUrl(blogSiteOrigin, postPath),
          coverUrl: post.coverImage?.src
            ? resolveExternalUrl(blogSiteOrigin, post.coverImage.src)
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
    blogSiteUrl: blogSiteOrigin,
    allBlogsUrl: `${blogSiteOrigin}/blogs`,
  };
}
