<script setup lang="ts">
import { usePreferredReducedMotion } from '@vueuse/core';

defineOptions({
  name: 'AboutStory',
});

interface StoryChapter {
  index: string;
  tag: string;
  title: string;
  body: string;
}

interface StoryMilestone {
  index: string;
  label: string;
  role: string;
  organization: string;
  period: string;
}

const story = {
  eyebrow: '02 // Background',
  heading: 'From Computer Science fundamentals to full-stack and embedded systems.',
  summary:
    'A progression shaped by formal Computer Science coursework, intensive systems training, and shipping production web and IoT software.',
  chapters: [
    {
      index: '01',
      tag: 'Systems Perspective',
      title: 'Understanding how software and hardware interact',
      body: 'My interest in engineering comes from tracing how an entire system operates end to end: how a user interface communicates with backend APIs, how relational data is structured and persisted, and how firmware interacts with physical hardware.',
    },
    {
      index: '02',
      tag: 'Academic & Systems Base',
      title: 'Computer Science and low-level fundamentals',
      body: 'Pursuing a B.Sc. in Computer Science at Kenyatta University alongside intensive training at ALX SE built a practical foundation in C, Python, Linux administration, data structures, computer networks, and relational databases.',
    },
    {
      index: '03',
      tag: 'Applied Engineering',
      title: 'Web platforms and connected hardware at NodeWave',
      body: 'At NodeWave, I apply that foundation across full-stack Nuxt and NestJS web applications, telemetry dashboards, and ESP32 firmware implementing JWT/X.509 device identity and cryptographically signed over-the-air updates.',
    },
    {
      index: '04',
      tag: 'Open Source & Documentation',
      title: 'Building reusable tools in public',
      body: 'Outside of product delivery, I coordinate collaborative repositories through NOVA-RYZEX and publish open-source SDKs on GitHub, prioritizing reproducible environments, clear documentation, and maintainable code.',
    },
  ] satisfies StoryChapter[],
  milestones: [
    {
      index: '01',
      label: 'Academic Foundation',
      role: 'B.Sc. Computer Science',
      organization: 'Kenyatta University',
      period: '2022 – 2026',
    },
    {
      index: '02',
      label: 'Systems Training',
      role: 'Software Engineering',
      organization: 'ALX SE',
      period: '2023 – 2024',
    },
    {
      index: '03',
      label: 'Applied Engineering',
      role: 'Software Engineer',
      organization: 'NodeWave',
      period: '2025 – Present',
    },
  ] satisfies StoryMilestone[],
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
    aria-labelledby="about-story-heading"
    class="pt-8 sm:pt-10 md:pt-12 lg:pt-16"
  >
    <div class="border-y border-x-0 sm:border border-default bg-transparent text-left">
      <div
        v-motion="reveal(0)"
        class="px-4 py-5 sm:px-8 sm:py-7 md:px-10 border-b border-default flex flex-col lg:flex-row lg:items-end justify-between gap-6"
      >
        <div class="max-w-2xl space-y-1.5">
          <p class="font-mono text-[11px] sm:text-xs uppercase tracking-wider text-primary font-medium">
            {{ story.eyebrow }}
          </p>
          <h2
            id="about-story-heading"
            class="font-display text-2xl sm:text-3xl font-bold tracking-tight text-highlighted leading-tight"
          >
            {{ story.heading }}
          </h2>
        </div>

        <p class="max-w-md text-sm text-muted leading-relaxed">
          {{ story.summary }}
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0">
        <article
          v-for="(chapter, idx) in story.chapters"
          :key="chapter.index"
          v-motion="reveal(50 + idx * 45)"
          class="px-4 py-6 sm:p-8 md:p-10 space-y-3"
          :class="[
            idx % 2 === 1 ? 'md:border-l md:border-default' : '',
            idx >= 2 ? 'md:border-t md:border-default' : '',
          ]"
        >
          <div class="flex items-center justify-between gap-2 border-b border-default pb-2.5 font-mono text-[11px]">
            <span class="font-semibold text-primary uppercase tracking-wider">
              {{ chapter.index }} // {{ chapter.tag }}
            </span>
          </div>

          <h3 class="font-display text-lg font-bold text-highlighted leading-snug">
            {{ chapter.title }}
          </h3>

          <p class="text-sm text-muted leading-relaxed">
            {{ chapter.body }}
          </p>
        </article>
      </div>

      <dl
        v-motion="reveal(220)"
        class="border-t border-default grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-default"
      >
        <div
          v-for="item in story.milestones"
          :key="item.index"
          class="px-4 py-4 sm:px-8 sm:py-5 flex flex-col justify-between gap-1.5"
        >
          <dt class="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider">
            <span class="text-primary font-semibold">{{ item.index }} // {{ item.label }}</span>
            <span class="text-muted">{{ item.period }}</span>
          </dt>
          <dd class="text-sm font-semibold text-highlighted">
            {{ item.role }}
            <span class="font-normal text-muted">· {{ item.organization }}</span>
          </dd>
        </div>
      </dl>
    </div>
  </section>
</template>
