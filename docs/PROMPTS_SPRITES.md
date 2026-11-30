# 🎮 Prompts Profissionais (Pixel Art HD • Gemini) — *The Memory Eater*

Guia de prompts de alta precisão otimizados para o **Gemini** no estilo **Pixel Art HD 16-bit JRPG** (inspirado em *Final Fantasy VI Pixel Remaster* / *Chrono Trigger*) e na paleta oficial da **V FECIT 2026**.

---

## 🧠 Como usar no Gemini para ter 100% de consistência
1. **Gere primeiro a pose base de cada grupo** (`memory-eater-idle.png`, `hero-idle.png`, `verb-run.png`).
2. **Anexe a imagem aprovada no chat do Gemini** ao gerar as poses seguintes do mesmo personagem, escrevendo antes do prompt:  
   `Using the exact same character design, pixel density, and color palette from the attached image, generate the following sprite:`
3. **Fundo limpo para recorte:** Todos os prompts pedem fundo **branco sólido (`#FFFFFF`) sem sombra no chão** (evita o quadriculado falso e facilita remover o fundo em 1 clique no Remove.bg / Photopea / Canva).
4. **Sem texto:** Todos os prompts proíbem texto/letras/números dentro da arte.

---

## 1. Boss Principal — *The Memory Eater* (5 sprites)
> **Direção obrigatória:** Olhando para a **ESQUERDA** (lado direito da arena *Final Fantasy*). Salvar em `assets/sprites/boss/`.

### 1.1 `memory-eater-idle.png` *(Gere esta primeiro como referência do Boss)*
```text
HD 16-bit JRPG pixel art boss sprite in the style of Final Fantasy VI Pixel Remaster, crisp sharp pixel clusters with a clean 1px dark-navy pixel outline (#10203E), no anti-aliasing blur. Strict 3/4 side-view facing LEFT, full body centered with generous empty margin on all four sides. Subject: a mischievous round purple-indigo slime-like monster (#4338CA to #818CF8 shading) with one huge expressive white central eye and deep indigo pupil looking left, two short curved antennae horns on top tipped with glowing cyan orbs (#38BDF8), a wide crescent mouth showing two sharp white fangs, short stubby arms and legs. In its raised left hand it holds a floating glowing golden memory orb (#FFB726). Clean two-tone pixel cel-shading with crisp rim highlights. Isolated on a completely flat, solid pure white (#FFFFFF) background. Strictly no floor shadow, no scenery, no text, no letters, no numbers, no 3D render.
```

### 1.2 `memory-eater-snared.png` *(Quest 1 — Preso no Laço)*
```text
HD 16-bit JRPG pixel art boss sprite in the style of Final Fantasy VI Pixel Remaster, crisp sharp pixel clusters with dark-navy pixel outline (#10203E), no blur. Strict 3/4 side-view facing LEFT, full body centered with generous margin. Same round purple-indigo one-eyed monster with two cyan-tipped antennae horns and two-fang mouth, now tightly bound around its torso and arms by glowing golden (#FFCB00) and electric-cyan (#38BDF8) magical energy ropes with small pixel rune sparks. Its single eye is wide open in panic and sweat drops appear beside its head as it struggles. Isolated on a completely flat, solid pure white (#FFFFFF) background. No floor shadow, no scenery, no text, no letters, no 3D render.
```

### 1.3 `memory-eater-attacking.png` *(Quest 2 / Golpe Extra / Erro)*
```text
HD 16-bit JRPG pixel art boss sprite in the style of Final Fantasy VI Pixel Remaster, crisp sharp pixel clusters with dark-navy pixel outline (#10203E), no blur. Strict 3/4 side-view facing LEFT, full body centered with generous margin. Same round purple-indigo one-eyed monster with two cyan-tipped antennae horns, now in an aggressive attack lunge leaning forward to the LEFT: angry slanted eyebrow over its glowing crimson-tinted eye, mouth wide open roaring with fangs bared, surrounded by jagged fiery orange-red pixel energy aura (#EF4444 and #FFB726). Isolated on a completely flat, solid pure white (#FFFFFF) background. No floor shadow, no scenery, no text, no letters, no 3D render.
```

