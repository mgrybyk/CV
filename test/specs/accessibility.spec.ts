import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

test('CV has no accessibility violations', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1, name: 'Mykola Grybyk' })).toBeVisible()

  const { violations } = await new AxeBuilder({ page }).analyze()
  expect(violations).toEqual([])

  const toggle = page.getByRole('button', { name: /show (more|less) experience records/i })
  await toggle.click()
  await expect(toggle).toHaveText('Show Less')

  const expanded = await new AxeBuilder({ page }).analyze()
  expect(expanded.violations).toEqual([])
})
