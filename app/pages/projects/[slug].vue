<script setup lang="ts">
import { useProjectNavigation } from '~/composables/projects/use-projects-navigation';
import { selectRelatedProjects } from '~/utils/projects/project-filters';
import { buildProjectSeoPayload } from '~/utils/projects/project-metadata';

import type { Project } from '~/types/project';

const route = useRoute();
const slug = computed(() => String(route.params.slug ?? ''));

const { data: project } = await useAsyncData<Project | null>(
  () => `project-${slug.value}`,
  () =>
    queryCollection('projects')
      .path(`/projects/${slug.value}`)
      .first(),
  {
    watch: [slug],
  },
);

if (!project.value || project.value.visibility !== 'published') {
  throw createError({
    statusCode: 404,
    statusMessage: 'Project not found',
    fatal: true,
  });
}

const { data: publishedProjects } = await useAsyncData<Project[]>(
  'published-projects',
  () =>
    queryCollection('projects')
      .where('visibility', '=', 'published')
      .order('publishedAt', 'DESC')
      .all(),
);

const relatedProjects = computed<Project[]>(() => {
  if (!project.value)
    return [];
  return selectRelatedProjects(project.value, publishedProjects.value ?? [], 2);
});

const { previousProject, nextProject } = useProjectNavigation(slug, publishedProjects);

const sectionIndices = computed(() => {
  const current = project.value;
  if (!current)
    return {} as Record<string, string>;

  const visibleKeys = [
    'metadata',
    'overview',
    ...(current.gallery.length > 0
      ? ['gallery']
      : []),
    'content',
    ...(current.architecture
      ? ['architecture']
      : []),
    'techStack',
    ...(current.features.length > 0
      ? ['features']
      : []),
    ...(current.challenges.length > 0
      ? ['challenges']
      : []),
    ...(current.outcomes
      ? ['outcomes']
      : []),
    ...(current.links.length > 0
      ? ['links']
      : []),
    ...(relatedProjects.value.length > 0
      ? ['related']
      : []),
  ];

  return Object.fromEntries(
    visibleKeys.map((key, idx) => [
      key,
      String(idx + 1).padStart(2, '0'),
    ]),
  );
});

const seoPayload = computed(() =>
  project.value
    ? buildProjectSeoPayload(project.value)
    : null);

useSeoMeta({
  title: () => seoPayload.value?.title ?? 'Project Case Study | Gideon Yebei',
  description: () => seoPayload.value?.description,
  ogTitle: () => seoPayload.value?.ogTitle,
  ogDescription: () => seoPayload.value?.ogDescription,
  ogImage: () => seoPayload.value?.ogImage,
  ogType: 'article',
  twitterCard: 'summary_large_image',
  twitterTitle: () => seoPayload.value?.twitterTitle,
  twitterDescription: () => seoPayload.value?.twitterDescription,
  twitterImage: () => seoPayload.value?.twitterImage,
});

useHead({
  link: [
    {
      rel: 'canonical',
      href: () => seoPayload.value?.canonicalPath ?? `/projects/${slug.value}`,
    },
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: () => JSON.stringify(seoPayload.value?.articleSchema ?? {}),
    },
    {
      type: 'application/ld+json',
      innerHTML: () => JSON.stringify(seoPayload.value?.breadcrumbSchema ?? {}),
    },
  ],
});
</script>

<template>
  <UContainer
    v-if="project"
    class="max-w-7xl px-0 sm:px-6 lg:px-8 pb-8 sm:pb-12"
  >
    <ProjectsDetailsHero :project="project" />

    <ProjectsDetailsMetadata
      :project="project"
      :index="sectionIndices.metadata"
    />

    <ProjectsDetailsOverview
      :project="project"
      :index="sectionIndices.overview"
    />

    <ProjectsDetailsGallery
      v-if="project.gallery.length > 0"
      :images="project.gallery"
      :index="sectionIndices.gallery"
    />

    <ProjectsDetailsContent
      :project="project"
      :index="sectionIndices.content"
    />

    <ProjectsDetailsArchitecture
      v-if="project.architecture"
      :architecture="project.architecture"
      :index="sectionIndices.architecture"
    />

    <ProjectsDetailsTechStack
      :technologies="project.technologies"
      :index="sectionIndices.techStack"
    />

    <ProjectsDetailsFeatures
      v-if="project.features.length > 0"
      :features="project.features"
      :index="sectionIndices.features"
    />

    <ProjectsDetailsChalleges
      v-if="project.challenges.length > 0"
      :challenges="project.challenges"
      :index="sectionIndices.challenges"
    />

    <ProjectsDetailsOutcomes
      v-if="project.outcomes"
      :outcomes="project.outcomes"
      :index="sectionIndices.outcomes"
    />

    <ProjectsDetailsLinks
      v-if="project.links.length > 0"
      :links="project.links"
      :project-title="project.title"
      :index="sectionIndices.links"
    />

    <ProjectsDetailsRelated
      v-if="relatedProjects.length > 0"
      :projects="relatedProjects"
      :index="sectionIndices.related"
    />

    <ProjectsDetailsNavigation
      :previous-project="previousProject"
      :next-project="nextProject"
    />
  </UContainer>
</template>