### 1.4 `memory-eater-hit.png` *(Ao levar dano)*
```text
HD 16-bit JRPG pixel art boss sprite in the style of Final Fantasy VI Pixel Remaster, crisp sharp pixel clusters with dark-navy pixel outline (#10203E), no blur. Strict 3/4 side-view facing LEFT, full body centered with generous margin. Same round purple-indigo one-eyed monster with two cyan-tipped antennae horns, now recoiling backward to the right in shock from an impact: single eye tightly squeezed shut in a ">" shape, wincing mouth, three small bright yellow pixel impact stars bursting near its left side. Isolated on a completely flat, solid pure white (#FFFFFF) background. No floor shadow, no scenery, no text, no letters, no 3D render.
```

### 1.5 `memory-eater-defeated.png` *(Tela de Vitória)*
```text
HD 16-bit JRPG pixel art boss sprite in the style of Final Fantasy VI Pixel Remaster, crisp sharp pixel clusters with dark-navy pixel outline (#10203E), no blur. Strict 3/4 side-view facing LEFT, centered with generous margin. Same round purple-indigo one-eyed monster with two cyan-tipped antennae horns, now collapsed flat on the ground exhausted and defeated: dimmed desaturated purple colors, dizzy X-shaped pixel pupil inside its single eye, tongue slightly out, two tiny pixel dizzy stars floating above its head. Isolated on a completely flat, solid pure white (#FFFFFF) background. No floor shadow, no scenery, no text, no letters, no 3D render.
```

---

## 2. Heróis Guardiões — Lado Esquerdo da Arena (3 sprites)
> **Direção obrigatória:** Olhando para a **DIREITA** (em direção ao monstro). Salvar em `assets/sprites/hero/`.

### 2.1 `hero-idle.png` *(Gere esta primeiro como referência dos Heróis)*
```text
HD 16-bit JRPG pixel art character party sprite in the style of Final Fantasy VI Pixel Remaster, crisp sharp pixel clusters with dark-navy pixel outline (#10203E), no anti-aliasing blur. Strict 3/4 side-view facing RIGHT, full-body characters centered with generous empty margin on all sides. Two classic chibi JRPG student heroes standing in staggered diagonal battle formation facing RIGHT: in the back-top position, a young knight-scholar wearing deep navy (#1B3870) and royal blue (#2E3192) armor with warm gold (#FFB726) shoulder trim, holding a shining golden quill-sword; in the front-bottom position, a classic black-mage style student wearing a tall pointed golden-yellow wizard hat (#FFCB00), glowing yellow eyes in shadow, royal blue cloak, holding a wooden staff topped with a glowing cyan crystal. Isolated on a completely flat, solid pure white (#FFFFFF) background. Strictly no floor shadow, no scenery, no text, no letters, no 3D render.
```

### 2.2 `hero-attack.png` *(Quando o jogador acerta)*
```text
HD 16-bit JRPG pixel art character party sprite in the style of Final Fantasy VI Pixel Remaster, crisp sharp pixel clusters with dark-navy pixel outline (#10203E), no blur. Strict 3/4 side-view facing RIGHT, full-body centered with generous margin. The exact same two chibi student heroes (navy-and-gold knight-scholar and golden-hat black-mage scholar) lunging forward to the RIGHT in a synchronized battle attack pose: the knight swings the golden quill-sword forward with a bright yellow pixel slash arc, while the mage thrusts the crystal staff forward shooting crisp cyan-and-gold magic pixel sparks to the right. Isolated on a completely flat, solid pure white (#FFFFFF) background. No floor shadow, no scenery, no text, no letters, no 3D render.
```

### 2.3 `hero-hit.png` *(Quando o jogador erra)*
```text
HD 16-bit JRPG pixel art character party sprite in the style of Final Fantasy VI Pixel Remaster, crisp sharp pixel clusters with dark-navy pixel outline (#10203E), no blur. Strict 3/4 side-view facing RIGHT, full-body centered with generous margin. The exact same two chibi student heroes (navy-and-gold knight-scholar and golden-hat black-mage scholar) stepping backward to the left in a defensive guard pose, raising their arms and weapons to block an incoming strike, with a small crisp orange-red pixel impact flash in front of them. Isolated on a completely flat, solid pure white (#FFFFFF) background. No floor shadow, no scenery, no text, no letters, no 3D render.
```

---

