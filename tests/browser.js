import { chromium } from 'playwright'
import { existsSync } from 'node:fs'
export const launch = () =>
  chromium.launch({
    executablePath:
      process.env.CHROME ||
      (existsSync(chromium.executablePath())
        ? undefined
        : process.env.HOME +
          '/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell'),
  })
