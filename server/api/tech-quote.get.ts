export interface TechQuotePayload {
  quote: string;
  author: string;
}

const OFFLINE_FALLBACK_QUOTES: TechQuotePayload[] = [
  {
    quote: 'Simplicity is prerequisite for reliability.',
    author: 'Edsger W. Dijkstra',
  },
  {
    quote: 'Talk is cheap. Show me the code.',
    author: 'Linus Torvalds',
  },
  {
    quote: 'Make it work, make it right, make it fast.',
    author: 'Kent Beck',
  },
];

function normalizeQuote(rawQuote: string): string {
  return rawQuote.trim().replace(/\s+/g, ' ').replace(/\.$/, '');
}

async function fetchFromProgrammingQuotesApi(): Promise<TechQuotePayload | null> {
  const res = await $fetch<{ quote?: string; author?: string }>(
    'https://programming-quotesapi.vercel.app/api/random',
    { timeout: 2500 },
  );

  if (res?.quote && res?.author && res.quote.length <= 120) {
    return {
      quote: normalizeQuote(res.quote),
      author: res.author.trim(),
    };
  }

  return null;
}

async function fetchFromDummyJsonApi(): Promise<TechQuotePayload | null> {
  const res = await $fetch<{ quote?: string; author?: string }>(
    'https://dummyjson.com/quotes/random',
    { timeout: 2500 },
  );

  if (res?.quote && res?.author && res.quote.length <= 120) {
    return {
      quote: normalizeQuote(res.quote),
      author: res.author.trim(),
    };
  }

  return null;
}

async function fetchFromZenQuotesApi(): Promise<TechQuotePayload | null> {
  const res = await $fetch<Array<{ q?: string; a?: string }>>(
    'https://zenquotes.io/api/random',
    { timeout: 2500 },
  );

  const first = Array.isArray(res)
    ? res[0]
    : null;
  if (first?.q && first?.a && first.q.length <= 120) {
    return {
      quote: normalizeQuote(first.q),
      author: first.a.trim(),
    };
  }

  return null;
}

export default defineEventHandler(async () => {
  const providers = [
    fetchFromProgrammingQuotesApi,
    fetchFromDummyJsonApi,
    fetchFromZenQuotesApi,
  ];

  // Randomize primary provider order so successive refreshes rotate across APIs
  const shuffled = [...providers].sort(() => Math.random() - 0.5);

  for (const fetchQuote of shuffled) {
    try {
      const result = await fetchQuote();
      if (result)
        return result;
    } catch {
      // Try next public quote API in chain
    }
  }

  const fallbackIndex = Math.floor(Math.random() * OFFLINE_FALLBACK_QUOTES.length);
  return OFFLINE_FALLBACK_QUOTES[fallbackIndex] ?? OFFLINE_FALLBACK_QUOTES[0]!;
});
