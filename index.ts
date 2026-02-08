import { extractVideoIdFromUrl } from "./extractVideoIdFromUrl";
import { extractVideoManifestUrlFromHtml } from "./extractVideoUrlFromHtml";
import { fetchPageHtml } from "./fetchVideoHtml";
import { makeBashScriptLine } from "./makeBashScript";
import type { VideoToDownload } from "./types";
import { videosToDownload } from "./videosToDownload";

const runForOneUrl = async (
  videoToDownload: VideoToDownload,
  idx: number,
  total: number,
) => {
  const videoId = extractVideoIdFromUrl(videoToDownload.url);
  const html = await fetchPageHtml(videoId);
  const videoManifest = extractVideoManifestUrlFromHtml({ html, videoId });
  const bashScriptLine = makeBashScriptLine(videoManifest);
  const progressScript = `echo "Done ${idx + 1}/${total}"`;
  return [bashScriptLine, progressScript].join("\n");
};

const main = async () => {
  const bashScriptLines = await Promise.all(
    videosToDownload.map((v, idx) =>
      runForOneUrl(v, idx, videosToDownload.length),
    ),
  );
  const bashScript = bashScriptLines.join("\n");
  console.log(bashScript);
};

await main();
