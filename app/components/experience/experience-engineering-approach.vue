<script setup lang="ts">
defineOptions({ name: 'ExperienceEngineeringApproach' });

const principles = [
  'Build maintainable systems with clear module boundaries and separation of concerns.',
  'Treat security authentication, validation, and update integrity as a core engineering requirement rather than an afterthought.',
  'Value automated testing, strict type checking, and clear technical documentation.',
  'Understand how software interacts with networks, operating systems, and physical hardware.',
  'Collaborate openly, share practical knowledge, and keep learning through hands-on implementation.',
];
</script>

<template>
  <section
    aria-labelledby="engineering-approach-heading"
    class="pt-10 sm:pt-12"
  >
    <div class="border-y border-x-0 sm:border border-default bg-transparent">
      <!-- Top Architectural Eyebrow Bar -->
      <div class="px-4 py-3 sm:px-8 border-b border-default bg-muted/40 flex items-center justify-between gap-3">
        <div class="flex items-center gap-2 min-w-0">
          <span
            aria-hidden="true"
            class="inline-block size-1.5 bg-primary shrink-0"
          />
          <p class="font-mono text-xs uppercase tracking-widest text-primary font-semibold truncate">
            07 // How I Work
          </p>
        </div>

        <span class="font-mono text-[10.5px] uppercase tracking-wider text-muted shrink-0">
          {{ String(principles.length).padStart(2, '0') }} Core Principles
        </span>
      </div>

      <!-- Asymmetric 8/4 Transparent Bento Split -->
      <div class="grid grid-cols-1 lg:grid-cols-12 bg-transparent">
        <!-- Engineering Approach (8 Cols) -->
        <div class="lg:col-span-8 bg-transparent border-b lg:border-b-0 lg:border-r border-default flex flex-col justify-between">
          <div class="px-5 py-6 sm:px-8 sm:py-7 border-b border-default space-y-1.5">
            <h2
              id="engineering-approach-heading"
              class="font-display text-2xl sm:text-3xl font-bold text-highlighted"
            >
              Engineering Approach
            </h2>
            <p class="text-sm text-muted">
              Guiding standards across system architecture, security, and day-to-day execution.
            </p>
          </div>

          <ol class="divide-y divide-default bg-transparent">
            <li
              v-for="(item, idx) in principles"
              :key="item"
              class="px-5 py-3.5 sm:px-8 flex items-start gap-3.5 transition-colors duration-200 hover:bg-muted/20"
            >
              <span class="font-mono text-[11px] font-semibold text-primary shrink-0 mt-0.5">
                {{ String(idx + 1).padStart(2, '0') }}
              </span>
              <span class="text-sm sm:text-[15px] text-default leading-relaxed">
                {{ item }}
              </span>
            </li>
          </ol>
        </div>

        <!-- Academic Foundation (4 Cols) -->
        <aside class="lg:col-span-4 bg-transparent flex flex-col justify-between">
          <div class="p-6 sm:p-8 space-y-5">
            <div class="flex items-center justify-between gap-2 font-mono text-[10.5px] uppercase tracking-wider">
              <span class="text-primary font-semibold">
                Academic Foundation
              </span>
              <span class="px-2 py-0.5 border border-primary/40 bg-primary/10 text-primary font-semibold">
                In Progress
              </span>
            </div>

            <div class="space-y-1.5">
              <h3 class="font-display text-xl font-bold text-highlighted leading-snug">
                B.Sc. in Computer Science
              </h3>
              <p class="font-mono text-xs text-toned font-medium">
                Kenyatta University
              </p>
            </div>

            <dl class="border border-default bg-transparent grid grid-cols-1">
              <div class="px-3.5 py-2.5 border-b border-default flex items-center justify-between gap-2 font-mono text-xs">
                <dt class="text-[10px] uppercase tracking-wider text-muted">
                  Timeline
                </dt>
                <dd class="text-highlighted font-medium">
                  Sep 2022 – Dec 2026
                </dd>
              </div>
              <div class="px-3.5 py-2.5 flex items-center justify-between gap-2 font-mono text-xs">
                <dt class="text-[10px] uppercase tracking-wider text-muted">
                  Focus
                </dt>
                <dd class="text-highlighted font-medium">
                  Systems &amp; Algorithms
                </dd>
              </div>
            </dl>
          </div>

          <div class="px-6 py-4 sm:px-8 border-t border-default bg-muted/20">
            <NuxtLink
              to="/about"
              class="group inline-flex items-center justify-between w-full font-mono text-xs uppercase tracking-wider font-semibold text-primary hover:underline underline-offset-4"
            >
              <span>Full Background on About</span>
              <UIcon
                name="i-lucide-arrow-right"
                mode="svg"
                class="size-3.5 transition-transform group-hover:translate-x-0.5 shrink-0"
                aria-hidden="true"
              />
            </NuxtLink>
          </div>
        </aside>
      </div>
    </div>
  </section>
</template>
