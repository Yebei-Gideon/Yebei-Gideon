<script setup lang="ts">
import { useEditorialMotion } from '~/utils/motion/presets';

defineOptions({
  name: 'ProjectsCta',
});

withDefaults(defineProps<{
  index?: string;
  eyebrow?: string;
  headline?: string;
  summary?: string;
}>(), {
  index: '03',
  eyebrow: 'Collaboration & Inquiries',
  headline: 'Let\'s work together',
  summary:
    'Available for full-stack web development, backend APIs, embedded IoT systems, and security-conscious engineering collaboration.',
});

const { fadeUp } = useEditorialMotion();

const actions = [
  {
    to: '/contact',
    icon: 'i-lucide-mail',
    title: 'Start a conversation',
    description: 'Direct contact form & availability',
    primary: true,
  },
  {
    to: '/resume',
    icon: 'i-lucide-file-text',
    title: 'View my resume',
    description: 'Experience, education & skills',
    primary: false,
  },
];
</script>

<template>
  <section
    aria-labelledby="projects-cta-heading"
    class="py-8 sm:py-10 md:py-12 lg:py-16"
  >
    <div class="grid grid-cols-1 lg:grid-cols-12 border-y border-x-0 sm:border border-default bg-transparent divide-y lg:divide-y-0 lg:divide-x divide-default">
      <!-- Left Column: Narrative -->
      <div
        v-motion="fadeUp(0)"
        class="lg:col-span-8 px-5 py-8 sm:p-10 md:p-12 flex flex-col justify-center space-y-3"
      >
        <p class="font-mono text-[11px] sm:text-xs uppercase tracking-widest text-primary">
          <span class="font-bold">{{ index }} //</span> {{ eyebrow }}
        </p>

        <h2
          id="projects-cta-heading"
          class="text-2xl sm:text-3xl lg:text-[2rem] font-bold tracking-tight text-highlighted leading-tight"
        >
          {{ headline }}
        </h2>

        <p class="max-w-2xl text-sm sm:text-[15px] text-muted leading-relaxed">
          {{ summary }}
        </p>
      </div>

      <!-- Right Column: Flush Bento Action Cells -->
      <div
        v-motion="fadeUp(60)"
        class="lg:col-span-4 flex flex-col divide-y divide-default bg-transparent"
      >
        <div class="px-5 py-3.5 sm:px-6 flex items-center justify-between font-mono text-[11px] uppercase tracking-widest">
          <span class="text-highlighted font-semibold">Next Steps</span>
          <span class="text-muted">{{ String(actions.length).padStart(2, '0') }}</span>
        </div>

        <NuxtLink
          v-for="action in actions"
          :key="action.to"
          :to="action.to"
          class="group/cell flex-1 px-5 py-5 sm:px-6 flex items-center justify-between gap-4 bg-transparent hover:bg-default/40 transition-colors no-underline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
        >
          <div class="flex items-start gap-3.5 min-w-0">
            <UIcon
              :name="action.icon"
              class="size-4 shrink-0 mt-0.5 transition-colors"
              :class="action.primary ? 'text-primary' : 'text-muted group-hover/cell:text-primary'"
              aria-hidden="true"
            />

            <div class="min-w-0 font-mono">
              <p
                class="text-xs font-semibold uppercase tracking-wider transition-colors"
                :class="action.primary ? 'text-primary' : 'text-highlighted group-hover/cell:text-primary'"
              >
                {{ action.title }}
              </p>
              <p class="text-[11px] text-muted mt-0.5 truncate">
                {{ action.description }}
              </p>
            </div>
          </div>

          <UIcon
            name="i-lucide-arrow-right"
            class="size-4 shrink-0 transition-transform duration-200 group-hover/cell:translate-x-1"
            :class="action.primary ? 'text-primary' : 'text-muted group-hover/cell:text-primary'"
            aria-hidden="true"
          />
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
