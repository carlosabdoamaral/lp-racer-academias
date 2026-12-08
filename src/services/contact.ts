import config from '../../site.config.ts'

const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content']

/** Lê UTMs da URL atual (só no cliente). */
export function currentUtms(search = typeof window === 'undefined' ? '' : window.location.search) {
  const p = new URLSearchParams(search)
  // Valor livre na URL vai para a mensagem do visitante: só caracteres seguros e tamanho curto.
  return UTM_KEYS.map((k) => [k, (p.get(k) ?? '').replace(/[^\w.-]/g, '').slice(0, 50)])
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}=${v}`)
}

/** Troca {chave} pelo valor correspondente. Chave sem valor fica como está. */
export function fillTemplate(modelo: string, valores: Record<string, string>) {
  return modelo.replace(/\{(\w+)\}/g, (m, k: string) => valores[k] ?? m)
}

/** Link wa.me com a mensagem padrão e UTMs preservadas como texto. */
export function whatsappLink(numero: string, mensagem = '', utms: string[] = []) {
  const texto = utms.length ? `${mensagem}\n\n[${utms.join(' ')}]` : mensagem
  const q = texto ? `?text=${encodeURIComponent(texto)}` : ''
  return `https://wa.me/${numero}${q}`
}

export function phoneLink(telefone: string) {
  return `tel:${telefone.replace(/[^\d+]/g, '')}`
}

export const formspreeEndpoint = config.formspreeId
  ? `https://formspree.io/f/${config.formspreeId}`
  : ''
