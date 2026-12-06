# Prompts de imagem: Racer Academia

As fotos de referência são as que já estão no site oficial da Racer (unidade Trindade). O melhor caminho é **anexar a foto de referência** e pedir uma versão melhorada (image-to-image). Assim o espaço real da academia é mantido. Quando não houver referência, use só o prompt.

## Regras para não parecer IA

- Inclua sempre o bloco **Estilo base** e o **Negativo** em todos os prompts.
- Pessoas de costas, de lado, em movimento ou desfocadas. Evite rosto em close: é onde a IA mais se denuncia (pele de plástico, dentes, mãos).
- Nada de texto, logos ou placas legíveis na imagem. A IA escreve errado.
- Peça imperfeições reais: luz mista, um pouco de ruído, equipamentos com marcas de uso.
- Gere 4 variações e escolha a mais "sem graça" e crível, não a mais bonita.
- Exporte em JPG ou WebP, com o lado maior de pelo menos 1600 px.

**Estilo base** (cole no fim de todo prompt):

> candid documentary photo, shot on a full-frame camera with a 35mm lens, natural mixed lighting, slight film grain, realistic colors, subtle imperfections, used equipment with wear marks, real Brazilian gym in Florianópolis, no text, no logos

**Negativo** (campo "negative prompt", ou escreva "avoid: ..."):

> text, letters, watermark, logo, signage, plastic skin, extra fingers, distorted hands, symmetrical perfect faces, oversaturated, HDR, cinematic teal-orange grading, 3D render, illustration, glossy CGI, bodybuilder posing, stock photo smile

---

## 1. Hero (fundo do topo)

- **Arquivo:** `hero.jpg` · **Proporção:** 16:9 (paisagem) · **Onde:** fundo do topo, com escurecimento por cima.
- **Referência:** https://w12evostorage.w12app.com.br/evo/upload-imagem/15968/7924093c-a180-405d-9e3f-d26b5b55606b.png

> Wide shot of a spacious weight training floor with rows of strength machines and free weights under a tall metal-truss ceiling, early evening, warm orange light coming from the left side windows mixing with cool overhead fluorescent light, two people training in the background slightly motion-blurred, lots of empty dark space on the left third of the frame for text, moody and low-key exposure

## 2. Musculação

- **Arquivo:** `musculacao.jpg` · **Proporção:** 4:5 (retrato)
- **Referência:** mesma do hero (7924093c...).

> Over-the-shoulder view of a woman in her 30s doing a seated cable row on a well-used machine, focus on the hands gripping the handle and the cable, background of the gym floor softly out of focus, afternoon light

## 3. Treinamento funcional

- **Arquivo:** `funcional.jpg` · **Proporção:** 4:5
- **Referência:** https://w12evostorage.w12app.com.br/evo/upload-imagem/15968/84544cc1-7040-4995-aa76-326941674f21.png e https://w12evostorage.w12app.com.br/evo/upload-imagem/15968/e20cd150-0faf-4f41-8116-ca9ca0493c09.png

> Functional training area with black and yellow pull-up rig, green artificial turf and red running lane, a man mid kettlebell swing seen from the side, slight motion blur on the kettlebell, cones and plyo boxes on the floor, bright daylight

## 4. Hidroginástica

- **Arquivo:** `hidroginastica.jpg` · **Proporção:** 4:5
- **Referência:** https://w12evostorage.w12app.com.br/evo/upload-imagem/15968/f6ff5ecc-43bf-4f74-81af-9bb76e345fbf.png

> Water aerobics class in an outdoor-covered heated pool, group of adults of mixed ages (40 to 70) with foam dumbbells raising their arms, seen from the pool edge at a slight high angle, water splashes, sunny morning, relaxed and fun atmosphere, faces small in the frame

## 5. Natação

- **Arquivo:** `natacao.jpg` · **Proporção:** 4:5
- **Referência:** https://w12evostorage.w12app.com.br/evo/upload-imagem/15968/dd3bcb32-6307-4e17-ac86-d28f3ed2556a.png

> Swimmer doing freestyle in a lane, half-underwater split view, bubbles and light rays in clear blue water, lane rope visible, face hidden by goggles and the water line

Variação infantil (referência: https://w12evostorage.w12app.com.br/evo/upload-imagem/15968/8bd5a0fd-9383-4bc5-9091-2be8c70d6b5b.png):

> Child around 7 years old with a yellow swim cap and goggles learning to swim, holding a lane rope, seen from the side at water level, playful mood, soft daylight, face partially turned away

## 6. Aulas coletivas (bike indoor)

- **Arquivo:** `aulas.jpg` · **Proporção:** 4:5
- **Referência:** https://w12evostorage.w12app.com.br/evo/upload-imagem/15968/fca3ebc0-0e8e-43d4-87a1-2ece527b8565.png

> Indoor cycling studio with rows of spin bikes facing large windows, a class in progress seen from the back of the room, riders standing on the pedals, backlit by window light, slightly underexposed, color photo with muted tones

## 7. Sobre (história desde 1984)

- **Arquivo:** `sobre.jpg` · **Proporção:** 3:4 (retrato)

> Close detail of worn chrome dumbbells on a rack with a slightly blurred pool visible through a glass wall behind, nostalgic but current feeling, warm late-afternoon light, shallow depth of field

## 8. Unidades (um card por unidade, opcional)

- **Arquivos:** `unidade-trindade.jpg`, `unidade-rio-tavares.jpg`, `unidade-campinas.jpg` · **Proporção:** 3:2
- O ideal aqui são **fotos reais das fachadas**, pedidas ao cliente ou tiradas do Google Street View com autorização. Fachada criada por IA engana o aluno sobre o local. Se não houver foto real, deixe o card sem imagem.

---

## Como me enviar

Mande as imagens com o nome do arquivo acima (ex.: `hero.jpg`). Eu coloco em `public/img/`, converto para WebP e encaixo cada uma na seção certa, com `alt` descritivo e carregamento leve.