## 3. Tutorial — As 14 Sprites de Verbos (Slides 4 a 9)
> **DNA Fixo do Estudante (repetido em todos os verbos humanos):**  
> 12-year-old chibi student (2.5-head proportions), messy dark-brown hair, bright expressive eyes, wearing a deep navy (`#1B3870`) school jacket with warm gold (`#FFB726`) collar and stripes, blue jeans, white sneakers.  
> Salvar em `assets/sprites/verbs/`.

### 3.1 `verb-run.png` *(Slide 4/6 — Gere esta primeiro como referência do Estudante)*
```text
HD 16-bit JRPG pixel art icon sprite, crisp sharp pixel clusters with dark-navy outline (#10203E), no blur. Full-body 3/4 side view, centered with generous margin. Consistent character: 12-year-old chibi student (2.5-head proportions) with messy dark-brown hair, bright eyes, wearing a deep navy (#1B3870) school jacket with warm gold (#FFB726) trim, blue jeans, and white sneakers. Dynamic action pose: sprinting fast to the right with knees high, arms pumping, cheerful focused smile, three crisp white-gold pixel speed lines trailing behind. Isolated on a completely flat, solid pure white (#FFFFFF) background. No floor shadow, no scenery, no text, no letters, no 3D render.
```

### 3.2 `verb-sing.png` *(Slide 5/6)*
```text
HD 16-bit JRPG pixel art icon sprite, crisp sharp pixel clusters with dark-navy outline (#10203E), no blur. Full-body front-3/4 view, centered with generous margin. Same 12-year-old chibi student in deep navy (#1B3870) and gold (#FFB726) school jacket, jeans, and white sneakers. Action pose: standing joyfully with eyes closed in a happy smile, holding a silver retro pixel microphone near mouth with one hand and gesturing with the other, three colorful floating pixel musical notes (#FFB726 and #38BDF8) around the head. Isolated on pure solid white (#FFFFFF) background. No floor shadow, no scenery, no text, no letters.
```

### 3.3 `verb-laugh.png` *(Slide 6)*
```text
HD 16-bit JRPG pixel art icon sprite, crisp sharp pixel clusters with dark-navy outline (#10203E), no blur. Full-body front-3/4 view, centered with generous margin. Same 12-year-old chibi student in deep navy (#1B3870) and gold (#FFB726) school jacket, jeans, and white sneakers. Action pose: laughing heartily with head tilted slightly back, happy closed curved eyes, wide open laughing mouth, one hand holding belly and small comic joy sparkles beside head. Isolated on pure solid white (#FFFFFF) background. No floor shadow, no scenery, no text, no letters.
```

### 3.4 `verb-jump.png` *(Slide 6)*
```text
HD 16-bit JRPG pixel art icon sprite, crisp sharp pixel clusters with dark-navy outline (#10203E), no blur. Full-body front-3/4 view, centered with generous margin. Same 12-year-old chibi student in deep navy (#1B3870) and gold (#FFB726) school jacket, jeans, and white sneakers. Action pose: leaping high in mid-air with both arms raised in victory, legs bent dynamically, excited grin, small upward curved pixel motion lines below the sneakers. Isolated on pure solid white (#FFFFFF) background. No floor shadow, no scenery, no text, no letters.
```

### 3.5 `verb-fix.png` *(Slide 7 — `+es`)*
```text
HD 16-bit JRPG pixel art icon sprite, crisp sharp pixel clusters with dark-navy outline (#10203E), no blur. Full-body front-3/4 view, centered with generous margin. Same 12-year-old chibi student in deep navy (#1B3870) and gold (#FFB726) school jacket, jeans, and white sneakers. Action pose: leaning forward with a focused smile, gripping an oversized silver pixel wrench clamped onto a small brass water faucet pipe, two crisp light-blue pixel water droplets splashing. Isolated on pure solid white (#FFFFFF) background. No floor shadow, no scenery, no text, no letters.
```

### 3.6 `verb-go.png` *(Slide 7 — `+es`)*
```text
HD 16-bit JRPG pixel art icon sprite, crisp sharp pixel clusters with dark-navy outline (#10203E), no blur. Full-body 3/4 side view, centered with generous margin. Same 12-year-old chibi student in deep navy (#1B3870) and gold (#FFB726) school jacket, jeans, and white sneakers, now wearing a royal blue (#2E3192) backpack. Action pose: striding energetically to the right toward a small golden pixel arrow/gate icon ahead, cheerful expression. Isolated on pure solid white (#FFFFFF) background. No floor shadow, no scenery, no text, no letters.
```

