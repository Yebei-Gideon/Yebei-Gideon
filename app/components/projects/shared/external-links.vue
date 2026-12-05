<script setup lang="ts">
import type { ProjectLinkType } from '~/types/project';

defineOptions({
  name: 'ProjectsSharedExternalLinks',
});

const props = withDefaults(defineProps<{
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

const gridCols = computed(() => {
  const count = props.links.length;
  if (count === 1)
    return 'grid-cols-1';
  if (count === 2)
    return 'grid-cols-1 sm:grid-cols-2';
  return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';
});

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

function formatLinkHost(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}
</script>

<template>
  <div v-if="links.length > 0">
    <div
      v-if="compact"
      class="inline-flex items-center border border-default divide-x divide-default bg-default/40"
    >
      <UTooltip
        v-for="link in links"
        :key="link.url"
        :text="link.label"
      >
        <NuxtLink
          :to="link.url"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="`${link.label} for ${projectTitle} (opens in a new tab)`"
          class="inline-flex items-center justify-center size-8 text-muted hover:text-primary hover:bg-primary/10 transition-colors no-underline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
          @click.stop
        >
          <UIcon
            :name="resolveLinkIcon(link.type)"
            class="size-3.5 shrink-0"
            aria-hidden="true"
          />
          <span class="sr-only">{{ link.label }} (opens in a new tab)</span>
        </NuxtLink>
      </UTooltip>
    </div>

    <div
      v-else
      class="grid border border-default bg-transparent"
      :class="gridCols"
    >
      <NuxtLink
        v-for="(link, idx) in links"
        :key="link.url"
        :to="link.url"
        target="_blank"
        rel="noopener noreferrer"
        :aria-label="`${link.label} for ${projectTitle} (opens in a new tab)`"
        class="group/link px-4 py-3.5 sm:px-5 sm:py-4 flex items-center justify-between gap-4 bg-transparent hover:bg-default/40 transition-colors no-underline border-default focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
        :class="[
          idx > 0 ? 'max-sm:border-t' : '',
          idx % 2 === 1 ? 'sm:border-l' : '',
          idx >= 2 ? 'sm:max-lg:border-t' : '',
          idx > 0 ? 'lg:border-l' : '',
          idx >= 3 ? 'lg:border-t' : '',
        ]"
      >
        <div class="flex items-start gap-3 min-w-0">
          <UIcon
            :name="resolveLinkIcon(link.type)"
            class="size-4 shrink-0 mt-0.5 transition-colors"
            :class="idx === 0 ? 'text-primary' : 'text-muted group-hover/link:text-primary'"
            aria-hidden="true"
          />

          <div class="min-w-0 font-mono">
            <p
              class="text-xs font-semibold uppercase tracking-wider truncate transition-colors"
              :class="idx === 0 ? 'text-primary' : 'text-highlighted group-hover/link:text-primary'"
            >
              {{ link.label }}
            </p>
            <p class="text-[11px] text-muted mt-0.5 truncate">
              {{ formatLinkHost(link.url) }}
            </p>
          </div>
        </div>

        <UIcon
          name="i-lucide-arrow-up-right"
          class="size-4 shrink-0 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
          :class="idx === 0 ? 'text-primary' : 'text-muted group-hover/link:text-primary'"
          aria-hidden="true"
        />
        <span class="sr-only">(opens in a new tab)</span>
      </NuxtLink>
    </div>
  </div>
</template>
