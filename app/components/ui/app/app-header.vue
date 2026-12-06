<script setup lang="ts">
import { useMediaQuery, useNow, useResizeObserver, useWindowScroll } from '@vueuse/core';

import { useTechQuote } from '~/composables/use-tech-quote';
import { useEditorialMotion } from '~/utils/motion/presets';

import type { NavigationMenuItem } from '@nuxt/ui';

defineOptions({
  name: 'UiAppHeader',
});

interface HeaderNavItem extends NavigationMenuItem {
  label: string;
  to: string;
  icon: string;
  index: string;
  isHash?: boolean;
}

const route = useRoute();
const { isReduced } = useEditorialMotion();
const { quote, refreshQuote, pending: quotePending } = useTechQuote();

const isHydrated = ref(false);
const mobileMenuOpen = ref(false);
const isTabletOrUp = useMediaQuery('(min-width: 640px)');
const { y: scrollY } = useWindowScroll();
const isScrolled = computed(() => scrollY.value > 8);

onMounted(() => {
  isHydrated.value = true;
});

const quoteBoxRef = ref<HTMLElement | null>(null);
const quoteMeasureRef = ref<HTMLElement | null>(null);
const isQuoteOverflowing = ref(false);

function evaluateQuoteOverflow() {
  const box = quoteBoxRef.value;
  const measure = quoteMeasureRef.value;
  if (!box || !measure) {
    isQuoteOverflowing.value = false;
    return;
  }
  isQuoteOverflowing.value = measure.scrollHeight > box.clientHeight + 2;
}

useResizeObserver(quoteBoxRef, evaluateQuoteOverflow);

watch(
  () => [quote.value?.quote, quote.value?.author],
  async () => {
    isQuoteOverflowing.value = false;
    await nextTick();
    evaluateQuoteOverflow();
  },
  { immediate: true },
);

const now = useNow({ interval: 1000 });

const nairobiTime = computed(() =>
  new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Nairobi',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(now.value));

const userLocalTime = computed(() =>
  new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(now.value));

const userTimeZoneShort = computed(() => {
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZoneName: 'short',
    }).formatToParts(now.value);
    return parts.find(part => part.type === 'timeZoneName')?.value ?? 'LOC';
  } catch {
    return 'LOC';
  }
});

const isBlogsHashActive = computed(() =>
  isHydrated.value && route.path === '/' && route.hash === '#blogs');

const navItems = computed<HeaderNavItem[]>(() => [
  {
    label: 'Home',
    to: '/',
    icon: 'i-lucide-home',
    index: '01',
    active: route.path === '/' && !isBlogsHashActive.value,
  },
  {
    label: 'About',
    to: '/about',
    icon: 'i-lucide-user',
    index: '02',
    active: route.path === '/about' || route.path.startsWith('/about/'),
  },
  {
    label: 'Projects',
    to: '/projects',
    icon: 'i-lucide-folder-git-2',
    index: '03',
    active: route.path === '/projects' || route.path.startsWith('/projects/'),
  },
  {
    label: 'Experience',
    to: '/experience',
    icon: 'i-lucide-briefcase',
    index: '04',
    active: route.path === '/experience' || route.path.startsWith('/experience/'),
  },
  {
    label: 'Blogs',
    to: '/#blogs',
    icon: 'i-lucide-file-text',
    index: '05',
    isHash: true,
    active: isBlogsHashActive.value,
  },
  {
    label: 'Contact',
    to: '/contact',
    icon: 'i-lucide-send',
    index: '06',
    active: route.path === '/contact' || route.path.startsWith('/contact/'),
  },
  {
    label: 'Resume',
    to: '/resume',
    icon: 'i-lucide-file-check-2',
    index: '07',
    active: route.path === '/resume' || route.path.startsWith('/resume/'),
  },
]);

const isContactActive = computed(() =>
  route.path === '/contact' || route.path.startsWith('/contact/'));

