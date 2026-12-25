# AGENTS.md — Plataforma de Aprendizado (Rafael e Isabela)

## 1. Visão Geral do Projeto

Esta é uma plataforma web educacional criada pelo pai para ensinar leitura, escrita e matemática aos filhos **Rafael (5 anos)** e **Isabela (3 anos)**, evoluindo continuamente conforme o progresso e a curiosidade de cada um.

- **Hospedagem:** GitHub Pages (`https://thcborges.github.io/educational-apps/`), publicado a partir da branch `main` (raiz `/`).
- **Privacidade (repositório público):** use apenas os primeiros nomes das crianças. **Nunca** registre sobrenomes, escola, endereço, datas de nascimento, fotos pessoais ou links privados (ex.: documentos privados no Google Drive) neste repositório.
- **Idioma padrão:** Português do Brasil (`pt-BR`), tanto na documentação quanto nas interfaces e áudios dos aplicativos.

## 2. Perfis dos Alunos (Leitura Obrigatória)

Antes de propor, criar ou alterar qualquer exercício ou página para uma das crianças, **leia obrigatoriamente** o perfil correspondente:

- [Perfil do Rafael](perfis/rafael.md) — leitura e escrita (5 anos).
- [Perfil da Isabela](perfis/isabela.md) — letras, escrita do nome e números (3 anos).

Sempre que o pai relatar avanços, dificuldades ou novos interesses — ou quando novos exercícios forem criados — sugira ou atualize o perfil correspondente para manter o histórico vivo e orientar futuras evoluções.

## 3. Estrutura Atual e Direção Planejada

### Páginas existentes na raiz

- [`index.html`](index.html) — **Página Principal (Cantinho de Aprender):** hub central dividido em duas colunas lado a lado — coluna do **Rafael** (`#coluna-rafael`) e coluna da **Isabela** (`#coluna-isabela`) — com cards táteis para cada aplicativo.
- [`laborat_rio_de_s_labas_do_rafael.html`](laborat_rio_de_s_labas_do_rafael.html) — **Laboratório de Sílabas do Rafael:** módulos sobre o "H" intrometido (`CH`, `LH`, `NH`), vogal na frente (`AR/ER/IR/OR/UR`, `AS/ES/IS/OS/US`, `AN/AM` com regra `M antes de P e B`, `AL/EL/IL/OL/UL`), super-amigos (`QU`, `R` vs `RR`, `S` vs `SS`), encontros consonantais (`BR/CR/DR/FR/GR/PR/TR/VR` e `BL/CL/FL/GL/PL`), **Arena de Exercícios** com 6 jogos randomizados sem repetição (*Sílaba que Falta*, *Duelo dos Sons*, *Detetive*, *Monta-Palavras*, *Fábrica de Escrita* no teclado e *Qual Palavra Eu Li?*), filtros por categoria e 3 níveis de apoio (*Explorador*, *Aventureiro*, *Mestre*), oficina livre pai e filho e caderno de descobertas + estrelas em `localStorage`. Banco pedagógico e motor em `./assets/rafael_banco_palavras.js` e `./assets/rafael_exercicios.js`.
- [`maquina_das_letras_minusculas_do_rafael.html`](maquina_das_letras_minusculas_do_rafael.html) — **Máquina das Letras Minúsculas do Rafael:** transformação animada em SVG (`A → a / ɑ` e todas as 26 letras) com controle deslizante manual, câmera lenta, variantes de **caderno** e **livro** (incluindo `a/ɑ` e `g`), *Guarda-Roupa* com 4 fontes reais (`Andika`, `Merriweather`, `Roboto`, `Fredoka`), destaque especial para espelhadas (`b/d/p/q` e `I/l`) e 3 jogos randomizados sem repetição (*Caça ao Disfarce*, *Par Perfeito* `A ↔ a` e *Palavras em Minúscula* com transformador + leitura de livro). Motor em `./assets/rafael_minusculas.js` reutilizando `./assets/rafael_banco_palavras.js`.
- [`aprenda_a_escrever_com_a_isabela.html`](aprenda_a_escrever_com_a_isabela.html) — **Aprenda a Escrever com a Isabela:** modos *Monte o Nome* (letras embaralhadas) e *Jogo do Teclado* (virtual e físico, destacando a letra alvo e mantendo os espaços em branco até cada acerto), com narração do nome das letras em `pt-BR` e campo para configurar a palavra (padrão `ISABELA`).
- [`aventura_dos_n_meros_da_isabela.html`](aventura_dos_n_meros_da_isabela.html) — **Aventura dos Números da Isabela:** modos *Contar e Achar*, *Caça ao Número* e *Explorar 0 a 10*, além de *Área dos Pais* discreta para escolher os números ativos e alternar a pista visual.
- **Arquivos auxiliares do site:** [`favicon.svg`](favicon.svg) (e versões `.ico`/`.png` + `apple-touch-icon.png`), [`robots.txt`](robots.txt) e [`sitemap.xml`](sitemap.xml).

