<template>
  <div class="mx-auto max-w-3xl px-6 pt-24 pb-32 sm:pt-32">
    <BackLink to="/blog">writing</BackLink>

    <header class="mt-6">
      <h1
        class="text-4xl leading-[1.05] font-semibold tracking-[-0.04em] text-neutral-100 sm:text-6xl"
      >
        {{ post!.title }}
      </h1>
      <time :datetime="post!.date" class="mt-5 block text-lg text-neutral-500">
        {{ formatDate(post!.date) }}
      </time>
    </header>

    <article
      class="prose prose-lg prose-neutral prose-invert prose-headings:font-semibold prose-headings:tracking-[-0.03em] mt-14 max-w-2xl"
    >
      <ContentRenderer :value="post!" />
    </article>
  </div>
</template>

<script setup lang="ts">
const { params } = useRoute();
const path = `/blog/${Array.isArray(params.slug) ? params.slug.join('/') : params.slug}`;

const { data: post } = await useAsyncData(`blog-post-${path}`, () =>
  queryCollection('blog').path(path).first(),
);

if (!post.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'blog post not found',
  });
}

useSeo({
  title: post.value.title,
  description: post.value.description,
  url: `https://amplitudes.me${path}`,
  type: 'article',
});
</script>
