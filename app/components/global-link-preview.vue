<script setup lang="ts">
import type { LinkPreviewPayload } from '~/composables/use-link-preview';

defineOptions({
  name: 'GlobalLinkPreview',
});

const { fetchPreview } = useLinkPreview();

const activeAnchor = ref<HTMLAnchorElement | null>(null);
const data = ref<LinkPreviewPayload | null>(null);
const loading = ref(false);
const visible = ref(false);
const placedBelow = ref(false);
const imageFailed = ref(false);
const coords = reactive({ top: 0, left: 0 });

let openTimer: ReturnType<typeof setTimeout> | null = null;
let closeTimer: ReturnType<typeof setTimeout> | null = null;

function cancelClose() {
  if (closeTimer) {
    clearTimeout(closeTimer);
    closeTimer = null;
  }
}

const cleanHost = computed(() => {
  const href = activeAnchor.value?.href ?? '';
  if (!href)
    return '';
  try {
    return new URL(href).hostname.replace(/^www\./, '');
  } catch {
    return href;
  }
});

function positionPopover(anchor: HTMLAnchorElement) {
  const rect = anchor.getBoundingClientRect();
  const popoverWidth = Math.min(384, window.innerWidth - 32);
  const centeredLeft = rect.left + rect.width / 2 - popoverWidth / 2;
  const left = Math.min(
    Math.max(16, centeredLeft),
    window.innerWidth - popoverWidth - 16,
  );
  const placeBelow = rect.top < 260;
  const top = placeBelow
    ? rect.bottom + 10
    : rect.top - 10;

  coords.left = left;
  coords.top = top;
  return placeBelow;
}

async function showForAnchor(anchor: HTMLAnchorElement) {
  const href = anchor.href;
  if (!href || !/^https?:\/\//i.test(href))
    return;

  cancelClose();

  activeAnchor.value = anchor;
  imageFailed.value = false;
  placedBelow.value = positionPopover(anchor);
  data.value = null;
  loading.value = true;
  visible.value = true;

  const result = await fetchPreview(href);

  if (activeAnchor.value === anchor) {
    loading.value = false;
    data.value = result;
    placedBelow.value = positionPopover(anchor);
  }
}

function scheduleOpen(anchor: HTMLAnchorElement) {
  if (openTimer)
    clearTimeout(openTimer);
  cancelClose();

  openTimer = setTimeout(() => {
    showForAnchor(anchor);
  }, 220);
}

function scheduleClose() {
  if (openTimer)
    clearTimeout(openTimer);
  closeTimer = setTimeout(() => {
    visible.value = false;
    activeAnchor.value = null;
  }, 120);
}

function findExternalAnchor(target: EventTarget | null): HTMLAnchorElement | null {
  if (!(target instanceof Element))
    return null;

  const anchor = target.closest('a[href]');
  if (!(anchor instanceof HTMLAnchorElement))
    return null;

  const rawHref = anchor.getAttribute('href') ?? '';
  if (!/^https?:\/\//i.test(rawHref))
    return null;

  if (anchor.closest('[data-link-preview-handled]'))
    return null;

  if (anchor.dataset.preview === 'false')
    return null;

  return anchor;
}

function onPointerOver(event: MouseEvent) {
  const anchor = findExternalAnchor(event.target);
  if (!anchor)
    return;
  if (anchor === activeAnchor.value && visible.value) {
    cancelClose();
    return;
  }
  scheduleOpen(anchor);
}

function onPointerOut(event: MouseEvent) {
  const anchor = findExternalAnchor(event.target);
  if (!anchor)
    return;
  const related = event.relatedTarget;
  if (related instanceof Node && anchor.contains(related))
    return;
  scheduleClose();
}

function onFocusIn(event: FocusEvent) {
  const anchor = findExternalAnchor(event.target);
  if (anchor)
    scheduleOpen(anchor);
}

function onFocusOut(event: FocusEvent) {
  const anchor = findExternalAnchor(event.target);
  if (anchor)
    scheduleClose();
}

function onScroll() {
  if (visible.value) {
    visible.value = false;
    activeAnchor.value = null;
  }
}

onMounted(() => {
  document.addEventListener('mouseover', onPointerOver, { passive: true });
  document.addEventListener('mouseout', onPointerOut, { passive: true });
  document.addEventListener('focusin', onFocusIn, { passive: true });
  document.addEventListener('focusout', onFocusOut, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });
});

onBeforeUnmount(() => {
  document.removeEventListener('mouseover', onPointerOver);
  document.removeEventListener('mouseout', onPointerOut);
  document.removeEventListener('focusin', onFocusIn);
  document.removeEventListener('focusout', onFocusOut);
  window.removeEventListener('scroll', onScroll);
  if (openTimer)
    clearTimeout(openTimer);
  cancelClose();
});
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-150 ease-out"
      enter-from-class="opacity-0 scale-[0.98]"
      enter-to-class="opacity-100 scale-100"
      leave-active-class="transition duration-100 ease-in"
      leave-from-class="opacity-100 scale-100"
      leave-to-class="opacity-0 scale-[0.98]"
    >
      <div
        v-if="visible && activeAnchor"
        role="tooltip"
        class="fixed z-50 w-80 sm:w-96 p-0 rounded-none border border-default bg-white/95 dark:bg-neutral-950/95 backdrop-blur-md shadow-xl overflow-hidden text-left pointer-events-auto"
        :style="{
          left: `${coords.left}px`,
          top: `${coords.top}px`,
          transform: placedBelow ? 'translateY(0)' : 'translateY(-100%)',
        }"
        @mouseenter="cancelClose"
        @mouseleave="scheduleClose"
      >
        <a
          :href="activeAnchor.href"
          target="_blank"
          rel="noopener noreferrer"
          data-link-preview-handled
          class="block overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary"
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
      </div>
    </Transition>
  </Teleport>
</template>
