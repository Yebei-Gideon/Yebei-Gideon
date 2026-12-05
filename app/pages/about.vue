<script setup lang="ts">
useSeoMeta({
  title: 'About Gideon Yebei',
  description:
      'Learn about Gideon Yebei, a Software Engineer, Web & Systems Developer, and Cybersecurity Specialist. Explore his engineering philosophy, technical interests, education, and journey.',
  ogTitle: 'About Gideon Yebei',
  ogDescription:
      'Discover my background, engineering philosophy, technical interests, and journey in software and systems development.',
  ogType: 'profile',
});

const { public: { siteUrl } } = useRuntimeConfig();

useHead({
  link: [
    {
      rel: 'canonical',
      href: `${siteUrl}/about`,
    },
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Person',
        'name': 'Gideon Yebei',
        'jobTitle': 'Software Engineer',
        'knowsAbout': [
          'Software Engineering',
          'Full-Stack Web Development',
          'Backend Architecture',
          'Embedded Systems & IoT',
          'Cybersecurity',
        ],
        'alumniOf': {
          '@type': 'CollegeOrUniversity',
          'name': 'Mama Ngina University',
        },
        'sameAs': [
          'https://github.com/Yebei-Gideon',
          'https://www.linkedin.com/in/gideon-yebei/',
          'https://x.com/0x00_GK',
        ],
      }),
    },
  ],
});
</script>

<template>
  <UContainer class="max-w-7xl px-0 sm:px-6 lg:px-8">
    <AboutHero />
    <AboutStory />
    <AboutPhilosophy />
    <AboutExpertise />
    <AboutEngineeringApproach />
    <AboutTechnologyStack />
    <AboutJourney />
    <AboutEducation />
    <AboutOpenSource />
    <AboutInterests />
    <AboutValues />
    <AboutCta />
  </UContainer>
</template>
