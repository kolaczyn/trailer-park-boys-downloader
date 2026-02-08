import * as cheerio from "cheerio";
import type { VideoManifest } from "./types";

type Args = {
  html: string;
  videoId: string;
};

export const extractVideoManifestUrlFromHtml = ({
  html,
  videoId,
}: Args): VideoManifest => {
  const $ = cheerio.load(html);

  const selector = `#mediaplayer${videoId}`;
  const playerEl = $(selector);
  const playerData = playerEl.attr("player_data");

  if (!playerData) {
    throw new Error(`Couldn't find player_data for ${videoId}`);
  }

  const manifestUrl = JSON.parse(playerData).video.manifest;

  const title = $("h1").text();

  return {
    title,
    manifestUrl,
  };
};
