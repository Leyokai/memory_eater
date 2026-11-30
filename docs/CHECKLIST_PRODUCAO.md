# 📋 Checklist de Produção — *The Memory Eater: Present Simple Quest*

Documento vivo de acompanhamento para finalizar o jogo antes da apresentação na **V FECIT 2026**.

---

## ✅ Já Concluído (Protótipo Funcional + PWA no GitHub)
- [x] Estrutura *mobile-first* publicada no GitHub Pages (`https://leyokai.github.io/memory_eater/`)
- [x] Configuração **PWA instalável** (`manifest.json`, `sw.js`, `.nojekyll`, ícones `192×192` e `512×512`) com botão **`📲 Instalar`** no topo e na tela inicial
- [x] **Tutorial interativo** em 7 passos (baseado nos Slides 3 a 9 do PPTX) com espaços reservados para sprites
- [x] **3 Quests + Golpe Extra:**
  - [x] Quest 1 (*The Snare Spell*) com Roleta Pronome + Tema
  - [x] Quest 2 (*Baú do Tesouro vs. Lixeira*) com identificação + correção em 2 etapas
  - [x] Quest 3 (*Help Board Strike*) com montagem de frases por toque e *Help Board* bloqueado
  - [x] Banco de **30 questões** com anti-repetição via `localStorage` + até **5 questões extras** + condição de derrota se o monstro sobreviver
- [x] Lapidações iniciais: Combo (`🔥 2x`+), vibração tátil, botão `🔊` no feedback e guia [LISTA_DE_SPRITES.md](LISTA_DE_SPRITES.md)

---

## 🎯 Próximas Tarefas (Para Finalizar para a FECIT)

### 1. Visual e Cores (Identidade FECIT)
- [x] **Rever as cores do app** para deixá-las ainda mais próximas às cores oficiais da FECIT (comparando diretamente com o banner e cabeçalho oficial: `#2E3192`, `#1B3870`, `#FFB726`, `#FFCB00`, `#E5E6E8` e `#F4F6FA`).

### 2. Arena de Batalha Estilo *Final Fantasy* (JRPG)
- [x] **Rever o layout da arena de batalha** para seguir o estilo clássico de *Final Fantasy*:
  - [x] **Herói(s) na esquerda** e **Memory Eater na direita** (batalha frente a frente na horizontal, adaptada para tela de celular).
  - [x] **Animações de turno** (herói avança/lança magia para a direita; monstro contra-ataca para a esquerda; número de dano flutuando sobre o alvo).
  - [x] **Caixa de status/comandos** inspirada no menu clássico azul de RPG (com borda clara/dourada FECIT).
- [x] Definir e produzir a(s) sprite(s) do(s) **Herói(s)** (`hero-idle.png`, `hero-attack.png`, `hero-hit.png`) e do **Boss** (`memory-eater-*.png`).

### 3. Revisão Pedagógica das Questões
- [x] **Rever as 30 questões** utilizadas em [`js/questions.js`](../js/questions.js):
  - [x] Conferir nível de dificuldade para visitantes variados da feira (6º ano, colegas, pais e avaliadores).
  - [x] Verificar clareza dos enunciados, explicações curtas em português e frases em inglês.
  - [x] Ajustar banco para evitar repetição entre Quest 1 e Quest 2 e equilibrar Quest 2 (6 certas / 6 erradas).

### 4. Produção e Integração das Sprites
- [x] Produzir as sprites listadas em [`LISTA_DE_SPRITES.md`](LISTA_DE_SPRITES.md) (+ sprites dos Heróis para a arena *Final Fantasy* + `Arena.png`) e salvar em `assets/sprites/`.
- [x] Substituir os placeholders (`Espaço para sprite`) do Tutorial pelas imagens reais.
- [x] Substituir o SVG provisório do *Memory Eater* e os emojis de **Baú / Lixeira / Laço / Lousa / Tutorial** pelas sprites finais.

### 5. Testes Finais e Estande FECIT
- [ ] Testar o fluxo completo em celulares reais (**Android** e **iPhone**), verificando instalação como app (PWA), áudio `en-US`, leitura em tela estreita (`360px`) e tempo médio de partida (2–4 min).
- [ ] Gerar e imprimir o **QR Code** oficial apontando para `https://leyokai.github.io/memory_eater/` para colocar no estande da FECIT.
