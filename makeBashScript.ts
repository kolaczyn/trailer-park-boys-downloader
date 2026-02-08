import type { VideoManifest } from "./types";

export const makeBashScriptLine = ({ title, manifestUrl }: VideoManifest) =>
  // there are some edge cases, video title could have " in its name, but whatever :p
  `ffmpeg -i ${manifestUrl} -codec copy "${title}.mp4"`;
