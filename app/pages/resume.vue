<script setup lang="ts">
import { useResume } from '~/composables/reseume/use-resume';
import { useEditorialMotion } from '~/utils/motion/presets';

const { resumeData } = await useResume();
const { fadeUp } = useEditorialMotion();
const { public: { siteUrl } } = useRuntimeConfig();

const profile = computed(() => resumeData.value?.profile);
const canonicalUrl = computed(() => `${String(siteUrl || 'https://nodewave.net').replace(/\/$/, '')}/resume`);

useSeoMeta({
  title: 'Resume',
  description: 'Curriculum Vitae of Gideon Yebei: Software Engineer focused on web and backend systems, Linux infrastructure, and embedded IoT engineering.',
  ogTitle: 'Gideon Yebei | Resume',
  ogDescription: 'Software Engineer, Web & Systems Developer, and Cybersecurity Specialist. View web resume or download ATS-ready PDF.',
  ogType: 'profile',
  robots: 'index, follow',
});

useHead({
  link: [
    { rel: 'canonical', href: canonicalUrl },
  ],
});

useSchemaOrg([
  defineWebPage({
    '@type': 'ProfilePage',
    'name': 'Gideon Yebei | Resume',
    'description': 'Curriculum Vitae of Gideon Yebei.',
  }),
  definePerson({
    name: () => profile.value?.name || 'Gideon Yebei',
    jobTitle: () => profile.value?.headline || 'Software Engineer | Web & Systems Developer | Cybersecurity Specialist',
    email: () => profile.value?.email || 'yebei@nodewave.net',
    url: () => profile.value?.website || String(siteUrl || 'https://nodewave.net'),
    sameAs: [
      'https://github.com/Yebei-Gideon',
      'https://github.com/0x00webs',
      'https://linkedin.com/in/gideon-yebei',
      'https://x.com/0x00GK',
    ],
  }),
]);

interface AdditionalItem {
  label: string;
  value: string;
  icon: string;
}

const additionalCells = computed<AdditionalItem[]>(() => {
  const opt = profile.value?.optionalSections as Record<string, string[] | undefined> | undefined;
  if (!opt)
    return [];

  const cellConfigs: Array<{ key: string; label: string; icon: string }> = [
    { key: 'languages', label: 'Languages', icon: 'i-lucide-languages' },
    { key: 'availability', label: 'Availability & Work Mode', icon: 'i-lucide-briefcase-business' },
    { key: 'interests', label: 'Interests', icon: 'i-lucide-cpu' },
    { key: 'community', label: 'Community', icon: 'i-lucide-git-branch' },
    { key: 'certifications', label: 'Certifications', icon: 'i-lucide-badge-check' },
  ];

  return cellConfigs
    .filter(cfg => Array.isArray(opt[cfg.key]) && opt[cfg.key]!.length > 0)
    .map(cfg => ({
      label: cfg.label,
      value: opt[cfg.key]!.join(' · '),
      icon: cfg.icon,
    }));
});

const hasAdditionalContent = computed(() => additionalCells.value.length > 0);

function getAdditionalCellClasses(idx: number, total: number): string {
  const classes: string[] = [];
  const isLastOdd = total % 2 === 1 && idx === total - 1;

  if (isLastOdd)
    classes.push('sm:col-span-2 print:col-span-2');
  if (idx >= 1)
    classes.push('max-sm:border-t');
  if (idx >= 2)
    classes.push('sm:border-t print:border-t');
  if (idx % 2 === 0 && !isLastOdd)
    classes.push('sm:border-r print:border-r');

  return classes.join(' ');
}

type ResumeSectionKey = 'summary' | 'skills' | 'experience' | 'leadership' | 'projects' | 'education' | 'additional';

interface RenderedSection {
  key: ResumeSectionKey;
  title: string;
  index: string;
}

