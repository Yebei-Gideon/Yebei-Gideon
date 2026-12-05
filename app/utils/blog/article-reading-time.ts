export function extractPlainTextFromAst(node: unknown): string {
  if (!node)
    return '';
  if (typeof node === 'string')
    return node;
  if (Array.isArray(node))
    return node.map(extractPlainTextFromAst).join(' ');
  if (typeof node === 'object') {
    const record = node as Record<string, unknown>;
    if (typeof record.value === 'string')
      return record.value;
    if (Array.isArray(record.children))
      return record.children.map(extractPlainTextFromAst).join(' ');
  }
  return '';
}

export function calculateReadingTimeMinutes(
  body: unknown,
  manualMinutes?: number,
  wordsPerMinute = 220,
): number {
  if (typeof manualMinutes === 'number' && manualMinutes > 0)
    return Math.ceil(manualMinutes);

  const text = extractPlainTextFromAst(body);
  const words = text
    .replace(/<[^>]*>/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .length;

  return Math.max(1, Math.round(words / wordsPerMinute));
}
