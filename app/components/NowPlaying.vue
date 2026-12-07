<template>
  <!-- one run of text, so every gap is a normal word space -->
  <p v-if="music && music.status !== 'none'" class="truncate text-neutral-500">
    <span v-if="music.status === 'playing'" class="equalizer" aria-hidden="true"
      ><span /><span /><span
    /></span>
    {{ music.status === 'playing' ? 'listening to' : 'last played' }}
    <a
      :href="music.track.url"
      target="_blank"
      rel="noopener noreferrer"
      class="text-neutral-100 transition-colors hover:text-purple-300"
      ><img
        v-if="music.track.cover"
        :src="music.track.cover"
        alt=""
        width="20"
        height="20"
        class="cover"
      />
      {{ music.track.name }}</a
    >
    by {{ music.track.artist
    }}<template v-if="music.status === 'recent'">, {{ timeAgo(music.playedAt) }}</template>
  </p>
</template>

<script setup lang="ts">
const { data: music, refresh } = useFetch('/api/music');

let timeout: ReturnType<typeof setTimeout> | undefined;

// check again just after the current track ends, otherwise every 30s
const getNextPoll = () => {
  if (music.value?.status !== 'playing') return 30_000;

  const remaining = music.value.endsAt - Date.now();
  return Math.min(Math.max(remaining, 0) + 1000, 30_000);
};

const poll = async () => {
  await refresh();
  timeout = setTimeout(poll, getNextPoll());
};

onMounted(() => (timeout = setTimeout(poll, getNextPoll())));
onUnmounted(() => clearTimeout(timeout));
</script>

<style scoped>
.equalizer {
  display: inline-flex;
  align-items: flex-end;
  gap: 0.15em;
  height: 0.75em;
  margin-right: 0.4em;
}

.cover {
  display: inline-block;
  width: 1.4em;
  height: 1.4em;
  border-radius: 0.2em;
  vertical-align: -0.38em;
}

.equalizer span {
  width: 0.16em;
  height: 100%;
  border-radius: 0.08em;
  background: var(--color-purple-400);
  transform-origin: bottom;
  animation: bounce 1s ease-in-out infinite;
}

.equalizer span:nth-child(2) {
  animation-delay: -0.4s;
}

.equalizer span:nth-child(3) {
  animation-delay: -0.7s;
}

@keyframes bounce {
  0%,
  100% {
    transform: scaleY(0.3);
  }
  50% {
    transform: scaleY(1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .equalizer span {
    animation: none;
    transform: scaleY(0.6);
  }
}
</style>
