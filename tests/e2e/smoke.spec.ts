import { expect, test } from '@playwright/test'
import site from '../../content/site.json' with { type: 'json' }

test('página inicial renderiza hero, CTA e seções', async ({ page }) => {
  await page.goto('./')
  await expect(page.locator('h1')).toHaveText(site.hero.titulo)
  await expect(page.locator('h1')).toHaveCount(1)
  await expect(page.getByRole('link', { name: site.hero.cta }).first()).toHaveAttribute(
    'href',
    /wa\.me/,
  )
  await expect(page.locator('#faq details')).toHaveCount(site.faq.length)
  await expect(page.locator('#depoimentos')).toHaveCount(site.depoimentos.length ? 1 : 0)
})

test('banner de cookies: recusar esconde e não carrega GA', async ({ page }) => {
  await page.goto('./')
  const banner = page.getByRole('dialog', { name: 'Aviso de cookies' })
  await expect(banner).toBeVisible()
  await banner.getByRole('button', { name: 'Recusar' }).click()
  await expect(banner).toBeHidden()
  await expect(page.locator('script[src*="googletagmanager"]')).toHaveCount(0)
})

test('página de privacidade existe', async ({ page }) => {
  await page.goto('./privacidade')
  await expect(page.locator('h1')).toHaveText('Política de privacidade')
})
