// =============================================================================
// Sprites HD Pixel Art — Arena Estilo Final Fantasy (Heróis Esq. vs Monstro Dir.)
// =============================================================================

window.MemorySprites = (function () {
  const HERO_SPRITES = {
    idle: "assets/sprites/hero/hero-idle.png",
    attack: "assets/sprites/hero/hero-attack.png",
    hit: "assets/sprites/hero/hero-hit.png"
  };

  const BOSS_SPRITES = {
    idle: "assets/sprites/boss/memory-eater-idle.png",
    snared: "assets/sprites/boss/memory-eater-snared.png",
    attacking: "assets/sprites/boss/memory-eater-attacking.png",
    hit: "assets/sprites/boss/memory-eater-hit.png",
    defeated: "assets/sprites/boss/memory-eater-defeated.png"
  };

  function renderHeroParty(state) {
    const currentState = HERO_SPRITES[state] ? state : "idle";
    const src = HERO_SPRITES[currentState];
    return `<img class="hero-sprite state-${currentState}" src="${src}" alt="Heróis Guardiões" />`;
  }

  function renderMemoryEater(state) {
    const currentState = BOSS_SPRITES[state] ? state : "idle";
    const src = BOSS_SPRITES[currentState];
    return `<img class="monster-sprite state-${currentState}" src="${src}" alt="The Memory Eater" />`;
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
