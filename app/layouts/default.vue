<template>
  <div class="min-h-screen flex flex-col bg-default bg-grid-pattern text-default selection:bg-primary selection:text-inverted">
    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:bg-primary focus:text-inverted focus:font-mono focus:text-xs focus:uppercase focus:tracking-wider focus:outline-2 focus:outline-offset-2 focus:outline-primary"
    >
      Skip to main content
    </a>

    <UiAppHeader />

    <UMain
      id="main-content"
      tabindex="-1"
      class="flex-1 focus:outline-none"
    >
      <slot />
    </UMain>

    <UiAppFooter />
  </div>
</template>
