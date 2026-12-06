# Relatório: Racer Academia

## Resumo

| Item | Valor |
|---|---|
| Empresa | Racer Academia (unidade Trindade, Florianópolis/SC) |
| Nicho | academia_fitness (confiança 0,95), schema `ExerciseGym` |
| Pacote | landing_seo |
| URL esperada | https://carlosabdoamaral.github.io/lp-racer-academias/ |

## Decisões

- Só a unidade Trindade aparece no site (R. Lauro Linhares, 1250, dentro do Clube dos Oficiais). É a única com fonte confiável (Wellhub e TotalPass).
- CTA principal: WhatsApp (48) 98845-0699 para conhecer a academia e os planos. Não há preços públicos nem aula experimental confirmada.
- Destaques: desde 1986, piscina com hidroginástica, aulas coletivas, estrutura completa, Wellhub e TotalPass aceitos.
- Ordem das seções: a do template (sem alterar `src/`).
- Paleta proposta: preto `#0a0a0a` e branco (cores do logo), com destaque laranja `#ff5a1f` e texto escuro nos botões. Todos os pares passam no WCAG AA. Fontes de sistema, sem requisição de rede. Detalhes em `design/diretrizes.md`.
- Depoimentos: nenhuma avaliação real com autor foi encontrada, então a seção não aparece.

## Suposições

Estão em `briefing/suposicoes.md`. As principais: o WhatsApp do Instagram é o canal oficial, o endereço adotado é o 1250 e a paleta é uma proposta.

## Lacunas (o cliente precisa enviar)

- Tabela de planos e preços próprios.
- Confirmação das outras unidades (Centro, Lagoa e Agronômica aparecem só em diretório antigo).
- Link da ficha do Google Maps.
- Logo vetorial, cores e fontes oficiais.
- Fotos próprias com autorização de uso.
- E-mail de contato.
- Grade de aulas coletivas, e se existe aula experimental ou visita.
- Confirmação da razão social e do CNPJ para a página de privacidade.

## Qualidade

| Verificação | Resultado |
|---|---|
| lint, typecheck, validate | ok |
| Vitest | 12/12 |
| build (vite-ssg) | ok. O `hero.titulo` está em `dist/index.html` |
| Playwright | 6/6 |
| Lighthouse mobile | Performance 100, Acessibilidade 100, Boas práticas 100, SEO 100 |

## Próximos passos

1. Criar o repositório vazio `lp-racer-academias` em github.com/new. O `gh` não está instalado nesta máquina.
2. Rodar `git push -u origin main`.
3. Ativar o Pages em Settings > Pages > Source: GitHub Actions.
4. GA4: preencher `ga4Id` em `site.config.ts`.
5. Domínio próprio: preencher `customDomain` e usar `basePath: '/'`.
