export interface NormalizedResumeLink {
  label: string;
  url: string;
  type: string;
}

export interface NormalizedResumeRole {
  id: string;
  organization: string;
  organizationUrl?: string;
  organizationLogo?: string;
  role: string;
  employmentType?: string;
  period?: string;
  location?: string;
  workMode?: string;
  summary: string;
  highlights: string[];
  technologies: string[];
  links: NormalizedResumeLink[];
}

export interface NormalizedResumeProject {
  id: string;
  title: string;
  context?: string;
  role?: string;
  status?: string;
  period?: string;
  summary: string;
  highlights: string[];
  technologies: string[];
  links: NormalizedResumeLink[];
  repoUrl?: string;
  liveUrl?: string;
}

function toTextItem(entry: unknown): string {
  if (typeof entry === 'string')
    return entry.trim();
  if (typeof entry === 'number')
    return String(entry);
  if (entry && typeof entry === 'object') {
    const obj = entry as Record<string, unknown>;
    const candidate = obj.name ?? obj.label ?? obj.title ?? obj.text ?? obj.value ?? obj.description;
    if (typeof candidate === 'string')
      return candidate.trim();
  }
  return '';
}

function toTextList(value: unknown): string[] {
  if (!Array.isArray(value))
    return [];
  return value.map(toTextItem).filter(Boolean);
}

function firstNonEmptyString(...values: unknown[]): string | undefined {
  for (const val of values) {
    if (typeof val === 'string' && val.trim())
      return val.trim();
  }
  return undefined;
}

function firstNonEmptyList(...lists: unknown[]): string[] {
  for (const candidate of lists) {
    const parsed = toTextList(candidate);
    if (parsed.length > 0)
      return parsed;
  }
  return [];
}

function resolvePeriod(raw: Record<string, unknown>, fallbackEnd: string): string | undefined {
  const explicit = firstNonEmptyString(raw.period);
  if (explicit)
    return explicit;

  const start = firstNonEmptyString(raw.startDate);
  if (start) {
    const end = firstNonEmptyString(raw.endDate) ?? fallbackEnd;
    return `${start} – ${end}`;
  }

  if (typeof raw.year === 'string' || typeof raw.year === 'number')
    return String(raw.year);

  return undefined;
}

function normalizeExternalLinks(entries: unknown): NormalizedResumeLink[] {
  if (!Array.isArray(entries))
    return [];

  const links: NormalizedResumeLink[] = [];
  for (const item of entries) {
    if (!item || typeof item !== 'object')
      continue;
    const record = item as Record<string, unknown>;
    const url = firstNonEmptyString(record.url);
    if (!url)
      continue;

    links.push({
      label: firstNonEmptyString(record.label) ?? 'Link',
      url,
      type: url.includes('github.com')
        ? 'github'
        : 'live',
    });
  }
  return links;
}

function normalizeProjectLinks(
  raw: Record<string, unknown>,
  legacyLive?: string,
  legacyRepo?: string,
): NormalizedResumeLink[] {
  const links: NormalizedResumeLink[] = [];

  if (Array.isArray(raw.links)) {
    for (const item of raw.links) {
      if (!item || typeof item !== 'object')
        continue;
      const record = item as Record<string, unknown>;
      const url = firstNonEmptyString(record.url);
      if (!url)
        continue;

      const type = firstNonEmptyString(record.type) ?? 'other';
      links.push({
        label: firstNonEmptyString(record.label) ?? type,
        url,
        type,
      });
    }
  }

  if (links.length === 0) {
    if (legacyLive)
      links.push({ label: 'Live', url: legacyLive, type: 'live' });
    if (legacyRepo && legacyRepo !== legacyLive)
      links.push({ label: 'GitHub', url: legacyRepo, type: 'github' });
  }

  return links;
}

export function extractSlug(record: Record<string, unknown>): string {
  const explicit = firstNonEmptyString(record.slug);
  if (explicit)
    return explicit;

  const path = firstNonEmptyString(record.path, record._path) ?? '';
  return path.split('/').filter(Boolean).pop() || '';
}

export function isPublishedRecord(record: Record<string, unknown>): boolean {
  if (record.draft === true || record.archived === true)
    return false;

  const hiddenStates = ['draft', 'archived', 'private'];
  const visibility = firstNonEmptyString(record.visibility)?.toLowerCase();
  const status = firstNonEmptyString(record.status)?.toLowerCase();

  return !(visibility && hiddenStates.includes(visibility))
    && !(status && hiddenStates.includes(status));
}

export function formatDisplayUrl(url: string): string {
  return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
}

export function normalizeExperienceRecord(raw: Record<string, unknown>): NormalizedResumeRole {
  const slug = extractSlug(raw);
  const directHighlights = toTextList(raw.highlights);
  const combinedHighlights = directHighlights.length > 0
    ? directHighlights
    : [
        ...toTextList(raw.responsibilities),
        ...toTextList(raw.achievements),
      ];

  const rawWorkMode = firstNonEmptyString(raw.workMode);

  return {
    id: slug,
    organization: firstNonEmptyString(raw.organization, raw.company, raw.title) ?? slug,
    organizationUrl: firstNonEmptyString(raw.organizationUrl, raw.organizationWebsite, raw.url),
    organizationLogo: firstNonEmptyString(raw.organizationLogo),
    role: firstNonEmptyString(raw.role, raw.position) ?? '',
    employmentType: firstNonEmptyString(raw.employmentType),
    period: resolvePeriod(raw, 'Present'),
    location: firstNonEmptyString(raw.location),
    workMode: rawWorkMode && rawWorkMode !== 'not-applicable'
      ? rawWorkMode
      : undefined,
    summary: firstNonEmptyString(raw.resumeSummary, raw.description, raw.summary) ?? '',
    highlights: combinedHighlights,
    technologies: firstNonEmptyList(raw.technologies, raw.stack, raw.skills),
    links: normalizeExternalLinks(raw.externalLinks),
  };
}

export function normalizeProjectRecord(raw: Record<string, unknown>): NormalizedResumeProject {
  const slug = extractSlug(raw);
  const outcomes = raw.outcomes && typeof raw.outcomes === 'object'
    ? (raw.outcomes as Record<string, unknown>).implemented
    : undefined;

  const legacyRepo = firstNonEmptyString(raw.githubUrl, raw.repoUrl, raw.repository);
  const legacyLive = firstNonEmptyString(raw.liveUrl, raw.demoUrl, raw.url);
  const links = normalizeProjectLinks(raw, legacyLive, legacyRepo);
  const fallbackEnd = raw.status === 'in-progress'
    ? 'Present'
    : 'Completed';

  return {
    id: slug,
    title: firstNonEmptyString(raw.title, raw.name) ?? slug,
    context: firstNonEmptyString(raw.category, raw.type),
    role: firstNonEmptyString(raw.role),
    status: firstNonEmptyString(raw.status),
    period: resolvePeriod(raw, fallbackEnd),
    summary: firstNonEmptyString(raw.resumeSummary, raw.description, raw.summary) ?? '',
    highlights: firstNonEmptyList(raw.highlights, raw.features, outcomes),
    technologies: firstNonEmptyList(raw.technologies, raw.stack, raw.tags),
    links,
    repoUrl: links.find(l => l.type === 'github')?.url ?? legacyRepo,
    liveUrl: links.find(l => l.type === 'live' || l.type === 'demo')?.url ?? legacyLive,
  };
}
