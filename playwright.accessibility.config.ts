import { PlaywrightTestConfig } from '@playwright/test'
import { playwrightBaseConfig } from './playwright.base.config.js'

const config: PlaywrightTestConfig = {
  ...playwrightBaseConfig,
  testMatch: 'accessibility.spec.ts'
}

export default config
