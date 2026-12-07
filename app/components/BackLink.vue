<template>
  <NuxtLink
    :to="to"
    class="inline-flex items-center gap-1.5 text-lg text-neutral-500 transition-colors hover:text-purple-300"
  >
    <Icon name="bx:left-arrow-alt" class="size-5" />
    <slot />
  </NuxtLink>
</template>

<script setup lang="ts">
defineProps<{ to: string }>();
</script>
