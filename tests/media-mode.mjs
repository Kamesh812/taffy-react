// How tests treat the remote media CDNs (Pexels / Unsplash), via MEDIA=live|mock|offline:
//   live    (default) load real photos and video, as visitors do
//   mock    answer CDN requests with a local sample image/video (for machines without internet)
//   offline block the CDNs, to prove every slot falls back to its local file
import fs from 'node:fs';

const CDN = /^https:\/\/(images\.pexels\.com|images\.unsplash\.com|videos\.pexels\.com)\//;
export const MODE = process.env.MEDIA || 'live';

export async function applyMediaMode(page) {
  if (MODE === 'live') return;
  const jpg = fs.readFileSync(new URL('../public/images/hero/hero-poster.jpg', import.meta.url));
  const mp4 = fs.readFileSync(new URL('../public/videos/hero/hero.mp4', import.meta.url));
  await page.route(CDN, (route) => {
    if (MODE === 'offline') return route.abort('internetdisconnected');
    const isVideo = route.request().url().endsWith('.mp4');
    return route.fulfill({ status: 200, contentType: isVideo ? 'video/mp4' : 'image/jpeg', body: isVideo ? mp4 : jpg });
  });
}

// Console noise that is expected in offline mode only (the browser logs each blocked CDN request)
export const expectedError = (text) => MODE === 'offline' && /ERR_INTERNET_DISCONNECTED|Failed to load resource/.test(text);
