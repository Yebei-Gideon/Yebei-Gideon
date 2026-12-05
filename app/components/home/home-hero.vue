<script setup lang="ts">
import { usePreferredReducedMotion } from '@vueuse/core';

defineOptions({
  name: 'HomeHero',
});

interface HeroSocialLink {
  label: string;
  handle: string;
  to: string;
  icon: string;
  ariaLabel: string;
}

interface HeroDomainCell {
  label: string;
  detail: string;
}

const hero = {
  name: 'Gideon Yebei',
  role: 'Software Engineer · Web, Systems & Cybersecurity',
  location: 'Nairobi, Kenya',
  availability: 'Open to engineering roles & collaborations',
  headline: 'Full-stack web applications, backend APIs, and embedded IoT firmware.',
  summary:
    'I build and maintain TypeScript/Nuxt web platforms, Node.js and PostgreSQL backends, and cryptographically verified OTA update tooling for ESP32 devices.',
  primaryCta: {
    label: 'View Projects',
    to: '/projects',
  },
  secondaryCta: {
    label: 'Read Resume',
    to: '/resume',
  },
  contactCta: {
    label: 'Contact',
    to: '/contact',
  },
  domains: [
    {
      label: 'Web & Frontend',
      detail: 'TypeScript, Vue, Nuxt, Tailwind CSS',
    },
    {
      label: 'Backend & Data',
      detail: 'Node.js, NestJS, Fastify, PostgreSQL, Prisma',
    },
    {
      label: 'Embedded & IoT',
      detail: 'ESP32 / ESP32-S3, C/C++, ESP-IDF, OTA Rollouts',
    },
    {
      label: 'Security & Systems',
      detail: 'API Auth, Firmware Signing, Linux, Docker',
    },
  ] satisfies HeroDomainCell[],
  socials: [
    {
      label: 'GitHub',
      handle: 'Yebei-Gideon',
      to: 'https://github.com/Yebei-Gideon',
      icon: 'i-simple-icons-github',
      ariaLabel: 'Visit Gideon Yebei on GitHub (opens in a new tab)',
    },
    {
      label: 'LinkedIn',
      handle: 'gideon-yebei',
      to: 'https://www.linkedin.com/in/gideon-yebei/',
      icon: 'i-simple-icons-linkedin',
      ariaLabel: 'Connect with Gideon Yebei on LinkedIn (opens in a new tab)',
    },
    {
      label: 'X',
      handle: '@0x00_GK',
      to: 'https://x.com/0x00_GK',
      icon: 'i-simple-icons-x',
      ariaLabel: 'Follow Gideon Yebei on X (opens in a new tab)',
    },
  ] satisfies HeroSocialLink[],
};

const preferredMotion = usePreferredReducedMotion();
const reduceMotion = computed(() => preferredMotion.value === 'reduce');

function reveal(delayMs: number) {
  if (reduceMotion.value) {
    return {
      initial: { opacity: 1, y: 0 },
      enter: { opacity: 1, y: 0 },
    };
  }

  return {
    initial: { opacity: 0, y: 12 },
    enter: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 280,
        damping: 28,
        mass: 0.9,
        delay: delayMs,
      },
    },
  };
}
</script>

