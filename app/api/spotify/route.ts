import { NextResponse } from "next/server";
import {
  getNowPlaying,
  getRecentlyPlayed,
  getPreviewFromItunes,
} from "@/lib/spotify";

export type SpotifyData = {
  isPlaying: boolean;
  title: string;
  artist: string;
  albumArt: string;
  previewUrl: string | null;
  url: string;
};

export async function GET() {
  try {
    let isPlaying = false;
    let song = null;

    const nowPlayingRes = await getNowPlaying();
    if (nowPlayingRes.status === 200) {
      const data = await nowPlayingRes.json();
      if (data.is_playing && data.item) {
        song = data.item;
        isPlaying = true;
      }
    }

    if (!song) {
      const recentRes = await getRecentlyPlayed();
      if (recentRes.status === 200) {
        const data = await recentRes.json();
        song = data.items?.[0]?.track;
      }
    }

    if (!song) {
      return NextResponse.json({ isPlaying: false });
    }

    let previewUrl = song.preview_url;
    if (!previewUrl) {
      const firstArtist = song.artists[0].name;
      console.log(`Searching iTunes for: ${song.name} by ${firstArtist}`);
      previewUrl = await getPreviewFromItunes(song.name, firstArtist);
    }

    return NextResponse.json({
      isPlaying,
      title: song.name,
      artist: song.artists.map((_artist: any) => _artist.name).join(", "),
      albumArt: song.album.images[0].url,
      url: song.external_urls.spotify,
      previewUrl: previewUrl,
    });
  } catch (error) {
    console.error("Spotify API Error:", error);
    return NextResponse.json({ isPlaying: false });
  }
}
