// Shared browser launcher for the Playwright checks.
// Uses system Chrome/Chromium on Linux CI when present, otherwise the bundled Playwright browser,
// and falls back to the installed Chrome channel (e.g. on Windows without the downloaded browser).
import { chromium } from '@playwright/test';
import fs from 'node:fs';

export async function launchBrowser() {
  const exe = ['/usr/bin/google-chrome', '/usr/bin/chromium'].find((p) => fs.existsSync(p));
  if (exe) return chromium.launch({ executablePath: exe });
  try {
    return await chromium.launch();
  } catch {
    return chromium.launch({ channel: 'chrome' });
  }
}
