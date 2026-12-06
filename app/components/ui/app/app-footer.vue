<script setup lang="ts">
import { useClipboard } from '@vueuse/core';

import { useEditorialMotion } from '~/utils/motion/presets';

defineOptions({
  name: 'UiAppFooter',
});

const route = useRoute();
const currentYear = useState('footer-year', () => new Date().getFullYear());
const email = 'yebei@nodewave.net';

const toast = useToast();
const { copy, copied } = useClipboard();
const { fadeUp, isReduced } = useEditorialMotion();

interface FooterLinkItem {
  label: string;
  to: string;
  icon?: string;
  external?: boolean;
}

interface FooterGroup {
  index: string;
  label: string;
  links: FooterLinkItem[];
}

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

function isRouteActive(to: string): boolean {
  if (!to.startsWith('/'))
    return false;
  if (to === '/')
    return route.path === '/';
  return route.path === to || route.path.startsWith(`${to}/`);
}

const footerGroups = computed<FooterGroup[]>(() => [
  {
    index: '01',
    label: 'Overview',
    links: [
      { label: 'Home', to: '/' },
      { label: 'About', to: '/about' },
      { label: 'Experience', to: '/experience' },
      { label: 'Resume', to: '/resume' },
    ],
  },
  {
    index: '02',
    label: 'Work & Writing',
    links: [
      { label: 'Projects', to: '/projects' },
      {
        label: 'Blogs',
        to: '/#blogs',
        exactHash: true,
      },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    index: '03',
    label: 'Channels',
    links: [
      {
        label: 'GitHub',
        to: 'https://github.com/Yebei-Gideon',
        icon: 'i-simple-icons-github',
        external: true,
      },
      {
        label: 'LinkedIn',
        to: 'https://linkedin.com/in/gideon-yebei',
        icon: 'i-simple-icons-linkedin',
        external: true,
      },
      {
        label: 'X / Twitter',
        to: 'https://x.com/0x00_GK',
        icon: 'i-simple-icons-x',
        external: true,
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
  <footer
    role="contentinfo"
    aria-label="Site footer"
    class="border-t border-default bg-transparent pt-8 sm:pt-10 pb-8 sm:pb-12"
  >
    <UContainer class="max-w-7xl px-0 sm:px-6 lg:px-8">
      <div
        v-motion="fadeUp(0)"
        class="border-y border-x-0 sm:border border-default bg-transparent"
      >
        <div class="px-4 py-3 sm:px-8 md:px-10 border-b border-default bg-muted/20 flex items-center justify-between gap-4">
          <p class="font-mono text-[11px] sm:text-xs uppercase tracking-widest text-highlighted flex items-center gap-2">
            <span class="text-primary font-bold">00 //</span>
            <span>System Directory &amp; Index</span>
          </p>

          <div class="flex items-center gap-2.5">
            <span class="font-mono text-[10px] uppercase tracking-wider text-muted hidden sm:inline">
              Nairobi, KE · UTC+3
            </span>
            <span
              aria-hidden="true"
              class="size-2 bg-primary shrink-0"
            />
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-default">
          <div class="lg:col-span-5 flex flex-col justify-between divide-y divide-default">
            <div class="px-4 py-6 sm:p-8 space-y-4">
              <UiAppLogo
                preset="blueprint"
                size="sm"
                :animated="false"
              />

              <p class="max-w-md text-sm text-muted leading-relaxed">
                Full-stack web developer with a Computer Science foundation in C/C++, Java, Python, Bash, and Linux systems. Building clean, reliable software from low-level backends to modern web interfaces.
              </p>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-default">
              <NuxtLink
                to="/contact"
                class="group/contact px-4 py-4 sm:px-6 flex items-center justify-between gap-3 bg-transparent hover:bg-default/40 transition-colors no-underline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
              >
                <span class="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                  {{ isRouteActive('/contact') ? 'On Contact Page' : 'Get in touch' }}
                </span>
                <UIcon
                  :name="isRouteActive('/contact') ? 'i-lucide-check' : 'i-lucide-arrow-up-right'"
                  class="size-4 text-primary shrink-0 transition-transform duration-200 group-hover/contact:translate-x-0.5 group-hover/contact:-translate-y-0.5"
                  aria-hidden="true"
                />
              </NuxtLink>

              <button
                type="button"
                class="group/copy px-4 py-4 sm:px-6 flex items-center justify-between gap-3 bg-transparent hover:bg-default/40 transition-colors text-left cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
                @click="handleCopyEmail"
              >
                <span class="font-mono text-xs text-highlighted group-hover/copy:text-primary transition-colors truncate">
                  {{ copied ? 'Copied' : email }}
                </span>
                <UIcon
                  :name="copied ? 'i-lucide-check' : 'i-lucide-copy'"
                  class="size-3.5 shrink-0 transition-colors"
                  :class="copied ? 'text-primary' : 'text-muted group-hover/copy:text-primary'"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>

          <nav
            aria-label="Footer navigation"
            class="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-default"
          >
            <div
              v-for="group in footerGroups"
              :key="group.label"
              class="flex flex-col"
            >
              <div class="px-4 py-3 sm:px-5 border-b border-default bg-muted/10 flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-widest">
                <span class="text-highlighted font-semibold">{{ group.label }}</span>
                <span class="text-primary font-bold">{{ group.index }}</span>
              </div>

              <ul class="p-4 sm:p-5 space-y-2.5 flex-1">
                <li
                  v-for="link in group.links"
                  :key="link.label"
                >
                  <NuxtLink
                    :to="link.to"
                    :target="link.external ? '_blank' : undefined"
                    :rel="link.external ? 'noopener noreferrer' : undefined"
                    class="group/link inline-flex items-center justify-between w-full py-1 font-mono text-xs uppercase tracking-wider transition-colors no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    :class="isRouteActive(link.to)
                      ? 'text-primary font-semibold'
                      : 'text-muted hover:text-highlighted'"
                  >
                    <span class="inline-flex items-center gap-2 min-w-0">
                      <span
                        aria-hidden="true"
                        class="size-1.5 shrink-0 transition-colors"
                        :class="isRouteActive(link.to)
                          ? 'bg-primary'
                          : 'bg-default group-hover/link:bg-primary/60'"
                      />
                      <UIcon
                        v-if="link.icon"
                        :name="link.icon"
                        class="size-3.5 shrink-0 transition-colors"
                        :class="isRouteActive(link.to)
                          ? 'text-primary'
                          : 'text-muted group-hover/link:text-primary'"
                        aria-hidden="true"
                      />
                      <span class="truncate">{{ link.label }}</span>
                    </span>

                    <UIcon
                      v-if="link.external"
                      name="i-lucide-arrow-up-right"
                      class="size-3.5 text-muted group-hover/link:text-primary shrink-0 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                      aria-hidden="true"
                    />
                    <span
                      v-if="isRouteActive(link.to)"
                      class="sr-only"
                    >
                      (current page)
                    </span>
                    <span
                      v-if="link.external"
                      class="sr-only"
                    >
                      (opens in a new tab)
                    </span>
                  </NuxtLink>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <div class="border-t border-default bg-muted/15 px-4 py-3.5 sm:px-8 md:px-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div class="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted">
            <span>&copy; {{ currentYear }} Yebei-Gideon. All rights reserved.</span>
            <span
              aria-hidden="true"
              class="hidden sm:inline text-dimmed"
            >//</span>
            <span class="inline-flex items-center gap-1.5">
              <UIcon
                name="i-lucide-map-pin"
                class="size-3.5 text-primary shrink-0"
                aria-hidden="true"
              />
              <span>Nairobi, Kenya (EAT / UTC+3)</span>
            </span>
          </div>

          <div class="flex items-center justify-between sm:justify-end gap-1">
            <div class="flex items-center gap-1">
              <UTooltip
                v-for="social in socialLinks"
                :key="social.label"
                :text="social.tooltip"
              >
                <NuxtLink
                  :to="social.to"
                  target="_blank"
                  rel="noopener noreferrer"
                  :aria-label="social.ariaLabel"
                  class="size-9 border border-default bg-default/40 hover:border-primary hover:text-primary text-muted inline-flex items-center justify-center transition-colors no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <UIcon
                    :name="social.icon"
                    class="size-4"
                    aria-hidden="true"
                  />
                </NuxtLink>
              </UTooltip>

              <UTooltip text="Switch color theme">
                <UiAppThemeToggle
                  color="neutral"
                  variant="ghost"
                  aria-label="Toggle light or dark color theme"
                  class="size-9 rounded-none border border-default bg-default/40 hover:border-primary"
                />
              </UTooltip>
            </div>

            <UTooltip text="Back to top">
              <button
                type="button"
                aria-label="Scroll back to top of page"
                class="size-9 ml-2 border border-default bg-default/40 hover:border-primary hover:text-primary text-highlighted inline-flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                @click="scrollToTop"
              >
                <UIcon
                  name="i-lucide-arrow-up"
                  class="size-4"
                  aria-hidden="true"
                />
              </button>
            </UTooltip>
          </div>
        </div>
      </div>
    </UContainer>
  </footer>
</template>
