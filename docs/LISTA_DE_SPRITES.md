# 🎨 Especificação de Sprites — *The Memory Eater: Present Simple Quest*

Guia completo de produção de sprites para o jogo em [`06_Jogo_Memory_Eater/`](../).  
Os conceitos visuais dos slides foram mapeados a partir de [`3º ano Fund 1 - Simple present tense.pptx`](../3%C2%BA%20ano%20Fund%201%20-%20Simple%20present%20tense.pptx) para serem **recriados em estilo próprio e uniforme** (não reutilizar imagens originais dos slides).

---

## ⚙️ Padrão Técnico Recomendado
- **Formato:** `PNG` com **fundo transparente** (canal alfa).
- **Estilo visual:** Cartoon 2D ou Pixel Art limpa, contornos nítidos e boa leitura em tela de celular (`360px`–`430px` de largura).
- **Pasta de destino:** `06_Jogo_Memory_Eater/assets/sprites/` (sugestão de subpastas abaixo).

---

## 1. Boss Principal — *The Memory Eater* (5 sprites)
Inspirado no desenho do quadro branco da aula (monstrinho de **1 olho central**, **2 chifrinhos/antenas** e **sorriso dentuço** segurando uma orbe de memória).  
**Tamanho sugerido:** `512 × 512 px`

| Arquivo | Estado no Jogo | Descrição Visual Sugerida |
| :--- | :--- | :--- |
| `boss/memory-eater-idle.png` | **Normal / Provocando** (Tela inicial e Quest 3) | Pose confiante, sorriso dentuço, segurando orbe brilhante de memória (`ABC`). |
| `boss/memory-eater-snared.png` | **Preso no Laço** (Quest 1 — *The Snare Spell*) | Enrolado por uma corda/rede mágica azul brilhante, expressão surpresa/presa. |
| `boss/memory-eater-attacking.png` | **Atacando / Bravo** (Quest 2 e ao errar) | Sobrancelha franzida, aura avermelhada, avançando ou lançando frase. |
| `boss/memory-eater-hit.png` | **Levando Dano** (Ao perder HP e fuga ferida) | Olho fechado de dor ou tonto, recuando com impacto. |
| `boss/memory-eater-defeated.png` | **Derrotado** (Tela de *VICTORY!*) | Caído/exausto no chão, olho em `X`, sem a orbe de memória. |

---

## 1B. Heróis Guardiões — Lado Esquerdo da Arena (3 sprites)
Para a batalha estilo *Final Fantasy* (olhando para a **direita**, em direção ao monstro).  
**Tamanho sugerido:** `512 × 512 px`

| Arquivo | Estado no Jogo | Descrição Visual Sugerida |
| :--- | :--- | :--- |
| `hero/hero-idle.png` | **Posição de Batalha** | Estudante/Guardião (ou dupla de heróis) em guarda, pronto para atacar. |
| `hero/hero-attack.png` | **Atacando / Lançando Magia** | Avançando para a direita com espada/cajado/livro brilhando. |
| `hero/hero-hit.png` | **Levando Dano** | Recuando brevemente quando o jogador erra a questão. |

---

## 2. Tutorial — As 10 Ações dos Slides 7, 8 e 9 (10 sprites)
Recriação dos **10 verbos ilustrados** na sequência de regras ortográficas do *Present Simple* (`he/she/it`).  
**Tamanho sugerido:** `256 × 256 px`

### Grupo A — Slide 7: Terminados em `-o, -ch, -sh, -ss, -s, -x, -z` (`+es`) — 4 sprites
| Arquivo | Verbo (Base → 3ª Pessoa) | Conceito Visual Sugerido |
| :--- | :--- | :--- |
| `verbs/verb-fix.png` | `fix` → `fixes` | Personagem/ferramenta consertando algo (ex.: torneira ou brinquedo com chave inglesa). |
| `verbs/verb-go.png` | `go` → `goes` | Personagem caminhando/indo em direção à escola ou seta de movimento. |
| `verbs/verb-wish.png` | `wish` → `wishes` | Personagem fazendo um pedido (ex.: estrela cadente ou balão de desejo). |
| `verbs/verb-buzz.png` | `buzz` → `buzzes` | Abelha voando com linhas de zumbido (`Bzzz`). |

