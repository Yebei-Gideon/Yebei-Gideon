<template>
  <div class="relative min-h-screen flex flex-col text-default selection:bg-primary selection:text-inverted">
    <UiAppBackground
      class="no-print"
      pattern="none"
      warmth-profile="obsidian"
      :grain-opacity="0.7"
    />

    <a
      href="#main-content"
      class="no-print sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-100 focus:px-4 focus:py-2 focus:bg-primary focus:text-inverted focus:font-mono focus:text-xs focus:uppercase focus:tracking-wider focus:outline-2 focus:outline-offset-2 focus:outline-primary"
    >
      Skip to main content
    </a>

    <div class="relative z-10 flex min-h-screen flex-col">
      <UiAppHeader class="no-print" />

      <UMain
        id="main-content"
        tabindex="-1"
        class="flex-1 focus:outline-none"
      >
        <slot />
      </UMain>

      <UiAppFooter class="no-print" />
    </div>
  </div>
</template>
