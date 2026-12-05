<script setup lang="ts">
defineOptions({ name: 'ExperienceSkills' });

const skillGroups = [
  {
    domain: 'Web & Frontend Development',
    context: 'Professional & Project Work',
    items: [
      'TypeScript',
      'JavaScript',
      'Vue 3',
      'Nuxt 4',
      'Tailwind CSS',
    ],
  },
  {
    domain: 'Backend & API Engineering',
    context: 'Project & Systems Work',
    items: [
      'Node.js',
      'NestJS',
      'REST API Design',
      'Schema Validation',
    ],
  },
  {
    domain: 'Databases & Persistence',
    context: 'Project Work',
    items: ['PostgreSQL', 'Prisma ORM', 'Supabase'],
  },
  {
    domain: 'Systems & Infrastructure',
    context: 'Daily Environment & Projects',
    items: ['Linux', 'Docker', 'Git', 'Bun'],
  },
  {
    domain: 'Embedded & Connected Devices',
    context: 'Academic & Experimental Builds',
    items: [
      'C / C++',
      'ESP32 / ESP32-S3',
      'Firmware OTA Workflows',
      'Cellular / Sensor Integration',
    ],
  },
  {
    domain: 'Security & Additional Languages',
    context: 'Academic & Applied Practice',
    items: [
      'Authentication & Authorization',
      'API Security',
      'Firmware Verification',
      'Python',
      'Java',
      'Kotlin',
    ],
  },
];

const totalSkills = computed(() =>
  skillGroups.reduce((acc, group) => acc + group.items.length, 0));

function getDomainCellClasses(idx: number, total: number): string {
  const classes: string[] = [];

  // Top borders per breakpoint (1 col -> md: 2 cols -> lg: 3 cols)
  if (idx >= 1)
    classes.push('max-md:border-t');
  if (idx >= 2)
    classes.push('md:max-lg:border-t');
  if (idx >= 3)
    classes.push('lg:border-t');

  // Right borders for non-trailing columns
  const isTrailingMd = (idx % 2 === 1) || (idx === total - 1);
  if (!isTrailingMd)
    classes.push('md:max-lg:border-r');

  const isTrailingLg = (idx % 3 === 2) || (idx === total - 1);
  if (!isTrailingLg)
    classes.push('lg:border-r');

  return classes.join(' ');
}

function getSkillItemClasses(idx: number, total: number): string {
  if (total <= 1)
    return '';

  const classes: string[] = [];
  const isLastOdd = total % 2 === 1 && idx === total - 1;

  if (isLastOdd)
    classes.push('col-span-2');
  if (idx >= 2)
    classes.push('border-t');
  if (idx % 2 === 0 && !isLastOdd)
    classes.push('border-r');

  return classes.join(' ');
}
</script>

<template>
  <section
    aria-labelledby="experience-skills-heading"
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
            06 // Technical Capabilities
          </p>
        </div>

        <span class="font-mono text-[10.5px] uppercase tracking-wider text-muted shrink-0">
          {{ String(skillGroups.length).padStart(2, '0') }} Domains · {{ String(totalSkills).padStart(2, '0') }} Tools
        </span>
      </div>

      <!-- Section Intro -->
      <div class="px-4 py-6 sm:px-8 sm:py-7 border-b border-default space-y-2">
        <h2
          id="experience-skills-heading"
          class="font-display text-2xl sm:text-3xl font-bold text-highlighted"
        >
          Technologies &amp; Engineering Practice
        </h2>
        <p class="max-w-3xl text-sm text-muted leading-relaxed">
          Tools and engineering practices applied across professional development, academic coursework, and hands-on system builds.
        </p>
      </div>

      <!-- Transparent 3x2 Responsive Bento Matrix -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 bg-transparent">
        <article
          v-for="(group, idx) in skillGroups"
          :key="group.domain"
          class="bg-transparent border-default flex flex-col justify-between transition-colors duration-200 hover:bg-muted/20"
          :class="getDomainCellClasses(idx, skillGroups.length)"
        >
          <!-- Domain Header -->
          <div class="p-5 sm:p-6 space-y-1.5">
            <div class="flex items-center justify-between gap-2 font-mono text-[10.5px] uppercase tracking-wider">
              <span class="text-primary font-semibold">
                {{ String(idx + 1).padStart(2, '0') }} {{ group.context }}
              </span>
              <span class="text-muted">
                {{ String(group.items.length).padStart(2, '0') }}
              </span>
            </div>

            <h3 class="font-display text-base sm:text-lg font-bold text-highlighted">
              {{ group.domain }}
            </h3>
          </div>

          <!-- Inner 2-Column Skill Sub-Grid -->
          <ul
            class="border-t border-default bg-transparent grid"
            :class="group.items.length === 1 ? 'grid-cols-1' : 'grid-cols-2'"
          >
            <li
              v-for="(skill, sIdx) in group.items"
              :key="skill"
              class="bg-transparent border-default px-3.5 py-2 font-mono text-[11px] text-highlighted flex items-center"
              :class="getSkillItemClasses(sIdx, group.items.length)"
            >
              {{ skill }}
            </li>
          </ul>
        </article>
      </div>
    </div>
  </section>
</template>
