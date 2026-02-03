const client_id = process.env.SPOTIFY_CLIENT_ID;
const client_secret = process.env.SPOTIFY_CLIENT_SECRET;
const refresh_token = process.env.SPOTIFY_REFRESH_TOKEN;

const basic = Buffer.from(`${client_id}:${client_secret}`).toString("base64");
const TOKEN_ENDPOINT = "https://accounts.spotify.com/api/token";
const NOW_PLAYING_ENDPOINT =
  "https://api.spotify.com/v1/me/player/currently-playing";
const RECENTLY_PLAYED_ENDPOINT =
  "https://api.spotify.com/v1/me/player/recently-played";

const getAccessToken = async () => {
  const response = await fetch(TOKEN_ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Basic ${basic}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      grant_type: "refresh_token",
      refresh_token: refresh_token!,
    }),
  });

  return response.json();
};

export const getNowPlaying = async () => {
  const { access_token } = await getAccessToken();

  return fetch(NOW_PLAYING_ENDPOINT, {
    headers: { Authorization: `Bearer ${access_token}` },
    cache: "no-store",
  });
};

export const getRecentlyPlayed = async () => {
  const { access_token } = await getAccessToken();

  return fetch(RECENTLY_PLAYED_ENDPOINT, {
    headers: { Authorization: `Bearer ${access_token}` },
    cache: "no-store",
  });
};

export const getPreviewFromItunes = async (title: string, artist: string) => {
  try {
    const sanitize = (str: string) =>
      str
        .replace(/[\(\[].*?[\)\]]/g, "")
        .replace(/-.*$/, "")
        .trim();
    const cleanTitle = sanitize(title);
    const cleanArtist = sanitize(artist.split(",")[0]);

    // --- ATTEMPT 1: SPECIFIC SEARCH (Title + Artist) ---
    let query = encodeURIComponent(`${cleanTitle} ${cleanArtist}`);
    let url = `https://itunes.apple.com/search?term=${query}&media=music&entity=song&limit=1`;

    console.log(`iTunes Attempt 1: ${url}`);

    let res = await fetch(url);
    let data = await res.json();

    if (data.resultCount > 0) {
      console.log("iTunes Match Found (Method 1)!");
      return data.results[0].previewUrl;
    }

    // --- ATTEMPT 2: BROADER SEARCH (Title only) ---
    console.log("iTunes Attempt 1 failed. Trying Title only...");
    query = encodeURIComponent(cleanTitle);
    url = `https://itunes.apple.com/search?term=${query}&media=music&entity=song&limit=5`;

    console.log(`iTunes Attempt 2: ${url}`);

    res = await fetch(url);
    data = await res.json();

    if (data.resultCount > 0) {
      const match = data.results.find(
        (item: any) =>
          artist.toLowerCase().includes(item.artistName.toLowerCase()) ||
          item.artistName.toLowerCase().includes(cleanArtist.toLowerCase())
      );

      if (match) {
        console.log("iTunes Match Found (Method 2)!");
        return match.previewUrl;
      }

      console.log("Taking first loose match...");
      return data.results[0].previewUrl;
    }

    return null;
  } catch (error) {
    console.error("iTune API error:", error);
    return null;
  }
};
