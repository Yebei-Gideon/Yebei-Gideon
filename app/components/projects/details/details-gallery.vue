<script setup lang="ts">
import { useEditorialMotion } from '~/utils/motion/presets';

import type { Project } from '~/types/project';

defineOptions({
  name: 'ProjectsDetailsGallery',
});

withDefaults(defineProps<{
  images: Project['gallery'];
  index?: string;
}>(), {
  index: '03',
});

const { fadeUp } = useEditorialMotion();

const activeImage = ref<Project['gallery'][number] | null>(null);
const isOpen = computed({
  get: () => activeImage.value !== null,
  set: (value: boolean) => {
    if (!value)
      activeImage.value = null;
  },
});
</script>

<template>
  <section
    v-if="images.length > 0"
    aria-labelledby="case-study-gallery-heading"
    class="pt-8 sm:pt-10 md:pt-12"
  >
    <div
      v-motion="fadeUp(0)"
      class="border-y border-x-0 sm:border border-default bg-transparent"
    >
      <div class="px-4 py-3 sm:px-8 md:px-10 border-b border-default bg-muted/20 flex items-center justify-between gap-4">
        <p class="font-mono text-[11px] sm:text-xs uppercase tracking-widest text-highlighted flex items-center gap-2">
          <span class="text-primary font-bold">{{ index }} //</span>
          <span>Visual Documentation</span>
        </p>

        <div class="flex items-center gap-3">
          <span class="font-mono text-[10px] uppercase tracking-wider text-muted">
            [{{ String(images.length).padStart(2, '0') }}]
          </span>
          <span
            aria-hidden="true"
            class="size-2 bg-primary shrink-0"
          />
        </div>
      </div>

      <div class="px-4 py-6 sm:px-8 sm:py-8 md:px-10 border-b border-default">
        <h2
          id="case-study-gallery-heading"
          class="text-2xl sm:text-3xl font-bold tracking-tight text-highlighted"
        >
          Inside the implementation.
        </h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0">
        <figure
          v-for="(img, idx) in images"
          :key="img.src"
          class="flex flex-col justify-between bg-transparent"
          :class="[
            idx % 2 === 1 ? 'md:border-l md:border-default' : '',
            idx >= 2 ? 'md:border-t md:border-default' : '',
          ]"
        >
          <button
            type="button"
            :aria-label="`Inspect full-size image: ${img.alt}`"
            class="group relative aspect-video w-full overflow-hidden bg-muted/20 p-3 sm:p-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            @click="activeImage = img"
          >
            <div class="h-full w-full overflow-hidden border border-default bg-default/40">
              <NuxtImg
                :src="img.src"
                :alt="img.alt"
                width="800"
                height="450"
                format="webp"
                loading="lazy"
                decoding="async"
                class="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>

            <span class="absolute bottom-5 right-5 sm:bottom-6 sm:right-6 inline-flex items-center gap-1.5 px-2.5 py-1 bg-default/95 border border-default group-hover:border-primary group-hover:text-primary font-mono text-[10px] uppercase tracking-wider text-highlighted transition-colors">
              <UIcon
                name="i-lucide-maximize-2"
                class="size-3 text-primary"
                aria-hidden="true"
              />
              <span>Expand</span>
            </span>
          </button>

          <figcaption
            v-if="img.caption"
            class="px-4 py-3 sm:px-6 border-t border-default bg-muted/10 font-mono text-xs text-muted flex items-center gap-2"
          >
            <span
              aria-hidden="true"
              class="size-1.5 bg-primary shrink-0"
            />
            <span>{{ img.caption }}</span>
          </figcaption>
        </figure>
      </div>
    </div>

    <UModal
      v-model:open="isOpen"
      :title="activeImage?.alt ?? 'Project image preview'"
      :ui="{
        content: 'rounded-none border border-default bg-default',
      }"
    >
      <template #body>
        <div
          v-if="activeImage"
          class="space-y-3"
        >
          <NuxtImg
            :src="activeImage.src"
            :alt="activeImage.alt"
            format="webp"
            class="w-full max-h-[75vh] object-contain border border-default bg-muted/20"
          />
          <p
            v-if="activeImage.caption"
            class="font-mono text-xs text-muted flex items-center gap-2"
          >
            <span
              aria-hidden="true"
              class="size-1.5 bg-primary shrink-0"
            />
            <span>{{ activeImage.caption }}</span>
          </p>
        </div>
      </template>
    </UModal>
  </section>
</template>
