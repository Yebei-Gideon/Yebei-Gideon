<script setup lang="ts">
import { usePreferredReducedMotion } from '@vueuse/core';

defineOptions({
  name: 'HomeHero',
});

interface HeroSocialLink {
  label: string;
  to: string;
  icon: string;
  ariaLabel: string;
}

interface HeroConfig {
  name: string;
  role: string;
  headline: string;
  summary: string;
  primaryCta: {
    label: string;
    to: string;
  };
  secondaryCta: {
    label: string;
    to: string;
  };
  resumeCta: {
    label: string;
    to: string;
  };
  socials: HeroSocialLink[];
}

const hero: HeroConfig = {
  name: 'Gideon Yebei',
  role: 'Software Engineer · Web & Systems Developer · Cybersecurity',
  headline: 'Engineering software. Building systems. Securing the digital world.',
  summary:
    'I build reliable web applications, connected embedded systems, and secure backend infrastructure from the ground up.',
  primaryCta: {
    label: 'Explore my work',
    to: '/projects',
  },
  secondaryCta: {
    label: 'Get in touch',
    to: '/contact',
  },
  resumeCta: {
    label: 'Résumé',
    to: '/resume',
  },
  socials: [
    {
      label: 'GitHub',
      to: 'https://github.com/Yebei-Gideon',
      icon: 'i-simple-icons-github',
      ariaLabel: 'Visit Gideon Yebei on GitHub (opens in a new tab)',
    },
    {
      label: 'LinkedIn',
      to: 'https://www.linkedin.com/in/gideon-yebei/',
      icon: 'i-simple-icons-linkedin',
      ariaLabel: 'Connect with Gideon Yebei on LinkedIn (opens in a new tab)',
    },
    {
      label: 'X',
      to: 'https://x.com/0x00GK',
      icon: 'i-simple-icons-x',
      ariaLabel: 'Follow Gideon Yebei on X (opens in a new tab)',
    },
  ],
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
    <div class="bento-grid grid-cols-1 border-x-0 border-t-0 sm:border-x sm:border-t">
      <div class="bento-cell px-4 py-8 sm:px-8 sm:py-10 md:px-12 md:py-14 lg:px-16 lg:py-20">
        <div class="max-w-3xl lg:mx-auto text-left lg:text-center flex flex-col items-start lg:items-center space-y-4 sm:space-y-5 md:space-y-6">
          <!-- Identity & Discipline -->
          <div
            v-motion="reveal(0)"
            class="space-y-1.5"
          >
            <p class="font-display text-base sm:text-lg md:text-xl font-bold tracking-tight text-highlighted">
              {{ hero.name }}
            </p>
            <p class="font-mono text-[11px] sm:text-xs uppercase tracking-wider sm:tracking-widest text-primary leading-relaxed">
              {{ hero.role }}
            </p>
          </div>

          <!-- Primary Headline -->
          <h1
            id="hero-heading"
            v-motion="reveal(70)"
            class="text-[2rem] sm:text-4xl md:text-[2.75rem] lg:text-6xl font-bold tracking-tight text-highlighted leading-[1.1] sm:leading-[1.08]"
          >
            {{ hero.headline }}
          </h1>

          <!-- Concise Value Statement -->
          <p
            v-motion="reveal(140)"
            class="max-w-2xl text-[15px] sm:text-lg md:text-xl text-muted leading-relaxed"
          >
            {{ hero.summary }}
          </p>

          <!-- Responsive Actions -->
          <div
            v-motion="reveal(210)"
            class="w-full sm:w-auto grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-start lg:justify-center gap-2.5 sm:gap-3 pt-2"
          >
            <UButton
              :to="hero.primaryCta.to"
              color="primary"
              variant="solid"
              size="lg"
              icon="i-lucide-arrow-right"
              trailing
              class="col-span-2 sm:col-span-1 justify-center rounded-none font-mono text-xs uppercase tracking-wider min-h-11 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {{ hero.primaryCta.label }}
            </UButton>

            <UButton
              :to="hero.secondaryCta.to"
              color="neutral"
              variant="outline"
              size="lg"
              icon="i-lucide-arrow-right"
              trailing
              class="justify-center rounded-none font-mono text-xs uppercase tracking-wider min-h-11 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {{ hero.secondaryCta.label }}
            </UButton>

            <UTooltip text="View résumé">
              <UButton
                :to="hero.resumeCta.to"
                color="neutral"
                variant="outline"
                size="lg"
                icon="i-lucide-file-text"
                class="w-full sm:w-auto justify-center rounded-none font-mono text-xs uppercase tracking-wider min-h-11 sm:border-transparent sm:hover:border-default focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {{ hero.resumeCta.label }}
              </UButton>
            </UTooltip>
          </div>
        </div>

        <!-- Centered External Social Links Bar -->
        <div
          v-motion="reveal(270)"
          class="mt-8 sm:mt-10 md:mt-12 lg:mt-14 border-t border-default pt-5 flex items-center justify-center"
        >
          <nav
            aria-label="External social profiles"
            class="flex flex-wrap items-center justify-center gap-2 sm:gap-3"
          >
            <UTooltip
              v-for="social in hero.socials"
              :key="social.label"
              :text="`${social.label} (external link)`"
            >
              <UButton
                :to="social.to"
                target="_blank"
                rel="noopener noreferrer"
                color="neutral"
                variant="ghost"
                size="sm"
                :icon="social.icon"
                trailing-icon="i-lucide-arrow-up-right"
                :aria-label="social.ariaLabel"
                class="min-h-10 px-3 rounded-none border border-default sm:border-transparent hover:border-default font-mono text-xs uppercase tracking-wider text-muted hover:text-highlighted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span>{{ social.label }}</span>
                <span class="sr-only">(opens in a new tab)</span>
              </UButton>
            </UTooltip>
          </nav>
        </div>
      </div>
    </div>
  </section>
</template>
