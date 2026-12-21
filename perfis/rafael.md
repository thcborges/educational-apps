# Perfil Pedagógico — Rafael

> Arquivo vivo para orientar a criação e evolução de exercícios para o Rafael. Atualize sempre que houver novos avanços, interesses ou avaliações da professora.

## Dados Gerais

- **Nome:** Rafael
- **Idade:** 5 anos
- **Perfil de aprendizagem:** muito curioso, com grande vontade de aprender e ritmo muito rápido (costuma dominar e esgotar rapidamente os aplicativos).
- **Estágio pedagógico atual (avaliação da professora):** em transição da **escrita silábica com valor sonoro** para a **silábico-alfabética**.

## Base Já Trabalhada com o Pai

### 1. Dicionário Rafael (exercício pai e filho de leitura)

Exercício feito em conjunto para aprender a ler, trabalhando palavras em **CAIXA ALTA** separadas por sílabas, cobrindo sistematicamente quase todas as famílias silábicas simples (CV) e já introduzindo diversas complexidades:

- **Famílias trabalhadas:**
  - `B` (`BA/BE/BI/BO/BU`)
  - `C` (`CA/CE/CI/CO/CU`)
  - `D` (`DA/DE/DI/DO/DU`)
  - `F` (`FA/FE/FI/FO/FU`)
  - `G` (`GA/GE/GI/GO/GU`)
  - `H` mudo inicial (`HULK`, `HERÓI`, `HOMEM`, `HELICÓPTERO`, `HIPOPÓTAMO`, `HOSPITAL`, `HAMBÚRGUER`)
  - `J`, `L`, `M`, `N`, `P`
  - `Q` (`QUA/QUE/QUI`)
  - `R` (inicial forte, intervocálico brando e `RR`)
  - `S` (inicial, intervocálico com som de `Z` e `SS`)
  - `T`, `V`, `X`, `Z`
  - Terminações nasais: `ÃO`, `Ã`, `ÃE` (ex.: `MÃO`, `AVIÃO`, `MAÇÃ`, `ÍMÃ`, `MAMÃE`)
- **Contato prévio no dicionário com dígrafos, sílabas travadas e encontros consonantais:** `COELHO`, `MILHO`, `MINHOCA`, `ARANHA`, `NINHO`, `TELHA`, `TOALHA`, `ORELHA`, `DINOSSAURO`, `PÁSSARO`, `GARFO`, `PORTA`, `PORCO`, `CIRCO`, `CINTO`, `DENTE`, `DIAMANTE`, `MORANGO`, `VULCÃO`, `AZUL`, `BICICLETA`, `LIVRO`, `TIGRE`, `ZEBRA`, `XADREZ`, `QUATRO`, `QUADRO`, `QUEBRA-CABEÇA`.

### 2. Aplicativo atual: Laboratório de Sílabas do Rafael

- **Arquivo:** [`../laborat_rio_de_s_labas_do_rafael.html`](../laborat_rio_de_s_labas_do_rafael.html) (apoio em `../assets/rafael_banco_palavras.js` e `../assets/rafael_exercicios.js`)
- **Status:** expandido com Encontros Consonantais e Arena de 6 exercícios randomizados (+100 desafios combinando palavras do *Dicionário Rafael*, do app e palavras novas semelhantes).
- **Conteúdos cobertos:**
  - Dígrafos com "H" intrometido (`LH`, `NH`, `CH`) com pares mínimos.
  - Vogal na frente / sílabas travadas (`AR/ER/IR/OR/UR`, `AS/ES/IS/OS/US`, `AN/AM` com regra `M antes de P e B`, `AL/EL/IL/OL/UL`).
  - Super-amigos (`QU`, `R` vs `RR`, `S` vs `SS`).
  - Encontros consonantais (`BR/CR/DR/FR/GR/PR/TR/VR` e `BL/CL/FL/GL/PL`) com máquina "coloca e tira o R/L" e galeria de palavras conhecidas e novas.
  - **Arena de Exercícios** com sorteio randomizado sem repetição (`ShuffledDeck`), filtros por categoria e 3 níveis de apoio (*Explorador*, *Aventureiro*, *Mestre*): *Sílaba que Falta*, *Duelo dos Sons*, *Detetive de Palavras*, *Monta-Palavras por Sílabas*, *Fábrica de Escrita* (teclado virtual + físico por sílaba) e *Qual Palavra Eu Li?* (leitura pura → imagem).
  - Oficina livre pai e filho com caderno de descobertas e estrelas em `localStorage`.

