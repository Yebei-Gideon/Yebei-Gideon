<script setup lang="ts">
import { useEditorialMotion } from '~/utils/motion/presets';

defineOptions({ name: 'AppLoadingScreen' });

const props = withDefaults(defineProps<{
  minDuration?: number;
}>(), {
  minDuration: 520,
});

const { isReduced } = useEditorialMotion();

const isVisible = ref(true);
const isFadingOut = ref(false);
const progress = ref(14);

const LOADING_STAGES = [
  { threshold: 0, label: 'Loading page' },
  { threshold: 40, label: 'Loading styles & layout' },
  { threshold: 75, label: 'Preparing content' },
  { threshold: 100, label: 'Ready' },
] as const;

const currentStage = computed(() => {
  for (let i = LOADING_STAGES.length - 1; i >= 0; i--) {
    const stage = LOADING_STAGES[i]!;
    if (progress.value >= stage.threshold)
      return stage.label;
  }
  return LOADING_STAGES[0].label;
});

const SEGMENT_COUNT = 20;
const activeSegments = computed(() =>
  Math.round((progress.value / 100) * SEGMENT_COUNT));

const timers: ReturnType<typeof setTimeout>[] = [];
let progressTimer: ReturnType<typeof setInterval> | null = null;

onMounted(() => {
  const startTime = performance.now();
  const effectiveDuration = isReduced.value
    ? Math.min(200, props.minDuration)
    : props.minDuration;

  progressTimer = setInterval(() => {
    if (progress.value < 90) {
      const step = Math.max(4, Math.round((92 - progress.value) * 0.28));
      progress.value = Math.min(90, progress.value + step);
    }
  }, 85);

  const elapsed = performance.now() - startTime;
  const remaining = Math.max(140, effectiveDuration - elapsed);

  timers.push(
    setTimeout(() => {
      if (progressTimer)
        clearInterval(progressTimer);

      progress.value = 100;

      timers.push(
        setTimeout(() => {
          isFadingOut.value = true;
          timers.push(
            setTimeout(() => {
              isVisible.value = false;
            }, 320),
          );
        }, 160),
      );
    }, remaining),
  );
});

onBeforeUnmount(() => {
  if (progressTimer)
    clearInterval(progressTimer);
  for (const timer of timers)
    clearTimeout(timer);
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
      aria-label="Loading portfolio"
      class="no-print fixed inset-0 z-9999 flex items-center justify-center surface-chrome px-4 sm:px-6 select-none transition-opacity duration-300"
      :class="isFadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'"
    >
      <!-- Subtle Blueprint Grid Background -->
      <div
        aria-hidden="true"
        class="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--ui-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--ui-border)_1px,transparent_1px)] bg-size-[3rem_3rem] opacity-20"
      />

      <!-- Corner Crosshair Registration Marks -->
      <div
        aria-hidden="true"
        class="pointer-events-none fixed inset-4 sm:inset-6 hidden sm:block"
      >
        <span class="absolute top-0 left-0 size-3 border-t border-l border-primary/70" />
        <span class="absolute top-0 right-0 size-3 border-t border-r border-primary/70" />
        <span class="absolute bottom-0 left-0 size-3 border-b border-l border-primary/70" />
        <span class="absolute bottom-0 right-0 size-3 border-b border-r border-primary/70" />
      </div>

      <!-- Loading Card -->
      <div class="relative w-full max-w-md border border-default surface-panel divide-y divide-default">
        <!-- Top Bar -->
        <div class="px-4 py-2.5 flex items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-widest text-muted">
          <span class="flex items-center gap-2 text-highlighted font-medium">
            <span
              aria-hidden="true"
              class="size-1.5 bg-primary shrink-0"
              :class="!isReduced && progress < 100 ? 'animate-pulse' : ''"
            />
            <span>Portfolio</span>
          </span>
          <span>Nairobi, KE · UTC+3</span>
        </div>

        <!-- Center Brand Cell -->
        <div class="px-6 py-8 sm:px-8 sm:py-9 flex flex-col items-start justify-center">
          <UiAppLogo
            preset="blueprint"
            size="md"
            :interactive="false"
            :animated="!isReduced"
          />
        </div>

        <!-- Segmented Progress Bar -->
        <div class="px-4 py-3.5 sm:px-5 space-y-2.5 font-mono">
          <div class="flex items-center justify-between gap-2 text-[11px]">
            <span class="text-muted tracking-wider uppercase truncate">
              {{ currentStage }}
            </span>
            <span class="text-primary font-semibold tabular-nums shrink-0">
              {{ progress }}%
            </span>
          </div>

          <div
            aria-hidden="true"
            class="grid grid-cols-20 gap-1"
          >
            <span
              v-for="segment in SEGMENT_COUNT"
              :key="segment"
              class="h-2 border transition-colors duration-150"
              :class="segment <= activeSegments
                ? 'bg-primary border-primary'
                : 'bg-transparent border-default'
              "
            />
          </div>
        </div>

        <!-- Bottom Status Footer -->
        <div class="px-4 py-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-muted">
          <span>Yebei-Gideon</span>
          <span :class="progress === 100 ? 'text-primary font-medium' : ''">
            {{ progress === 100 ? 'Ready' : 'Loading' }}
          </span>
        </div>
      </div>
    </div>
  </Transition>
</template>
