<script setup lang="ts">
defineOptions({ name: 'ExperienceCta' });
</script>

<template>
  <section
    aria-labelledby="experience-cta-heading"
    class="pt-10 sm:pt-12"
  >
    <div class="border-y border-x-0 sm:border border-default bg-transparent grid grid-cols-1 lg:grid-cols-12">
      <!-- Primary Message Cell -->
      <div class="lg:col-span-8 p-6 sm:p-8 md:p-10 border-b lg:border-b-0 lg:border-r border-default space-y-3">
        <p class="font-mono text-[11px] uppercase tracking-widest text-primary font-semibold">
          Next Steps
        </p>

        <h2
          id="experience-cta-heading"
          class="font-display text-2xl sm:text-3xl font-bold text-highlighted"
        >
          Let's build something meaningful.
        </h2>

        <p class="max-w-2xl text-sm sm:text-[15px] text-muted leading-relaxed">
          I'm interested in opportunities to contribute to thoughtful engineering teams, build useful software and work on systems that solve real problems.
        </p>
      </div>

      <!-- Action Cells -->
      <div class="lg:col-span-4 bg-transparent flex flex-col justify-center">
        <NuxtLink
          to="/#contact"
          class="group px-6 py-4 sm:px-8 border-b border-default bg-primary/10 hover:bg-primary/15 transition-colors flex items-center justify-between gap-3"
        >
          <div>
            <span class="block font-mono text-[10px] uppercase tracking-wider text-primary">
              Direct Inquiry
            </span>
            <span class="font-display text-base font-bold text-highlighted">
              Get in Touch
            </span>
          </div>
          <UIcon
            name="i-lucide-arrow-up-right"
            mode="svg"
            class="size-4 text-primary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
            aria-hidden="true"
          />
        </NuxtLink>

        <NuxtLink
          to="/projects"
          class="group px-6 py-4 sm:px-8 border-b border-default bg-transparent hover:bg-muted/25 transition-colors flex items-center justify-between gap-3"
        >
          <div>
            <span class="block font-mono text-[10px] uppercase tracking-wider text-muted">
              Project Portfolio
            </span>
            <span class="font-display text-base font-bold text-highlighted group-hover:text-primary transition-colors">
              Explore Projects
            </span>
          </div>
          <UIcon
            name="i-lucide-arrow-right"
            mode="svg"
            class="size-4 text-muted group-hover:text-primary transition-transform group-hover:translate-x-0.5 shrink-0"
            aria-hidden="true"
          />
        </NuxtLink>

        <NuxtLink
          to="/resume"
          class="group px-6 py-4 sm:px-8 bg-transparent hover:bg-muted/25 transition-colors flex items-center justify-between gap-3"
        >
          <div>
            <span class="block font-mono text-[10px] uppercase tracking-wider text-muted">
              Curriculum Vitae
            </span>
            <span class="font-display text-base font-bold text-highlighted group-hover:text-primary transition-colors">
              View Resume &amp; PDF
            </span>
          </div>
          <UIcon
            name="i-lucide-file-text"
            mode="svg"
            class="size-4 text-muted group-hover:text-primary transition-colors shrink-0"
            aria-hidden="true"
          />
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
