const STATSFM_API = 'https://api.stats.fm/api/v1/users/kooper668';

interface StatsfmTrack {
  id: number;
  name: string;
  durationMs: number;
  artists: { name: string }[];
  albums: { image: string | null }[];
  externalIds: { spotify?: string[] };
}

interface Track {
  name: string;
  artist: string;
  url: string;
  cover: string | null;
}

export type Music =
  | { status: 'playing'; track: Track; endsAt: number }
  | { status: 'recent'; track: Track; playedAt: string }
  | { status: 'none' };

const toTrack = (track: StatsfmTrack): Track => {
  const spotifyId = track.externalIds.spotify?.[0];
  const cover = track.albums[0]?.image ?? null;

  return {
    name: track.name,
    artist: track.artists.map((a) => a.name).join(', '),
    url: spotifyId
      ? `https://open.spotify.com/track/${spotifyId}`
      : `https://stats.fm/track/${track.id}`,
    // spotify serves the same cover at 64px under a different prefix; 640px is overkill here
    cover: cover?.replace('ab67616d0000b273', 'ab67616d00004851') ?? null,
  };
};

const getTrack = async () => {
  // stats.fm may answer 204 (or an empty item) when nothing is playing
  const current = await $fetch<{
    item: { isPlaying: boolean; progressMs: number; track: StatsfmTrack } | null;
  } | null>(`${STATSFM_API}/streams/current`);

  if (current?.item?.isPlaying) {
    const { track, progressMs } = current.item;
    const remainingMs = Math.max(track.durationMs - progressMs, 0);
    return { status: 'playing' as const, track: toTrack(track), endsAt: Date.now() + remainingMs };
  }

  const recent = await $fetch<{ items: { endTime: string; track: StatsfmTrack }[] }>(
    `${STATSFM_API}/streams/recent`,
    { query: { limit: 1 } },
  );
  const last = recent.items[0];
  return last
    ? { status: 'recent' as const, track: toTrack(last.track), playedAt: last.endTime }
    : { status: 'none' as const };
};

export default defineEventHandler(async (event): Promise<Music> => {
  let result: Music;
  try {
    result = await getTrack();
  } catch (error) {
    console.error('stats.fm request failed:', error);
    result = { status: 'none' };
  }

  // while playing, cache until the track ends (at most 30s)
  const maxAge =
    result.status === 'playing'
      ? Math.min(Math.floor((result.endsAt - Date.now()) / 1000), 30)
      : 30;
  setResponseHeaders(event, { 'Cache-Control': `s-maxage=${maxAge}` });

  return result;
});
