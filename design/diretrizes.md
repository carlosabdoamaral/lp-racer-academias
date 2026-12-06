# Diretrizes de design: Racer Academia

> **Paleta proposta, a confirmar com o cliente.** A marca não tem paleta conhecida (ver `briefing/brief.json > lacunas`). Partimos do logo existente (círculo preto com texto branco) e adicionamos um laranja vibrante para transmitir energia e movimento.

## Paleta

| Token           | Hex       | Uso                                                 |
| --------------- | --------- | --------------------------------------------------- |
| `fundo`         | `#0a0a0a` | Fundo principal (preto do logo)                     |
| `superficie`    | `#1a1a1a` | Cards, faixas alternadas                            |
| `texto`         | `#ffffff` | Texto principal (branco do logo)                    |
| `textoSuave`    | `#a3a3a3` | Texto secundário, legendas                          |
| `primaria`      | `#ff5a1f` | CTA, destaques, links (laranja energia)             |
| `primariaTexto` | `#0a0a0a` | Texto sobre `primaria`                              |
| `secundaria`    | `#facc15` | Acentos pontuais (ícones, selos), uso moderado      |
| `sucesso`       | `#22c55e` | Mensagens de sucesso                                |
| `alerta`        | `#f87171` | Erros e avisos                                      |

## Contraste (WCAG 2.x, luminância relativa)

| Texto / fundo                          | Razão   | AA 4.5:1 |
| -------------------------------------- | ------- | -------- |
| `texto` #ffffff / `fundo` #0a0a0a      | 19.8:1  | Passa    |
| `texto` #ffffff / `superficie` #1a1a1a | 17.4:1  | Passa    |
| `textoSuave` #a3a3a3 / `fundo`         | 8.7:1   | Passa    |
| `textoSuave` #a3a3a3 / `superficie`    | 7.7:1   | Passa    |
| `primariaTexto` #0a0a0a / `primaria`   | 6.3:1   | Passa    |
| `primaria` #ff5a1f / `fundo`           | 6.3:1   | Passa    |
| `primaria` #ff5a1f / `superficie`      | 5.6:1   | Passa    |
| `secundaria` #facc15 / `fundo`         | 13.1:1  | Passa    |
| `sucesso` #22c55e / `fundo`            | 8.7:1   | Passa    |
| `alerta` #f87171 / `fundo`             | 7.2:1   | Passa    |

Proibido: texto branco sobre `primaria` (3.1:1, reprova). Botões laranja usam sempre texto `#0a0a0a`.

## Tipografia

- Somente pilhas de sistema, sem requisição de rede (Lighthouse >= 90).
- Títulos: `'Arial Black', 'Helvetica Neue', Impact, system-ui...`, peso 800/900, caixa alta opcional em títulos curtos, `letter-spacing` levemente negativo.
- Corpo: `system-ui, -apple-system, 'Segoe UI', Roboto...`, peso 400, `line-height` 1.6.
- Escala: sm 0.875rem, base 1rem, lg 1.25rem, xl 1.875rem, xxl 2.75rem.

## Estilo de imagem

- Fotos reais da Racer (musculação, piscina e hidroginástica, aulas coletivas), só com autorização do cliente. Na falta, banco livre com crédito, nunca imagens de concorrentes.
- Tom: pessoas reais em movimento, luz contrastada, fundos escuros que conversem com a paleta. Evitar corpos idealizados ou estética intimidadora; o slogan é "Você de bem com a vida".
- Sobreposição escura (preto 50% a 60%) sob texto em imagens para manter contraste AA.
- WebP ou AVIF, `alt` descritivo, `width`/`height`, `loading="lazy"` abaixo da dobra.
- Logo: usar arquivo fornecido pelo cliente (não fazer hotlink da Wellhub). Versão preta com texto branco funciona direto sobre `fundo`.

## Componentes

- CTA principal: fundo `primaria`, texto `primariaTexto`, raio `pill`, área de toque mínima de 44px.
- Foco: contorno visível de 2px em `secundaria` (#facc15, 13.1:1 sobre o fundo).
- Espaçamento só pelos tokens de `espacamento`.
