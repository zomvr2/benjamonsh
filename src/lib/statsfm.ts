// Lectura de stats.fm desde el servidor. API pública sin clave, pero no oficial: puede cambiar sin aviso.
import type { NowPlayingData, TrackInfo } from "@/lib/music";

const API = "https://api.stats.fm/api/v1/users/benjamonsh/streams";

interface SfmTrack {
  name: string;
  albums?: { name: string; image?: string }[];
  artists?: { name: string }[];
  externalIds?: { spotify?: string[] };
}

function toTrack(t: SfmTrack): TrackInfo {
  return {
    name: t.name,
    artists: t.artists?.map((a) => a.name).join(", ") ?? "",
    album: t.albums?.[0]?.name ?? "",
    image: t.albums?.[0]?.image ?? "",
    spotifyId: t.externalIds?.spotify?.[0],
  };
}

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${API}/${path}`, {
    cache: "no-store",
    headers: { "User-Agent": "benjamonsh.cl/1.0 (+https://benjamonsh.cl)" },
    signal: AbortSignal.timeout(6000),
  });
  if (!res.ok) throw new Error(`stats.fm: HTTP ${res.status}`);
  return (await res.json()) as T;
}

const current = async (): Promise<TrackInfo | null> => {
  const { item } = await get<{ item: { isPlaying: boolean; track: SfmTrack } | null }>("current");
  return item?.isPlaying ? toTrack(item.track) : null;
};

export async function getNowPlaying(): Promise<NowPlayingData> {
  const fetchedAt = Date.now();
  return { track: await current(), fetchedAt };
}

/** Lo que suena y lo último escuchado, sin repetidos (para agregar rápido desde el panel). */
export async function getRecent(limit = 12): Promise<{ now: TrackInfo | null; recent: TrackInfo[] }> {
  const [now, { items }] = await Promise.all([current(), get<{ items: { track: SfmTrack }[] }>(`recent?limit=${limit}`)]);
  const key = (t: TrackInfo) => `${t.artists}|${t.name}`.toLowerCase();
  const seen = new Set(now ? [key(now)] : []);
  const recent: TrackInfo[] = [];
  for (const it of items.slice(0, limit)) {
    const t = toTrack(it.track);
    if (!seen.has(key(t))) { seen.add(key(t)); recent.push(t); }
  }
  return { now, recent };
}
