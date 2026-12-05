<script setup lang="ts">
import { useClipboard } from '@vueuse/core';

import { useEditorialMotion } from '~/utils/motion/presets';

defineOptions({
  name: 'ContactHero',
});

const props = withDefaults(defineProps<{
  email?: string;
  githubUrl?: string;
  linkedinUrl?: string;
  xUrl?: string;
  location?: string;
  availability?: string;
  responseWindow?: string;
}>(), {
  email: 'yebei@nodewave.net',
  githubUrl: 'https://github.com/Yebei-Gideon',
  linkedinUrl: 'https://linkedin.com/in/gideon-yebei',
  xUrl: 'https://x.com/0x00_GK',
  location: 'Nairobi, Kenya · EAT (UTC+3)',
  availability: 'Open to Engineering Roles & Consulting',
  responseWindow: 'Within 24 – 48 Hours',
});

const toast = useToast();
const { copy, copied } = useClipboard();
const { fadeUp } = useEditorialMotion();

const hero = {
  eyebrow: '01 // Direct Channel',
  heading: 'Start a technical conversation.',
  summary:
    'Reach out regarding software engineering roles, full-stack web platforms, backend API architecture, embedded ESP32 firmware, or technical questions about published work.',
};

interface ChannelItem {
  label: string;
  handle: string;
  url: string;
  icon: string;
}

const channels = computed<ChannelItem[]>(() =>
  [
    props.githubUrl && {
      label: 'GitHub',
      handle: 'github.com/Yebei-Gideon',
      url: props.githubUrl,
      icon: 'i-simple-icons-github',
    },
    props.linkedinUrl && {
      label: 'LinkedIn',
      handle: 'linkedin.com/in/gideon-yebei',
      url: props.linkedinUrl,
      icon: 'i-simple-icons-linkedin',
    },
    props.xUrl && {
      label: 'X / Twitter',
      handle: '@0x00_GK',
      url: props.xUrl,
      icon: 'i-simple-icons-x',
    },
  ].filter((item): item is ChannelItem => Boolean(item)));

async function copyEmail() {
  if (!props.email)
    return;
  await copy(props.email);
  toast.add({
    title: 'Email address copied',
    description: props.email,
    icon: 'i-lucide-check',
    color: 'primary',
    duration: 2200,
  });
}
</script>

<template>
  <section
    aria-labelledby="contact-heading"
    class="pt-0 sm:pt-6 md:pt-8 lg:pt-12"
  >
    <div class="border-b border-x-0 border-t-0 sm:border border-default bg-transparent text-left">
      <div class="px-4 py-10 sm:px-8 sm:py-12 md:px-12 md:py-14">
        <p
          v-motion="fadeUp(0)"
          class="font-mono text-[11px] sm:text-xs uppercase tracking-wider text-primary font-medium mb-4"
        >
          {{ hero.eyebrow }}
        </p>

        <h1
          id="contact-heading"
          v-motion="fadeUp(70)"
          class="max-w-4xl font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-highlighted leading-[1.12]"
        >
          {{ hero.heading }}
        </h1>

        <p
          v-motion="fadeUp(140)"
          class="mt-5 max-w-3xl text-[15px] sm:text-base text-muted leading-relaxed"
        >
          {{ hero.summary }}
        </p>
      </div>

      <!-- Status & Location Metadata Strip -->
      <dl
        v-motion="fadeUp(180)"
        class="border-t border-default grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-default"
      >
        <div class="px-4 py-4 sm:px-8 sm:py-5 flex items-start gap-3">
          <UIcon
            name="i-lucide-map-pin"
            class="size-4 text-primary shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div class="space-y-1 min-w-0">
            <dt class="font-mono text-[10px] uppercase tracking-wider text-muted">
              Location &amp; Timezone
            </dt>
            <dd class="font-mono text-xs font-medium text-highlighted leading-snug">
              {{ location }}
            </dd>
          </div>
        </div>

        <div class="px-4 py-4 sm:px-8 sm:py-5 flex items-start gap-3">
          <UIcon
            name="i-lucide-radio"
            class="size-4 text-primary shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div class="space-y-1 min-w-0">
            <dt class="font-mono text-[10px] uppercase tracking-wider text-muted">
              Availability
            </dt>
            <dd class="font-mono text-xs font-medium text-primary leading-snug">
              {{ availability }}
            </dd>
          </div>
        </div>

        <div class="px-4 py-4 sm:px-8 sm:py-5 flex items-start gap-3">
          <UIcon
            name="i-lucide-clock"
            class="size-4 text-primary shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div class="space-y-1 min-w-0">
            <dt class="font-mono text-[10px] uppercase tracking-wider text-muted">
              Response Window
            </dt>
            <dd class="font-mono text-xs font-medium text-highlighted leading-snug">
              {{ responseWindow }}
            </dd>
          </div>
        </div>
      </dl>

      <!-- Direct Email & External Profiles Bento Grid -->
      <div
        v-motion="fadeUp(220)"
        class="border-t border-default grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0"
      >
        <div
          v-if="email"
          class="px-4 py-4 sm:px-6 sm:py-5 flex items-center justify-between gap-3 sm:border-r sm:border-default"
        >
          <div class="space-y-1 min-w-0">
            <span class="font-mono text-[10px] uppercase tracking-wider text-muted flex items-center gap-1.5">
              <UIcon
                name="i-lucide-mail"
                class="size-3.5 text-primary shrink-0"
                aria-hidden="true"
              />
              <span>Direct Email</span>
            </span>
            <a
              :href="`mailto:${email}`"
              class="block font-mono text-xs font-medium text-highlighted hover:text-primary transition-colors truncate focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {{ email }}
            </a>
          </div>

          <UButton
            type="button"
            :color="copied ? 'primary' : 'neutral'"
            variant="outline"
            size="xs"
            :icon="copied ? 'i-lucide-check' : 'i-lucide-copy'"
            aria-label="Copy email address"
            class="rounded-none font-mono text-[10px] uppercase tracking-wider shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            @click="copyEmail"
          >
            {{ copied ? 'Copied' : 'Copy' }}
          </UButton>
        </div>

        <div
          v-for="(channel, idx) in channels"
          :key="channel.label"
          class="min-w-0 flex"
          :class="[
            idx === 0 ? 'max-lg:border-t max-lg:border-default lg:border-r lg:border-default' : '',
            idx === 1 ? 'max-lg:border-t max-lg:border-default sm:border-r sm:border-default' : '',
            idx === 2 ? 'max-lg:border-t max-lg:border-default' : '',
          ]"
        >
          <UiAppLink
            :to="channel.url"
            class="group w-full px-4 py-4 sm:px-6 sm:py-5 flex items-center justify-between gap-3 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
          >
            <div class="space-y-1 min-w-0">
              <span class="font-mono text-[10px] uppercase tracking-wider text-muted flex items-center gap-1.5">
                <UIcon
                  :name="channel.icon"
                  class="size-3.5 text-primary shrink-0"
                  aria-hidden="true"
                />
                <span>{{ channel.label }}</span>
              </span>
              <span class="block font-mono text-xs font-medium text-highlighted group-hover:text-primary transition-colors truncate">
                {{ channel.handle }}
              </span>
            </div>

            <UIcon
              name="i-lucide-arrow-up-right"
              class="size-4 text-muted group-hover:text-primary shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
            <span class="sr-only">(opens in a new tab)</span>
          </UiAppLink>
        </div>
      </div>
    </div>
  </section>
</template>
