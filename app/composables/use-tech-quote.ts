import type { TechQuotePayload } from '~~/server/api/tech-quote.get';

export function useTechQuote() {
  const { data, pending, refresh } = useAsyncData<TechQuotePayload>(
    'header-tech-quote',
    () => $fetch<TechQuotePayload>('/api/tech-quote'),
    {
      default: () => ({
        quote: 'Simplicity is prerequisite for reliability.',
        author: 'Edsger W. Dijkstra',
      }),
    },
  );

  return {
    quote: data,
    pending,
    refreshQuote: refresh,
  };
}