### 3. Aplicativo atual: Máquina das Letras Minúsculas do Rafael

- **Arquivo:** [`../maquina_das_letras_minusculas_do_rafael.html`](../maquina_das_letras_minusculas_do_rafael.html) (apoio em `../assets/rafael_minusculas.js` e banco `../assets/rafael_banco_palavras.js`)
- **Objetivo:** apoiar a transição da leitura/escrita em `CAIXA ALTA` para letras minúsculas, explorando formatos tipográficos diferentes (ex.: `a` de livro vs `ɑ` escolar, `g` de óculos vs anzol, `b/d/p/q` e `I/l`).
- **Conteúdos cobertos:** Máquina de Transformação Animada em SVG (26 letras `A–Z` com slider manual e câmera lenta), *Guarda-Roupa* com 4 fontes reais (`Andika`, `Merriweather`, `Roboto`, `Fredoka`), *Caça ao Disfarce*, *Par Perfeito* (`A ↔ a`) e *Palavras em Minúscula* (transformador letra a letra + leitura de livro com 120 palavras).

## Universo de Interesses (para contextualizar palavras e temas)

- **Animais e dinossauros:** dinossauro, tubarão, tigre, zebra, gorila, jacaré, hipopótamo, girafa, tucano, lobo, urso, aranha, minhoca, coelho, dálmata.
- **Heróis, aventura e fantasia:** Hulk, herói, ninja, Zorro, duende, múmia, robô, castelo, espada, vulcão, diamante.
- **Veículos e profissões:** helicóptero, caminhão, bombeiro, ambulância, foguete, navio, avião, bicicleta, moto, jipe, fusca, jet-ski, xerife.
- **Brincadeiras, música e comidas:** pula-pula, quebra-cabeça, dominó, xadrez, violão, pizza, hambúrguer, morango, melancia, jujuba, queijo, abacaxi.

## Diretrizes e Próximos Passos Pedagógicos (para futuras expansões)

- **Prioridade principal:** expandir **muito a quantidade e a variedade de exercícios** para acompanhar o ritmo acelerado e a curiosidade do Rafael.
- **Próximos desafios fonológicos e ortográficos naturais:**
  - Encontros consonantais: `BR/CR/DR/FR/GR/PR/TR/VR` e `BL/CL/FL/GL/PL`.
  - Consolidação e prática intensiva de `CH/LH/NH`, `R/RR`, `S/SS`, `C/QU`, `G/GU`, `C/Ç`, `M antes de P/B`, sílabas terminadas em `R/S/L/N/M`, ditongos e nasais (`ÃO/ÃE/ÕES/EI/OU`).
  - Escrita completa da palavra (análise de todas as letras de cada sílaba) e leitura autônoma sem pista visual prévia.
- **Ideias de mecânicas variadas:**
  - Ditado com áudio (montar por sílabas ou digitar letra a letra no teclado).
  - Leitura → escolha da imagem/emoji correspondente.
  - Detetive de letras ou sílabas faltantes.
  - Duelos de sons/grafias (`R` vs `RR`, `S` vs `SS`, `N` vs `M`, `LH` vs `L`, `NH` vs `N`, `CH` vs `C`, etc.).
  - Caça-palavras infantil em CAIXA ALTA.
  - Montagem e leitura de frases curtas (3 a 6 palavras em CAIXA ALTA).
- **Progressão de apoio visual:** permitir reduzir gradualmente o destaque de cores (*scaffolding* fonético) conforme o nível aumenta.

## Histórico de Evolução

- **2026-12-21:** Perfil criado. Transição de silábica com valor sonoro para silábico-alfabética (avaliação da professora). Dicionário pai e filho concluído como base de leitura e conteúdo inicial do Laboratório de Sílabas totalmente dominado.
- **2026-12-21 (expansão):** Laboratório de Sílabas expandido com o módulo de **Encontros Consonantais** (`BR..VR` e `BL..PL`) e a **Arena de Exercícios** com 6 mecânicas randomizadas sem repetição (banco com palavras conhecidas do Dicionário Rafael + palavras novas semelhantes), filtros por categoria e 3 níveis de apoio (*Explorador*, *Aventureiro*, *Mestre*).
- **2026-12-21 (novo app):** Criada a **Máquina das Letras Minúsculas do Rafael** para trabalhar a transição de `CAIXA ALTA` para minúsculas com morphing vetorial animado SVG, variantes `a/ɑ` e `g` (caderno vs. livro), 4 fontes reais e 3 jogos randomizados.
