export function normalizeBlogPath(pathOrSlug: string): string {
  const cleaned = pathOrSlug.trim().replace(/^\/+|\/+$/g, '');
  if (!cleaned)
    return '/blogs';
  return cleaned.startsWith('blogs/')
    ? `/${cleaned}`
    : `/blog/${cleaned}`;
}

export function normalizeProjectSlug(slug: string): string {
  return slug.trim().replace(/^\/?(projects\/)?|\/+$/g, '');
}