### Próximas evoluções planejadas (executar somente quando o pai solicitar)

- Expandir significativamente os exercícios do **Rafael**, com grande volume e variedade de mecânicas, pois ele domina e conclui o conteúdo muito rápido.
- Evoluir os exercícios da **Isabela** no ritmo dela (novas palavras afetivas além do próprio nome, exploração de números e conceitos iniciais).

## 4. Regras de Desenvolvimento Frontend e Padrões de Layout

As regras abaixo consolidam os padrões já adotados nas 3 páginas atuais e devem orientar todas as novas telas e expansões.

### 4.1 Stack, Estrutura Estática e GitHub Pages

- **100% compatível com GitHub Pages:** HTML5 estático (`<html lang="pt-BR">`, `viewport` responsivo), sem backend e sem etapa obrigatória de build.
- **Estilização:** **Tailwind CSS** via CDN + bloco `<style>` interno enxuto para animações (`@keyframes`) e classes de relevo tátil (ex.: `.btn-3d`).
- **Caminhos sempre relativos:** use `./arquivo.html` ou `./assets/...`, nunca caminhos absolutos iniciando com `/` (que quebram sob `/educational-apps/`).
- **Favicons e SEO básico:** inclua as tags de favicon (`./favicon.svg`, `./favicon-32x32.png`, `./favicon-16x16.png`, `./favicon-96x96.png`, `./favicon.ico` e `./apple-touch-icon.png`) no `<head>` de toda nova página HTML e atualize [`sitemap.xml`](sitemap.xml).
- **Sem imagens externas frágeis:** priorize SVGs inline (como os mascotes e bichinhos da Isabela), emojis em escala grande e/ou ícones leves via CDN (como Phosphor Icons no app do Rafael).
- **Toque limpo:** aplique `user-select: none` e `-webkit-tap-highlight-color: transparent` no `body` para evitar seleção acidental em tablets e celulares (mantendo campos `<input>`/`<textarea>` editáveis normalmente).

### 4.2 Padrões de Layout por Perfil (Estudo das Páginas Atuais)

| Aspecto | Padrão Isabela (3 anos — Palco Único e Sensorial) | Padrão Rafael (5 anos — Laboratório Modular) |
| --- | --- | --- |
| **Referências** | `aprenda_a_escrever_com_a_isabela.html`, `aventura_dos_n_meros_da_isabela.html` | `laborat_rio_de_s_labas_do_rafael.html` |
| **Container** | Compacto (`max-w-4xl`) | Amplo (`max-w-6xl`) |
| **Fundo** | Gradiente pastel suave (`#fef6f9` / `#fdf4ff` → `#e0f2fe` / `#eff6ff` / `#f0fdf4`) | Base clara (`#F0F7FF`) com textura pontilhada sutil (`radial-gradient` `24px`) |
| **Cabeçalho** | Card flutuante (`rounded-3xl`, `bg-white/80`–`90 backdrop-blur-md`, borda pastel `border-2`, mascote SVG animado à esquerda e utilitários como `🔊 Ouvir` e `⚙️ Pais` à direita) | Sticky *full-width* com gradiente vibrante (`indigo` → `purple` → `pink`), ícone flutuante, badge de fase/objetivo, contador de conquistas e barra de abas integrada |
| **Navegação** | 2–3 abas grandes em `<nav>` logo abaixo do cabeçalho (`rounded-2xl`, `border-b-4`, empilhando ícone e texto no mobile) | Barra horizontal rolável (`overflow-x-auto`) integrada ao cabeçalho, comportando mais módulos |
| **`<main>`** | Palco único centralizado (`rounded-3xl`, `min-h-[420px]`–`460px`), com barra de feedback dedicada no topo (`min-h-[52px]`, nunca cobrindo os itens), zona visual e zona de interação | Layout modular (`space-y-6` / `space-y-8`) com múltiplos cards `rounded-3xl` (`border-4`, `shadow-xl`), alternando contexto/história, palcos de alto contraste e grids responsivos (`1`–`3` colunas ou split `lg:grid-cols-12`) |

- **Diretriz para a Isabela:** poucos elementos por tela, sem poluição visual e todas as instruções reforçadas por áudio.
- **Diretriz para o Rafael:** manter espaço para cards de "dica lúdica pai e filho", palcos interativos de alto contraste (ex.: fundo índigo/roxo escuro com blocos claros) e alta variedade de atividades/modos.
- **Navegação da plataforma (`index.html`):** toda página de atividade deve manter no cabeçalho um botão discreto e claro de retorno à página inicial (`./index.html`), preservando a identidade visual da respectiva criança. **Sempre que um novo aplicativo for criado** para o Rafael ou para a Isabela, ele deve ser obrigatoriamente acrescentado na coluna correspondente em `index.html` (`#coluna-rafael` ou `#coluna-isabela`), com link relativo (`./...`) e atualização da contagem de apps da coluna.

### 4.3 Sistema Visual: Tipografia, Cores e Componentes Táteis