const visibleSections = computed<RenderedSection[]>(() => {
  const p = profile.value;
  const data = resumeData.value;
  if (!p || !data)
    return [];

  const definitions: Record<ResumeSectionKey, { title: string; visible: boolean }> = {
    summary: {
      title: 'Professional Summary',
      visible: Boolean(p.showSections.summary && p.summary),
    },
    skills: {
      title: 'Technical Skills',
      visible: Boolean(p.showSections.skills && p.skillGroups.length > 0),
    },
    experience: {
      title: 'Professional Experience',
      visible: Boolean(p.showSections.experience && data.experience.length > 0),
    },
    leadership: {
      title: 'Leadership & Open-Source Experience',
      visible: Boolean(p.showSections.leadership && data.leadership.length > 0),
    },
    projects: {
      title: 'Selected Engineering Projects',
      visible: Boolean(p.showSections.projects && data.projects.length > 0),
    },
    education: {
      title: 'Education',
      visible: Boolean(p.showSections.education && p.education.length > 0),
    },
    additional: {
      title: 'Additional Information',
      visible: Boolean(p.showSections.additional && hasAdditionalContent.value),
    },
  };

  return (p.sectionOrder as ResumeSectionKey[])
    .filter(key => definitions[key]?.visible)
    .map((key, idx) => ({
      key,
      title: definitions[key].title,
      index: String(idx + 1).padStart(2, '0'),
    }));
});
</script>

<template>
  <UContainer class="resume-page-wrapper max-w-4xl px-0 sm:px-6 lg:px-8 py-0 sm:py-10 md:py-14">
    <main
      v-if="profile && resumeData"
      v-motion="fadeUp(0)"
      class="resume-document border-y border-x-0 sm:border border-default bg-transparent px-6 py-8 sm:px-11 sm:py-12 md:px-14 md:py-14 space-y-7"
    >
      <ResumeHeader
        :name="profile.name"
        :headline="profile.headline"
        :email="profile.email"
        :phone="profile.phone"
        :location="profile.location"
        :website="profile.website"
        :social-links="profile.socialLinks"
      />

      <ResumeSection
        v-for="section in visibleSections"
        :id="section.key"
        :key="section.key"
        :index="section.index"
        :title="section.title"
      >
        <p
          v-if="section.key === 'summary'"
          class="text-xs sm:text-sm text-default leading-relaxed"
        >
          {{ profile.summary }}
        </p>

        <ResumeSkills
          v-else-if="section.key === 'skills'"
          :groups="profile.skillGroups"
        />

        <div
          v-else-if="section.key === 'experience'"
          class="resume-timeline relative ml-2.5 border-l border-default space-y-6"
        >
          <ResumeExperienceItem
            v-for="(role, idx) in resumeData.experience"
            :key="role.id"
            :item="role"
            :is-current="idx === 0"
          />
        </div>

        <div
          v-else-if="section.key === 'leadership'"
          class="resume-timeline relative ml-2.5 border-l border-default space-y-6"
        >
          <ResumeExperienceItem
            v-for="(role, idx) in resumeData.leadership"
            :key="role.id"
            :item="role"
            :is-current="idx === 0"
          />
        </div>

        <div
          v-else-if="section.key === 'projects'"
          class="space-y-5"
        >
          <ResumeProjectItem
            v-for="(project, idx) in resumeData.projects"
            :key="project.id"
            :project="project"
            :index="idx"
          />
        </div>

        <ResumeEducation
          v-else-if="section.key === 'education'"
          :entries="profile.education"
        />

        <!-- Transparent Bento Matrix for Additional Information -->
        <dl
          v-else-if="section.key === 'additional'"
          class="resume-additional-grid border border-default bg-transparent grid"
          :class="additionalCells.length > 1 ? 'grid-cols-1 sm:grid-cols-2 print:grid-cols-2' : 'grid-cols-1'"
        >
          <div
            v-for="(cell, idx) in additionalCells"
            :key="cell.label"
            class="bg-transparent border-default px-4 py-3 flex items-start gap-2.5 min-w-0"
            :class="getAdditionalCellClasses(idx, additionalCells.length)"
          >
            <UIcon
              :name="cell.icon"
              mode="svg"
              class="size-3.5 text-primary shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div class="min-w-0 flex-1 font-mono text-xs">
              <dt class="text-[10px] uppercase tracking-wider text-muted">
                {{ cell.label }}
              </dt>
              <dd class="text-highlighted font-medium mt-0.5 leading-relaxed">
                {{ cell.value }}
              </dd>
            </div>
          </div>
        </dl>
      </ResumeSection>
    </main>

    <ResumeDownloadButton
      v-if="profile"
      :filename="profile.pdfFilename"
    />

    <UAlert
      v-else
      color="warning"
      variant="subtle"
      icon="i-lucide-file-warning"
      title="Resume profile not configured"
      description="Ensure content/resume/profile.yml exists and is valid."
    />
  </UContainer>
</template>
