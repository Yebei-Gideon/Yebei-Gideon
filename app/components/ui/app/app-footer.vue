<script setup lang="ts">
import type { FooterColumn } from '@nuxt/ui';

defineOptions({
  name: 'UiAppFooter',
});

const currentYear = new Date().getFullYear();

interface SocialLink {
  label: string;
  tooltip: string;
  ariaLabel: string;
  to: string;
  icon: string;
}

const socialLinks: SocialLink[] = [
  {
    label: 'GitHub',
    tooltip: 'GitHub Profile',
    ariaLabel: 'Visit Yebei-Gideon on GitHub (opens in a new tab)',
    to: 'https://github.com/Yebei-Gideon',
    icon: 'i-simple-icons-github',
  },
  {
    label: 'LinkedIn',
    tooltip: 'LinkedIn Profile',
    ariaLabel: 'Connect with Yebei-Gideon on LinkedIn (opens in a new tab)',
    to: 'https://linkedin.com/in/gideon-yebei',
    icon: 'i-simple-icons-linkedin',
  },
  {
    label: 'X',
    tooltip: 'X (Twitter)',
    ariaLabel: 'Follow Yebei-Gideon on X (opens in a new tab)',
    to: 'https://x.com/0x00_GK',
    icon: 'i-simple-icons-x',
  },
];

const columns: FooterColumn[] = [
  {
    label: 'Navigation',
    children: [
      { label: 'Home', to: '/' },
      { label: 'About', to: '/about' },
      { label: 'Projects', to: '/projects' },
      { label: 'Experience', to: '/experience' },
      { label: 'Blog', to: '/blog' },
    ],
  },
  {
    label: 'Connect',
    children: [
      {
        label: 'GitHub',
        to: 'https://github.com/Yebei-Gideon',
        target: '_blank',
        rel: 'noopener noreferrer',
        icon: 'i-simple-icons-github',
      },
      {
        label: 'LinkedIn',
        to: 'https://linkedin.com/in/gideon-yebei',
        target: '_blank',
        rel: 'noopener noreferrer',
        icon: 'i-simple-icons-linkedin',
      },
      {
        label: 'X / Twitter',
        to: 'https://x.com/0x00_GK',
        target: '_blank',
        rel: 'noopener noreferrer',
        icon: 'i-simple-icons-x',
      },
      {
        label: 'Contact',
        to: '/contact',
        icon: 'i-lucide-mail',
      },
    ],
  },
];

function scrollToTop() {
  if (import.meta.client) {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  }
}
</script>

<template>
  <UFooter
    role="contentinfo"
    aria-label="Site footer"
    :ui="{
      root: 'border-t border-default bg-default',
      top: 'border-b border-default',
      container: 'max-w-7xl px-4 sm:px-6 lg:px-8',
      bottom: 'py-6',
      left: 'flex items-center justify-center lg:justify-start',
      right: 'flex flex-wrap items-center justify-center lg:justify-end gap-1.5',
    }"
  >
    <template #top>
      <UContainer class="max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <!-- Brand & Accessible Summary -->
          <div class="lg:col-span-6 space-y-4">
            <UiAppLogo
              preset="default"
              size="md"
              :animated="false"
            />
            <p class="max-w-md text-sm text-muted leading-relaxed">
              Full-stack web developer with a Computer Science foundation in C/C++, Java, Python, Bash, and Linux systems. Building clean, reliable software from low-level backends to modern web interfaces.
            </p>
            <div class="pt-1 flex flex-wrap items-center gap-3">
              <UTooltip text="Open contact form">
                <UButton
                  to="/contact"
                  color="primary"
                  variant="outline"
                  size="sm"
                  icon="i-lucide-arrow-up-right"
                  trailing
                  class="rounded-none font-mono text-xs uppercase tracking-wider focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  Get in touch
                </UButton>
              </UTooltip>
            </div>
          </div>

          <!-- Sitemap & Social Columns -->
          <nav
            aria-label="Footer navigation"
            class="lg:col-span-6"
          >
            <UFooterColumns
              :columns="columns"
              :ui="{
                root: 'grid grid-cols-2 gap-8',
                label: 'font-mono text-xs uppercase tracking-wider text-highlighted font-semibold',
                list: 'mt-4 space-y-1',
                link: 'font-mono text-xs text-muted hover:text-primary py-1.5 transition-colors inline-flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
                linkLeadingIcon: 'size-3.5 shrink-0',
              }"
            >
              <template #link-trailing="{ link }">
                <span
                  v-if="link.target === '_blank'"
                  class="sr-only"
                >
                  (opens in a new tab)
                </span>
                <UIcon
                  v-if="link.target === '_blank'"
                  name="i-lucide-external-link"
                  class="size-3 opacity-60"
                  aria-hidden="true"
                />
              </template>
            </UFooterColumns>
          </nav>
        </div>
      </UContainer>
    </template>

    <!-- Bottom Bar -->
    <template #left>
      <p class="font-mono text-xs text-muted">
        &copy; {{ currentYear }} Yebei-Gideon. All rights reserved.
      </p>
    </template>

    <template #right>
      <UTooltip
        v-for="social in socialLinks"
        :key="social.label"
        :text="social.tooltip"
      >
        <UButton
          :to="social.to"
          target="_blank"
          rel="noopener noreferrer"
          color="neutral"
          variant="ghost"
          :icon="social.icon"
          :aria-label="social.ariaLabel"
          class="size-9 rounded-none border border-transparent hover:border-default focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        />
      </UTooltip>

      <UTooltip text="Switch color theme">
        <UColorModeButton
          color="neutral"
          variant="ghost"
          aria-label="Toggle light or dark color theme"
          class="size-9 rounded-none border border-transparent hover:border-default focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        />
      </UTooltip>

      <UTooltip text="Back to top">
        <UButton
          type="button"
          color="neutral"
          variant="outline"
          icon="i-lucide-arrow-up"
          aria-label="Scroll back to top of page"
          class="size-9 rounded-none ml-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          @click="scrollToTop"
        />
      </UTooltip>
    </template>
  </UFooter>
</template>
