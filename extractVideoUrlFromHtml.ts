import * as cheerio from "cheerio";

type Args = {
  html: string;
  videoId: string;
};

export const extractVideoUrlFromHtml = ({ html, videoId }: Args) => {
  const $ = cheerio.load(html);

  const selector = `#mediaplayer${videoId}`;
  const playerEl = $(selector);
  const playerData = playerEl.attr("player_data");

  if (!playerData) {
    throw new Error(`Couldn't find player_data for ${videoId}`);
  }

  return JSON.parse(playerData).video.manifest_apple;
};
