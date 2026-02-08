import { extractVideoIdFromUrl } from "./extractVideoIdFromUrl";
import { extractVideoManifestUrlFromHtml } from "./extractVideoUrlFromHtml";
import { fetchPageHtml } from "./fetchVideoHtml";
import { makeBashScriptLine } from "./makeBashScript";
import type { VideoToDownload } from "./types";
import { videosToDownload } from "./videosToDownload";

const runForOneUrl = async (videoToDownload: VideoToDownload) => {
  const videoId = extractVideoIdFromUrl(videoToDownload.url);
  const html = await fetchPageHtml(videoId);
  const videoManifest = extractVideoManifestUrlFromHtml({ html, videoId });
  const bashScriptLine = makeBashScriptLine(videoManifest);
  return bashScriptLine;
};

const main = async () => {
  const bashScriptLines = await Promise.all(
    videosToDownload.map((v) => runForOneUrl(v)),
  );
  const bashScript = bashScriptLines.join("\n");
  console.log(bashScript);
};

await main();
