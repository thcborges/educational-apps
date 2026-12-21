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

- [`laborat_rio_de_s_labas_do_rafael.html`](laborat_rio_de_s_labas_do_rafael.html) — **Laboratório de Sílabas do Rafael:** módulos sobre o "H" intrometido (`CH`, `LH`, `NH`), vogal na frente (`AR/ER/IR/OR/UR`, `AS/ES/IS/OS/US`, `AN/AM` com regra `M antes de P e B`, `AL/EL/IL/OL/UL`), super-amigos (`QU`, `R` vs `RR`, `S` vs `SS`), desafio de completar sílaba com 14 palavras, oficina livre pai e filho e caderno de descobertas salvo em `localStorage`.
- [`aprenda_a_escrever_com_a_isabela.html`](aprenda_a_escrever_com_a_isabela.html) — **Aprenda a Escrever com a Isabela:** modos *Monte o Nome* (letras embaralhadas) e *Jogo do Teclado* (virtual e físico, destacando a letra alvo), com campo para configurar a palavra (padrão `ISABELA`).
- [`aventura_dos_n_meros_da_isabela.html`](aventura_dos_n_meros_da_isabela.html) — **Aventura dos Números da Isabela:** modos *Contar e Achar*, *Caça ao Número* e *Explorar 0 a 10*, além de *Área dos Pais* discreta para escolher os números ativos e alternar a pista visual.

### Próximas evoluções planejadas (executar somente quando o pai solicitar)

- Criar uma página principal (`index.html`) separando claramente as atividades do **Rafael** e da **Isabela**.
- Expandir significativamente os exercícios do **Rafael**, com grande volume e variedade de mecânicas, pois ele domina e conclui o conteúdo muito rápido.
- Evoluir os exercícios da **Isabela** no ritmo dela (novas palavras afetivas além do próprio nome, exploração de números e conceitos iniciais).

## 4. Diretrizes Técnicas e de UX para Atividades Infantis

- **100% compatível com GitHub Pages:** site estático (HTML/CSS/JS), sem dependência de backend. Use **sempre caminhos relativos** (ex.: `./...` ou `arquivo.html`), nunca caminhos absolutos iniciando com `/` (que quebram sob `/educational-apps/`).
- **Tipografia e língua (`pt-BR`):** use fontes arredondadas e infantis (`Fredoka`, `Nunito`). Em atividades de alfabetização, use **CAIXA ALTA (letra bastão)** nas palavras e sílabas-alvo para facilitar o reconhecimento.
- **Áudio e feedback:** use a Web Speech API em `pt-BR` (fala pausada e clara, com mapa fonético quando necessário para sílabas isoladas), efeitos sonoros suaves (`Tone.js` ou Web Audio API) e celebrações visuais gentis (confetes e animações leves).
- **Interação infantil:** botões grandes e táteis, layout responsivo (desktop, tablet e celular), suporte a clique/toque e teclado físico quando fizer sentido. Sem cronômetro punitivo; sempre ofereça feedback acolhedor em caso de erro (com apoio visual/auditivo — *scaffolding*).
- **Persistência e configuração:** use `localStorage` para progresso e descobertas, e inclua uma *Área dos Pais* discreta quando fizer sentido ajustar dificuldade ou conteúdo.

## 5. Boas Práticas para Agentes

- Respeite rigorosamente o estágio pedagógico de cada criança descrito no respectivo arquivo em `perfis/`.
- Evite conjuntos minúsculos de exercícios (especialmente para o Rafael): prefira bancos amplos, aleatorização inteligente e progressão de níveis.
- Ao criar, renomear ou reorganizar páginas no futuro, mantenha a seção de estrutura deste `AGENTS.md` e os perfis atualizados.
- Ao trabalhar em uma mudança solicitada pelo pai, mantenha o escopo focado no que foi pedido — não modifique aplicativos existentes sem solicitação explícita.