watch(
  () => route.fullPath,
  () => {
    mobileMenuOpen.value = false;
  },
);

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
    v-model:open="mobileMenuOpen"
    :mode="isTabletOrUp ? 'slideover' : 'drawer'"
    aria-label="Primary site header"
    :ui="{
      root: [
        'sticky top-0 z-50 w-full bg-transparent border-b border-default transition-all duration-200',
        isScrolled ? 'backdrop-blur-md' : 'backdrop-blur-none',
      ].join(' '),
      container: 'hidden',
      body: 'p-0 bg-transparent',
      content: 'rounded-none surface-chrome border-default',
      header: 'px-4 py-3 border-b border-default bg-transparent',
    }"
  >
    <template #top>
      <div
        v-motion="headerMotion"
        class="mx-auto max-w-7xl px-0 sm:px-6 lg:px-8"
      >
        <div
          class="border-x-0 sm:border-x border-default bg-transparent transition-all duration-200"
          :class="isScrolled ? 'backdrop-blur-md' : 'backdrop-blur-none'"
        >
          <!-- Top Bento Row: Brand + 2-Row Tech Quote + Dedicated Refresh Cell + Clocks + Controls -->
          <div class="flex items-stretch justify-between divide-x divide-default">
            <div class="px-4 py-2.5 sm:px-6 flex items-center shrink-0">
              <UiAppLogo
                preset="blueprint"
                size="sm"
                :interactive="true"
              />
            </div>

            <!-- Two-Row Tech Quote Cell (Auto-Marquee if > 2 lines) -->
            <div
              ref="quoteBoxRef"
              class="relative hidden xl:flex flex-1 min-w-0 px-4 py-2 items-center overflow-hidden font-mono"
            >
              <!-- Hidden un-clamped measurer to detect > 2-row overflow -->
              <p
                ref="quoteMeasureRef"
                aria-hidden="true"
                class="pointer-events-none invisible absolute inset-x-4 top-2 text-[11px] leading-snug"
              >
                “{{ quote.quote }}” - {{ quote.author }}
              </p>

              <!-- Standard 2-row wrapped view when text fits -->
              <p
                v-if="!isQuoteOverflowing || isReduced"
                class="text-[11px] leading-snug text-highlighted line-clamp-2"
              >
                “{{ quote.quote }}”
                <span class="text-primary ml-1">- {{ quote.author }}</span>
              </p>

              <!-- Auto-scrolling ticker when text exceeds 2 rows -->
              <div
                v-else
                class="w-full overflow-hidden whitespace-nowrap"
              >
                <div
                  data-quote-marquee
                  class="inline-flex items-center gap-10 text-[11px] leading-snug"
                  :style="{ animation: 'quote-marquee 18s linear infinite' }"
                >
                  <span class="text-highlighted">
                    “{{ quote.quote }}”
                    <span class="text-primary ml-1">- {{ quote.author }}</span>
                  </span>
                  <span
                    aria-hidden="true"
                    class="text-highlighted"
                  >
                    “{{ quote.quote }}”
                    <span class="text-primary ml-1">- {{ quote.author }}</span>
                  </span>
                </div>
              </div>
            </div>

            <!-- Dedicated Borderless-Background Refresh Bento Cell -->
            <UTooltip text="New tech quote">
              <button
                type="button"
                aria-label="Fetch another random tech quote"
                class="group/refresh hidden xl:inline-flex items-center justify-center w-11 shrink-0 bg-transparent text-muted hover:text-primary transition-colors cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
                @click="refreshQuote()"
              >
                <UIcon
                  name="i-lucide-refresh-cw"
                  class="size-3.5 transition-transform duration-300"
                  :class="quotePending ? 'animate-spin text-primary' : 'group-hover/refresh:rotate-90'"
                  aria-hidden="true"
                />
              </button>
            </UTooltip>

            <!-- Nairobi & User Local Time Cell -->
            <div class="hidden md:flex flex-col justify-center px-4 lg:px-5 py-2 font-mono text-[10px] leading-tight shrink-0">
              <div class="flex items-center gap-1.5 uppercase tracking-widest text-highlighted font-medium">
                <span
                  aria-hidden="true"
                  class="size-1.5 bg-primary shrink-0"
                />
                <span>Nairobi, KE · UTC+3</span>
              </div>
              <ClientOnly>
                <div class="mt-1 flex items-center gap-2 text-muted tabular-nums">
                  <span>NBO {{ nairobiTime }}</span>
                  <span class="text-default">·</span>
                  <span>YOU {{ userLocalTime }} {{ userTimeZoneShort }}</span>
                </div>
                <template #fallback>
                  <div class="mt-1 text-muted">
                    EAT · LOCAL TIME
                  </div>
                </template>
              </ClientOnly>
            </div>

            <!-- Utility & CTA Bento Cells -->
            <div class="flex items-stretch divide-x divide-default ml-auto xl:ml-0 shrink-0">
              <UTooltip text="Switch color theme">
                <div class="flex items-stretch">
                  <UiAppThemeToggle
                    color="neutral"
                    variant="ghost"
                    aria-label="Toggle light or dark color theme"
                    class="rounded-none w-12 sm:w-13 h-auto flex items-center justify-center text-highlighted hover:text-primary hover:bg-muted/40"
                  />
                </div>
              </UTooltip>

              <UTooltip text="GitHub Profile">
                <NuxtLink
                  to="https://github.com/Yebei-Gideon"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Yebei-Gideon on GitHub (opens in a new tab)"
                  class="hidden sm:inline-flex items-center justify-center w-13 text-highlighted hover:text-primary hover:bg-muted/40 transition-colors no-underline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
                >
                  <UIcon
                    name="i-simple-icons-github"
                    class="size-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span class="sr-only">GitHub (opens in a new tab)</span>
                </NuxtLink>
              </UTooltip>

              <UTooltip :text="isContactActive ? 'Currently on Contact' : 'Send a message'">
                <NuxtLink
                  to="/contact"
                  class="group/cta hidden sm:inline-flex items-center gap-2 px-5 font-mono text-xs uppercase tracking-wider font-semibold transition-colors no-underline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
                  :class="isContactActive
                    ? 'bg-muted/30 text-highlighted'
                    : 'bg-primary text-inverted hover:bg-primary/90'
                  "
                >
                  <span>Contact</span>
                  <UIcon
                    :name="isContactActive ? 'i-lucide-check' : 'i-lucide-arrow-up-right'"
                    class="size-3.5 shrink-0 transition-transform duration-200 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </NuxtLink>
              </UTooltip>

              <UButton
                color="neutral"
                variant="ghost"
                :icon="mobileMenuOpen ? 'i-lucide-x' : 'i-lucide-menu'"
                :aria-expanded="mobileMenuOpen"
                aria-label="Toggle navigation menu"
                class="lg:hidden rounded-none h-auto px-4 sm:px-5 font-mono text-xs uppercase tracking-wider text-highlighted hover:text-primary hover:bg-muted/40"
                @click="mobileMenuOpen = !mobileMenuOpen"
              >
                <span class="hidden sm:inline">{{ mobileMenuOpen ? 'Close' : 'Menu' }}</span>
              </UButton>
            </div>
          </div>

          <!-- Bottom Bento Row (Desktop): High-Contrast 7-Column Navigation Matrix -->
          <UNavigationMenu
            aria-label="Primary navigation"
            :items="navItems"
            variant="link"
            color="primary"
            class="hidden lg:block w-full border-t border-default bg-transparent transition-all duration-200"
            :class="isScrolled ? 'backdrop-blur-md' : 'backdrop-blur-none'"
            :ui="{
              root: 'w-full block',
              list: 'w-full grid grid-cols-7 divide-x divide-default gap-0',
              item: 'flex items-stretch py-0 min-w-0',
              link: 'group w-full rounded-none px-4 py-3 flex items-center justify-between gap-2 font-mono text-highlighted hover:bg-muted/45 hover:text-primary data-active:bg-primary/15 data-active:text-primary data-active:font-semibold before:hidden',
            }"
          >
            <template #item="{ item, active }">
              <div class="w-full flex items-center justify-between gap-2 min-w-0">
                <span class="flex items-center gap-2 min-w-0">
                  <span
                    class="text-[11px] font-semibold shrink-0"
                    :class="active ? 'text-primary' : 'text-primary/80 group-hover:text-primary'"
                  >
                    {{ item.index }}
                  </span>
                  <UIcon
                    :name="item.icon"
                    class="size-3.5 shrink-0 transition-colors"
                    :class="active ? 'text-primary' : 'text-default group-hover:text-primary'"
                    aria-hidden="true"
                  />
                  <span class="text-xs uppercase tracking-wider font-medium truncate">
                    {{ item.label }}
                  </span>
                </span>

                <span
                  aria-hidden="true"
                  class="size-1.5 shrink-0 transition-colors"
                  :class="active ? 'bg-primary' : 'bg-transparent group-hover:bg-primary/60'"
                />
              </div>
            </template>
          </UNavigationMenu>
        </div>
      </div>
    </template>

    <!-- Mobile Drawer (<640px) & Tablet Slideover (>=640px) -->
    <template #body>
      <div class="flex flex-col divide-y divide-default bg-transparent">
        <!-- Mobile/Tablet Quote Bento Strip + Live Clock -->
        <div class="bg-transparent font-mono divide-y divide-default">
          <div class="flex items-stretch divide-x divide-default">
            <div class="flex-1 p-4 sm:px-5">
              <p class="text-xs text-highlighted leading-relaxed">
                “{{ quote.quote }}”
                <span class="block text-[11px] text-primary mt-1">- {{ quote.author }}</span>
              </p>
            </div>

            <button
              type="button"
              aria-label="Fetch another random tech quote"
              class="group/refresh w-12 shrink-0 flex items-center justify-center bg-transparent text-muted hover:text-primary transition-colors cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
              @click="refreshQuote()"
            >
              <UIcon
                name="i-lucide-refresh-cw"
                class="size-4 transition-transform duration-300"
                :class="quotePending ? 'animate-spin text-primary' : 'group-hover/refresh:rotate-90'"
                aria-hidden="true"
              />
            </button>
          </div>

          <div class="px-4 py-2.5 sm:px-5 flex items-center justify-between gap-2 text-[11px] text-muted">
            <span class="text-highlighted font-medium">Nairobi, KE · UTC+3</span>
            <ClientOnly>
              <span class="tabular-nums">NBO {{ nairobiTime }} · YOU {{ userLocalTime }}</span>
            </ClientOnly>
          </div>
        </div>

        <UNavigationMenu
          aria-label="Mobile and tablet navigation"
          :items="navItems"
          orientation="vertical"
          variant="link"
          color="primary"
          :ui="{
            root: 'w-full',
            list: 'grid grid-cols-1 divide-y divide-default gap-0',
            item: 'flex items-stretch py-0',
            link: 'w-full rounded-none px-4 py-3.5 sm:px-6 flex items-center justify-between gap-3 font-mono text-xs uppercase tracking-wider text-highlighted hover:bg-muted/40 hover:text-primary data-active:bg-primary/15 data-active:text-primary data-active:font-semibold before:hidden',
          }"
        >
          <template #item="{ item, active }">
            <div class="w-full flex items-center justify-between gap-3">
              <span class="flex items-center gap-3">
                <span class="text-[11px] font-bold text-primary">
                  {{ item.index }}
                </span>
                <UIcon
                  :name="item.icon"
                  class="size-4 shrink-0"
                  :class="active ? 'text-primary' : 'text-default'"
                  aria-hidden="true"
                />
                <span>{{ item.label }}</span>
              </span>

              <span
                aria-hidden="true"
                class="size-1.5 shrink-0"
                :class="active ? 'bg-primary' : 'bg-muted'"
              />
            </div>
          </template>
        </UNavigationMenu>

        <div class="grid grid-cols-2 divide-x divide-default bg-transparent">
          <NuxtLink
            to="https://github.com/Yebei-Gideon"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Yebei-Gideon on GitHub (opens in a new tab)"
            class="group/gh py-3.5 px-4 sm:px-6 flex items-center justify-between gap-2 font-mono text-xs uppercase tracking-wider text-highlighted hover:text-primary hover:bg-muted/40 transition-colors no-underline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
          >
            <span class="flex items-center gap-2">
              <UIcon
                name="i-simple-icons-github"
                class="size-4 text-primary shrink-0"
                aria-hidden="true"
              />
              <span>GitHub</span>
            </span>
            <UIcon
              name="i-lucide-arrow-up-right"
              class="size-3.5 text-muted group-hover/gh:text-primary transition-transform duration-200 group-hover/gh:translate-x-0.5 group-hover/gh:-translate-y-0.5 shrink-0"
              aria-hidden="true"
            />
          </NuxtLink>

          <NuxtLink
            to="/contact"
            class="group/touch py-3.5 px-4 sm:px-6 flex items-center justify-between gap-2 font-mono text-xs uppercase tracking-wider font-semibold transition-colors no-underline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
            :class="isContactActive
              ? 'bg-muted/30 text-highlighted'
              : 'bg-primary text-inverted hover:bg-primary/90'
            "
          >
            <span>Get In Touch</span>
            <UIcon
              :name="isContactActive ? 'i-lucide-check' : 'i-lucide-arrow-up-right'"
              class="size-3.5 shrink-0 transition-transform duration-200 group-hover/touch:translate-x-0.5 group-hover/touch:-translate-y-0.5"
              aria-hidden="true"
            />
          </NuxtLink>
        </div>
      </div>
    </template>
  </UHeader>
</template>

<style scoped>
@keyframes quote-marquee {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}

.quote-marquee-track {
  animation: quote-marquee 18s linear infinite;
}

.quote-marquee-track:hover {
  animation-play-state: paused;
}
</style>
