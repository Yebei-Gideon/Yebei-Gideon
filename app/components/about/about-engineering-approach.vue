<script setup lang="ts">
import { usePreferredReducedMotion } from '@vueuse/core';

defineOptions({
  name: 'AboutEngineeringApproach',
});

interface ProcessStep {
  step: string;
  phase: string;
  title: string;
  description: string;
  deliverable: string;
}

const approach = {
  eyebrow: '05 // Engineering Workflow',
  heading: 'From problem definition to verified deployment.',
  description:
    'A structured five-stage workflow used to scope requirements, design maintainable architectures, and validate software and firmware before release.',
  steps: [
    {
      step: '01',
      phase: 'Scope',
      title: 'Define requirements and constraints',
      description:
        'Clarify the problem, identify hardware or network limits, map user workflows, and establish measurable acceptance criteria before writing code.',
      deliverable: 'Requirements & system boundaries',
    },
    {
      step: '02',
      phase: 'Design',
      title: 'Model data, interfaces, and architecture',
      description:
        'Evaluate trade-offs, design relational schemas and API contracts, define module boundaries, and select appropriate protocols and dependencies.',
      deliverable: 'Schemas, contracts & architecture plan',
    },
    {
      step: '03',
      phase: 'Implement',
      title: 'Build modular, typed components',
      description:
        'Write clean, self-contained modules with strict TypeScript or C/C++ typing, clear separation of concerns, and predictable state management.',
      deliverable: 'Modular application & firmware code',
    },
    {
      step: '04',
      phase: 'Verify',
      title: 'Validate inputs, failure paths, and security',
      description:
        'Test edge cases, enforce schema validation and access controls, verify cryptographic signatures, and confirm safe rollback behavior under failure.',
      deliverable: 'Tested, hardened build',
    },
    {
      step: '05',
      phase: 'Document',
      title: 'Refine performance and technical documentation',
      description:
        'Audit runtime performance, review accessibility, and document setup instructions, environment configuration, and operational procedures.',
      deliverable: 'Reproducible setup & documentation',
    },
  ] satisfies ProcessStep[],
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
    aria-labelledby="about-approach-heading"
    class="pt-8 sm:pt-10 md:pt-12 lg:pt-16"
  >
    <div class="border-y border-x-0 sm:border border-default bg-transparent text-left">
      <div
        v-motion="reveal(0)"
        class="px-4 py-5 sm:px-8 sm:py-7 md:px-10 border-b border-default flex flex-col lg:flex-row lg:items-end justify-between gap-6"
      >
        <div class="max-w-2xl space-y-1.5">
          <p class="font-mono text-[11px] sm:text-xs uppercase tracking-wider text-primary font-medium">
            {{ approach.eyebrow }}
          </p>
          <h2
            id="about-approach-heading"
            class="font-display text-2xl sm:text-3xl font-bold tracking-tight text-highlighted leading-tight"
          >
            {{ approach.heading }}
          </h2>
        </div>

        <p class="max-w-md text-sm text-muted leading-relaxed">
          {{ approach.description }}
        </p>
      </div>

      <ol
        aria-label="Engineering workflow steps"
        class="divide-y divide-default"
      >
        <li
          v-for="(item, idx) in approach.steps"
          :key="item.step"
          v-motion="reveal(50 + idx * 45)"
          class="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-default"
        >
          <div class="lg:col-span-3 px-4 py-4 sm:px-8 sm:py-6 flex lg:flex-col justify-between items-center lg:items-start gap-2">
            <span class="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
              {{ item.step }} // {{ item.phase }}
            </span>

            <span class="font-mono text-[11px] text-muted">
              {{ item.deliverable }}
            </span>
          </div>

          <div class="lg:col-span-9 px-4 py-5 sm:px-8 sm:py-6 space-y-1.5">
            <h3 class="font-display text-base sm:text-lg font-bold text-highlighted">
              {{ item.title }}
            </h3>
            <p class="text-sm text-muted leading-relaxed max-w-3xl">
              {{ item.description }}
            </p>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>
