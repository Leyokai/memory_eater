# 🐉 The Memory Eater — Present Simple Quest (FECIT 2026)

Jogo educativo *mobile-first* desenvolvido para o projeto **“Metodologias Ativas: a Gamificação como Ferramenta Facilitadora no Processo de Ensino-Aprendizagem de Língua Inglesa”** (Julia Barbosa Rodrigues e Maria Alice Victor Vilhagra — Escola Municipal Santos Dumont).

## 🎯 Sobre o Jogo
Baseado na aula real *The Memory Eater* aplicada no 6º Ano C e na arquitetura *local-first* do **Sistema de Estudos do Theodoro**, o jogo coloca o visitante da feira em uma batalha rápida (2–4 minutos) contra um monstro de **1000 HP** usando o **Present Simple**:

1. **Quest 1 — The Snare Spell:** Paralisar o monstro escolhendo a conjugação correta de verbos de rotina.
2. **Quest 2 — Monster Attacks Back:** Defender-se identificando se a frase do monstro está certa ou errada e corrigindo o erro.
3. **Quest 3 — Help Board Strike:** Montar frases de memória (com o *Help Board* bloqueado, como na sala de aula) para o golpe final.

## 📱 Como Publicar no GitHub Pages (para QR Code)
1. Crie um repositório no GitHub (ex.: `memory-eater-fecit`).
2. Envie todo o conteúdo desta pasta (`index.html`, `css/`, `js/`, `README.md`) para a branch `main`.
3. No GitHub, acesse **Settings → Pages → Source: Deploy from a branch (`main` / `/ (root)`)**.
4. Copie o link gerado (ex.: `https://seu-usuario.github.io/memory-eater-fecit/`) e gere o **QR Code** para o estande da FECIT.

## 💻 Como Testar Localmente
Basta abrir o arquivo `index.html` diretamente no navegador (duplo clique) ou rodar um servidor local:

```bash
python -m http.server 8000
```
E acessar `http://localhost:8000` (de preferência no modo celular do navegador, `F12` → Toggle Device Toolbar).
