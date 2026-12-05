export interface SortableExperience {
  path: string;
  type?: string;
  visibility?: string;
  current?: boolean;
  startDate?: string;
  endDate?: string;
  sortOrder?: number;
}

export function sortExperienceEntries<T extends SortableExperience>(entries: T[]): T[] {
  return [...entries]
    .filter(entry => entry.visibility === 'published')
    .sort((a, b) => {
      const orderDiff = (a.sortOrder ?? 100) - (b.sortOrder ?? 100);
      if (orderDiff !== 0)
        return orderDiff;

      if (Boolean(b.current) !== Boolean(a.current)) {
        return b.current
          ? 1
          : -1;
      }

      const timeA = a.startDate
        ? new Date(a.startDate).getTime()
        : 0;
      const timeB = b.startDate
        ? new Date(b.startDate).getTime()
        : 0;
      return timeB - timeA;
    });
}

export function groupExperienceByTrack<T extends SortableExperience>(entries: T[]) {
  const sorted = sortExperienceEntries(entries);
  return {
    professional: sorted.filter(e =>
      ['professional', 'freelance', 'internship'].includes(e.type ?? '')),
    leadership: sorted.filter(e =>
      ['leadership', 'open-source'].includes(e.type ?? '')),
    engagements: sorted.filter(e =>
      ['academic', 'technical-engagement'].includes(e.type ?? '')),
  };
}
