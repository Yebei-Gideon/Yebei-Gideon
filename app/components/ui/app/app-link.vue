<script setup lang="ts">
import { defineNuxtLink } from '#app';

import type { LinkPreviewPayload } from '~/composables/use-link-preview';

defineOptions({
  name: 'UiAppLink',
  inheritAttrs: false,
});

const props = withDefaults(defineProps<{
  to: string;
  target?: '_blank' | '_parent' | '_self' | '_top' | (string & {}) | null;
  preview?: boolean;
  prefetch?: boolean;
  underline?: boolean;
  icon?: boolean;
}>(), {
  target: undefined,
  preview: true,
  prefetch: false,
  underline: false,
  icon: false,
});

const BaseNuxtLink = defineNuxtLink({
  componentName: 'BaseNuxtLink',
});

const isExternal = computed(() => /^https?:\/\//i.test(props.to));
const shouldPreview = computed(() => isExternal.value && props.preview);

const resolvedTarget = computed(() =>
  props.target ?? (isExternal.value ? '_blank' : undefined));

const resolvedRel = computed(() =>
  isExternal.value ? 'noopener noreferrer' : undefined);

const cleanHost = computed(() => {
  if (!isExternal.value)
    return props.to;
  try {
    return new URL(props.to).hostname.replace(/^www\./, '');
  } catch {
    return props.to;
  }
});

const { fetchPreview } = useLinkPreview();
const data = ref<LinkPreviewPayload | null>(null);
const loading = ref(false);
const isMounted = ref(false);
const imageFailed = ref(false);

async function loadPreview() {
  if (!shouldPreview.value || data.value || loading.value)
    return;
  loading.value = true;
  data.value = await fetchPreview(props.to);
  loading.value = false;
}

onMounted(() => {
  isMounted.value = true;
  if (props.prefetch && shouldPreview.value) {
    loadPreview();
  }
});
</script>

<template>
  <!-- External Link with ProseA-style Theme-Aware Popover -->
  <template v-if="isExternal">
    <UPopover
      v-if="isMounted && shouldPreview"
      mode="hover"
      arrow
      :open-delay="220"
      :close-delay="120"
      :content="{
        side: 'top',
        align: 'center',
        sideOffset: 10,
        collisionPadding: 16,
      }"
      :ui="{
        content: 'w-80 sm:w-96 p-0 rounded-none border border-default bg-white/95 dark:bg-neutral-950/95 backdrop-blur-md shadow-xl overflow-visible z-50',
        arrow: 'fill-white dark:fill-neutral-950 stroke-default',
      }"
    >
      <a
        :href="to"
        :target="resolvedTarget"
        :rel="resolvedRel"
        data-link-preview-handled
        v-bind="$attrs"
        :class="[
          underline && 'group relative inline-flex items-baseline gap-1 font-medium text-highlighted hover:text-primary focus-visible:text-primary transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
        ]"
        @pointerenter="loadPreview"
        @focus="loadPreview"
      >
        <span
          v-if="underline"
          class="relative inline-block after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-full after:bg-primary after:origin-left after:scale-x-0 group-hover:after:scale-x-100 group-focus-visible:after:scale-x-100 after:transition-transform after:duration-300 after:ease-out"
        >
          <slot />
        </span>
        <slot v-else />

        <UIcon
          v-if="icon"
          name="i-lucide-arrow-up-right"
          class="size-3.5 shrink-0 self-center text-primary/80 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </a>

      <template #content>
        <a
          :href="to"
          :target="resolvedTarget"
          :rel="resolvedRel"
          data-link-preview-handled
          class="block overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary"
        >
          <div
            v-if="loading && !data"
            class="p-4 space-y-2.5"
          >
            <div class="flex items-center gap-2">
              <USkeleton class="size-4 rounded-none" />
              <USkeleton class="h-3 w-28 rounded-none" />
            </div>
            <USkeleton class="h-4 w-3/4 rounded-none" />
            <USkeleton class="h-3 w-full rounded-none" />
            <USkeleton class="h-3 w-2/3 rounded-none" />
          </div>

          <div v-else>
            <div
              v-if="data?.image && !imageFailed"
              class="aspect-[1.91/1] w-full overflow-hidden border-b border-default bg-muted/20"
            >
              <img
                :src="data.image"
                :alt="data.title"
                loading="lazy"
                class="h-full w-full object-cover object-top"
                @error="imageFailed = true"
              >
            </div>

            <div class="p-3.5 sm:p-4 space-y-1.5">
              <div class="flex items-center justify-between gap-2">
                <div class="flex items-center gap-2 min-w-0">
                  <img
                    v-if="data?.favicon"
                    :src="data.favicon"
                    alt=""
                    class="size-3.5 shrink-0 object-contain"
                    @error="($event.target as HTMLImageElement).style.display = 'none'"
                  >
                  <span class="font-mono text-[10px] uppercase tracking-wider text-primary truncate">
                    {{ data?.siteName || cleanHost }}
                  </span>
                </div>

                <UIcon
                  name="i-lucide-external-link"
                  class="size-3 text-muted shrink-0"
                  aria-hidden="true"
                />
              </div>

              <p class="font-display text-xs sm:text-sm font-bold text-highlighted leading-snug line-clamp-2">
                {{ data?.title || cleanHost }}
              </p>

              <p
                v-if="data?.description"
                class="text-xs text-muted leading-relaxed line-clamp-2"
              >
                {{ data.description }}
              </p>

              <p class="pt-1 font-mono text-[10px] text-muted/80 truncate">
                {{ data?.hostname || cleanHost }}
              </p>
            </div>
          </div>
        </a>
      </template>
    </UPopover>

    <!-- SSR / Pre-Hydration or Preview-Disabled Fallback -->
    <a
      v-else
      :href="to"
      :target="resolvedTarget"
      :rel="resolvedRel"
      :data-preview="preview ? undefined : 'false'"
      v-bind="$attrs"
      :class="[
        underline && 'group relative inline-flex items-baseline gap-1 font-medium text-highlighted hover:text-primary focus-visible:text-primary transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
      ]"
    >
      <span
        v-if="underline"
        class="relative inline-block after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-full after:bg-primary after:origin-left after:scale-x-0 group-hover:after:scale-x-100 group-focus-visible:after:scale-x-100 after:transition-transform after:duration-300 after:ease-out"
      >
        <slot />
      </span>
      <slot v-else />

      <UIcon
        v-if="icon"
        name="i-lucide-arrow-up-right"
        class="size-3.5 shrink-0 self-center text-primary/80 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
    </a>
  </template>

  <!-- Internal / Anchor Link -->
  <BaseNuxtLink
    v-else
    :to="to"
    :target="target"
    v-bind="$attrs"
    :class="[
      underline && 'group relative inline-block font-medium text-highlighted hover:text-primary focus-visible:text-primary transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
    ]"
  >
    <span
      v-if="underline"
      class="relative inline-block after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-full after:bg-primary after:origin-left after:scale-x-0 group-hover:after:scale-x-100 group-focus-visible:after:scale-x-100 after:transition-transform after:duration-300 after:ease-out"
    >
      <slot />
    </span>
    <slot v-else />
  </BaseNuxtLink>
</template>
