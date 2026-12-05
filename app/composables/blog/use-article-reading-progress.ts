import { useEventListener, usePreferredReducedMotion } from '@vueuse/core';

export function useArticleReadingProgress(targetSelector = '[data-article-body]') {
  const progress = ref(0);
  const reducedMotion = usePreferredReducedMotion();

  function updateProgress() {
    if (!import.meta.client)
      return;

    const el = document.querySelector<HTMLElement>(targetSelector);
    if (!el) {
      progress.value = 0;
      return;
    }

    const rect = el.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    const totalScrollable = el.offsetHeight - viewportHeight * 0.5;

    if (totalScrollable <= 0) {
      progress.value = rect.top <= 0
        ? 100
        : 0;
      return;
    }

    const scrolled = Math.min(Math.max(-rect.top + viewportHeight * 0.25, 0), totalScrollable);
    progress.value = Math.round((scrolled / totalScrollable) * 100);
  }

  if (import.meta.client) {
    onMounted(updateProgress);
    useEventListener(window, 'scroll', updateProgress, { passive: true });
    useEventListener(window, 'resize', updateProgress, { passive: true });
  }

  return {
    progress: readonly(progress),
    isReducedMotion: computed(() => reducedMotion.value === 'reduce'),
  };
}