### 3.7 `verb-wish.png` *(Slide 7 — `+es`)*
```text
HD 16-bit JRPG pixel art icon sprite, crisp sharp pixel clusters with dark-navy outline (#10203E), no blur. Full-body front-3/4 view, centered with generous margin. Same 12-year-old chibi student in deep navy (#1B3870) and gold (#FFB726) school jacket, jeans, and white sneakers. Action pose: standing with hands clasped together in front of chest, looking up hopefully with sparkling eyes at a bright golden pixel shooting star (#FFCB00) arcing in the upper right corner. Isolated on pure solid white (#FFFFFF) background. No floor shadow, no scenery, no text, no letters.
```

### 3.8 `verb-buzz.png` *(Slide 7 — `+es`)*
```text
HD 16-bit JRPG pixel art icon sprite, crisp sharp pixel clusters with dark-navy outline (#10203E), no blur. Centered with generous margin. Subject: a cute oversized chibi honeybee in bright golden yellow (#FFCB00) and dark navy-black stripes, big glossy friendly eyes, two semi-transparent sky-blue pixel wings fluttering rapidly, with crisp curved pixel flight-trail loops behind it. Isolated on pure solid white (#FFFFFF) background. No floor shadow, no scenery, no text, no letters.
```

### 3.9 `verb-carry.png` *(Slide 8 — Consoante + `y` → `-ies`)*
```text
HD 16-bit JRPG pixel art icon sprite, crisp sharp pixel clusters with dark-navy outline (#10203E), no blur. Full-body front-3/4 view, centered with generous margin. Same 12-year-old chibi student in deep navy (#1B3870) and gold (#FFB726) school jacket, jeans, and white sneakers. Action pose: leaning slightly back while balancing and carrying a tall stack of four colorful hardcover school books (royal blue, gold, red, green) in both arms, determined cute expression. Isolated on pure solid white (#FFFFFF) background. No floor shadow, no scenery, no text, no letters.
```

### 3.10 `verb-cry.png` *(Slide 8 — Consoante + `y` → `-ies`)*
```text
HD 16-bit JRPG pixel art icon sprite, crisp sharp pixel clusters with dark-navy outline (#10203E), no blur. Full-body front-3/4 view, centered with generous margin. Same 12-year-old chibi student in deep navy (#1B3870) and gold (#FFB726) school jacket, jeans, and white sneakers. Action pose: sitting on knees rubbing eyes with one hand, expressive sad cartoon face with two big stylized sky-blue pixel teardrops streaming down. Isolated on pure solid white (#FFFFFF) background. No floor shadow, no scenery, no text, no letters.
```

### 3.11 `verb-tidy.png` *(Slide 8 — Consoante + `y` → `-ies`)*
```text
HD 16-bit JRPG pixel art icon sprite, crisp sharp pixel clusters with dark-navy outline (#10203E), no blur. Full-body front-3/4 view, centered with generous margin. Same 12-year-old chibi student in deep navy (#1B3870) and gold (#FFB726) school jacket, jeans, and white sneakers. Action pose: neatly placing colorful folded books and a toy block onto a small wooden shelf with a happy smile and two bright golden pixel clean-sparkle icons. Isolated on pure solid white (#FFFFFF) background. No floor shadow, no scenery, no text, no letters.
```

### 3.12 `verb-say.png` *(Slide 9 — Vogal + `y` → `+s`)*
```text
HD 16-bit JRPG pixel art icon sprite, crisp sharp pixel clusters with dark-navy outline (#10203E), no blur. Full-body front-3/4 view, centered with generous margin. Same 12-year-old chibi student in deep navy (#1B3870) and gold (#FFB726) school jacket, jeans, and white sneakers. Action pose: smiling warmly and waving one hand in greeting while pointing toward an empty blank white pixel speech bubble (with dark-navy border, completely empty inside, no text or dots). Isolated on pure solid white (#FFFFFF) background. No floor shadow, no scenery, no text, no letters.
```

