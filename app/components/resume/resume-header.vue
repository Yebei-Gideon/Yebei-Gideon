<script setup lang="ts">
import { useClipboard } from '@vueuse/core';

import { formatDisplayUrl } from '~/utils/resume/resume-formatting';

defineOptions({ name: 'ResumeHeader' });

const props = defineProps<{
  name: string;
  headline: string;
  email: string;
  phone?: string;
  location?: string;
  website: string;
  socialLinks: Array<{ label: string; handle: string; url: string }>;
}>();

const toast = useToast();
const { copy, copied } = useClipboard();

async function copyEmail() {
  if (!props.email)
    return;
  await copy(props.email);
  toast.add({
    title: 'Email address copied',
    description: props.email,
    icon: 'i-lucide-check',
    color: 'primary',
    duration: 2200,
  });
}

interface ContactCell {
  label: string;
  value: string;
  href?: string;
  icon: string;
  external?: boolean;
  copyable?: boolean;
}

const contactCells = computed<ContactCell[]>(() => {
  const cells: ContactCell[] = [
    {
      label: 'Email',
      value: props.email,
      href: `mailto:${props.email}`,
      icon: 'i-lucide-mail',
      copyable: true,
    },
    {
      label: 'Website',
      value: formatDisplayUrl(props.website),
      href: props.website,
      icon: 'i-lucide-globe',
      external: true,
    },
  ];

  if (props.location) {
    cells.push({
      label: 'Location',
      value: props.location,
      icon: 'i-lucide-map-pin',
    });
  }

  if (props.phone) {
    cells.push({
      label: 'Phone',
      value: props.phone,
      href: `tel:${props.phone.replace(/\s+/g, '')}`,
      icon: 'i-lucide-phone',
    });
  }

  for (const link of props.socialLinks) {
    const lower = link.label.toLowerCase();
    const icon = lower.includes('github')
      ? 'i-simple-icons-github'
      : lower.includes('linkedin')
        ? 'i-simple-icons-linkedin'
        : lower.includes('x') || lower.includes('twitter')
          ? 'i-simple-icons-x'
          : 'i-lucide-arrow-up-right';

    cells.push({
      label: link.label,
      value: link.handle,
      href: link.url,
      icon,
      external: true,
    });
  }

  return cells;
});

function getContactSpanClass(idx: number, total: number): string {
  // 2-column matrix on sm+ and print: if total count is odd, last cell spans both columns
  if (total % 2 === 1 && idx === total - 1)
    return 'sm:col-span-2 print:col-span-2';
  return '';
}
</script>

<template>
  <header class="resume-header border border-default bg-transparent">
    <!-- Top Identity Band (Matches Section & Skill Card Styling) -->
    <div class="resume-identity-cell px-5 py-6 sm:px-8 sm:py-7 bg-muted/40 border-b border-default flex flex-col items-center text-center">
      <div class="space-y-2 max-w-2xl">
        <h1 class="resume-name font-display text-3xl sm:text-4xl font-bold tracking-tight text-highlighted">
          {{ name }}
        </h1>

        <p class="resume-headline font-mono text-xs sm:text-sm text-primary font-medium leading-relaxed">
          {{ headline }}
        </p>
      </div>
    </div>

    <!-- 2-Column Bento Contact Matrix (Zero Stray Empty Cells & Zero Truncation) -->
    <dl
      aria-label="Contact details"
      class="resume-contact-grid grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 border-collapse"
    >
      <div
        v-for="(cell, idx) in contactCells"
        :key="`${cell.label}-${cell.value}`"
        class="bento-cell bg-transparent px-4 py-3 flex items-center justify-between gap-2 min-w-0 border-default"
        :class="[
          getContactSpanClass(idx, contactCells.length),
          idx >= 2 ? 'sm:border-t' : '',
          idx % 2 === 0 && !(contactCells.length % 2 === 1 && idx === contactCells.length - 1) ? 'sm:border-r' : '',
        ]"
      >
        <div class="flex items-center gap-2.5 min-w-0 flex-1">
          <UIcon
            :name="cell.icon"
            mode="svg"
            class="size-3.5 text-primary shrink-0"
            aria-hidden="true"
          />
          <div class="min-w-0 flex-1 font-mono text-xs">
            <dt class="text-[10px] uppercase tracking-wider text-muted">
              {{ cell.label }}
            </dt>
            <dd class="truncate text-highlighted font-medium mt-0.5">
              <a
                v-if="cell.href"
                :href="cell.href"
                :target="cell.external ? '_blank' : undefined"
                :rel="cell.external ? 'noopener noreferrer' : undefined"
                class="hover:text-primary transition-colors underline-offset-4 hover:underline"
              >
                {{ cell.value }}
              </a>
              <span v-else>{{ cell.value }}</span>
            </dd>
          </div>
        </div>

        <button
          v-if="cell.copyable"
          type="button"
          :aria-label="copied ? 'Email copied' : 'Copy email address'"
          :title="copied ? 'Copied' : 'Copy email'"
          class="no-print p-1 text-muted hover:text-primary transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          @click="copyEmail"
        >
          <UIcon
            :name="copied ? 'i-lucide-check' : 'i-lucide-copy'"
            class="size-3.5"
            aria-hidden="true"
          />
        </button>
      </div>
    </dl>
  </header>
</template>
