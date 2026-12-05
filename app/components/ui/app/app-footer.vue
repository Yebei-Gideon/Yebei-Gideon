<script setup lang="ts">
import { useClipboard } from '@vueuse/core';

import { useEditorialMotion } from '~/utils/motion/presets';

import type { FooterColumn } from '@nuxt/ui';

defineOptions({
  name: 'UiAppFooter',
});

const route = useRoute();
const currentYear = useState('footer-year', () => new Date().getFullYear());
const email = 'yebei@nodewave.net';

const toast = useToast();
const { copy, copied } = useClipboard();
const { isReduced } = useEditorialMotion();

const socialLinks = [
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

function isRouteActive(to?: string): boolean {
  if (!to || !to.startsWith('/'))
    return false;
  if (to === '/')
    return route.path === '/';
  return route.path === to || route.path.startsWith(`${to}/`);
}

function visibleMotion(delay = 0) {
  if (isReduced.value) {
    return {
      initial: { opacity: 1, y: 0 },
      visibleOnce: { opacity: 1, y: 0 },
    };
  }

  return {
    initial: { opacity: 0, y: 12 },
    visibleOnce: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 360,
        delay,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };
}

const columns = computed<FooterColumn[]>(() => [
  {
    label: 'Overview',
    children: [
      {
        label: 'Home',
        to: '/',
        active: isRouteActive('/'),
      },
      {
        label: 'About',
        to: '/about',
        active: isRouteActive('/about'),
      },
      {
        label: 'Experience',
        to: '/experience',
        active: isRouteActive('/experience'),
      },
      {
        label: 'Resume',
        to: '/resume',
        active: isRouteActive('/resume'),
      },
    ],
  },
  {
    label: 'Work & Writing',
    children: [
      {
        label: 'Projects',
        to: '/projects',
        active: isRouteActive('/projects'),
      },
      {
        label: 'Blogs',
        to: '/blogs',
        active: isRouteActive('/blogs'),
      },
      {
        label: 'Contact',
        to: '/contact',
        active: isRouteActive('/contact'),
      },
    ],
  },
  {
    label: 'Channels',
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
        label: 'Direct Email',
        to: `mailto:${email}`,
        icon: 'i-lucide-mail',
      },
    ],
  },
]);

async function handleCopyEmail() {
  await copy(email);
  toast.add({
    title: 'Email copied',
    description: email,
    icon: 'i-lucide-check',
    color: 'primary',
    duration: 2200,
  });
}

function scrollToTop() {
  if (import.meta.client) {
    window.scrollTo({
      top: 0,
      behavior: isReduced.value ? 'auto' : 'smooth',
    });
  }
}
</script>

<template>
  <UFooter
    role="contentinfo"
    aria-label="Site footer"
  >
    <template #top>
      <UContainer class="max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8">
          <!-- Brand, Positioning & Direct Actions -->
          <div
            v-motion="visibleMotion(0)"
            class="lg:col-span-5 space-y-5"
          >
            <div class="flex flex-wrap items-center gap-3">
              <UiAppLogo
                preset="blueprint"
                size="sm"
                :animated="false"
              />
              <UBadge
                color="primary"
                variant="subtle"
                size="sm"
              >
                Systems &amp; Full-Stack
              </UBadge>
            </div>

            <p class="max-w-md text-sm text-muted leading-relaxed">
              Full-stack web developer with a Computer Science foundation in C/C++, Java, Python, Bash, and Linux systems. Building clean, reliable software from low-level backends to modern web interfaces.
            </p>

            <div class="pt-1 flex flex-wrap items-center gap-2.5">
              <UButton
                to="/contact"
                :color="isRouteActive('/contact') ? 'neutral' : 'primary'"
                :variant="isRouteActive('/contact') ? 'outline' : 'solid'"
                size="sm"
                :trailing-icon="isRouteActive('/contact') ? 'i-lucide-check' : 'i-lucide-arrow-up-right'"
              >
                {{ isRouteActive('/contact') ? 'On Contact Page' : 'Get in touch' }}
              </UButton>

              <UButton
                type="button"
                :color="copied ? 'primary' : 'neutral'"
                variant="outline"
                size="sm"
                :icon="copied ? 'i-lucide-check' : 'i-lucide-copy'"
                class="normal-case tracking-normal"
                @click="handleCopyEmail"
              >
                {{ copied ? 'Copied' : email }}
              </UButton>
            </div>
          </div>

          <!-- Categorized Sitemap & Channels -->
          <nav
            v-motion="visibleMotion(90)"
            aria-label="Footer navigation"
            class="lg:col-span-7"
          >
            <UFooterColumns :columns="columns">
              <template #link="{ link }">
                <span
                  class="inline-flex items-center gap-2 transition-colors"
                  :class="link.active
                    ? 'text-primary font-semibold'
                    : 'text-muted hover:text-highlighted'"
                >
                  <span
                    aria-hidden="true"
                    class="inline-block size-1.5 transition-colors"
                    :class="link.active
                      ? 'bg-primary'
                      : 'bg-transparent group-hover:bg-default'"
                  />
                  <UIcon
                    v-if="link.icon"
                    :name="link.icon"
                    class="size-3.5 shrink-0"
                    :class="link.active ? 'text-primary' : 'text-muted group-hover:text-primary'"
                    aria-hidden="true"
                  />
                  <span>{{ link.label }}</span>
                </span>
              </template>

              <template #link-trailing="{ link }">
                <span
                  v-if="link.active"
                  class="sr-only"
                >
                  (current page)
                </span>
                <span
                  v-if="link.target === '_blank'"
                  class="sr-only"
                >
                  (opens in a new tab)
                </span>
                <UIcon
                  v-if="link.target === '_blank'"
                  name="i-lucide-arrow-up-right"
                  class="size-3 text-muted group-hover:text-primary transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </template>
            </UFooterColumns>
          </nav>
        </div>
      </UContainer>
    </template>

    <!-- Bottom Metadata & Utility Controls -->
    <template #left>
      <p class="font-mono text-xs text-muted">
        &copy; {{ currentYear }} Yebei-Gideon. All rights reserved.
      </p>
      <span
        aria-hidden="true"
        class="hidden sm:inline font-mono text-xs text-dimmed"
      >
        //
      </span>
      <p class="font-mono text-xs text-muted flex items-center gap-1.5">
        <UIcon
          name="i-lucide-map-pin"
          class="size-3.5 text-primary shrink-0"
          aria-hidden="true"
        />
        <span>Nairobi, Kenya (EAT / UTC+3)</span>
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
          class="size-9 border border-transparent hover:border-default"
        />
      </UTooltip>

      <UTooltip text="Switch color theme">
        <UColorModeButton
          color="neutral"
          variant="ghost"
          aria-label="Toggle light or dark color theme"
          class="size-9 border border-transparent hover:border-default"
        />
      </UTooltip>

      <UTooltip text="Back to top">
        <UButton
          type="button"
          color="neutral"
          variant="outline"
          icon="i-lucide-arrow-up"
          aria-label="Scroll back to top of page"
          class="size-9 ml-1"
          @click="scrollToTop"
        />
      </UTooltip>
    </template>
  </UFooter>
</template>