### 3.13 `verb-play.png` *(Slide 9 — Vogal + `y` → `+s`)*
```text
HD 16-bit JRPG pixel art icon sprite, crisp sharp pixel clusters with dark-navy outline (#10203E), no blur. Full-body 3/4 side view, centered with generous margin. Same 12-year-old chibi student in deep navy (#1B3870) and gold (#FFB726) school jacket, jeans, and white sneakers. Action pose: mid-stride kicking a classic black-and-white pixel soccer ball forward with dynamic leg swing, excited smile, crisp pixel motion arc. Isolated on pure solid white (#FFFFFF) background. No floor shadow, no scenery, no text, no letters.
```

### 3.14 `verb-buy.png` *(Slide 9 — Vogal + `y` → `+s`)*
```text
HD 16-bit JRPG pixel art icon sprite, crisp sharp pixel clusters with dark-navy outline (#10203E), no blur. Full-body front-3/4 view, centered with generous margin. Same 12-year-old chibi student in deep navy (#1B3870) and gold (#FFB726) school jacket, jeans, and white sneakers. Action pose: holding a brown paper grocery bag filled with bright red pixel apples in one arm and holding up a shiny oversized golden pixel coin (#FFCB00) in the other hand, happy smile. Isolated on pure solid white (#FFFFFF) background. No floor shadow, no scenery, no text, no letters.
```

---

## 4. Interface e Mecânicas das Quests (4 sprites)
> Salvar em `assets/sprites/ui/`.

### 4.1 `chest-treasure.png` *(Quest 2 — Botão Baú / Certa)*
```text
HD 16-bit JRPG pixel art UI item icon in the style of Final Fantasy VI Pixel Remaster, crisp sharp pixel clusters with dark-navy outline (#10203E), no blur. Isometric 3/4 view, centered with generous margin. An ornate mahogany-wood and gleaming warm-gold (#FFB726) RPG treasure chest slightly propped open, emitting bright golden-yellow (#FFCB00) pixel light rays and four-point sparkles from inside. Isolated on pure solid white (#FFFFFF) background. No floor shadow, no scenery, no text, no letters.
```

### 4.2 `rubbish-bin.png` *(Quest 2 — Botão Lixeira / Erro)*
```text
HD 16-bit JRPG pixel art UI item icon, crisp sharp pixel clusters with dark-navy outline (#10203E), no blur. Isometric 3/4 view, centered with generous margin. A stylized royal-blue (#2E3192) and silver metal trash bin with a tilted lid on top and two crumpled white paper balls peeking out from the rim, clean readable RPG icon silhouette. Isolated on pure solid white (#FFFFFF) background. No floor shadow, no scenery, no text, no letters.
```

### 4.3 `snare-spell.png` *(Quest 1 — Ícone Feitiço de Laço)*
```text
HD 16-bit JRPG pixel art spell icon, crisp sharp pixel clusters with dark-navy outline (#10203E), no blur. Centered with generous margin. A glowing coiled magical lasso rope made of bright golden (#FFCB00) and electric-cyan (#38BDF8) pixel energy, surrounded by small floating diamond pixel sparks. Isolated on pure solid white (#FFFFFF) background. No floor shadow, no scenery, no text, no letters.
```

### 4.4 `help-board.png` *(Topo / Quest 3 — Quadro Help Board)*
```text
HD 16-bit JRPG pixel art UI icon, crisp sharp pixel clusters with dark-navy outline (#10203E), no blur. Front 3/4 view, centered with generous margin. A compact classroom whiteboard with a deep navy (#1B3870) and gold (#FFB726) wooden frame, a small colorful marker tray at the bottom, and abstract wavy colored chalk/marker lines on the white surface (strictly unreadable abstract lines, zero real letters or words). Isolated on pure solid white (#FFFFFF) background. No floor shadow, no scenery, no text, no letters.
```

---

## 🧩 Bônus: Prompts de *Sprite Sheet* (Várias Poses em 1 Imagem Só)
> Gere em formato **horizontal / widescreen (16:9)** no **ChatGPT** ou **Gemini**. Depois de salvar na pasta, eu recorto automaticamente cada quadro e removo o fundo branco com Python!

