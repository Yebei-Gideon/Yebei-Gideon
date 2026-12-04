<script setup lang="ts">
useSeoMeta({
  title: 'Home',
  description:
    'Explore the work, engineering projects, and technical interests of Gideon Yebei - Software Engineer, Web & Systems Developer, and Cybersecurity Specialist.',
  ogTitle: 'Gideon Yebei | Software Engineer',
  ogDescription:
    'Building software, engineering intelligent systems, and developing secure digital experiences.',
  ogType: 'website',
});

const { public: { siteUrl } } = useRuntimeConfig();

useHead({
  link: [
    {
      rel: 'canonical',
      href: `${siteUrl}/`,
    },
  ],
});
</script>

<template>
  <UContainer class="max-w-7xl px-0 sm:px-6 lg:px-8">
    <HomeHero />
    <HomeIntroduction />
    <HomeExpertise />
    <HomeFeaturedProjects />
    <HomeTechnicalStack />
    <HomeExperience />
    <HomeOpenSource />
    <HomeWriting />
    <HomeContact />
  </UContainer>
</template>
