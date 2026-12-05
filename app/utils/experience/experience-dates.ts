export function formatSingleExperienceDate(
  iso?: string,
  precision: 'day' | 'month' | 'year' = 'month',
): string {
  if (!iso)
    return '';
  const trimmed = iso.trim();
  if (/^\d{4}$/.test(trimmed) || precision === 'year') {
    return trimmed.slice(0, 4);
  }

  const normalized = /^\d{4}-\d{2}$/.test(trimmed)
    ? `${trimmed}-01`
    : trimmed;
  const date = new Date(normalized);
  if (Number.isNaN(date.getTime()))
    return trimmed;

  if (precision === 'day') {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(date);
  }

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    year: 'numeric',
  }).format(date);
}

export function formatExperienceDateRange(options: {
  startDate?: string;
  endDate?: string;
  current?: boolean;
  datePrecision?: 'day' | 'month' | 'year';
}): string | null {
  const precision = options.datePrecision ?? 'month';
  const start = formatSingleExperienceDate(options.startDate, precision);
  const end = options.current
    ? 'Present'
    : formatSingleExperienceDate(options.endDate, precision);

  if (start && end)
    return `${start} - ${end}`;
  if (start)
    return `From ${start}`;
  if (end === 'Present')
    return 'Active / Ongoing';
  return null;
}
