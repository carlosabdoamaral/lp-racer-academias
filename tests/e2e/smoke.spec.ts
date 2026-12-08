import { expect, test } from '@playwright/test'
import site from '../../content/site.json' with { type: 'json' }
import config from '../../site.config.ts'

test('página inicial renderiza hero, CTA e seções', async ({ page }) => {
  await page.goto('./')
  await expect(page.locator('h1')).toHaveText(site.hero.titulo)
  await expect(page.locator('h1')).toHaveCount(1)
  // Com planos cadastrados, o CTA do hero leva à seção de planos; sem planos, direto ao WhatsApp.
  const temPlanos = (site.unidades ?? []).some((u) => u.planos.length > 0)
  await expect(page.getByRole('link', { name: site.hero.cta }).first()).toHaveAttribute(
    'href',
    temPlanos ? '#planos' : /wa\.me/,
  )
  if (temPlanos) {
    await expect(page.locator('#planos a[href*="wa.me"]').first()).toBeVisible()
  }
  await expect(page.locator('#faq details')).toHaveCount(site.faq.length)
  await expect(page.locator('#depoimentos')).toHaveCount(site.depoimentos.length ? 1 : 0)
  await expect(page.locator('.preview-bar')).toHaveCount(config.noindex ? 1 : 0)
})

test('faixa animada pode ser pausada', async ({ page }) => {
  await page.goto('./')
  const toggle = page.getByRole('button', { name: 'Pausar animação' })
  await toggle.click()
  await expect(page.getByRole('button', { name: 'Retomar animação' })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
})

test('banner de cookies: recusar esconde e não carrega GA', async ({ page }) => {
  await page.goto('./')
  const banner = page.getByRole('region', { name: 'Aviso de cookies' })
  await expect(banner).toBeVisible()
  await banner.getByRole('button', { name: 'Recusar' }).click()
  await expect(banner).toBeHidden()
  await expect(page.locator('script[src*="googletagmanager"]')).toHaveCount(0)
})

test('página de privacidade existe', async ({ page }) => {
  await page.goto('./privacidade')
  await expect(page.locator('h1')).toHaveText('Política de privacidade')
})
