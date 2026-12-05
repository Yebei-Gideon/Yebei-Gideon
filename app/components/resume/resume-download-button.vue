<script setup lang="ts">
import { triggerResumePrint } from '~/utils/resume/reseume-print';

defineOptions({ name: 'ResumeDownloadButton' });

const props = withDefaults(defineProps<{
  filename?: string;
}>(), {
  filename: 'Gideon-Yebei-Resume.pdf',
});

const containerRef = ref<HTMLElement | null>(null);
const position = ref<{ x: number; y: number } | null>(null);
const isDragging = ref(false);

let activePointerId: number | null = null;
let startPointerX = 0;
let startPointerY = 0;
let startElX = 0;
let startElY = 0;
let hasMoved = false;

function clampToViewport(x: number, y: number) {
  if (!containerRef.value || typeof window === 'undefined')
    return { x, y };

  const rect = containerRef.value.getBoundingClientRect();
  const margin = 12;
  const maxX = Math.max(margin, window.innerWidth - rect.width - margin);
  const maxY = Math.max(margin, window.innerHeight - rect.height - margin);

  return {
    x: Math.min(Math.max(margin, x), maxX),
    y: Math.min(Math.max(margin, y), maxY),
  };
}

function onPointerDown(event: PointerEvent) {
  if (event.button !== 0 && event.pointerType === 'mouse')
    return;
  if (!containerRef.value)
    return;

  const rect = containerRef.value.getBoundingClientRect();
  activePointerId = event.pointerId;
  startPointerX = event.clientX;
  startPointerY = event.clientY;
  startElX = position.value ? position.value.x : rect.left;
  startElY = position.value ? position.value.y : rect.top;
  hasMoved = false;
  isDragging.value = true;
}

function onPointerMove(event: PointerEvent) {
  if (!isDragging.value || event.pointerId !== activePointerId)
    return;

  const dx = event.clientX - startPointerX;
  const dy = event.clientY - startPointerY;

  if (!hasMoved && Math.hypot(dx, dy) > 5) {
    hasMoved = true;
    containerRef.value?.setPointerCapture(event.pointerId);
  }

  if (hasMoved)
    position.value = clampToViewport(startElX + dx, startElY + dy);
}

function onPointerUp(event: PointerEvent) {
  if (!isDragging.value || event.pointerId !== activePointerId)
    return;

  isDragging.value = false;
  activePointerId = null;

  if (containerRef.value?.hasPointerCapture(event.pointerId))
    containerRef.value.releasePointerCapture(event.pointerId);
}

function handlePrint() {
  if (hasMoved) {
    hasMoved = false;
    return;
  }
  triggerResumePrint(props.filename);
}

function handleResize() {
  if (position.value)
    position.value = clampToViewport(position.value.x, position.value.y);
}

onMounted(() => {
  window.addEventListener('resize', handleResize);
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize);
});

const floatingStyle = computed(() => {
  if (!position.value)
    return undefined;
  return {
    left: `${position.value.x}px`,
    top: `${position.value.y}px`,
    right: 'auto',
    bottom: 'auto',
  };
});
</script>

<template>
  <div
    ref="containerRef"
    :style="floatingStyle"
    class="no-print fixed bottom-14 right-6 z-50 select-none touch-none shadow-lg border border-default bg-default/95 backdrop-blur-md transition-shadow"
    :class="isDragging ? 'cursor-grabbing shadow-xl ring-1 ring-primary' : 'cursor-grab'"
    @pointerdown="onPointerDown"
    @pointermove="onPointerMove"
    @pointerup="onPointerUp"
    @pointercancel="onPointerUp"
  >
    <div class="flex items-stretch">
      <span
        aria-hidden="true"
        title="Drag to reposition"
        class="px-2 flex items-center justify-center border-r border-default bg-muted/50 text-muted hover:text-highlighted"
      >
        <UIcon
          name="i-lucide-grip-vertical"
          class="size-3.5"
        />
      </span>

      <UTooltip text="Drag to move · Click to save as PDF">
        <UButton
          type="button"
          color="primary"
          variant="solid"
          size="md"
          icon="i-lucide-download"
          aria-label="Download Resume as PDF (opens print dialog)"
          class="rounded-none cursor-pointer"
          @click="handlePrint"
        >
          Download PDF
        </UButton>
      </UTooltip>
    </div>
  </div>
</template>
