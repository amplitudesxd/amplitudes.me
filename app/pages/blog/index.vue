<template>
  <div class="mx-auto max-w-3xl px-6 pt-24 pb-32 sm:pt-32">
    <BackLink to="/">home</BackLink>

    <h1
      class="mt-6 text-5xl leading-[0.95] font-semibold tracking-[-0.045em] text-neutral-100 sm:text-7xl"
    >
      writing
    </h1>

    <ul
      v-if="posts?.length"
      class="mt-16 space-y-6 text-2xl leading-[1.3] font-medium tracking-[-0.02em] sm:text-[1.75rem]"
    >
      <li v-for="post in posts" :key="post.path">
        <NuxtLink :to="post.path" class="group block">
          <span class="text-neutral-100 transition-colors group-hover:text-purple-300">
            {{ post.title }}
          </span>
          <time :datetime="post.date" class="mt-1 block text-lg tracking-normal text-neutral-500">
            {{ formatDate(post.date) }}
          </time>
        </NuxtLink>
      </li>
    </ul>
    <p v-else class="mt-16 text-2xl font-medium tracking-[-0.02em] text-neutral-500">
      nothing here yet.
    </p>
  </div>
</template>

<script setup lang="ts">
useSeo({
  title: 'writing - amplitudes',
  description: 'thoughts and things i find interesting.',
});

const { data: posts } = await useAsyncData('blog-posts', () =>
  queryCollection('blog').order('date', 'DESC').select('title', 'date', 'path').all(),
);
</script>
