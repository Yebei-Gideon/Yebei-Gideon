import { formatArticleDate, formatIsoDateTime } from '~/utils/blog/article-dates';
import {
  formatArticleTypeLabel,
  formatDifficultyLabel,
} from '~/utils/blog/article-metadata';
import { calculateReadingTimeMinutes } from '~/utils/blog/article-reading-time';

export function useArticleMetadata(article: MaybeRefOrGetter<{
  articleType?: string;
  difficulty?: string;
  publishedAt?: string;
  updatedAt?: string;
  readingTime?: number;
  body?: unknown;
} | null | undefined>) {
  return computed(() => {
    const item = toValue(article);
    if (!item) {
      return {
        typeLabel: 'Article',
        difficultyLabel: '',
        publishedLabel: '',
        publishedIso: undefined,
        updatedLabel: '',
        updatedIso: undefined,
        readingMinutes: 1,
      };
    }

    return {
      typeLabel: formatArticleTypeLabel(item.articleType),
      difficultyLabel: formatDifficultyLabel(item.difficulty),
      publishedLabel: formatArticleDate(item.publishedAt),
      publishedIso: formatIsoDateTime(item.publishedAt),
      updatedLabel: formatArticleDate(item.updatedAt),
      updatedIso: formatIsoDateTime(item.updatedAt),
      readingMinutes: calculateReadingTimeMinutes(item.body, item.readingTime),
    };
  });
}
