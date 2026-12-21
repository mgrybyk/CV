import { expect, test } from '@playwright/test'
import { comparePageScreenshot } from '../screenshot'

test('CV @screenshot', async ({ page }, testInfo) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1, name: 'Mykola Grybyk' })).toBeVisible()

  await comparePageScreenshot('cv', page, testInfo)
})