### Sprite Sheet 1 — Boss *Memory Eater* (5 poses em 1 linha)
```text
Wide 16:9 horizontal 2D game sprite sheet in HD 16-bit JRPG pixel art (Final Fantasy VI Pixel Remaster style), crisp sharp pixel clusters, uniform dark-navy outline (#10203E), no anti-aliasing blur. Show the EXACT SAME character in 5 evenly spaced poses arranged in a single horizontal row from left to right, with generous empty white space between each pose, NO grid lines, NO boxes, NO text or labels. Character: a mischievous round purple-indigo slime monster (#4338CA to #818CF8) with one large expressive white central eye, two short cyan-tipped antennae horns (#38BDF8), two-fang mouth, short arms and legs, ALWAYS facing LEFT:
1) Pose 1 (far left): Idle stance, holding a glowing golden memory orb (#FFB726).
2) Pose 2: Snared/trapped, tightly wrapped in glowing golden and cyan magical energy ropes, wide panicked eye.
3) Pose 3: Attacking lunge forward to the left, angry eyebrow, roaring mouth, fiery orange-red pixel aura.
4) Pose 4: Taking damage/hit, recoiling backward, eye squeezed shut in pain (">"), small yellow impact stars.
5) Pose 5 (far right): Defeated, collapsed flat on the ground, dimmed purple colors, dizzy X-shaped eye, tiny spiral stars above head.
Isolated on a completely flat, solid pure white (#FFFFFF) background. No floor shadows, no scenery, no text, no numbers.
```

### Sprite Sheet 2 — Heróis Guardiões (3 poses em 1 linha)
```text
Wide 16:9 horizontal 2D game sprite sheet in HD 16-bit JRPG pixel art (Final Fantasy VI Pixel Remaster style), crisp sharp pixel clusters, uniform dark-navy outline (#10203E), no anti-aliasing blur. Show the EXACT SAME hero duo in 3 evenly spaced poses arranged in a single horizontal row from left to right, with generous empty white space between each pose, NO grid lines, NO boxes, NO text or labels. Character duo (two chibi JRPG student heroes in staggered diagonal formation, ALWAYS facing RIGHT — back-top knight-scholar in deep navy #1B3870 and warm gold #FFB726 armor with a golden quill-sword; front-bottom black-mage scholar in pointed gold #FFCB00 hat, royal blue #2E3192 cloak, and cyan crystal staff):
1) Pose 1 (left): Battle-ready idle stance facing right.
2) Pose 2 (center): Synchronized attack lunge to the right, swinging the golden quill-sword with a yellow slash arc and shooting cyan-gold magic sparks from the staff.
3) Pose 3 (right): Hit/guard recoil stepping back to the left, raising weapons defensively with a small orange-red impact flash.
Isolated on a completely flat, solid pure white (#FFFFFF) background. No floor shadows, no scenery, no text, no numbers.
```

### Sprite Sheet 3 — 4 Ícones de Interface (Slide 15 + Quests em 1 linha)
```text
Wide 16:9 horizontal 2D game UI sprite sheet in HD 16-bit JRPG pixel art (Final Fantasy VI Pixel Remaster style), crisp sharp pixel clusters, uniform dark-navy outline (#10203E), no anti-aliasing blur. Show 4 distinct RPG UI item icons arranged in a single horizontal row from left to right, evenly spaced with generous empty white space between each icon, NO grid lines, NO boxes, NO text or labels:
1) Icon 1 (far left): An ornate mahogany-wood and gleaming warm-gold (#FFB726) RPG treasure chest slightly propped open, emitting bright golden-yellow (#FFCB00) pixel light rays and four-point sparkles from inside.
2) Icon 2: A stylized royal-blue (#2E3192) and silver metal rubbish bin with a tilted lid on top and two crumpled white paper balls peeking out from the rim.
3) Icon 3: A glowing coiled magical lasso rope made of bright golden (#FFCB00) and electric-cyan (#38BDF8) pixel energy, surrounded by small floating diamond pixel sparks.
4) Icon 4 (far right): A compact classroom whiteboard with a deep navy (#1B3870) and gold (#FFB726) frame, marker tray at the bottom, and abstract wavy colored lines on the white surface (strictly unreadable abstract lines, zero real letters or words).
Isolated on a completely flat, solid pure white (#FFFFFF) background. No floor shadows, no scenery, no text, no letters, no numbers.
```
