import { PlaywrightTestConfig } from '@playwright/test'

const port = process.env.PLAYWRIGHT_PORT || '4173'
const baseURL = `http://127.0.0.1:${port}`

export const playwrightBaseConfig: PlaywrightTestConfig = {
  use: {
    viewport: { width: 1536, height: 960 },
    screenshot: 'off',
    baseURL
  },
  projects: [
    {
      name: 'chromium',
      use: { browserName: 'chromium', launchOptions: { args: ['--disable-gpu'] } }
    }
  ],
  retries: 0,
  reporter: [['line']],
  testDir: 'test',
  testMatch: 'override_me',
  forbidOnly: true,
  webServer: {
    command: `vite ${process.env.CI ? 'preview' : 'dev'} --host 127.0.0.1 --port ${port} --strictPort`,
    url: baseURL,
    reuseExistingServer: !process.env.CI
  }
}
