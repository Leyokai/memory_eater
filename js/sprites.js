// =============================================================================
// Sprites SVG Animados — The Memory Eater
// Inspirado no desenho original do quadro branco (6º Ano C / 7º Ano B)
// =============================================================================

window.MemorySprites = (function () {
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
        <path d="M92 68 L104 74 L92 80" fill="none" stroke="#0f172a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      `
      : `
        <circle cx="100" cy="74" r="19" fill="#ffffff" stroke="#0f172a" stroke-width="3"/>
        <circle cx="${isAttacking ? 104 : 100}" cy="74" r="9" fill="${isAttacking ? "#dc2626" : "#312e81"}"/>
        <circle cx="104" cy="70" r="3.5" fill="#ffffff"/>
        ${isAttacking ? '<path d="M78 52 L122 58" stroke="#0f172a" stroke-width="5" stroke-linecap="round"/>' : ""}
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

        <!-- Orbe de Memória roubada na mão esquerda -->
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
    const perSeg = maxHp / totalSegments; // 100 HP por bloco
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
    renderMemoryEater,
    renderHpSegments
  };
})();
