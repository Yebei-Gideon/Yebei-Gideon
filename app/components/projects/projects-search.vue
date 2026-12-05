<script setup lang="ts">
defineOptions({
  name: 'ProjectsSearch',
});

const modelValue = defineModel<string>({ required: true });
</script>

<template>
  <div class="w-full">
    <label
      for="project-directory-search"
      class="sr-only"
    >
      Search projects by title, description, technology, category, or tag
    </label>
    <UInput
      id="project-directory-search"
      v-model="modelValue"
      type="search"
      icon="i-lucide-search"
      size="lg"
      placeholder="Search title, stack, tags, or domain..."
      class="w-full"
      :ui="{
        base: 'rounded-none min-h-11 bg-default/50 font-mono text-xs',
      }"
    >
      <template
        v-if="modelValue.length > 0"
        #trailing
      >
        <UButton
          type="button"
          color="neutral"
          variant="ghost"
          icon="i-lucide-x"
          size="xs"
          aria-label="Clear search query"
          class="rounded-none"
          @click="modelValue = ''"
        />
      </template>
    </UInput>
  </div>
</template>
