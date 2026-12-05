<script setup lang="ts">
import { useEditorialMotion } from '~/utils/motion/presets';

import type { NavigationMenuItem } from '@nuxt/ui';

defineOptions({
  name: 'UiAppHeader',
});

const route = useRoute();
const { isReduced } = useEditorialMotion();

function isRouteActive(to: string): boolean {
  if (to === '/')
    return route.path === '/';
  return route.path === to || route.path.startsWith(`${to}/`);
}

const navItems = computed<NavigationMenuItem[]>(() => [
  {
    label: 'Home',
    to: '/',
    icon: 'i-lucide-home',
    active: isRouteActive('/'),
  },
  {
    label: 'About',
    to: '/about',
    icon: 'i-lucide-user',
    active: isRouteActive('/about'),
  },
  {
    label: 'Projects',
    to: '/projects',
    icon: 'i-lucide-folder-git-2',
    active: isRouteActive('/projects'),
  },
  {
    label: 'Experience',
    to: '/experience',
    icon: 'i-lucide-briefcase',
    active: isRouteActive('/experience'),
  },
  {
    label: 'Blogs',
    to: '/blogs',
    icon: 'i-lucide-file-text',
    active: isRouteActive('/blog'),
  },
  {
    label: 'Contact',
    to: '/contact',
    icon: 'i-lucide-send',
    active: isRouteActive('/contact'),
  },
  {
    label: 'Resume',
    to: '/resume',
    icon: 'i-lucide-file-text',
    active: isRouteActive('/resume'),
  },
]);

const headerMotion = computed(() =>
  isReduced.value
    ? {
        initial: { opacity: 1, y: 0 },
        enter: { opacity: 1, y: 0 },
      }
    : {
        initial: { opacity: 0, y: -8 },
        enter: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 300,
            ease: [0.22, 1, 0.36, 1],
          },
        },
      });
</script>

<template>
  <UHeader
    mode="drawer"
    aria-label="Primary site header"
    :toggle="{
      color: 'neutral',
      variant: 'outline',
      icon: 'i-lucide-menu',
      class: 'size-9',
    }"
  >
    <template #left>
      <div v-motion="headerMotion">
        <UiAppLogo
          preset="blueprint"
          size="sm"
          :interactive="true"
        />
      </div>
    </template>

    <div v-motion="headerMotion">
      <UNavigationMenu
        aria-label="Primary navigation"
        :items="navItems"
        variant="link"
        color="primary"
        :ui="{
          link: 'px-3 py-2 text-muted hover:text-highlighted data-[active]:text-primary data-[active]:font-semibold',
        }"
      />
    </div>

    <template #right>
      <div
        v-motion="headerMotion"
        class="flex items-center gap-2"
      >
        <UTooltip text="Switch color theme">
          <UColorModeButton
            color="neutral"
            variant="ghost"
            aria-label="Toggle light or dark color theme"
            class="size-9 border border-transparent hover:border-default"
          />
        </UTooltip>

        <UTooltip text="GitHub Profile">
          <UButton
            to="https://github.com/Yebei-Gideon"
            target="_blank"
            rel="noopener noreferrer"
            color="neutral"
            variant="ghost"
            icon="i-simple-icons-github"
            aria-label="Visit Yebei-Gideon on GitHub (opens in a new tab)"
            class="hidden sm:inline-flex size-9 border border-transparent hover:border-default"
          />
        </UTooltip>

        <span
          aria-hidden="true"
          class="hidden sm:block h-5 w-px bg-border mx-0.5"
        />

        <UTooltip :text="isRouteActive('/contact') ? 'Currently on Contact' : 'Send a message'">
          <UButton
            to="/contact"
            :color="isRouteActive('/contact') ? 'neutral' : 'primary'"
            :variant="isRouteActive('/contact') ? 'outline' : 'solid'"
            size="sm"
            :trailing-icon="isRouteActive('/contact') ? 'i-lucide-check' : 'i-lucide-arrow-up-right'"
            class="hidden sm:inline-flex"
          >
            Contact
          </UButton>
        </UTooltip>
      </div>
    </template>

    <template #body>
      <div class="flex flex-col justify-between gap-6">
        <UNavigationMenu
          aria-label="Mobile navigation"
          :items="navItems"
          orientation="vertical"
          variant="pill"
          color="primary"
          :ui="{
            list: 'space-y-1',
            link: 'py-2.5 px-3 border border-transparent data-[active]:border-primary/40 data-[active]:bg-primary/10 data-[active]:text-primary',
            linkLeadingIcon: 'size-4',
          }"
        />

        <div class="border-t border-default pt-4 grid grid-cols-2 gap-2">
          <UButton
            to="https://github.com/Yebei-Gideon"
            target="_blank"
            rel="noopener noreferrer"
            color="neutral"
            variant="outline"
            icon="i-simple-icons-github"
            aria-label="Visit Yebei-Gideon on GitHub (opens in a new tab)"
            block
          >
            GitHub
          </UButton>

          <UButton
            to="/contact"
            :color="isRouteActive('/contact') ? 'neutral' : 'primary'"
            :variant="isRouteActive('/contact') ? 'outline' : 'solid'"
            icon="i-lucide-send"
            block
          >
            Contact
          </UButton>
        </div>
      </div>
    </template>
  </UHeader>
</template>
