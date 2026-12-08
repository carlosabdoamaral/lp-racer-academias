import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import site from '../../content/site.json'
import type { SiteContent } from '../../src/types/content'
import PlansSection from '../../src/components/sections/PlansSection.vue'
import { currentUtms, fillTemplate } from '../../src/services/contact'

const s = site as SiteContent
const units = (s.unidades ?? []).filter((u) => u.planos.length)

describe('seção de planos', () => {
  it('um painel por unidade com planos, e o link usa o WhatsApp da unidade', () => {
    const w = mount(PlansSection, { attachTo: document.body })
    expect(w.findAll('[role="tabpanel"]')).toHaveLength(units.length)
    units.forEach((u, i) => {
      const href = w.find(`#painel-${i} a`).attributes('href') ?? ''
      expect(href).toContain(`https://wa.me/${u.whatsapp}?`)
      const msg = decodeURIComponent(href.split('text=')[1])
      expect(msg).toContain(u.planos[0].nome)
      expect(msg).toContain(u.planos[0].preco)
      expect(msg).toContain(u.nome)
      expect(msg).not.toMatch(/\{\w+\}/)
    })
    w.unmount()
  })

  it('abas seguem o padrão ARIA: tabindex móvel, setas, Home e End', async () => {
    const w = mount(PlansSection, { attachTo: document.body })
    const tabs = () => w.findAll('[role="tab"]')
    expect(tabs().map((t) => t.attributes('tabindex'))).toEqual(
      units.map((_, i) => (i === 0 ? '0' : '-1')),
    )
    await tabs()[0].trigger('keydown', { key: 'ArrowRight' })
    expect(tabs()[1].attributes('aria-selected')).toBe('true')
    expect(document.activeElement?.id).toBe('tab-1')
    await tabs()[1].trigger('keydown', { key: 'End' })
    expect(tabs()[units.length - 1].attributes('aria-selected')).toBe('true')
    await tabs()[units.length - 1].trigger('keydown', { key: 'ArrowRight' })
    expect(tabs()[0].attributes('aria-selected')).toBe('true')
    await tabs()[0].trigger('keydown', { key: 'ArrowLeft' })
    expect(tabs()[units.length - 1].attributes('aria-selected')).toBe('true')
    await tabs()[units.length - 1].trigger('keydown', { key: 'Home' })
    expect(tabs()[0].attributes('aria-selected')).toBe('true')
    w.unmount()
  })
})

describe('contato', () => {
  it('fillTemplate troca as chaves conhecidas e mantém as desconhecidas', () => {
    expect(fillTemplate('{a} e {b}', { a: 'x' })).toBe('x e {b}')
  })
  it('UTMs aceitam só caracteres seguros e no máximo 50 por valor', () => {
    const longo = 'a'.repeat(80)
    expect(currentUtms(`?utm_source=ig%20<b>oi</b>&utm_campaign=${longo}`)).toEqual([
      'utm_source=igboib',
      `utm_campaign=${'a'.repeat(50)}`,
    ])
  })
})