### Grupo B — Slide 8: Consoante + `-y` (`-ies`) — 3 sprites
| Arquivo | Verbo (Base → 3ª Pessoa) | Conceito Visual Sugerido |
| :--- | :--- | :--- |
| `verbs/verb-carry.png` | `carry` → `carries` | Personagem carregando uma caixa ou pilha de livros. |
| `verbs/verb-cry.png` | `cry` → `cries` | Personagem ou bebê chorando com lágrimas estilizadas. |
| `verbs/verb-tidy.png` | `tidy` → `tidies` | Personagem organizando o quarto / guardando brinquedos ou livros. |

### Grupo C — Slide 9: Vogal + `-y` (`+s`) — 3 sprites
| Arquivo | Verbo (Base → 3ª Pessoa) | Conceito Visual Sugerido |
| :--- | :--- | :--- |
| `verbs/verb-say.png` | `say` → `says` | Personagem falando com balão de diálogo (`Hi!`). |
| `verbs/verb-play.png` | `play` → `plays` | Personagem jogando futebol ou videogame. |
| `verbs/verb-buy.png` | `buy` → `buys` | Personagem comprando algo no mercado/loja com sacola ou moeda. |

---

## 3. Mecânicas das Quests & Interface (4 sprites)
Recriação dos elementos do **Slide 15** e das missões da aula.  
**Tamanho sugerido:** `256 × 256 px`

| Arquivo | Onde Aparece | Conceito Visual Sugerido |
| :--- | :--- | :--- |
| `ui/chest-treasure.png` | **Quest 2** (Botão *Frase Certa*) | Baú do tesouro dourado brilhante (inspirado no Slide 15). |
| `ui/rubbish-bin.png` | **Quest 2** (Botão *Tem Erro*) | Lixeira estilizada para descartar frases erradas (inspirado no Slide 15). |
| `ui/snare-spell.png` | **Quest 1** (Ícone do feitiço) | Laço mágico luminoso / pergaminho de captura. |
| `ui/help-board.png` | **Topo / Quest 3** (Botão *Help Board*) | Mini quadro escolar com anotações em inglês. |

---

## 4. Opcionais / Extras (caso queira expandir)
| Arquivo | Onde Aparece | Conceito Visual Sugerido |
| :--- | :--- | :--- |
| `ui/guide-hero.png` | **Tutorial & Vitória** (`512 × 512 px`) | Personagem estudante/mentor(a) apresentando as regras e comemorando. |
| `verbs/verb-sing.png` | **Slide 5/6** (`256 × 256 px`) | Personagem cantando com notas musicais (`sing → sings`). |
| `verbs/verb-run.png` | **Slide 4/6** (`256 × 256 px`) | Personagem correndo (`run → runs`). |
| `verbs/verb-laugh.png` | **Slide 6** (`256 × 256 px`) | Personagem rindo (`laugh → laughs`). |
| `verbs/verb-jump.png` | **Slide 6** (`256 × 256 px`) | Personagem pulando (`jump → jumps`). |
| `bg/arena-classroom.png` | **Fundo opcional** (`720 × 1280 px`) | Sala de aula mágica / quadro escuro sutil para o fundo da arena. |

---

## 📊 Resumo Quantitativo
- **Mínimo essencial (Boss + 10 verbos dos slides 7–9 + Baú/Lixeira/Laço/Quadro):** **19 sprites** (`5 + 10 + 4`).
- **Pacote completo com opcionais (Guia + verbos extras do slide 6 + fundo):** **25 sprites**.
