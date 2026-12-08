# Estratégia: Racer Academia (unidade Trindade)

## Público

Moradores e trabalhadores da Trindade e arredores (região da UFSC), adultos de várias idades que buscam uma academia completa e tradicional. Inclui quem procura atividade de baixo impacto (hidroginástica), quem gosta de aulas coletivas e usuários de Wellhub e TotalPass.

## Proposta de valor

Academia completa desde 1986 na Trindade: musculação, funcional, piscina com hidroginástica e aulas coletivas em uma só estrutura, com vestiários completos, estacionamento e acessibilidade. Aceita Wellhub e TotalPass.

## Objeção principal

"Por que pagar mais que uma academia de musculação barata da mesma rua?" Resposta: estrutura mais ampla (piscina, aulas coletivas, personal, vestiários com toalha, estacionamento) e tradição desde 1986. Objeção secundária: preço desconhecido, resolvido pelo contato direto no WhatsApp.

## CTA principal

"Fale no WhatsApp e conheça a academia" (wa.me/5548988450699, mensagem pré-preenchida pedindo informações sobre planos e visita). Não citar preços, planos próprios nem aula experimental (não confirmados). CTA secundário: "Como chegar" (mapa).

## Tom

Acolhedor, confiante e direto. Ecoar o lema real "Você de bem com a vida". Sem promessas de resultado físico.

## schemaType

`ExerciseGym` (subtipo de `LocalBusiness`/`SportsActivityLocation`), com endereço da Trindade, telefone e `openingHoursSpecification`. Sem `aggregateRating`.

## Fatos a destacar (todos com fonte no brief)

- Desde 1986.
- Piscina e hidroginástica (diferencial frente aos concorrentes listados).
- Aulas coletivas: Boot Camp, Cross Training, Yôga, Bike, Abdominal, Total Body, Mind Body, Dança.
- Musculação, funcional, cardio/bike indoor, personal trainer.
- Estrutura: vestiários masculino, feminino e infantil com toalhas e secador, estacionamento com vaga acessível, bicicletário, cafeteria, ar-condicionado, Wi-Fi, acessibilidade.
- Aceita Wellhub e TotalPass (sem exibir valores dos agregadores).
- Unidade Trindade, R. Lauro Linhares, 1250, dentro do Clube dos Oficiais (ABVO). Seg a sex 6h30 às 22h, sáb 8h30 às 13h30.

## Seções (ordem em `src/config/sections.ts`)

1. `hero` (enabled): lema, "Desde 1986", CTA WhatsApp.
2. `proposta` (enabled): 3 a 4 itens (estrutura completa, piscina, aulas coletivas, Wellhub/TotalPass).
3. `servicos` (enabled): musculação, funcional, hidroginástica, aulas coletivas, cardio/bike indoor, personal.
4. `diferenciais` (enabled): estrutura e comodidades.
5. `sobre` (enabled): texto curto só com fatos (desde 1986, Trindade, ABVO, lema). Sem história inventada.
6. `depoimentos` (enabled: false): sem avaliações reais.
7. `faq` (enabled): horários, Wellhub/TotalPass, onde fica/estacionamento, tem piscina, como saber planos e preços (resposta: WhatsApp).
8. `localizacao` (enabled): endereço Trindade, horários, link de mapa.
9. `contato` (enabled): WhatsApp e Instagram.

- WhatsApp fixo no mobile e rodapé com link de privacidade (App.vue).

Obs.: o template tem `sobre` antes de `diferenciais`; aplicar a ordem acima reordenando o array, ou manter a ordem do template se preferir não mexer (impacto baixo).
