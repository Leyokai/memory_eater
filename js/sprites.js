// =============================================================================
// Sprites SVG Animados — Arena Estilo Final Fantasy (Heróis Esq. vs Monstro Dir.)
// =============================================================================

window.MemorySprites = (function () {
  function renderHeroParty(state) {
    const currentState = state || "idle";
    const isAttack = currentState === "attack";
    const isHit = currentState === "hit";

    const swordAngle = isAttack ? "rotate(-28 72 82)" : "rotate(0 72 82)";
    const wandGlow = isAttack
      ? `<circle cx="118" cy="56" r="10" fill="#FFCB00" opacity="0.85"/>
         <circle cx="118" cy="56" r="5" fill="#FFFFFF"/>`
      : "";

    return `
      <svg class="hero-svg state-${currentState}" viewBox="0 0 150 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Heróis Guardiões">
        <!-- Sombras no chão -->
        <ellipse cx="86" cy="118" rx="22" ry="6" fill="rgba(6, 14, 30, 0.55)"/>
        <ellipse cx="46" cy="134" rx="22" ry="6" fill="rgba(6, 14, 30, 0.55)"/>

        <!-- HERÓI 1 (Fundo / Estudante Guerreiro - Azul & Dourado FECIT) -->
        <g transform="translate(52, 34)">
          <!-- Capa -->
          <path d="M18 32 L6 66 L26 62 Z" fill="#1B3870" stroke="#FFB726" stroke-width="2"/>
          <!-- Corpo -->
          <rect x="18" y="34" width="24" height="30" rx="6" fill="#2E3192" stroke="#E5E6E8" stroke-width="2"/>
          <!-- Pernas -->
          <line x1="24" y1="64" x2="22" y2="80" stroke="#10203E" stroke-width="5" stroke-linecap="round"/>
          <line x1="36" y1="64" x2="38" y2="80" stroke="#10203E" stroke-width="5" stroke-linecap="round"/>
          <!-- Cabeça -->
          <circle cx="30" cy="20" r="13" fill="#fde68a" stroke="#10203E" stroke-width="2.5"/>
          <!-- Elmo / Faixa Dourada -->
          <path d="M17 18 Q30 4 43 18 Z" fill="#FFB726" stroke="#10203E" stroke-width="2"/>
          <!-- Olho olhando para a direita -->
          <circle cx="36" cy="21" r="2.2" fill="#10203E"/>
          <!-- Espada / Caneta Mágica apontada para o monstro -->
          <g transform="${swordAngle}">
            <line x1="40" y1="46" x2="62" y2="28" stroke="#E5E6E8" stroke-width="4.5" stroke-linecap="round"/>
            <line x1="38" y1="42" x2="45" y2="50" stroke="#FFB726" stroke-width="3.5" stroke-linecap="round"/>
          </g>
        </g>

        <!-- HERÓI 2 (Frente / Mago do Conhecimento - Chapéu & Cajado) -->
        <g transform="translate(12, 54)">
          <!-- Túnica -->
          <path d="M16 34 L42 34 L46 68 L12 68 Z" fill="#2C569E" stroke="#FFCB00" stroke-width="2"/>
          <!-- Cabeça -->
          <circle cx="29" cy="22" r="12" fill="#10203E"/>
          <!-- Olhos brilhantes estilo Black Mage -->
          <circle cx="32" cy="22" r="2.3" fill="#FFCB00"/>
          <circle cx="38" cy="22" r="2.3" fill="#FFCB00"/>
          <!-- Chapéu Pontudo -->
          <path d="M10 18 L48 18 L29 -4 Z" fill="#FFB726" stroke="#10203E" stroke-width="2"/>
          <!-- Cajado -->
          <line x1="46" y1="22" x2="46" y2="70" stroke="#fde68a" stroke-width="3.5" stroke-linecap="round"/>
          <circle cx="46" cy="18" r="5" fill="#38bdf8" stroke="#FFFFFF" stroke-width="1.5"/>
        </g>

        ${wandGlow}
        ${isHit ? '<circle cx="62" cy="84" r="24" fill="rgba(239, 68, 68, 0.28)"/>' : ""}
      </svg>
    `;
  }

  function renderMemoryEater(state) {
    const currentState = state || "idle";
    const isHit = currentState === "hit";
    const isSnared = currentState === "snared";
    const isAttacking = currentState === "attacking";
    const isDefeated = currentState === "defeated";

    const eyeMarkup = isDefeated
      ? `
        <line x1="88" y1="62" x2="112" y2="86" stroke="#0f172a" stroke-width="5" stroke-linecap="round"/>
        <line x1="112" y1="62" x2="88" y2="86" stroke="#0f172a" stroke-width="5" stroke-linecap="round"/>
      `
      : isHit
      ? `
        <circle cx="100" cy="74" r="18" fill="#ffffff" stroke="#0f172a" stroke-width="3"/>
        <path d="M108 68 L96 74 L108 80" fill="none" stroke="#0f172a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      `
      : `
        <circle cx="100" cy="74" r="19" fill="#ffffff" stroke="#0f172a" stroke-width="3"/>
        <!-- Pupila olhando para a esquerda (para os heróis) -->
        <circle cx="${isAttacking ? 93 : 96}" cy="74" r="9" fill="${isAttacking ? "#dc2626" : "#312e81"}"/>
        <circle cx="94" cy="70" r="3.5" fill="#ffffff"/>
        ${isAttacking ? '<path d="M78 58 L122 52" stroke="#0f172a" stroke-width="5" stroke-linecap="round"/>' : ""}
      `;

    const snareOverlay = isSnared
      ? `
        <g stroke="#38bdf8" stroke-width="4" fill="none" stroke-linecap="round" opacity="0.95">
          <ellipse cx="100" cy="96" rx="48" ry="14" stroke-dasharray="10 6"/>
          <ellipse cx="100" cy="114" rx="44" ry="12" stroke-dasharray="8 6"/>
          <path d="M56 88 Q100 124 144 88"/>
        </g>
      `
      : "";

    const bodyFill = isAttacking ? "url(#monsterAngryGrad)" : "url(#monsterGrad)";

    return `
      <svg class="monster-svg state-${currentState}" viewBox="0 0 200 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The Memory Eater">
        <defs>
          <radialGradient id="monsterGrad" cx="38%" cy="32%" r="70%">
            <stop offset="0%" stop-color="#818cf8"/>
            <stop offset="60%" stop-color="#6366f1"/>
            <stop offset="100%" stop-color="#4338ca"/>
          </radialGradient>
          <radialGradient id="monsterAngryGrad" cx="38%" cy="32%" r="70%">
            <stop offset="0%" stop-color="#f87171"/>
            <stop offset="60%" stop-color="#dc2626"/>
            <stop offset="100%" stop-color="#7f1d1d"/>
          </radialGradient>
        </defs>

        <!-- Sombra no chão -->
        <ellipse cx="100" cy="168" rx="46" ry="10" fill="rgba(2, 6, 23, 0.55)"/>

        <!-- Antenas / Chifrinhos -->
        <path d="M78 46 Q68 24 58 26" stroke="#c084fc" stroke-width="6" fill="none" stroke-linecap="round"/>
        <circle cx="56" cy="26" r="6" fill="#38bdf8"/>
        <path d="M122 46 Q132 24 142 26" stroke="#c084fc" stroke-width="6" fill="none" stroke-linecap="round"/>
        <circle cx="144" cy="26" r="6" fill="#38bdf8"/>

        <!-- Pernas -->
        <path d="M80 138 L74 162" stroke="#4338ca" stroke-width="9" stroke-linecap="round"/>
        <path d="M120 138 L126 162" stroke="#4338ca" stroke-width="9" stroke-linecap="round"/>

        <!-- Braços -->
        <path d="M56 98 Q36 92 32 76" stroke="#4f46e5" stroke-width="9" fill="none" stroke-linecap="round"/>
        <path d="M144 98 Q164 96 168 112" stroke="#4f46e5" stroke-width="9" fill="none" stroke-linecap="round"/>

        <!-- Orbe de Memória roubada -->
        <circle cx="30" cy="68" r="11" fill="rgba(56, 189, 248, 0.28)" stroke="#38bdf8" stroke-width="2"/>
        <text x="30" y="72" text-anchor="middle" font-size="10" font-weight="bold" fill="#e0f2fe">ABC</text>

        <!-- Corpo Redondo -->
        <ellipse cx="100" cy="96" rx="48" ry="48" fill="${bodyFill}" stroke="#1e1b4b" stroke-width="3.5"/>

        <!-- Olho Único Central -->
        ${eyeMarkup}

        <!-- Boca Dentuça -->
        <path d="M72 110 Q100 132 128 110 Z" fill="#0f172a" stroke="#1e1b4b" stroke-width="2"/>
        <polygon points="82,112 88,120 94,112" fill="#f8fafc"/>
        <polygon points="106,112 112,120 118,112" fill="#f8fafc"/>

        <!-- Laço Mágico (Quest 1: Snare Spell) -->
        ${snareOverlay}
      </svg>
    `;
  }

  function renderHpSegments(container, currentHp, maxHp) {
    const totalSegments = 10;
    const perSeg = maxHp / totalSegments;
    let html = "";
    for (let i = 0; i < totalSegments; i++) {
      const segMin = i * perSeg;
      const segFull = (i + 1) * perSeg;
      let cls = "hp-seg";
      if (currentHp <= segMin) {
        cls += " empty";
      } else if (currentHp < segFull) {
        cls += " half";
      }
      html += `<div class="${cls}"></div>`;
    }
    container.innerHTML = html;
  }

  return {
    renderHeroParty,
    renderMemoryEater,
    renderHpSegments
  };
})();
