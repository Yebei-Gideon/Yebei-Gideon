import { groupExperienceByTrack, sortExperienceEntries } from '~/utils/experience/experience-sortings';

export async function useExperienceEntries() {
  const { data: rawEntries } = await useAsyncData('experience-published-entries', () =>
    queryCollection('experience')
      .where('visibility', '=', 'published')
      .order('sortOrder', 'ASC')
      .all());

  const entries = computed(() => sortExperienceEntries(rawEntries.value ?? []));
  const grouped = computed(() => groupExperienceByTrack(entries.value));

  return {
    entries,
    grouped,
  };
}
