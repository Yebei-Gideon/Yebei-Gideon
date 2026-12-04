<script setup lang="ts">
import { usePreferredReducedMotion } from '@vueuse/core';

defineOptions({
  name: 'AboutPhilosophy',
});

interface Principle {
  index: string;
  tag: string;
  title: string;
  description: string;
  icon: string;
}

const philosophy = {
  eyebrow: '03 // Engineering Principles',
  heading: 'Core practices that guide how I design and build systems.',
  intro:
    'Every system involves trade-offs across maintainability, security, runtime constraints, and clarity. Four principles anchor my day-to-day engineering decisions.',
  principles: [
    {
      index: '01',
      tag: 'Architecture',
      title: 'Explicit boundaries and modular structure',
      description:
        'Separate domain logic, data persistence, and presentation layers with strict TypeScript contracts and clear schemas so codebases remain predictable as they grow.',
      icon: 'i-lucide-blocks',
    },
    {
      index: '02',
      tag: 'Security',
      title: 'Verification and least privilege by default',
      description:
        'Enforce input validation, role-based access control, scoped session authentication, and cryptographic signature verification from the initial design rather than patching later.',
      icon: 'i-lucide-shield-check',
    },
    {
      index: '03',
      tag: 'Reliability',
      title: 'Predictable behavior under failure',
      description:
        'Account for network drops, constrained hardware memory, and invalid states using atomic rollbacks, structured error handling, and idempotent API operations.',
      icon: 'i-lucide-gauge',
    },
    {
      index: '04',
      tag: 'Maintainability',
      title: 'Reproducible workflows and clear documentation',
      description:
        'Prioritize readable code, automated type checks, reproducible Linux and container setups, and concise technical documentation that other engineers can follow immediately.',
      icon: 'i-lucide-file-code-2',
    },
  ] satisfies Principle[],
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
    aria-labelledby="about-philosophy-heading"
    class="pt-8 sm:pt-10 md:pt-12 lg:pt-16"
  >
    <div class="border-y border-x-0 sm:border border-default bg-transparent text-left">
      <div
        v-motion="reveal(0)"
        class="px-4 py-5 sm:px-8 sm:py-7 md:px-10 border-b border-default flex flex-col lg:flex-row lg:items-end justify-between gap-6"
      >
        <div class="max-w-2xl space-y-1.5">
          <p class="font-mono text-[11px] sm:text-xs uppercase tracking-wider text-primary font-medium">
            {{ philosophy.eyebrow }}
          </p>
          <h2
            id="about-philosophy-heading"
            class="font-display text-2xl sm:text-3xl font-bold tracking-tight text-highlighted leading-tight"
          >
            {{ philosophy.heading }}
          </h2>
        </div>

        <p class="max-w-md text-sm text-muted leading-relaxed">
          {{ philosophy.intro }}
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0">
        <article
          v-for="(principle, idx) in philosophy.principles"
          :key="principle.index"
          v-motion="reveal(60 + idx * 50)"
          class="px-4 py-6 sm:p-8 md:p-10 space-y-3.5"
          :class="[
            idx % 2 === 1 ? 'md:border-l md:border-default' : '',
            idx >= 2 ? 'md:border-t md:border-default' : '',
          ]"
        >
          <div class="flex items-center justify-between border-b border-default pb-3">
            <span class="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
              {{ principle.index }} // {{ principle.tag }}
            </span>
            <UIcon
              :name="principle.icon"
              class="size-4 text-primary"
              aria-hidden="true"
            />
          </div>

          <h3 class="font-display text-lg sm:text-xl font-bold text-highlighted leading-snug">
            {{ principle.title }}
          </h3>

          <p class="text-sm text-muted leading-relaxed">
            {{ principle.description }}
          </p>
        </article>
      </div>
    </div>
  </section>
</template>
