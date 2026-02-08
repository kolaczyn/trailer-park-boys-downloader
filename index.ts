import { fetchPageHtml } from "./fetchVideoHtml";

const main = async () => {
  const html = await fetchPageHtml("15184539c8");
  console.log(html.data);
  console.log(typeof html.data);
};

await main();
