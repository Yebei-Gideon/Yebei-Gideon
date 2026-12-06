<template>
  <UApp>
    <UiAppLoadingScreen />
    <NuxtLoadingIndicator
      color="var(--ui-primary)"
      :height="2"
      :throttle="150"
    />
    <NuxtRouteAnnouncer />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
    <LinkPreview global />
    <UiAppScrollToTop />
  </UApp>
</template>
