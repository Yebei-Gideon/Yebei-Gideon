<script setup lang="ts">
import { formatExperienceDateRange } from '~/utils/experience/experience-dates';
import {
  formatEmploymentType,
  formatExperienceType,
  formatWorkMode,
} from '~/utils/experience/experience-metadata';
import { useEditorialMotion } from '~/utils/motion/presets';

const route = useRoute();
const mdcComponents = useMdcProseComponents();
const { fadeUp } = useEditorialMotion();

const slugSegments = computed(() => {
  const raw = route.params.slug;
  return Array.isArray(raw)
    ? raw.filter(Boolean)
    : raw
      ? [raw]
      : [];
});

const contentPath = computed(() => `/experience/${slugSegments.value.join('/')}`);

const { data: entry } = await useAsyncData(
  () => `experience-detail-${contentPath.value}`,
  () => queryCollection('experience').path(contentPath.value).first(),
);

if (!entry.value || entry.value.visibility !== 'published' || !entry.value.hasDetailPage) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Experience record not found',
    fatal: true,
  });
}

const { entries: allPublished } = await useExperienceEntries();

const detailEntries = computed(() =>
  allPublished.value.filter(item => item.hasDetailPage));

const adjacent = computed(() => {
  const idx = detailEntries.value.findIndex(item => item.path === entry.value?.path);
  return {
    prev: idx > 0
      ? detailEntries.value[idx - 1]
      : null,
    next: idx >= 0 && idx < detailEntries.value.length - 1
      ? detailEntries.value[idx + 1]
      : null,
  };
});

const dateRangeLabel = computed(() =>
  entry.value
    ? formatExperienceDateRange({
        startDate: entry.value.startDate,
        endDate: entry.value.endDate,
        current: entry.value.current,
        datePrecision: entry.value.datePrecision,
      })
    : null);

const employmentLabel = computed(() => formatEmploymentType(entry.value?.employmentType));
const workModeLabel = computed(() => formatWorkMode(entry.value?.workMode));

const combinedDetails = computed(() => {
  const resp = entry.value?.responsibilities ?? [];
  const contrib = entry.value?.contributions ?? [];
  const ach = entry.value?.achievements ?? [];
  return resp.length > 0
    ? [
        ...resp,
        ...ach,
      ]
    : [
        ...contrib,
        ...ach,
      ];
});

const combinedCapabilities = computed(() => {
  const items = [
    ...(entry.value?.technologies ?? []),
    ...(entry.value?.skills ?? []),
  ];
  return Array.from(new Set(items));
});

function getCapabilityCellClasses(idx: number, total: number): string {
  if (total <= 1)
    return '';

  const classes: string[] = [];

  if (total === 2) {
    if (idx === 0)
      classes.push('border-r');
    return classes.join(' ');
  }

  const rem2 = total % 2;
  const rem3 = total % 3;
  const isLastOddMobile = rem2 === 1 && idx === total - 1;

  if (isLastOddMobile)
    classes.push('max-sm:col-span-2');

  if (rem3 === 1 && idx === total - 1)
    classes.push('sm:col-span-3');
  else if (rem3 === 2 && idx === total - 1)
    classes.push('sm:col-span-2');

  if (idx >= 2)
    classes.push('max-sm:border-t');
  if (idx >= 3)
    classes.push('sm:border-t');

  if (idx % 2 === 0 && !isLastOddMobile)
    classes.push('max-sm:border-r');

  const isTrailingDesktop = (idx % 3 === 2) || (idx === total - 1);
  if (!isTrailingDesktop)
    classes.push('sm:border-r');

  return classes.join(' ');
}

useSeoMeta({
  title: () => entry.value?.seo?.title || `${entry.value?.role} - ${entry.value?.organization}`,
  description: () => entry.value?.seo?.description || entry.value?.description || '',
});

useSchemaOrg([
  defineWebPage({
    name: () => `${entry.value?.role} - ${entry.value?.organization}`,
    description: () => entry.value?.description || '',
  }),
  defineBreadcrumb({
    itemListElement: [
      { name: 'Home', item: '/' },
      { name: 'Experience', item: '/experience' },
      {
        name: () => entry.value?.organization || 'Record',
      },
    ],
  }),
]);
</script>

