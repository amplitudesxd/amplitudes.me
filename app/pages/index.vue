<template>
  <div class="mx-auto max-w-3xl px-6 pt-24 pb-32 sm:pt-32">
    <h1
      class="text-5xl leading-[0.95] font-semibold tracking-[-0.045em] text-neutral-100 sm:text-7xl"
    >
      hey, i'm <span class="text-purple-400">amplitudes</span>.
    </h1>

    <div class="mt-6 h-8 text-lg font-medium tracking-[-0.015em] sm:text-xl">
      <NowPlaying />
    </div>

    <div
      class="letter mt-16 space-y-8 text-2xl leading-[1.45] font-medium tracking-[-0.02em] text-neutral-500 sm:text-[1.75rem]"
    >
      <p>
        also known as tom, i'm a software developer from london. right now i work at
        <a href="https://firecrawl.dev" target="_blank" rel="noopener noreferrer">
          <Icon name="logo:firecrawl" class="text-[0.9em]" />firecrawl</a
        >.
      </p>

      <p>
        i built
        <a href="https://dropmap.net" target="_blank" rel="noopener noreferrer">
          <Icon name="logo:dropmap" class="text-[0.72em]" />dropmap</a
        >
        and
        <a href="https://rundown.gg" target="_blank" rel="noopener noreferrer">
          <Icon name="logo:rundown" class="text-[0.85em]" />rundown</a
        >, which help fortnite players land faster and play better.
      </p>

      <p>
        on the side i've made a
        <a href="https://names.amplitudes.me" target="_blank" rel="noopener noreferrer"
          >minecraft player lookup</a
        >
        and a
        <a href="https://globaltaxcalculator.net" target="_blank" rel="noopener noreferrer"
          >global tax calculator</a
        >.
      </p>

      <p>
        sometimes i <NuxtLink to="/blog">write</NuxtLink> too<template v-if="latest"
          >, most recently <NuxtLink :to="latest.path">{{ latest.title }}</NuxtLink></template
        >.
      </p>

      <p>
        want to chat? you can reach me at
        <a href="mailto:hey@amplitudes.me">hey@amplitudes.me</a> :) i'm also on
        <a href="https://github.com/amplitudesxd" target="_blank" rel="noopener noreferrer">
          <Icon name="bx:bxl-github" class="text-[1.05em]" />github</a
        >,
        <a href="https://x.com/tomaxxing" target="_blank" rel="noopener noreferrer">
          <Icon name="logo:x" class="text-[0.8em]" />xitter</a
        >
        and
        <a
          href="https://discord.com/users/795466085083906049"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Icon name="bx:bxl-discord-alt" class="text-[1.05em]" />discord</a
        >.
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
const { data: latest } = await useAsyncData('latest-post', () =>
  queryCollection('blog').order('date', 'DESC').select('title', 'path').first(),
);
</script>

<style scoped>
@reference '~/assets/css/main.css';

/* big type carries the page: links stand out by brightness, underline only on hover */
.letter a {
  @apply text-neutral-100 decoration-purple-400 decoration-2 underline-offset-[6px] transition-colors;
}

.letter a:hover {
  @apply text-purple-300 underline;
}

/* keep a logo on the same line as its name */
.letter a:has(.iconify) {
  @apply whitespace-nowrap;
}

/* logos sit inline with the text in the accent colour. each one gets its own size in the
   template, tuned so they all look about the same height despite different shapes */
.letter a :deep(.iconify) {
  @apply mr-[0.25em] -translate-y-[0.05em] align-middle text-purple-400;
}
</style>
