<script setup lang="ts">
import { useClipboard } from '@vueuse/core';

const codeRef = useTemplateRef<HTMLElement>('codeRef');
const toast = useToast();
const { copy, copied: _copied } = useClipboard();

const isInsidePre = ref(false);

onMounted(() => {
  isInsidePre.value = Boolean(codeRef.value?.closest('pre'));
});

async function handleCopy() {
  if (isInsidePre.value)
    return;

  const text = codeRef.value?.textContent?.trim() ?? '';
  if (!text)
    return;

  await copy(text);

  toast.add({
    title: 'Copied to clipboard',
    description: text.length > 48
      ? `${text.slice(0, 48)}…`
      : text,
    icon: 'i-lucide-check',
    color: 'primary',
    duration: 2000,
  });
}
</script>

<template>
  <code
    ref="codeRef"
    :role="isInsidePre ? undefined : 'button'"
    :tabindex="isInsidePre ? undefined : 0"
    :title="isInsidePre ? undefined : 'Click to copy'"
    class="font-mono text-[0.84em] px-1.5 py-0.5 bg-default/50 border border-default text-highlighted transition-colors"
    :class="!isInsidePre && 'cursor-pointer hover:border-primary/60 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'"
    @click="handleCopy"
    @keydown.enter.prevent="handleCopy"
    @keydown.space.prevent="handleCopy"
  >
    <slot />
  </code>
</template>
