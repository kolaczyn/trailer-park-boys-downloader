import { extractVideoUrlFromHtml } from "./extractVideoUrlFromHtml";
import { fetchPageHtml } from "./fetchVideoHtml";

const videoId = "15184539c8";

const main = async () => {
  const html = await fetchPageHtml(videoId);

  const url = extractVideoUrlFromHtml({ html, videoId });

  console.log(url);
};

await main();
