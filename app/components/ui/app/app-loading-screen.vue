<script setup lang="ts">
defineOptions({ name: 'AppLoadingScreen' });

const props = withDefaults(defineProps<{
  minDuration?: number;
}>(), {
  minDuration: 450,
});

const isVisible = ref(true);
const isFadingOut = ref(false);
const progress = ref(25);

let progressTimer: ReturnType<typeof setInterval> | null = null;
let finishTimeout: ReturnType<typeof setTimeout> | null = null;

onMounted(() => {
  const startTime = performance.now();

  progressTimer = setInterval(() => {
    if (progress.value < 88)
      progress.value = Math.min(88, progress.value + 18);
  }, 100);

  const elapsed = performance.now() - startTime;
  const remaining = Math.max(120, props.minDuration - elapsed);

  finishTimeout = setTimeout(() => {
    if (progressTimer)
      clearInterval(progressTimer);

    progress.value = 100;

    setTimeout(() => {
      isFadingOut.value = true;
      setTimeout(() => {
        isVisible.value = false;
      }, 280);
    }, 140);
  }, remaining);
});

onBeforeUnmount(() => {
  if (progressTimer)
    clearInterval(progressTimer);
  if (finishTimeout)
    clearTimeout(finishTimeout);
});
</script>

<template>
  <Transition
    leave-active-class="transition-opacity duration-300 ease-out"
    leave-from-class="opacity-100"
    leave-to-class="opacity-0"
  >
    <div
      v-if="isVisible"
      role="status"
      aria-live="polite"
      aria-label="Loading page"
      class="no-print fixed inset-0 z-[9999] flex items-center justify-center bg-default px-4 select-none"
      :class="{ 'opacity-0 pointer-events-none transition-opacity duration-300': isFadingOut }"
    >
      <!-- Architectural Grid Background -->
      <div
        aria-hidden="true"
        class="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--ui-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--ui-border)_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-20"
      />

      <div class="relative w-full max-w-sm border border-default bg-default/95 p-6 sm:p-8 shadow-lg backdrop-blur-md flex flex-col items-center text-center space-y-5">
        <UiAppLogo />

        <div class="w-full space-y-2">
          <div class="flex items-center justify-between font-mono text-[11px] text-muted">
            <span>Loading portfolio...</span>
            <span class="text-highlighted font-medium">{{ progress }}%</span>
          </div>

          <div class="h-1 w-full bg-muted border border-default overflow-hidden">
            <div
              class="h-full bg-primary transition-all duration-150 ease-out"
              :style="{ width: `${progress}%` }"
            />
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>