<template>
  <UContainer
    v-if="entry"
    class="max-w-7xl px-0 sm:px-6 lg:px-8 pb-20"
  >
    <!-- Architectural Record Header -->
    <header
      v-motion="fadeUp(0)"
      class="pt-0 sm:pt-6 md:pt-8 lg:pt-12"
    >
      <div class="border-b border-x-0 border-t-0 sm:border border-default bg-transparent">
        <!-- Breadcrumb & Status Bar -->
        <div class="px-4 py-3 sm:px-8 border-b border-default bg-muted/40 flex flex-wrap items-center justify-between gap-3">
          <nav
            aria-label="Breadcrumb"
            class="flex flex-wrap items-center gap-2 font-mono text-xs text-muted"
          >
            <NuxtLink
              to="/"
              class="hover:text-primary transition-colors"
            >
              Home
            </NuxtLink>
            <span aria-hidden="true">/</span>
            <NuxtLink
              to="/experience"
              class="hover:text-primary transition-colors"
            >
              Experience
            </NuxtLink>
            <span aria-hidden="true">/</span>
            <span
              aria-current="page"
              class="text-highlighted font-medium"
            >
              {{ entry.organization }}
            </span>
          </nav>

          <div class="flex flex-wrap items-center gap-2 font-mono text-[10.5px] uppercase tracking-wider">
            <span class="px-2 py-0.5 border border-primary/40 bg-primary/10 text-primary font-semibold">
              {{ formatExperienceType(entry.type) }}
            </span>
            <span
              v-if="entry.current"
              class="inline-flex items-center gap-1.5 px-2 py-0.5 border border-primary/40 bg-primary/10 text-primary font-semibold"
            >
              <span
                aria-hidden="true"
                class="inline-block size-1.5 bg-primary"
              />
              Current
            </span>
          </div>
        </div>

        <!-- Primary Role & Organization Hero -->
        <div class="px-4 py-8 sm:px-8 sm:py-10 md:px-12 md:py-12 space-y-4">
          <h1 class="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-highlighted leading-[1.12]">
            {{ entry.role }}
          </h1>

          <div class="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs sm:text-sm text-muted">
            <a
              v-if="entry.organizationWebsite"
              :href="entry.organizationWebsite"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1 font-semibold text-highlighted hover:text-primary transition-colors underline-offset-4 hover:underline"
            >
              <span>{{ entry.organizationName || entry.organization }}</span>
              <UIcon
                name="i-lucide-arrow-up-right"
                mode="svg"
                class="size-3.5 text-primary shrink-0"
                aria-hidden="true"
              />
            </a>
            <span
              v-else
              class="font-semibold text-highlighted"
            >
              {{ entry.organizationName || entry.organization }}
            </span>

            <template v-if="entry.category">
              <span aria-hidden="true">·</span>
              <span>{{ entry.category }}</span>
            </template>
          </div>

          <p class="max-w-3xl text-base sm:text-lg text-muted leading-relaxed">
            {{ entry.description }}
          </p>
        </div>

        <!-- Structured Metadata Bento Strip -->
        <dl class="border-t border-default bg-transparent grid grid-cols-1 sm:grid-cols-3">
          <div class="px-4 py-3 sm:px-8 border-b sm:border-b-0 sm:border-r border-default flex items-center justify-between sm:flex-col sm:items-start gap-1">
            <dt class="font-mono text-[10px] uppercase tracking-wider text-muted">
              Timeline
            </dt>
            <dd class="font-mono text-xs text-highlighted font-medium">
              {{ dateRangeLabel || 'Ongoing' }}
            </dd>
          </div>

          <div class="px-4 py-3 sm:px-8 border-b sm:border-b-0 sm:border-r border-default flex items-center justify-between sm:flex-col sm:items-start gap-1">
            <dt class="font-mono text-[10px] uppercase tracking-wider text-muted">
              Engagement
            </dt>
            <dd class="font-mono text-xs text-highlighted font-medium">
              {{ [employmentLabel, workModeLabel].filter(Boolean).join(' · ') || formatExperienceType(entry.type) }}
            </dd>
          </div>

          <div class="px-4 py-3 sm:px-8 flex items-center justify-between sm:flex-col sm:items-start gap-1">
            <dt class="font-mono text-[10px] uppercase tracking-wider text-muted">
              Location
            </dt>
            <dd class="font-mono text-xs text-highlighted font-medium">
              {{ entry.location || entry.organizationLocation || 'Remote' }}
            </dd>
          </div>
        </dl>
      </div>
    </header>

    <!-- Structured Scope & Capabilities -->
    <section
      v-if="combinedDetails.length > 0 || combinedCapabilities.length > 0"
      v-motion="fadeUp(60)"
      aria-label="Role scope and technical stack"
      class="pt-8 sm:pt-10"
    >
      <div class="border-y border-x-0 sm:border border-default bg-transparent">
        <div
          v-if="combinedDetails.length > 0"
          class="p-5 sm:p-8 space-y-3"
        >
          <h2 class="font-mono text-xs uppercase tracking-widest text-primary font-semibold">
            Responsibilities &amp; Scope
          </h2>
          <ul class="pl-5 list-[square] space-y-2 text-sm sm:text-[15px] text-default leading-relaxed marker:text-primary">
            <li
              v-for="item in combinedDetails"
              :key="item"
            >
              {{ item }}
            </li>
          </ul>
        </div>

        <div
          v-if="combinedCapabilities.length > 0"
          :class="combinedDetails.length > 0 ? 'border-t border-default' : ''"
        >
          <div class="px-5 py-2.5 sm:px-8 border-b border-default bg-muted/40 flex items-center justify-between gap-2">
            <h2 class="font-mono text-[11px] uppercase tracking-wider font-semibold text-highlighted">
              Focus Areas &amp; Capabilities
            </h2>
            <span class="font-mono text-[10px] text-muted">
              {{ String(combinedCapabilities.length).padStart(2, '0') }}
            </span>
          </div>

          <ul
            class="grid bg-transparent"
            :class="combinedCapabilities.length === 1
              ? 'grid-cols-1'
              : combinedCapabilities.length === 2
                ? 'grid-cols-2'
                : 'grid-cols-2 sm:grid-cols-3'"
          >
            <li
              v-for="(item, idx) in combinedCapabilities"
              :key="item"
              class="bg-transparent border-default px-4 py-2.5 sm:px-8 font-mono text-xs text-highlighted flex items-center"
              :class="getCapabilityCellClasses(idx, combinedCapabilities.length)"
            >
              {{ item }}
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Markdown Narrative & Related Links -->
    <article
      v-motion="fadeUp(100)"
      class="pt-8 sm:pt-10"
    >
      <div class="border-y border-x-0 sm:border border-default bg-transparent">
        <div class="px-4 py-3 sm:px-8 border-b border-default bg-muted/40 flex items-center justify-between gap-2">
          <span class="font-mono text-xs uppercase tracking-widest text-primary font-semibold">
            Overview &amp; Context
          </span>
          <span
            v-if="entry.organizationDescription"
            class="hidden md:inline font-mono text-[11px] text-muted truncate max-w-md"
          >
            {{ entry.organizationName || entry.organization }}
          </span>
        </div>

        <div class="px-4 py-8 sm:px-8 sm:py-10 md:px-12 md:py-12">
          <ContentRenderer
            :value="entry"
            :components="mdcComponents"
          />
        </div>

        <!-- Related Projects & External Links Footer -->
        <div
          v-if="entry.relatedProjects?.length || entry.externalLinks?.length"
          class="px-4 py-4 sm:px-8 border-t border-default bg-muted/20 flex flex-wrap items-center justify-between gap-4"
        >
          <div
            v-if="entry.relatedProjects?.length"
            class="flex flex-wrap items-center gap-3"
          >
            <span class="font-mono text-[10.5px] uppercase tracking-wider text-muted">
              Related Projects:
            </span>
            <NuxtLink
              v-for="proj in entry.relatedProjects"
              :key="proj"
              :to="`/projects/${proj}`"
              class="inline-flex items-center gap-1 font-mono text-xs font-medium text-highlighted hover:text-primary transition-colors"
            >
              <span>{{ proj }}</span>
              <UIcon
                name="i-lucide-arrow-up-right"
                mode="svg"
                class="size-3.5 text-primary shrink-0"
                aria-hidden="true"
              />
            </NuxtLink>
          </div>

          <div
            v-if="entry.externalLinks?.length"
            class="flex flex-wrap items-center gap-3"
          >
            <a
              v-for="link in entry.externalLinks"
              :key="link.url"
              :href="link.url"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1 font-mono text-xs text-muted hover:text-primary transition-colors"
            >
              <span>{{ link.label }}</span>
              <UIcon
                name="i-lucide-external-link"
                mode="svg"
                class="size-3.5 shrink-0"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </article>

    <!-- Previous / Next Bento Navigation -->
    <nav
      v-if="adjacent.prev || adjacent.next"
      aria-label="Experience navigation"
      class="pt-8 sm:pt-10"
    >
      <div class="border-y border-x-0 sm:border border-default bg-transparent grid grid-cols-1 sm:grid-cols-2">
        <NuxtLink
          v-if="adjacent.prev"
          :to="adjacent.prev.path"
          class="group p-5 sm:p-7 bg-transparent hover:bg-muted/25 transition-colors space-y-1.5"
          :class="adjacent.next ? 'border-b sm:border-b-0 sm:border-r border-default' : 'sm:col-span-2'"
        >
          <span class="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-widest text-muted group-hover:text-primary transition-colors">
            <UIcon
              name="i-lucide-arrow-left"
              mode="svg"
              class="size-3.5 shrink-0"
              aria-hidden="true"
            />
            Previous Record
          </span>
          <p class="font-display text-base sm:text-lg font-bold text-highlighted group-hover:text-primary transition-colors">
            {{ adjacent.prev.role }} · {{ adjacent.prev.organization }}
          </p>
        </NuxtLink>

        <NuxtLink
          v-if="adjacent.next"
          :to="adjacent.next.path"
          class="group p-5 sm:p-7 bg-transparent hover:bg-muted/25 transition-colors space-y-1.5 sm:text-right flex flex-col sm:items-end"
          :class="!adjacent.prev ? 'sm:col-span-2' : ''"
        >
          <span class="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-widest text-muted group-hover:text-primary transition-colors">
            Next Record
            <UIcon
              name="i-lucide-arrow-right"
              mode="svg"
              class="size-3.5 shrink-0"
              aria-hidden="true"
            />
          </span>
          <p class="font-display text-base sm:text-lg font-bold text-highlighted group-hover:text-primary transition-colors">
            {{ adjacent.next.role }} · {{ adjacent.next.organization }}
          </p>
        </NuxtLink>
      </div>
    </nav>

    <ExperienceCta />
  </UContainer>
</template>
