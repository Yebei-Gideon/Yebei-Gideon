export function formatArticleDate(isoDate?: string): string {
  if (!isoDate)
    return '';
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime()))
    return isoDate;
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

export function formatIsoDateTime(isoDate?: string): string | undefined {
  if (!isoDate)
    return undefined;
  const date = new Date(isoDate);
  return Number.isNaN(date.getTime())
    ? undefined
    : date.toISOString();
}