<template>
  <section
    aria-labelledby="hero-heading"
    class="pt-0 sm:pt-6 md:pt-8 lg:pt-12"
  >
    <div class="border-b border-x-0 border-t-0 sm:border border-default bg-transparent">
      <!-- Top Metadata Strip -->
      <div
        v-motion="reveal(0)"
        class="px-4 py-3 sm:px-8 md:px-10 border-b border-default flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-muted"
      >
        <div class="flex items-center gap-2">
          <span
            aria-hidden="true"
            class="inline-block size-2 bg-primary shrink-0"
          />
          <span class="uppercase tracking-wider text-highlighted font-medium">
            {{ hero.availability }}
          </span>
        </div>

        <span class="uppercase tracking-wider">
          {{ hero.location }}
        </span>
      </div>

      <!-- Main Asymmetric Bento Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-default">
        <!-- Left Column: Identity, Headline & Actions (7 cols) -->
        <div class="lg:col-span-7 px-4 py-8 sm:px-8 sm:py-10 md:px-10 md:py-12 flex flex-col justify-between space-y-8 text-left">
          <div class="space-y-4 sm:space-y-5">
            <!-- Name & Discipline -->
            <div
              v-motion="reveal(50)"
              class="space-y-1"
            >
              <p class="font-display text-lg sm:text-xl font-bold tracking-tight text-highlighted">
                {{ hero.name }}
              </p>
              <p class="font-mono text-xs uppercase tracking-wider text-primary font-medium">
                {{ hero.role }}
              </p>
            </div>

            <!-- Primary Headline -->
            <h1
              id="hero-heading"
              v-motion="reveal(100)"
              class="font-display text-3xl sm:text-4xl md:text-[2.65rem] font-bold tracking-tight text-highlighted leading-[1.12]"
            >
              {{ hero.headline }}
            </h1>

            <!-- Summary -->
            <p
              v-motion="reveal(150)"
              class="max-w-2xl text-sm sm:text-base md:text-[17px] text-muted leading-relaxed"
            >
              {{ hero.summary }}
            </p>
          </div>

          <!-- Left-Aligned Action Buttons -->
          <div
            v-motion="reveal(200)"
            class="flex flex-wrap items-center justify-start gap-2.5 sm:gap-3 pt-1"
          >
            <UButton
              :to="hero.primaryCta.to"
              color="primary"
              variant="solid"
              size="lg"
              icon="i-lucide-arrow-right"
              trailing
              class="rounded-none font-mono text-xs uppercase tracking-wider min-h-11 px-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {{ hero.primaryCta.label }}
            </UButton>

            <UButton
              :to="hero.secondaryCta.to"
              color="neutral"
              variant="outline"
              size="lg"
              icon="i-lucide-file-text"
              class="rounded-none font-mono text-xs uppercase tracking-wider min-h-11 px-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {{ hero.secondaryCta.label }}
            </UButton>

            <UButton
              :to="hero.contactCta.to"
              color="neutral"
              variant="ghost"
              size="lg"
              icon="i-lucide-mail"
              class="rounded-none border border-default sm:border-transparent hover:border-default font-mono text-xs uppercase tracking-wider min-h-11 px-4 text-muted hover:text-highlighted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {{ hero.contactCta.label }}
            </UButton>
          </div>
        </div>

        <!-- Right Column: Core Engineering Stack (5 cols) -->
        <div
          v-motion="reveal(180)"
          class="lg:col-span-5 flex flex-col justify-between text-left"
        >
          <div class="px-4 py-3 sm:px-6 border-b border-default flex items-center justify-between">
            <span class="font-mono text-[11px] uppercase tracking-wider font-semibold text-highlighted">
              Core Engineering Areas
            </span>
            <span class="font-mono text-[10px] text-muted">
              04
            </span>
          </div>

          <dl class="grid grid-cols-1 divide-y divide-default flex-1">
            <div
              v-for="(domain, idx) in hero.domains"
              :key="domain.label"
              class="px-4 py-4 sm:px-6 flex flex-col justify-center space-y-1"
            >
              <dt class="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-highlighted">
                <span class="text-primary">{{ String(idx + 1).padStart(2, '0') }}.</span>
                <span>{{ domain.label }}</span>
              </dt>
              <dd class="font-mono text-xs text-muted leading-relaxed pl-6">
                {{ domain.detail }}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <!-- Bottom Left-Aligned Social Profiles Bar -->
      <div
        v-motion="reveal(250)"
        class="border-t border-default px-4 py-3.5 sm:px-8 md:px-10 flex flex-wrap items-center justify-between gap-4"
      >
        <nav
          aria-label="External social profiles"
          class="flex flex-wrap items-center justify-start gap-2 sm:gap-3"
        >
          <UButton
            v-for="social in hero.socials"
            :key="social.label"
            :to="social.to"
            target="_blank"
            rel="noopener noreferrer"
            color="neutral"
            variant="ghost"
            size="sm"
            :icon="social.icon"
            trailing-icon="i-lucide-arrow-up-right"
            :aria-label="social.ariaLabel"
            class="min-h-9 px-3 rounded-none border border-default hover:border-primary/60 font-mono text-xs text-muted hover:text-highlighted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span class="uppercase tracking-wider font-medium text-highlighted">{{ social.label }}</span>
            <span class="hidden sm:inline text-muted">/ {{ social.handle }}</span>
            <span class="sr-only">(opens in a new tab)</span>
          </UButton>
        </nav>

        <NuxtLink
          to="/experience"
          class="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-muted hover:text-primary transition-colors"
        >
          <span>Software Engineer @ NodeWave</span>
          <UIcon
            name="i-lucide-arrow-up-right"
            class="size-3.5"
            aria-hidden="true"
          />
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
