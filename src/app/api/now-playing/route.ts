import { NextResponse } from "next/server";
import { getNowPlaying } from "@/lib/statsfm";

export const dynamic = "force-dynamic";

// La CDN de Vercel guarda la respuesta 5 s: muchas visitas = una sola consulta a stats.fm.
const CACHE = "public, max-age=0, s-maxage=5, stale-while-revalidate=5";

export async function GET() {
  try {
    const data = await getNowPlaying();
    return NextResponse.json(data, { headers: { "Cache-Control": CACHE } });
  } catch (e) {
    console.error("[now-playing]", e instanceof Error ? e.message : e);
    return NextResponse.json({ error: "stats.fm no responde." }, { status: 502, headers: { "Cache-Control": "no-store" } });
  }
}
