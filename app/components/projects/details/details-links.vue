<script setup lang="ts">
import type {
  Project,
  ProjectLinkType,
} from '~/types/project';

defineOptions({
  name: 'ProjectsDetailsLinks',
});

const props = defineProps<{
  links: Project['links'];
  projectTitle: string;
}>();

const LINK_META: Record<ProjectLinkType, { label: string; icon: string }> = {
  live: { label: 'Live Deployment', icon: 'i-lucide-arrow-up-right' },
  demo: { label: 'Interactive Demo', icon: 'i-lucide-play' },
  github: { label: 'Source Repository', icon: 'i-simple-icons-github' },
  documentation: { label: 'Documentation', icon: 'i-lucide-book-open' },
  article: { label: 'Technical Article', icon: 'i-lucide-file-text' },
  other: { label: 'Reference Link', icon: 'i-lucide-link' },
};

function getLinkMeta(type: ProjectLinkType) {
  return LINK_META[type] ?? LINK_META.other;
}

function isPrimaryLink(type: ProjectLinkType, idx: number): boolean {
  const hasLive = props.links.some(link => link.type === 'live');
  return hasLive
    ? type === 'live'
    : idx === 0;
}

function formatCleanUrl(url: string): string {
  try {
    const parsed = new URL(url);
    const path = parsed.pathname === '/'
      ? ''
      : parsed.pathname.replace(/\/$/, '');
    return `${parsed.hostname}${path}`;
  } catch {
    return url;
  }
}
</script>

<template>
  <section
    v-if="links.length > 0"
    aria-labelledby="case-study-links-heading"
    class="pt-8 sm:pt-10 md:pt-12"
  >
    <div class="border-y border-x-0 sm:border border-default">
      <!-- Section Header -->
      <div class="px-4 py-5 sm:px-8 sm:py-6 border-b border-default flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div class="space-y-1">
          <p class="font-mono text-[11px] uppercase tracking-widest text-primary">
            Project Resources &amp; Links
          </p>
          <h2
            id="case-study-links-heading"
            class="text-xl sm:text-2xl font-bold tracking-tight text-highlighted"
          >
            Deployments, repositories, and references.
          </h2>
        </div>

        <p class="font-mono text-xs text-muted">
          {{ links.length }} {{ links.length === 1 ? 'resource' : 'resources' }}
        </p>
      </div>

      <!-- Structured Link Tiles -->
      <ul
        :aria-label="`External resources for ${projectTitle}`"
        class="grid grid-cols-1 sm:grid-cols-2"
      >
        <li
          v-for="(link, idx) in links"
          :key="`${link.type}-${link.url}`"
          class="border-default"
          :class="[
            idx > 0 ? 'border-t sm:border-t-0' : '',
            idx % 2 === 1 ? 'sm:border-l' : '',
            idx >= 2 ? 'sm:border-t' : '',
          ]"
        >
          <a
            :href="link.url"
            target="_blank"
            rel="noopener noreferrer"
            :aria-label="`${link.label} (${projectTitle}) - opens in new tab`"
            class="group h-full p-4 sm:px-8 sm:py-5 flex items-center justify-between gap-4 transition-colors hover:bg-default/35 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary"
          >
            <div class="min-w-0 space-y-1">
              <div class="flex items-center gap-2">
                <span
                  class="font-mono text-[10px] uppercase tracking-wider px-1.5 py-0.5 border"
                  :class="isPrimaryLink(link.type, idx)
                    ? 'border-primary/40 bg-primary/10 text-primary font-semibold'
                    : 'border-default bg-default/40 text-muted'"
                >
                  {{ getLinkMeta(link.type).label }}
                </span>
              </div>

              <p class="font-mono text-xs sm:text-sm font-semibold text-highlighted group-hover:text-primary transition-colors truncate">
                {{ link.label }}
              </p>

              <p class="font-mono text-[11px] text-muted truncate">
                {{ formatCleanUrl(link.url) }}
              </p>
            </div>

            <div
              class="size-9 shrink-0 border flex items-center justify-center transition-colors"
              :class="isPrimaryLink(link.type, idx)
                ? 'border-primary bg-primary text-inverted'
                : 'border-default bg-default/30 text-muted group-hover:border-primary/50 group-hover:text-primary'"
            >
              <UIcon
                :name="getLinkMeta(link.type).icon"
                class="size-4"
                aria-hidden="true"
              />
            </div>
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>
