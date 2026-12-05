<script setup lang="ts">
defineOptions({
  name: 'ProjectsSharedTechnologyBadge',
});

withDefaults(defineProps<{
  name: string;
  primary?: boolean;
  size?: 'xs' | 'sm';
  interactive?: boolean;
}>(), {
  primary: false,
  size: 'xs',
  interactive: false,
});

defineEmits<{
  select: [name: string];
}>();
</script>

<template>
  <component
    :is="interactive ? 'button' : 'span'"
    :type="interactive ? 'button' : undefined"
    class="inline-flex items-center gap-1.5 font-mono border transition-colors"
    :class="[
      size === 'xs' ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs',
      primary
        ? 'bg-primary/10 border-primary/40 text-highlighted font-medium'
        : 'bg-default/40 border-default text-default',
      interactive
        ? 'cursor-pointer hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'
        : '',
    ]"
    @click="interactive ? $emit('select', name) : undefined"
  >
    <span
      class="size-1.5 shrink-0"
      :class="primary ? 'bg-primary' : 'bg-muted/60'"
      aria-hidden="true"
    />
    <span>{{ name }}</span>
  </component>
</template>
