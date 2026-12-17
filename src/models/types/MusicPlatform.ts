export type MusicPlatformKey = "youtube" | "spotify";
export const allMusicPlatformKeys: MusicPlatformKey[] = ["youtube", "spotify"];

export type MusicPlatform = {
  key: MusicPlatformKey;
  label: string;
  pattern: RegExp;
  urlTemplate: string;
};

export const platformYouTube: MusicPlatform = {
  key: "youtube",
  label: "YouTube",
  pattern: new RegExp(
    /(?<=w{0,3}\.?\.youtube\.com\/watch\?v=|w{0,3}\.?youtu\.be\/|w{0,3}\.?youtube\.com\/shorts\/)[A-Za-z0-9-_]{10,12}/,
    "gm",
  ),
  urlTemplate: "https://www.youtube.com/watch?v=<media_id>",
};

export const platformSpotify: MusicPlatform = {
  key: "spotify",
  label: "Spotify",
  pattern: new RegExp(
    /(?<=spotify\.com\/track\/|spotify\.com\/embed\/track\/)\w{20,24}(?=\?|$)/,
    "gm",
  ),
  urlTemplate:
    "https://open.spotify.com/embed/track/<media_id>?utm_source=generator",
};

export const allMusicPlatforms: MusicPlatform[] = [
  platformYouTube,
  platformSpotify,
];

export function getMusicPlatform(
  key: string | null | undefined,
): MusicPlatform | undefined {
  return allMusicPlatforms.find((platform) => platform.key === key);
}
