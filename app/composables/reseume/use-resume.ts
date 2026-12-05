import {
  extractSlug,
  isPublishedRecord,

  normalizeExperienceRecord,
  normalizeProjectRecord,
} from '~/utils/resume/resume-formatting';

import type { NormalizedResumeProject, NormalizedResumeRole } from '~/utils/resume/resume-formatting';

export async function useResume() {
  const { data: resumeData, error } = await useAsyncData('resume-aggregate', async () => {
    const [profile, rawExperience, rawProjects] = await Promise.all([
      queryCollection('resume').first(),
      queryCollection('experience').all().catch(() => []),
      queryCollection('projects').all().catch(() => []),
    ]);

    if (!profile)
      return null;

    const publishedExpMap = new Map<string, NormalizedResumeRole>();
    for (const item of rawExperience as Record<string, unknown>[]) {
      if (!isPublishedRecord(item))
        continue;
      const normalized = normalizeExperienceRecord(item);
      if (normalized.id)
        publishedExpMap.set(normalized.id, normalized);
    }

    const experience: NormalizedResumeRole[] = profile.featuredExperienceSlugs
      .map((slug) => {
        const fromCollection = publishedExpMap.get(slug);
        if (fromCollection)
          return fromCollection;
        const fallback = profile.fallbackExperience.find(entry => entry.slug === slug);
        return fallback
          ? {
              id: fallback.slug,
              organization: fallback.organization,
              organizationUrl: fallback.organizationUrl,
              organizationLogo: fallback.organizationLogo,
              role: fallback.role,
              employmentType: fallback.employmentType,
              period: fallback.period,
              location: fallback.location,
              workMode: fallback.workMode,
              summary: fallback.summary,
              highlights: fallback.highlights,
              technologies: fallback.technologies,
              links: [],
            }
          : null;
      })
      .filter((item): item is NormalizedResumeRole => Boolean(item));

    const leadership: NormalizedResumeRole[] = profile.featuredLeadershipSlugs
      .map((slug) => {
        const fromCollection = publishedExpMap.get(slug);
        if (fromCollection)
          return fromCollection;
        const fallback = profile.fallbackLeadership.find(entry => entry.slug === slug);
        return fallback
          ? {
              id: fallback.slug,
              organization: fallback.organization,
              organizationUrl: fallback.organizationUrl,
              role: fallback.role,
              period: fallback.period,
              summary: fallback.summary,
              highlights: fallback.highlights,
              technologies: fallback.technologies,
            }
          : null;
      })
      .filter((item): item is NormalizedResumeRole => Boolean(item));

    const publishedRawProjects = (rawProjects as Record<string, unknown>[]).filter(isPublishedRecord);
    const projectMap = new Map<string, NormalizedResumeProject>();
    for (const raw of publishedRawProjects) {
      const slug = extractSlug(raw);
      if (slug)
        projectMap.set(slug, normalizeProjectRecord(raw));
    }

    let projects: NormalizedResumeProject[] = [];

    if (profile.featuredProjectSlugs.length > 0) {
      // Primary CMS control: exact slugs & order defined in content/resume/profile.yml
      projects = profile.featuredProjectSlugs
        .map(slug => projectMap.get(slug))
        .filter((item): item is NormalizedResumeProject => Boolean(item));
    } else {
      // Secondary CMS control: projects tagged with `resumeFeatured: true` in content/projects/*
      projects = publishedRawProjects
        .filter(raw => raw.resumeFeatured === true)
        .map(normalizeProjectRecord)
        .filter(p => Boolean(p.id));
    }

    return {
      profile,
      experience,
      leadership,
      projects,
    };
  });

  return {
    resumeData,
    error,
  };
}