- **Tipografia:** `Fredoka` obrigatória para títulos, botões, letras, sílabas e números; `Nunito` como fonte complementar para textos de apoio e orientações aos pais.
- **CAIXA ALTA (letra bastão):** obrigatória em palavras-alvo, sílabas e letras nas atividades de alfabetização.
- **Linguagem de "brinquedo educativo":**
  - Cards e containers em `rounded-3xl`; botões e peças interativas em `rounded-2xl` (ou `rounded-3xl` em cartões grandes).
  - Relevo 3D tátil (`border-b-4`/`border-b-8` ou `.btn-3d` com `box-shadow` inferior) e resposta física ao toque (`translateY`/`active:scale-95`).
  - Alvos de toque confortáveis (mínimo ~`48px` de altura/largura nos botões infantis) e espaçamento generoso (`gap-2` a `gap-5`).
- **Cores semânticas:**
  - Sucesso/acerto: `emerald`.
  - Alvo ativo, destaque, dica ou erro gentil: `amber` (evitar vermelho punitivo em erros; usar `rose` apenas de forma muito suave ou no código de vogais).
- **Código de cores fonético (atividades do Rafael):**
  - Vogais: `#FF5964` (`text-rose-500`).
  - Consoantes: `#386FA4` (`text-sky-700`).
  - Dígrafos / encontros mágicos (`LH`, `NH`, `CH`, `QU`, `GU`, `RR`, `SS`): `#8B5CF6` (`text-purple-600`, com sublinhado de destaque).
  - Regras especiais (ex.: `M` antes de `P` e `B`): `#F59E0B` (`amber`).
  - Em níveis mais avançados do Rafael, prever redução gradual desse destaque colorido (*scaffolding*) para estimular a leitura autônoma.

### 4.4 Áudio (`pt-BR`), Animações e Interação (Toque + Teclado)

- **Web Speech API (`pt-BR`):**
  - Sempre verificar `'speechSynthesis' in window`, priorizar vozes naturais `pt-BR` e chamar `speechSynthesis.cancel()` antes de iniciar nova fala.
  - Usar velocidade pausada (`rate` ~`0.82`–`0.95`) e tom amigável (`pitch` ~`1.05`–`1.15`).
  - Usar **mapas fonéticos** para letras e sílabas isoladas, evitando leituras incorretas do sintetizador (ex.: `I` lido como "um", `E` como "i", `O` como "u", `CH` ou sílabas abertas).
  - Ao encadear ações após uma fala (`onend`), usar flag/token de controle + fallback `setTimeout` para evitar callbacks duplicados ou obsoletos em cliques rápidos.
- **Efeitos sonoros e celebrações:**
  - Sons musicais suaves via `Tone.js` (oscilador `triangle`, chamando `Tone.start()` após interação dentro de `try/catch`) ou Web Audio API.
  - Micro-animações leves (`popIn`, `floatSlow`/`bounce`, `pulseSoft`/`pulseGlow`, `gentleShake` em erros) e confetes (`canvas-confetti` ou `<canvas>` leve) nas conquistas.
- **Erro acolhedor e *scaffolding*:**
  - Sem cronômetro punitivo, sem "game over" e sem feedback agressivo.
  - Em caso de erro, orientar com áudio/texto gentil e ativar apoio visual progressivo após tentativas erradas (ex.: bolinhas numeradas no *Caça ao Número*).
- **Teclado físico e responsividade:**
  - Garantir boa usabilidade em desktop, tablet e celular.
  - Sempre que houver listener global de `keydown`, **ignorar teclas enquanto um `<input>`/`<textarea>` estiver focado** (`document.activeElement`), durante transições (`isTransitioning`) ou após o fim da rodada.

### 4.5 Persistência (`localStorage`) e Área dos Pais

- Usar `localStorage` sempre protegido por `try/catch`, com chaves versionadas por criança e aplicativo (ex.: `rafael_<app>_v1`, `isabela_<app>_v1`).
- Preferir **Área dos Pais discreta e expansível** (botão `⚙️ Pais` abrindo painel recolhível, como em `aventura_dos_n_meros_da_isabela.html`) para configurar dificuldade, palavras/números ativos e pistas visuais sem competir com o palco infantil.

## 5. Boas Práticas para Agentes

- Respeite rigorosamente o estágio pedagógico de cada criança descrito no respectivo arquivo em `perfis/`.
- Evite conjuntos minúsculos de exercícios (especialmente para o Rafael): prefira bancos amplos, aleatorização inteligente e progressão de níveis.
- Ao criar, renomear ou reorganizar páginas no futuro, acrescente obrigatoriamente todo novo aplicativo na coluna do respectivo usuário em [`index.html`](index.html) (`#coluna-rafael` ou `#coluna-isabela`, atualizando a contagem da coluna) e mantenha a seção de estrutura deste `AGENTS.md` e os perfis em `perfis/` atualizados.
- Ao trabalhar em uma mudança solicitada pelo pai, mantenha o escopo focado no que foi pedido — não modifique aplicativos existentes sem solicitação explícita.
