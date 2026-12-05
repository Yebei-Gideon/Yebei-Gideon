<script setup lang="ts">
import type { ProjectLinkType } from '~/types/project';

defineOptions({
  name: 'ProjectsSharedExternalLinks',
});

withDefaults(defineProps<{
  links: ProjectExternalLinkItem[];
  projectTitle: string;
  compact?: boolean;
}>(), {
  compact: false,
});

export interface ProjectExternalLinkItem {
  label: string;
  url: string;
  type: ProjectLinkType;
}

function resolveLinkIcon(type: ProjectLinkType): string {
  switch (type) {
    case 'github':
      return 'i-simple-icons-github';
    case 'live':
    case 'demo':
      return 'i-lucide-globe';
    case 'documentation':
      return 'i-lucide-book-open';
    case 'article':
      return 'i-lucide-file-text';
    default:
      return 'i-lucide-link-2';
  }
}
</script>

<template>
  <div
    v-if="links.length > 0"
    class="flex flex-wrap items-center gap-2"
  >
    <template v-if="compact">
      <NuxtLink
        v-for="link in links"
        :key="link.url"
        :to="link.url"
        target="_blank"
        rel="noopener noreferrer"
        :icon="false"
        :underline="false"
        :aria-label="`${link.label} for ${projectTitle} (opens in a new tab)`"
        class="inline-flex items-center justify-center size-8 border border-default bg-default/40 text-muted hover:text-primary hover:border-primary hover:bg-primary/5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        @click.stop
      >
        <UIcon
          :name="resolveLinkIcon(link.type)"
          class="size-3.5 shrink-0"
          aria-hidden="true"
        />
        <span class="sr-only">{{ link.label }} (opens in a new tab)</span>
      </NuxtLink>
    </template>

    <template v-else>
      <NuxtLink
        v-for="(link, idx) in links"
        :key="link.url"
        :to="link.url"
        target="_blank"
        rel="noopener noreferrer"
        :icon="false"
        :underline="false"
        :aria-label="`${link.label} for ${projectTitle} (opens in a new tab)`"
        class="group/link inline-flex items-center justify-center gap-2.5 min-h-10 px-4 border font-mono text-xs uppercase tracking-wider transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        :class="
          idx === 0
            ? 'border-primary bg-primary text-inverted font-semibold hover:bg-primary/90'
            : 'border-default bg-default/40 text-highlighted hover:border-primary hover:text-primary hover:bg-primary/5'
        "
      >
        <UIcon
          :name="resolveLinkIcon(link.type)"
          class="size-3.5 shrink-0"
          aria-hidden="true"
        />
        <span>{{ link.label }}</span>
        <UIcon
          name="i-lucide-arrow-up-right"
          class="size-3.5 shrink-0 opacity-85 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
          aria-hidden="true"
        />
        <span class="sr-only">(opens in a new tab)</span>
      </NuxtLink>
    </template>
  </div>
</template>
