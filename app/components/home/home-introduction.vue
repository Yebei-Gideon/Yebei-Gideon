<script setup lang="ts">
import { usePreferredReducedMotion } from '@vueuse/core';

defineOptions({
  name: 'HomeIntroduction',
});

interface ProfileFact {
  label: string;
  value: string;
  icon: string;
}

interface IntroConfig {
  eyebrow: string;
  heading: string;
  summary: string;
  leadName: string;
  leadSentence: string;
  bodyParagraph: string;
  facts: ProfileFact[];
  primaryCta: {
    label: string;
    to: string;
  };
  secondaryCta: {
    label: string;
    to: string;
  };
}

const intro: IntroConfig = {
  eyebrow: '01 // Background',
  heading: 'Building web platforms, backend APIs, and connected ESP32 systems.',
  summary:
    'Full-stack web engineering, relational backend architecture, and embedded firmware grounded in Computer Science fundamentals.',
  leadName: 'Gideon Yebei',
  leadSentence:
    ', a Software Engineer at NodeWave and final-year B.Sc. Computer Science student at Kenyatta University.',
  bodyParagraph:
    'My work spans full-stack web development with TypeScript, Vue, and Nuxt, relational backend APIs with Node.js, NestJS, and PostgreSQL, and embedded C/C++ firmware for ESP32 devices. I focus on clean system boundaries, automated testing, and practical security controls like JWT/X.509 device authentication, strict API validation, and cryptographically signed over-the-air firmware rollouts.',
  facts: [
    {
      label: 'Education',
      value: 'B.Sc. Computer Science · Kenyatta University (2022–2026)',
      icon: 'i-lucide-graduation-cap',
    },
    {
      label: 'Current Role',
      value: 'Software Engineer · NodeWave (Nairobi, Hybrid)',
      icon: 'i-lucide-briefcase',
    },
    {
      label: 'Web & Backend',
      value: 'TypeScript, Vue, Nuxt, Node.js, NestJS, PostgreSQL',
      icon: 'i-lucide-layers',
    },
    {
      label: 'Embedded & Security',
      value: 'ESP32 / ESP-IDF, C/C++, Linux, Docker, Signed OTA',
      icon: 'i-lucide-shield-check',
    },
  ],
  primaryCta: {
    label: 'About Me',
    to: '/about',
  },
  secondaryCta: {
    label: 'Resume',
    to: '/resume',
  },
};

const preferredMotion = usePreferredReducedMotion();
const reduceMotion = computed(() => preferredMotion.value === 'reduce');

function reveal(delayMs: number) {
  if (reduceMotion.value) {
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
    aria-labelledby="intro-heading"
    class="pt-8 sm:pt-10 md:pt-12 lg:pt-16"
  >
    <div class="border-y border-x-0 sm:border border-default bg-transparent">
      <div
        v-motion="reveal(0)"
        class="px-4 py-5 sm:px-8 sm:py-7 md:px-10 border-b border-default flex flex-col lg:flex-row lg:items-end justify-between gap-6 text-left"
      >
        <div class="max-w-2xl space-y-1.5">
          <p class="font-mono text-[11px] sm:text-xs uppercase tracking-wider text-primary font-medium">
            {{ intro.eyebrow }}
          </p>
          <h2
            id="intro-heading"
            class="font-display text-2xl sm:text-3xl font-bold tracking-tight text-highlighted leading-tight"
          >
            {{ intro.heading }}
          </h2>
        </div>

        <p class="max-w-md text-sm text-muted leading-relaxed">
          {{ intro.summary }}
        </p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-default">
        <div
          v-motion="reveal(80)"
          class="lg:col-span-7 px-4 py-7 sm:p-8 md:p-10 flex flex-col justify-between gap-8 text-left"
        >
          <div class="space-y-4 text-sm sm:text-base text-muted leading-relaxed">
            <p>
              I'm <strong class="font-semibold text-highlighted">{{ intro.leadName }}</strong>{{ intro.leadSentence }}
            </p>
            <p>
              {{ intro.bodyParagraph }}
            </p>
          </div>

          <div class="flex flex-wrap items-center justify-start gap-2.5 sm:gap-3 pt-1">
            <UButton
              :to="intro.primaryCta.to"
              color="primary"
              variant="outline"
              size="lg"
              icon="i-lucide-arrow-right"
              trailing
              class="rounded-none font-mono text-xs uppercase tracking-wider min-h-11 px-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {{ intro.primaryCta.label }}
            </UButton>

            <UButton
              :to="intro.secondaryCta.to"
              color="neutral"
              variant="ghost"
              size="lg"
              icon="i-lucide-briefcase"
              class="rounded-none font-mono text-xs uppercase tracking-wider min-h-11 px-4 border border-default sm:border-transparent hover:border-default text-muted hover:text-highlighted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {{ intro.secondaryCta.label }}
            </UButton>
          </div>
        </div>

        <dl
          v-motion="reveal(150)"
          class="lg:col-span-5 divide-y divide-default text-left"
        >
          <div
            v-for="fact in intro.facts"
            :key="fact.label"
            class="px-4 py-4 sm:px-6 sm:py-4.5 flex items-start gap-3.5"
          >
            <UIcon
              :name="fact.icon"
              class="size-4 text-primary shrink-0 mt-1"
              aria-hidden="true"
            />
            <div class="space-y-1 min-w-0">
              <dt class="font-mono text-[11px] uppercase tracking-wider text-muted">
                {{ fact.label }}
              </dt>
              <dd class="text-sm font-medium text-highlighted leading-snug">
                {{ fact.value }}
              </dd>
            </div>
          </div>
        </dl>
      </div>
    </div>
  </section>
</template>
