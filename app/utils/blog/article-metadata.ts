import { formatArticleDate } from './article-dates';
import { calculateReadingTimeMinutes } from './article-reading-time';

export const ARTICLE_TYPES = [
  { value: 'all', label: 'All' },
  { value: 'article', label: 'Articles' },
  { value: 'insight', label: 'Insights' },
  { value: 'guide', label: 'Guides' },
  { value: 'tutorial', label: 'Tutorials' },
  { value: 'case-study', label: 'Case Studies' },
  { value: 'engineering-note', label: 'Engineering Notes' },
] as const;

export type ArticleTypeValue = (typeof ARTICLE_TYPES)[number]['value'];

export const DIFFICULTY_LEVELS = [
  { value: 'beginner', label: 'Beginner' },
  { value: 'intermediate', label: 'Intermediate' },
  { value: 'advanced', label: 'Advanced' },
] as const;

export type ArticleDifficultyValue = (typeof DIFFICULTY_LEVELS)[number]['value'];

export function formatArticleTypeLabel(type?: string): string {
  const match = ARTICLE_TYPES.find(item => item.value === type);
  return match ? match.label : 'Article';
}

export function formatDifficultyLabel(difficulty?: string): string {
  const match = DIFFICULTY_LEVELS.find(item => item.value === difficulty);
  return match ? match.label : '';
}

export function estimateReadingTime(body: unknown, manualMinutes?: number): number {
  return calculateReadingTimeMinutes(body, manualMinutes);
}

export { formatArticleDate };
