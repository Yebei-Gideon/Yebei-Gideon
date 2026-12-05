<script setup lang="ts">
import { useClipboard } from '@vueuse/core';

const props = withDefaults(defineProps<{
  code?: string;
  language?: string;
  filename?: string;
  highlights?: number[];
  meta?: string;
  class?: string;
}>(), {
  code: '',
  language: undefined,
  filename: undefined,
  highlights: () => [],
  meta: undefined,
  class: undefined,
});

const { copy, copied } = useClipboard({
  source: () => props.code,
});

const headerLabel = computed(() => props.filename || props.language || 'code');
</script>

<template>
  <div class="my-6 border border-default bg-neutral-950/70 overflow-hidden">
    <div class="px-4 py-2 border-b border-default bg-default/30 flex items-center justify-between gap-2">
      <span class="font-mono text-[11px] uppercase tracking-wider text-muted truncate">
        {{ headerLabel }}
      </span>

      <UButton
        v-if="code"
        type="button"
        color="neutral"
        variant="ghost"
        size="xs"
        :icon="copied ? 'i-lucide-check' : 'i-lucide-copy'"
        class="rounded-none font-mono text-[11px] uppercase tracking-wider"
        @click="copy(code)"
      >
        {{ copied ? 'Copied' : 'Copy' }}
      </UButton>
    </div>

    <pre
      :class="props.class"
      class="p-4 overflow-x-auto font-mono text-xs sm:text-[13px] leading-relaxed text-highlighted [&_code]:border-0 [&_code]:bg-transparent [&_code]:p-0"
    ><slot /></pre>
  </div>
</template>
