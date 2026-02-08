import axios from "axios";
import type { AxiosResponse } from "axios";

const payload =
  '------WebKitFormBoundaryd8mLAGDSb6dBRz5G\r\nContent-Disposition: form-data; name="age_confirm"\r\n\r\n\r\n------WebKitFormBoundaryd8mLAGDSb6dBRz5G--\r\n';

const makeHeaders = (videoId: string) => ({
  accept:
    "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8",
  "accept-language": "en-GB,en;q=0.9",
  "cache-control": "no-cache",
  "content-type":
    "multipart/form-data; boundary=----WebKitFormBoundaryd8mLAGDSb6dBRz5G",
  pragma: "no-cache",
  priority: "u=0, i",
  "sec-ch-ua": '"Not(A:Brand";v="8", "Chromium";v="144", "Brave";v="144"',
  "sec-ch-ua-mobile": "?0",
  "sec-ch-ua-platform": '"macOS"',
  "sec-fetch-dest": "document",
  "sec-fetch-mode": "navigate",
  "sec-fetch-site": "same-origin",
  "sec-fetch-user": "?1",
  "sec-gpc": "1",
  "upgrade-insecure-requests": "1",
  cookie:
    "adch=0; PHPSESSID=a0f00b41ac54a05a79e412e2abc834cccbb806eb; pskey=xnxH1C1izYxJv5ao2NidPpz1sj9UlyJcJyK2viopcco%3D; psiv=76ARwUfhmoPaJR5EBhVexw%3D%3D; psts=1770549871; psct=1770549871; psdat=SmFKL090REU4ajJWZGZVUlUzWTRld0NnaWRwM3V1VTJZdS8wVVZTb1FLY1JiNE90UkdIMjhlVWRsT0hJTEhkS0NXZ0U1SFY5aFVmVjVHK29LVHVHS0E9PQ%3D%3D; psvk=1c443324ac0e6b188b9c83f937607e6b26825ee8073bc612ee03a7178f71377c; cda.player=html5; flash=0; __fr=1",
  Referer: `https://www.cda.pl/video/${videoId}`,
});

export const fetchPageHtml = async (videoId: string): Promise<string> => {
  console.info(`Fetching ${videoId}...`);
  const response = await axios.post<string, AxiosResponse<string>>(
    `https://www.cda.pl/video/${videoId}`,
    payload,
    {
      headers: makeHeaders(videoId),
    },
  );
  console.info(`Finished fetching ${videoId}`);
  return response.data;
};
