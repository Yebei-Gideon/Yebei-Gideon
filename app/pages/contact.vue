<script setup lang="ts">
useSeoMeta({
  title: 'Contacts',
  description: 'Get in touch with Yebei Gideon regarding software engineering roles, backend systems, embedded IoT projects, or technical collaboration.',
});

useSchemaOrg([
  defineWebPage({
    '@type': 'ContactPage',
    'name': 'Contact - Yebei Gideon',
    'description': 'Direct contact page for software engineering opportunities and technical inquiries.',
  }),
  defineBreadcrumb({
    itemListElement: [
      { name: 'Home', item: '/' },
      { name: 'Contact' },
    ],
  }),
]);
</script>

<template>
  <UContainer class="max-w-7xl px-0 sm:px-6 lg:px-8 pb-20">
    <ContactHero />

    <div class="pt-8 sm:pt-10 md:pt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div class="lg:col-span-8">
        <ContactForm />
      </div>

      <div class="lg:col-span-4">
        <ContactChannels
          email="yebei@nodewave.net"
          github-url="https://github.com/Yebei-Gideon"
          linkedin-url="https://linkedin.com/in/gideon-yebei"
          x-url="https://x.com/0x00GK"
          location="Nairobi, Kenya (EAT / UTC+3)"
        />
      </div>
    </div>
  </UContainer>
</template>
