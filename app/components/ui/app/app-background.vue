<script setup lang="ts">
defineOptions({
  name: 'UiAppBackground',
});

const props = withDefaults(defineProps<Props>(), {
  grainOpacity: 0.85,
  warmthProfile: 'jade',
  pattern: 'grid',
});

export type BackgroundWarmthProfile = 'jade' | 'obsidian' | 'amberforge' | 'cobalt';

interface Props {
  /**
   * Opacity multiplier for the tactile grain overlay (0.0 to 1.5).
   * @default 0.85
   */
  grainOpacity?: number;
  /**
   * Semantic surface warmth & ambient tint profile.
   * @default 'jade'
   */
  warmthProfile?: BackgroundWarmthProfile;
  /**
   * Architectural overlay pattern.
   * @default 'grid'
   */
  pattern?: 'grid' | 'dots' | 'none';
}

const lightFilterId = `paper-grain-light-${useId()}`;
const darkFilterId = `paper-grain-dark-${useId()}`;

useHead({
  htmlAttrs: {
    'data-warmth': () => props.warmthProfile,
  },
});

const themeConfig = computed(() => {
  switch (props.warmthProfile) {
    case 'amberforge':
      return {
        lightMatrix: '0.3 0 0 0 0.4 0 0.3 0 0 0.35 0 0 0.3 0 0.3 0 0 0 0.65 0',
        glowTop: 'bg-secondary/[0.06] dark:bg-secondary/[0.05]',
        glowBottom: 'bg-primary/[0.06] dark:bg-primary/[0.06]',
      };
    case 'cobalt':
      return {
        lightMatrix: '0.2 0 0 0 0.15 0 0.25 0 0 0.35 0 0 0.35 0 0.45 0 0 0 0.65 0',
        glowTop: 'bg-accent/[0.07] dark:bg-accent/[0.07]',
        glowBottom: 'bg-primary/[0.06] dark:bg-primary/[0.05]',
      };
    case 'obsidian':
      return {
        lightMatrix: '0.28 0 0 0 0.35 0 0.28 0 0 0.35 0 0 0.28 0 0.35 0 0 0 0.6 0',
        glowTop: 'bg-primary/[0.04] dark:bg-primary/[0.04]',
        glowBottom: 'bg-muted/40 dark:bg-elevated/40',
      };
    case 'jade':
    default:
      return {
        lightMatrix: '0.2 0 0 0 0.1 0 0.3 0 0 0.4 0 0 0.3 0 0.4 0 0 0 0.65 0',
        glowTop: 'bg-primary/[0.08] dark:bg-primary/[0.07]',
        glowBottom: 'bg-primary/[0.1] dark:bg-primary/[0.06]',
      };
  }
});
</script>

<template>
  <div
    class="fixed inset-0 z-0 h-full w-full overflow-hidden pointer-events-none select-none bg-default transition-colors duration-500 ease-in-out"
    aria-hidden="true"
  >
    <!-- LIGHT MODE TACTILE STONE/PAPER GRAIN -->
    <svg
      class="absolute inset-0 h-full w-full dark:hidden pointer-events-none mix-blend-multiply transition-opacity duration-300"
      :style="{ opacity: grainOpacity }"
    >
      <filter :id="lightFilterId">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.65"
          numOctaves="4"
          stitchTiles="stitch"
          result="noise"
        />
        <feColorMatrix
          type="matrix"
          :values="themeConfig.lightMatrix"
        />
      </filter>
      <rect
        width="100%"
        height="100%"
        :filter="`url(#${lightFilterId})`"
      />
    </svg>

    <!-- DARK MODE TACTILE OBSIDIAN FIBER TEXTURE -->
    <svg
      class="absolute inset-0 h-full w-full hidden dark:block pointer-events-none mix-blend-soft-light transition-opacity duration-300"
      :style="{ opacity: props.grainOpacity * 1.4 }"
    >
      <filter :id="darkFilterId">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.7"
          numOctaves="4"
          stitchTiles="stitch"
          result="noise"
        />
        <feColorMatrix
          type="matrix"
          values="
            1 0 0 0 0
            0 1 0 0 0
            0 0 1 0 0
            0 0 0 0.85 0"
        />
      </filter>
      <rect
        width="100%"
        height="100%"
        :filter="`url(#${darkFilterId})`"
      />
    </svg>

    <!-- ARCHITECTURAL GRID OR MICRO DOT MATRIX -->
    <div
      v-if="pattern === 'grid'"
      class="absolute inset-0 pointer-events-none bg-grid-pattern"
    />
    <div
      v-else-if="pattern === 'dots'"
      class="absolute inset-0 pointer-events-none"
      style="background-size: 16px 16px; background-image: radial-gradient(circle at 50% 50%, var(--ui-border-accented) 1px, transparent 1px)"
    />

    <!-- SOFT VIGNETTE TO CENTER READABILITY -->
    <div
      class="absolute inset-0 pointer-events-none"
      style="background: radial-gradient(circle at center, transparent 35%, var(--ui-bg) 100%)"
    />

    <!-- SEMANTIC AMBIENT GLOWS -->
    <div class="absolute inset-0 transition-opacity duration-700">
      <div
        class="absolute top-[-10%] left-[-5%] w-[45vw] h-[45vw] max-w-140 rounded-full blur-[120px] transform-gpu"
        :class="themeConfig.glowTop"
      />
      <div
        class="absolute bottom-[-10%] right-[-5%] w-[50vw] h-[50vw] max-w-150 rounded-full blur-[130px] transform-gpu"
        :class="themeConfig.glowBottom"
      />
    </div>
  </div>
</template>
