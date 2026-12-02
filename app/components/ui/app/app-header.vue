<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui';

defineOptions({
  name: 'UiAppHeader',
});

const route = useRoute();

const navItems = computed<NavigationMenuItem[]>(() => [
  {
    label: 'About',
    to: '/about',
    icon: 'i-lucide-user',
    active: route.path.startsWith('/about'),
  },
  {
    label: 'Projects',
    to: '/projects',
    icon: 'i-lucide-folder-git-2',
    active: route.path.startsWith('/projects'),
  },
  {
    label: 'Experience',
    to: '/experience',
    icon: 'i-lucide-briefcase',
    active: route.path.startsWith('/experience'),
  },
  {
    label: 'Blog',
    to: '/blog',
    icon: 'i-lucide-file-text',
    active: route.path.startsWith('/blog'),
  },
]);
</script>

<template>
  <UHeader
    mode="slideover"
    aria-label="Primary site header"
    :toggle="{
      color: 'neutral',
      variant: 'ghost',
      icon: 'i-lucide-menu',
      class: 'size-9 rounded-none border border-default focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
    }"
    :ui="{
      root: 'sticky top-0 z-50 border-b border-default bg-default/90 backdrop-blur-md',
      container: 'max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4',
      left: 'flex items-center',
      center: 'hidden lg:flex items-center',
      right: 'flex items-center gap-2',
      content: 'bg-default border-l border-default rounded-none',
      header: 'border-b border-default bg-default px-4 h-16 flex items-center justify-between',
      body: 'p-4 space-y-6 bg-default',
    }"
  >
    <template #left>
      <UiAppLogo
        preset="default"
        size="sm"
      />
    </template>

    <UNavigationMenu
      aria-label="Primary navigation"
      :items="navItems"
      variant="link"
      color="primary"
      :ui="{
        list: 'gap-1',
        link: 'font-mono text-xs uppercase tracking-wider px-3 py-2 text-muted hover:text-highlighted data-[active]:text-primary transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
        linkLeadingIcon: 'size-3.5',
      }"
    />

    <template #right>
      <UTooltip text="Switch color theme">
        <UColorModeButton
          color="neutral"
          variant="ghost"
          aria-label="Toggle light or dark color theme"
          class="size-9 rounded-none border border-transparent hover:border-default focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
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
          class="hidden sm:inline-flex size-9 rounded-none border border-transparent hover:border-default focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        />
      </UTooltip>

      <UTooltip text="Send a message">
        <UButton
          to="/contact"
          color="primary"
          variant="solid"
          size="sm"
          icon="i-lucide-arrow-up-right"
          trailing
          class="hidden sm:inline-flex rounded-none font-mono text-xs uppercase tracking-wider focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Contact
        </UButton>
      </UTooltip>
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
            link: 'font-mono text-xs uppercase tracking-wider py-2.5 px-3 rounded-none border border-transparent data-[active]:border-primary/40 data-[active]:bg-primary/10 data-[active]:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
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
            class="rounded-none font-mono text-xs uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            GitHub
          </UButton>

          <UButton
            to="/contact"
            color="primary"
            variant="solid"
            icon="i-lucide-send"
            block
            class="rounded-none font-mono text-xs uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Contact
          </UButton>
        </div>
      </div>
    </template>
  </UHeader>
</template>
