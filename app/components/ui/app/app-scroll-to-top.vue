<script setup lang="ts">
import { useEditorialMotion } from '~/utils/motion/presets';

defineOptions({
  name: 'AppScrollToTop',
});

const { isReduced } = useEditorialMotion();

const isVisible = ref(false);
const scrollProgress = ref(0);
let rafId: number | null = null;

function computeScrollMetrics() {
  rafId = null;
  const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;

  isVisible.value = scrollTop > 280;

  if (docHeight > 0) {
    const ratio = Math.min(Math.max(scrollTop / docHeight, 0), 1);
    scrollProgress.value = Math.round(ratio * 1000) / 10;
  } else {
    scrollProgress.value = 0;
  }
}

function scheduleScrollUpdate() {
  if (rafId !== null)
    return;
  rafId = window.requestAnimationFrame(computeScrollMetrics);
}

function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: isReduced.value ? 'auto' : 'smooth',
  });
}

onMounted(() => {
  window.addEventListener('scroll', scheduleScrollUpdate, { passive: true });
  window.addEventListener('resize', scheduleScrollUpdate, { passive: true });
  computeScrollMetrics();
});

onUnmounted(() => {
  window.removeEventListener('scroll', scheduleScrollUpdate);
  window.removeEventListener('resize', scheduleScrollUpdate);
  if (rafId !== null) {
    window.cancelAnimationFrame(rafId);
    rafId = null;
  }
});
</script>

<template>
  <Transition
    enter-active-class="transition-all duration-200 ease-out"
    enter-from-class="opacity-0 translate-y-2"
    enter-to-class="opacity-100 translate-y-0"
    leave-active-class="transition-all duration-150 ease-in"
    leave-from-class="opacity-100 translate-y-0"
    leave-to-class="opacity-0 translate-y-2"
  >
    <div
      v-if="isVisible"
      class="no-print fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex items-center justify-center"
    >
      <UTooltip
        text="Back to top"
        :content="{ side: 'left', sideOffset: 8 }"
      >
        <button
          type="button"
          aria-label="Scroll back to top"
          class="group relative inline-flex items-center justify-center size-10 rounded-none surface-panel border border-default text-highlighted hover:border-primary hover:text-primary transition-colors duration-200 cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          @click="scrollToTop"
        >
          <!-- Sharp Perimeter Scroll Progress Trace -->
          <svg
            class="absolute inset-0 size-full pointer-events-none"
            viewBox="0 0 36 36"
            fill="none"
            aria-hidden="true"
          >
            <rect
              x="0.75"
              y="0.75"
              width="34.5"
              height="34.5"
              rx="0"
              pathLength="100"
              stroke="var(--ui-primary)"
              stroke-width="1.5"
              stroke-linecap="square"
              stroke-dasharray="100"
              :stroke-dashoffset="100 - scrollProgress"
              class="transition-[stroke-dashoffset] duration-100 ease-out"
            />
          </svg>

          <UIcon
            name="i-lucide-arrow-up"
            class="size-4 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </button>
      </UTooltip>
    </div>
  </Transition>
</template>
