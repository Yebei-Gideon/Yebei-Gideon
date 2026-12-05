import { usePreferredReducedMotion } from '@vueuse/core';

export function useEditorialMotion() {
  const reducedMotion = usePreferredReducedMotion();
  const isReduced = computed(() => reducedMotion.value === 'reduce');

  function fadeUp(delay = 0) {
    if (isReduced.value) {
      return {
        initial: { opacity: 1, y: 0 },
        enter: { opacity: 1, y: 0 },
      };
    }

    return {
      initial: { opacity: 0, y: 14 },
      enter: {
        opacity: 1,
        y: 0,
        transition: {
          duration: 380,
          delay,
          ease: [0.22, 1, 0.36, 1],
        },
      },
    };
  }

  return {
    isReduced,
    fadeUp,
  };
}
