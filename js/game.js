// =============================================================================
// Motor Principal — The Memory Eater: Present Simple Quest
// =============================================================================

(function () {
  const MAX_HP = 1000;

  const TRAINING_DONE_KEY = "memory_eater_training_done_v1";

  const state = {
    hp: MAX_HP,
    xp: 0,
    combo: 0,
    snared: false,
    questionsPlayed: 0,
    questIndex: 1, // 1, 2, 3, 4 (extras)
    stepIndex: 0,
    tutStep: 0,
    trainingDeck: [],
    trainingStep: 0,
    trainingSpeakText: "",
    totalAttempts: 0,
    correctActions: 0,
    deck: null,
    builderSelected: [],
    feedbackSpeakText: ""
  };

  // Referências de DOM
  const screens = {
    start: document.getElementById("screen-start"),
    tutorial: document.getElementById("screen-tutorial"),
    training: document.getElementById("screen-training"),
    bossIntro: document.getElementById("screen-boss-intro"),
    game: document.getElementById("screen-game"),
    result: document.getElementById("screen-result")
  };

  const els = {
    startMonsterSlot: document.getElementById("start-monster-slot"),
    heroPartySlot: document.getElementById("hero-party-slot"),
    attackBeam: document.getElementById("attack-beam"),
    battleMonsterSlot: document.getElementById("battle-monster-slot"),
    resultMonsterSlot: document.getElementById("result-monster-slot"),
    hpSegments: document.getElementById("hp-segments"),
    hpText: document.getElementById("hud-hp-text"),
    questLabel: document.getElementById("hud-quest-label"),
    comboBadge: document.getElementById("hud-combo"),
    scoreBadge: document.getElementById("hud-score"),
    stepTitle: document.getElementById("hud-step-title"),
    diffBadge: document.getElementById("hud-diff-badge"),
    stepCounter: document.getElementById("hud-step-counter"),
    monsterSpeech: document.getElementById("monster-speech"),
    damageFloat: document.getElementById("damage-float"),
    questContent: document.getElementById("quest-content"),
    feedbackBox: document.getElementById("feedback-box"),
    feedbackIcon: document.getElementById("feedback-icon"),
    feedbackTitle: document.getElementById("feedback-title"),
    feedbackText: document.getElementById("feedback-text"),
    btnFeedbackSpeak: document.getElementById("btn-feedback-speak"),
    btnNext: document.getElementById("btn-next"),
    btnTutorial: document.getElementById("btn-tutorial"),
    btnTrainingStart: document.getElementById("btn-training-start"),
    btnStart: document.getElementById("btn-start"),
    trainingHeroSlot: document.getElementById("training-hero-slot"),
    trainReadiness: document.getElementById("train-readiness"),
    trainStepTitle: document.getElementById("train-step-title"),
    trainDiffBadge: document.getElementById("train-diff-badge"),
    trainingContent: document.getElementById("training-content"),
    trainingFeedback: document.getElementById("training-feedback"),
    trainFeedbackIcon: document.getElementById("train-feedback-icon"),
    trainFeedbackTitle: document.getElementById("train-feedback-title"),
    trainFeedbackText: document.getElementById("train-feedback-text"),
    btnTrainFeedbackSpeak: document.getElementById("btn-train-feedback-speak"),
    btnTrainNext: document.getElementById("btn-train-next"),
    btnReplay: document.getElementById("btn-replay"),
    btnReplayTut: document.getElementById("btn-replay-tut"),
    btnResultHome: document.getElementById("btn-result-home"),
    btnBossIntroGo: document.getElementById("btn-boss-intro-go"),
    btnHomeTop: document.getElementById("btn-home-top"),
    brandHome: document.getElementById("brand-home"),
    btnSound: document.getElementById("btn-sound"),
    btnHelpBoard: document.getElementById("btn-help-board"),
    btnCloseHelp: document.getElementById("btn-close-help"),
    helpBackdrop: document.getElementById("help-backdrop"),
    helpModal: document.getElementById("help-modal"),
    tutBadge: document.getElementById("tut-badge"),
    tutContent: document.getElementById("tutorial-content"),
    btnTutPrev: document.getElementById("btn-tut-prev"),
    btnTutNext: document.getElementById("btn-tut-next"),
    btnSkipTut: document.getElementById("btn-skip-tut"),
    resultBadge: document.getElementById("result-badge"),
    resultTitle: document.getElementById("result-title"),
    resultMessage: document.getElementById("result-message"),
    statDamage: document.getElementById("stat-damage"),
    statHpLeft: document.getElementById("stat-hp-left"),
    statAccuracy: document.getElementById("stat-accuracy"),
    statRounds: document.getElementById("stat-rounds")
  };

  function showScreen(name) {
    Object.keys(screens).forEach((key) => {
      screens[key].classList.toggle("active", key === name);
    });
    if (els.btnHomeTop) {
      els.btnHomeTop.classList.toggle("hidden", name === "start");
    }
    const installTop = document.getElementById("btn-install-top");
    if (installTop && !isStandalone) {
      installTop.classList.toggle("hidden", name !== "start");
    }
    updateHud();
  }

  function goHome() {
    showScreen("start");
  }

  // ---------------------------------------------------------------------------
  // TUTORIAL INTERATIVO (Slides 3 a 9 do PPTX + Espaços para Sprites)
  // ---------------------------------------------------------------------------
  function spriteCard(spriteName, baseVerb, thirdVerb, speakPhrase, customLabelHtml) {
    const isPair = Array.isArray(spriteName);
    const imgsHtml = (isPair ? spriteName : [spriteName])
      .map((name) => `<img class="verb-sprite" src="assets/sprites/verbs/${name}" alt="${baseVerb} - ${thirdVerb}" />`)
      .join("");
    const labelHtml = customLabelHtml || `${baseVerb} → <span>${thirdVerb}</span>`;
    return `
      <div class="sprite-card">
        <div class="verb-sprite-wrap${isPair ? " verb-sprite-pair" : ""}">
          ${imgsHtml}
        </div>
        <div class="sprite-verb-label">${labelHtml}</div>
        ${speakPhrase ? `<button class="speak-btn" type="button" data-say="${speakPhrase}" style="min-height:36px; min-width:36px; font-size:0.95rem;">🔊</button>` : ""}
      </div>
    `;
  }

  const tutStep1Checks = [
    {
      q: "⚡ Descoberta: qual forma é exclusiva de He / She / It?",
      opts: [
        { label: "are", ans: "wrong", msg: "❌ 'are' é usado com You, We e They." },
        { label: "is", ans: "correct", msg: "✅ Isso! 'He / She / It' usa 'is'!" }
      ]
    },
    {
      q: "⚡ Descoberta: qual forma do 'To Be' combina apenas com 'I'?",
      opts: [
        { label: "am", ans: "correct", msg: "✅ Perfeito! 'I' sempre usa 'am'!" },
        { label: "is", ans: "wrong", msg: "❌ 'is' é só para He / She / It." }
      ]
    },
    {
      q: "⚡ Descoberta: qual forma usamos com 'We' e 'They'?",
      opts: [
        { label: "is", ans: "wrong", msg: "❌ 'is' é singular (He / She / It)." },
        { label: "are", ans: "correct", msg: "✅ Muito bem! 'We / They' usam 'are'!" }
      ]
    }
  ];

  const tutStep3Checks = [
    {
      q: '⚡ Teste rápido: qual completa "He ___ loudly"?',
      opts: [
        { label: "sing", ans: "wrong", msg: "❌ Quase! Com He/She/It o verbo precisa de -s." },
        { label: "sings", ans: "correct", msg: "✅ Isso! Com He, o verbo ganha -s: sings!" }
      ]
    },
    {
      q: '⚡ Teste rápido: qual completa "They ___ loudly"?',
      opts: [
        { label: "sing", ans: "correct", msg: "✅ Isso! Com They, o verbo fica normal: sing!" },
        { label: "sings", ans: "wrong", msg: "❌ 'sings' é só para He / She / It." }
      ]
    },
    {
      q: '⚡ Teste rápido: qual completa "She ___ every day"?',
      opts: [
        { label: "sings", ans: "correct", msg: "✅ Perfeito! Com She, o verbo ganha -s: sings!" },
        { label: "sing", ans: "wrong", msg: "❌ Com He / She / It precisamos do -s!" }
      ]
    }
  ];

  function pickRandomCheck(list) {
    return list[Math.floor(Math.random() * list.length)];
  }

  const tutorialSteps = [
    {
      badge: "📘 TUTORIAL • 1 DE 7 (SLIDE 3)",
      render: () => {
        const chk = pickRandomCheck(tutStep1Checks);
        return `
        <h2>1. O Verbo Irregular 'To Be'</h2>
        <p style="font-size:0.88rem; color:#94a3b8;">Observe como o verbo muda dependendo do pronome:</p>
        <div class="pronoun-table">
          <div class="pronoun-row"><span>I</span><strong>am</strong></div>
          <div class="pronoun-row"><span>You</span><strong>are</strong></div>
          <div class="pronoun-row accent"><span>He / She / It</span><strong>is</strong></div>
          <div class="pronoun-row"><span>We / They</span><strong>are</strong></div>
        </div>
        <div class="tut-mini-check">
          <strong>${chk.q}</strong>
          <div class="tut-mini-options">
            ${chk.opts.map((o) => `<button class="option-btn" type="button" data-tut-ans="${o.ans}" data-tut-msg="${o.msg}">${o.label}</button>`).join("")}
          </div>
          <span id="tut-mini-feedback" style="font-size:0.84rem; color:#94a3b8;">Toque na resposta certa!</span>
        </div>
      `;
      }
    },
    {
      badge: "📘 TUTORIAL • 2 DE 7 (SLIDE 4)",
      render: () => `
        <h2>2. O Verbo 'To Run' (Correr)</h2>
        <div class="pronoun-table">
          <div class="pronoun-row"><span>I / You</span><strong>run</strong></div>
          <div class="pronoun-row"><span>We / They</span><strong>run</strong></div>
          <div class="pronoun-row accent" style="grid-column: 1 / -1;"><span>He / She / It</span><strong>runs (+s)</strong></div>
        </div>
        <div class="sprite-grid" style="grid-template-columns: 1fr;">
          ${spriteCard("verb-run.png", "run", "runs", "He runs fast.")}
        </div>
        <div class="tut-box">
          <span class="tut-box-title">💡 Percebeu o padrão?</span>
          <p>Apenas <strong>He / She / It</strong> (3ª pessoa do singular) ganha o <strong>-s</strong>!</p>
        </div>
      `
    },
    {
      badge: "📘 TUTORIAL • 3 DE 7 (SLIDE 5)",
      render: () => {
        const chk = pickRandomCheck(tutStep3Checks);
        return `
        <h2>3. O Verbo 'To Sing' (Cantar)</h2>
        <div class="pronoun-table">
          <div class="pronoun-row"><span>I / You</span><strong>sing</strong></div>
          <div class="pronoun-row"><span>We / They</span><strong>sing</strong></div>
          <div class="pronoun-row accent" style="grid-column: 1 / -1;"><span>He / She / It</span><strong>sings (+s)</strong></div>
        </div>
        <div class="sprite-grid" style="grid-template-columns: 1fr;">
          ${spriteCard("verb-mage-sing.png", "sing", "sings", "She sings loudly.")}
        </div>
        <div class="tut-mini-check">
          <strong>${chk.q}</strong>
          <div class="tut-mini-options">
            ${chk.opts.map((o) => `<button class="option-btn" type="button" data-tut-ans="${o.ans}" data-tut-msg="${o.msg}">${o.label}</button>`).join("")}
          </div>
          <span id="tut-mini-feedback" style="font-size:0.84rem; color:#94a3b8;">Toque na resposta certa!</span>
        </div>
      `;
      }
    },
    {
      badge: "📘 TUTORIAL • 4 DE 7 (SLIDE 6)",
      render: () => `
        <h2>4. A Regra Geral: O Sujeito Manda!</h2>
        <div class="tut-compare-grid">
          <div class="tut-compare-col">
            <strong>I / You / We / They</strong>
            <p style="margin-top:4px; color:#cbd5e1;">Verbo normal</p>
          </div>
          <div class="tut-compare-col highlight">
            <strong>He / She / It</strong>
            <p style="margin-top:4px; color:#e9d5ff;">Ganha <strong>-s</strong></p>
          </div>
        </div>
        <div class="sprite-grid">
          ${spriteCard("verb-mage-sing.png", "sing", "sings", "She sings.", "She: <span>sings</span>")}
          ${spriteCard("verb-run.png", "run", "runs", "He runs.", "He: <span>runs</span>")}
          ${spriteCard("verb-buzz.png", "buzz", "buzzes", "It buzzes.", "It: <span>buzzes</span>")}
          ${spriteCard(["verb-sing.png", "verb-mage-sing.png"], "sing", "sing", "They sing.", "They: <span>sing</span> (sem -s!)")}
        </div>
      `
    },
    {
      badge: "📘 TUTORIAL • 5 DE 7 (SLIDE 7)",
      render: () => `
        <h2>5. Terminações Especiais → +es</h2>
        <div class="tut-box">
          <span class="tut-box-title">✨ Termina em <code>-o, -ch, -sh, -ss, -s, -x, -z</code></span>
          <p>Com <strong>He / She / It</strong>, adicionamos <strong>-es</strong> no final:</p>
        </div>
        <div class="sprite-grid">
          ${spriteCard("verb-mage-fix.png", "fix", "fixes", "She fixes.")}
          ${spriteCard("verb-go.png", "go", "goes", "He goes.")}
          ${spriteCard("verb-mage-wish.png", "wish", "wishes", "She wishes.")}
          ${spriteCard("verb-buzz.png", "buzz", "buzzes", "It buzzes.")}
        </div>
      `
    },
    {
      badge: "📘 TUTORIAL • 6 DE 7 (SLIDE 8)",
      render: () => `
        <h2>6. Consoante + y → -ies</h2>
        <div class="tut-box">
          <span class="tut-box-title">✨ Antes do <code>y</code> tem consoante?</span>
          <p>Com <strong>He / She / It</strong>, tiramos o <code>-y</code> e colocamos <strong>-ies</strong>:</p>
        </div>
        <div class="sprite-grid three-col">
          ${spriteCard("verb-carry.png", "carry", "carries", "He carries.")}
          ${spriteCard("verb-mage-cry.png", "cry", "cries", "She cries.")}
          ${spriteCard("verb-tidy.png", "tidy", "tidies", "He tidies.")}
        </div>
      `
    },
    {
      badge: "📘 TUTORIAL • 7 DE 7 (SLIDE 9)",
      render: () => `
        <h2>7. Vogal + y → +s (+ Dica Final)</h2>
        <div class="tut-box">
          <span class="tut-box-title">✨ Antes do <code>y</code> tem vogal (a, e, i, o, u)?</span>
          <p>Apenas adicionamos <strong>-s</strong> normalmente:</p>
        </div>
        <div class="sprite-grid three-col">
          ${spriteCard("verb-mage-say.png", "say", "says", "She says hi.")}
          ${spriteCard("verb-play.png", "play", "plays", "He plays.")}
          ${spriteCard("verb-mage-buy.png", "buy", "buys", "She buys.")}
        </div>
        <div class="tut-box">
          <span class="tut-box-title">🛡️ Lembrete para a Batalha:</span>
          <p>• Negativa: <code>don't</code> / <code>doesn't</code> + verbo normal.<br>• Pergunta: <code>Do</code> / <code>Does</code> + verbo normal.</p>
        </div>
      `
    }
  ];

  function startTutorial() {
    state.tutStep = 0;
    showScreen("tutorial");
    renderTutorialStep();
  }

  function renderTutorialStep() {
    const step = tutorialSteps[state.tutStep];
    els.tutBadge.textContent = step.badge;
    els.tutContent.innerHTML = step.render();

    els.btnTutPrev.style.visibility = state.tutStep === 0 ? "hidden" : "visible";
    els.btnTutNext.textContent =
      state.tutStep === tutorialSteps.length - 1
        ? "🛡️ Treinar antes do Boss!"
        : "Próximo ➜";

    els.tutContent.querySelectorAll("[data-say]").forEach((btn) => {
      btn.addEventListener("click", () => MemoryAudio.speakEnglish(btn.dataset.say));
    });

    const miniFeedback = document.getElementById("tut-mini-feedback");
    els.tutContent.querySelectorAll("[data-tut-ans]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const msg = btn.dataset.tutMsg;
        if (btn.dataset.tutAns === "correct") {
          btn.classList.add("correct");
          MemoryAudio.playHit();
          if (miniFeedback) {
            miniFeedback.textContent = msg || "✅ Correto!";
            miniFeedback.style.color = "#86efac";
          }
        } else {
          btn.classList.add("wrong");
          MemoryAudio.playError();
          if (miniFeedback) {
            miniFeedback.textContent = msg || "❌ Tente a outra opção!";
            miniFeedback.style.color = "#fca5a5";
          }
        }
      });
    });
  }

  // ---------------------------------------------------------------------------
  // ARENA DE BATALHA
  // ---------------------------------------------------------------------------
  function setHeroState(heroState) {
    if (els.heroPartySlot) {
      els.heroPartySlot.innerHTML = MemorySprites.renderHeroParty(heroState);
    }
  }

  function fireAttackBeam() {
    if (!els.attackBeam) return;
    els.attackBeam.classList.remove("fire");
    void els.attackBeam.offsetWidth;
    els.attackBeam.classList.add("fire");
  }

  function setMonsterState(monsterState, speechText) {
    els.battleMonsterSlot.innerHTML = MemorySprites.renderMemoryEater(monsterState);
    if (speechText) {
      els.monsterSpeech.textContent = speechText;
    }
  }

  function vibrateDevice(pattern) {
    if (navigator && typeof navigator.vibrate === "function") {
      try {
        navigator.vibrate(pattern);
      } catch (_) {}
    }
  }

  function updateHud() {
    els.hpText.textContent = `${state.hp} / ${MAX_HP} HP`;
    els.hpSegments.setAttribute("aria-valuenow", String(state.hp));
    MemorySprites.renderHpSegments(els.hpSegments, state.hp, MAX_HP);
    els.scoreBadge.textContent = `⚡ ${state.xp} XP`;

    if (state.combo >= 2) {
      els.comboBadge.textContent = `🔥 ${state.combo}x`;
      els.comboBadge.classList.remove("hidden");
    } else {
      els.comboBadge.classList.add("hidden");
    }

    const isQuest3 = state.questIndex === 3 && screens.game.classList.contains("active");
    els.btnHelpBoard.classList.toggle("locked", isQuest3);
    els.btnHelpBoard.title = isQuest3
      ? "Help Board bloqueado na Quest 3! Use sua memória!"
      : "Abrir Help Board";
  }

  function applyDamage(amount) {
    if (amount <= 0) return;
    state.hp = Math.max(0, state.hp - amount);
    state.xp += amount;
    state.combo += 1;
    updateHud();
    vibrateDevice(35);

    els.damageFloat.textContent = `-${amount} HP!`;
    els.damageFloat.classList.remove("show");
    void els.damageFloat.offsetWidth;
    els.damageFloat.classList.add("show");

    setHeroState("attack");
    fireAttackBeam();
    setMonsterState("hit", amount >= 100 ? '"Ouch! My memories!"' : '"Arrgh!"');
    MemoryAudio.playHit();
  }

  function registerMiss() {
    state.combo = 0;
    updateHud();
    vibrateDevice([40, 35, 40]);
    setHeroState("hit");
    MemoryAudio.playError();
  }

  function showFeedback(kind, title, text, speakText) {
    els.feedbackBox.className = `feedback-box ${kind}`;
    els.feedbackIcon.textContent =
      kind === "is-correct" ? "✅" : kind === "is-partial" ? "🛡️" : "💥";
    els.feedbackTitle.textContent = title;
    els.feedbackText.textContent = text;
    state.feedbackSpeakText = speakText || "";
    els.btnFeedbackSpeak.classList.toggle("hidden", !state.feedbackSpeakText);
    els.feedbackBox.classList.remove("hidden");
    const panel = els.questContent && els.questContent.closest(".quest-panel");
    if (panel) panel.classList.add("is-answered");
  }

  function hideFeedback() {
    els.feedbackBox.classList.add("hidden");
    const panel = els.questContent && els.questContent.closest(".quest-panel");
    if (panel) panel.classList.remove("is-answered");
  }

  function updateDiffBadge(badgeEl, item) {
    if (!badgeEl || !item) return;
    const info = MemoryQuestions.getDifficultyInfo(item.difficulty || 2);
    badgeEl.textContent = `${info.stars} Nível ${info.level} • ${info.label}`;
  }

  // ---------------------------------------------------------------------------
  // FASE PREPARATÓRIA: CAMPO DE TREINAMENTO (Pré-Boss)
  // ---------------------------------------------------------------------------
  function startTraining() {
    state.trainingDeck = MemoryQuestions.buildTrainingDeck();
    state.trainingStep = 0;
    showScreen("training");
    renderTrainingStep();
  }

  function showTrainingFeedback(kind, title, text, speakText) {
    els.trainingFeedback.className = `feedback-box ${kind}`;
    els.trainFeedbackIcon.textContent =
      kind === "is-correct" ? "✅" : kind === "is-partial" ? "🛡️" : "💡";
    els.trainFeedbackTitle.textContent = title;
    els.trainFeedbackText.textContent = text;
    state.trainingSpeakText = speakText || "";
    els.btnTrainFeedbackSpeak.classList.toggle("hidden", !state.trainingSpeakText);
    els.trainingFeedback.classList.remove("hidden");
    const panel = els.trainingContent && els.trainingContent.closest(".quest-panel");
    if (panel) panel.classList.add("is-answered");
  }

  function renderTrainingStep() {
    els.trainingFeedback.classList.add("hidden");
    els.btnTrainNext.classList.remove("hidden");
    const panel = els.trainingContent && els.trainingContent.closest(".quest-panel");
    if (panel) panel.classList.remove("is-answered");

    const list = state.trainingDeck;
    const item = list[state.trainingStep];
    els.trainReadiness.textContent = `Prontidão: ${state.trainingStep} / ${list.length}`;
    els.trainStepTitle.textContent = `🛡️ Desafio ${state.trainingStep + 1} de ${list.length}`;
    updateDiffBadge(els.trainDiffBadge, item);

    if (els.trainingHeroSlot) {
      els.trainingHeroSlot.innerHTML = MemorySprites.renderHeroParty("idle");
    }

    const isLast = state.trainingStep + 1 >= list.length;
    els.btnTrainNext.textContent = isLast
      ? "⚔️ Treino Concluído! Enfrentar o Memory Eater!"
      : "Próximo Desafio ➜";

    const ctx = {
      container: els.trainingContent,
      isTraining: true,
      onHit: (title, text, speakText) => {
        if (els.trainingHeroSlot) {
          els.trainingHeroSlot.innerHTML = MemorySprites.renderHeroParty("attack");
        }
        MemoryAudio.playHit();
        vibrateDevice(30);
        els.trainReadiness.textContent = `Prontidão: ${state.trainingStep + 1} / ${list.length}`;
        showTrainingFeedback("is-correct", title, text, speakText);
      },
      onPartial: (title, text, speakText) => {
        MemoryAudio.playError();
        showTrainingFeedback("is-partial", title, text, speakText);
      },
      onGlanceHit: (title, text, speakText) => {
        if (els.trainingHeroSlot) {
          els.trainingHeroSlot.innerHTML = MemorySprites.renderHeroParty("attack");
        }
        MemoryAudio.playHit();
        vibrateDevice(20);
        els.trainReadiness.textContent = `Prontidão: ${state.trainingStep + 1} / ${list.length}`;
        showTrainingFeedback("is-partial", title, text, speakText);
      },
      onMiss: (title, text, speakText) => {
        if (els.trainingHeroSlot) {
          els.trainingHeroSlot.innerHTML = MemorySprites.renderHeroParty("hit");
        }
        MemoryAudio.playError();
        els.trainReadiness.textContent = `Prontidão: ${state.trainingStep + 1} / ${list.length}`;
        showTrainingFeedback("is-wrong", "Sem problemas! Veja a dica:", text, speakText);
      },
      onToggleNext: (visible) => {
        els.btnTrainNext.classList.toggle("hidden", !visible);
      }
    };

    if (item.type === "q1") {
      renderQuest1(item, ctx);
    } else if (item.type === "q2") {
      renderQuest2(item, ctx);
    } else {
      renderQuest3(item, ctx);
    }
  }

  function advanceTraining() {
    if (state.trainingStep + 1 < state.trainingDeck.length) {
      state.trainingStep += 1;
      renderTrainingStep();
    } else {
      try {
        localStorage.setItem(TRAINING_DONE_KEY, "true");
      } catch (_) {}
      showScreen("bossIntro");
    }
  }

  function getBossCtx() {
    return {
      container: els.questContent,
      isTraining: false,
      onHit: (title, text, speakText, dmg) => {
        applyDamage(dmg || 100);
        if (state.questIndex === 1) {
          state.snared = true;
          setMonsterState("snared", '"Hey! I am snared!"');
        }
        showFeedback("is-correct", title, text, speakText);
      },
      onHalfHit: (dmg) => {
        applyDamage(dmg || 50);
      },
      onGlanceHit: (title, text, speakText, dmg) => {
        applyDamage(dmg || 50);
        showFeedback("is-partial", title, text, speakText);
      },
      onPartial: (title, text, speakText) => {
        registerMiss();
        showFeedback("is-partial", title, text, speakText);
      },
      onMiss: (title, text, speakText, monsterLine) => {
        registerMiss();
        setMonsterState("attacking", monsterLine || '"Haha! Missed!"');
        showFeedback("is-wrong", title, text, speakText);
      },
      onToggleNext: (visible) => {
        els.btnNext.classList.toggle("hidden", !visible);
      }
    };
  }

  function startNewGame() {
    state.hp = MAX_HP;
    state.xp = 0;
    state.combo = 0;
    state.snared = false;
    state.questionsPlayed = 0;
    state.questIndex = 1;
    state.stepIndex = 0;
    state.totalAttempts = 0;
    state.correctActions = 0;
    state.deck = MemoryQuestions.buildSessionDeck();
    state.builderSelected = [];

    showScreen("game");
    updateHud();
    renderCurrentStep();
  }

  function renderCurrentStep() {
    hideFeedback();
    updateHud();
    setHeroState("idle");
    state.questionsPlayed += 1;
    const bossCtx = getBossCtx();

    if (state.questIndex === 1) {
      const list = state.deck.q1;
      const item = list[state.stepIndex];
      els.questLabel.textContent = "QUEST 1 / 3";
      els.stepTitle.textContent = "🎰 The Snare Spell";
      els.stepCounter.textContent = `${state.stepIndex + 1} de ${list.length}`;
      updateDiffBadge(els.diffBadge, item);
      if (state.snared) {
        setMonsterState("snared", '"Hey! Let me go!"');
      } else {
        setMonsterState("idle", '"Catch me if you can!"');
      }
      renderQuest1(item, bossCtx);
    } else if (state.questIndex === 2) {
      const list = state.deck.q2;
      const item = list[state.stepIndex];
      els.questLabel.textContent = "QUEST 2 / 3";
      els.stepTitle.textContent = "🧰 Baú vs. Lixeira";
      els.stepCounter.textContent = `${state.stepIndex + 1} de ${list.length}`;
      updateDiffBadge(els.diffBadge, item);
      setMonsterState("attacking", '"Catch my sentence!"');
      renderQuest2(item, bossCtx);
    } else if (state.questIndex === 3) {
      const list = state.deck.q3;
      const item = list[state.stepIndex];
      els.questLabel.textContent = "QUEST 3 / 3";
      els.stepTitle.textContent = "🧠 Help Board Strike";
      els.stepCounter.textContent = `${state.stepIndex + 1} de ${list.length}`;
      updateDiffBadge(els.diffBadge, item);
      setMonsterState("idle", '"You forgot the Help Board!"');
      renderQuest3(item, bossCtx);
    } else if (state.questIndex === 4) {
      const list = state.deck.extras;
      const item = list[state.stepIndex];
      els.questLabel.textContent = "⚡ GOLPE EXTRA";
      els.stepTitle.textContent = "🔥 Última Chance!";
      els.stepCounter.textContent = `Extra ${state.stepIndex + 1} de ${list.length}`;
      updateDiffBadge(els.diffBadge, item);
      setMonsterState("attacking", `"${state.hp} HP left! Try to stop me!"`);

      if (item.type === "q1") {
        renderQuest1(item, bossCtx);
      } else if (item.type === "q2") {
        renderQuest2(item, bossCtx);
      } else {
        renderQuest3(item, bossCtx);
      }

      if (state.stepIndex === 0) {
        const banner = document.createElement("div");
        banner.className = "extra-banner";
        banner.innerHTML = `<strong>⚠️ O Memory Eater resistiu com ${state.hp} HP!</strong>Você ganhou até ${list.length} Golpes Extras para derrotá-lo antes que escape.`;
        els.questContent.prepend(banner);
      }
    }
  }

  // ---------------------------------------------------------------------------
  // QUEST 1: The Snare Spell + Spin the Spinners! (Slide 11)
  // ---------------------------------------------------------------------------
  function renderQuest1(item, ctx) {
    const c = ctx.container;
    c.innerHTML = `
      <div class="spinner-bar" aria-label="Roleta Pronome e Tema">
        <div class="spinner-slot spinning" data-spin="pronoun">
          <small>Pronome</small>
          <strong>...</strong>
        </div>
        <span class="spinner-plus">+</span>
        <div class="spinner-slot spinning" data-spin="topic">
          <small>Tema</small>
          <strong>...</strong>
        </div>
      </div>
      <p class="prompt-title">${item.prompt}</p>
      <div class="sentence-box">
        <span class="sentence-text">${item.sentence}</span>
        <button class="speak-btn" type="button" data-action="speak" aria-label="Ouvir frase em inglês">🔊</button>
      </div>
      <div class="options-grid">
        ${item.options
          .map(
            (opt, idx) =>
              `<button class="option-btn" type="button" data-idx="${idx}">${opt.text}</button>`
          )
          .join("")}
      </div>
    `;

    const spinPronoun = c.querySelector('[data-spin="pronoun"]');
    const spinTopic = c.querySelector('[data-spin="topic"]');
    setTimeout(() => {
      if (!spinPronoun || !spinTopic) return;
      spinPronoun.classList.remove("spinning");
      spinTopic.classList.remove("spinning");
      spinPronoun.querySelector("strong").textContent = item.spinnerPronoun;
      spinTopic.querySelector("strong").textContent = item.spinnerTopic;
    }, 380);

    c.querySelector('[data-action="speak"]').addEventListener("click", () => {
      MemoryAudio.speakEnglish(item.speak);
    });

    const buttons = c.querySelectorAll(".option-btn");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.idx);
        const chosen = item.options[idx];
        buttons.forEach((b, bIdx) => {
          b.disabled = true;
          if (item.options[bIdx].correct) b.classList.add("correct");
        });

        if (!ctx.isTraining) state.totalAttempts += 1;
        if (chosen.correct) {
          if (!ctx.isTraining) state.correctActions += 1;
          ctx.onHit(
            ctx.isTraining ? "Excelente!" : "Feitiço acertado! (-100 HP)",
            item.explanation,
            item.speak,
            100
          );
        } else {
          btn.classList.add("wrong");
          ctx.onMiss(
            "Quase lá! (0 HP)",
            item.explanation,
            item.speak,
            '"Haha! Missed!"'
          );
        }
      });
    });
  }

  // ---------------------------------------------------------------------------
  // QUEST 2: Baú do Tesouro vs. Lixeira (Slides 10 e 15)
  // ---------------------------------------------------------------------------
  function renderQuest2(item, ctx) {
    const c = ctx.container;
    const promptHeader = ctx.isTraining
      ? "🛡️ Treino: Esta frase está certa ou tem erro?"
      : "O monstro lançou esta frase! Onde ela vai?";

    c.innerHTML = `
      <p class="prompt-title">${promptHeader}</p>
      <div class="sentence-box">
        <span class="sentence-text">${item.sentence}</span>
        <button class="speak-btn" type="button" data-action="speak" aria-label="Ouvir frase em inglês">🔊</button>
      </div>
      <div class="options-grid two-col" data-q2="judge">
        <button class="option-btn shield-btn chest-btn" type="button" data-judge="true">
          <img class="q2-sprite-icon" src="assets/sprites/ui/chest-treasure.png" alt="">
          <span>Baú (Certa)</span>
        </button>
        <button class="option-btn shield-btn bin-btn" type="button" data-judge="false">
          <img class="q2-sprite-icon" src="assets/sprites/ui/rubbish-bin.png" alt="">
          <span>Lixeira (Erro)</span>
        </button>
      </div>
      <div data-q2="correction"></div>
    `;

    c.querySelector('[data-action="speak"]').addEventListener("click", () => {
      MemoryAudio.speakEnglish(item.speak);
    });

    const judgeBtns = c.querySelectorAll('[data-q2="judge"] .option-btn');
    judgeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const userSaidCorrect = btn.dataset.judge === "true";
        judgeBtns.forEach((b) => (b.disabled = true));
        if (!ctx.isTraining) state.totalAttempts += 1;

        if (userSaidCorrect === item.isCorrect) {
          btn.classList.add("correct");
          if (!ctx.isTraining) state.correctActions += 1;

          if (item.isCorrect) {
            ctx.onHit(
              ctx.isTraining ? "Guardada no Baú!" : "Guardada no Baú! (-100 HP)",
              item.explanation,
              item.speak,
              100
            );
          } else {
            if (ctx.onHalfHit) ctx.onHalfHit(50);
            renderQuest2Correction(item, ctx);
          }
        } else {
          btn.classList.add("wrong");
          ctx.onMiss(
            "O ataque passou! (0 HP)",
            item.explanation,
            item.speak,
            '"Gotcha!"'
          );
        }
      });
    });
  }

  function renderQuest2Correction(item, ctx) {
    const slot = ctx.container.querySelector('[data-q2="correction"]');
    const stepBadge = ctx.isTraining
      ? "🛡️ Erro encontrado! Agora escolha a correção:"
      : "🛡️ -50 HP garantidos! Corrija para causar mais -50 HP:";

    slot.innerHTML = `
      <span class="q2-step-badge">${stepBadge}</span>
      <p class="prompt-title" style="margin-top:4px;">✏️ ${item.correctionPrompt}</p>
      <div class="options-grid" style="margin-top:8px;">
        ${item.correctionOptions
          .map(
            (opt, idx) =>
              `<button class="option-btn" type="button" data-cidx="${idx}">${opt.text}</button>`
          )
          .join("")}
      </div>
    `;

    const cBtns = slot.querySelectorAll(".option-btn");
    cBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.cidx);
        const chosen = item.correctionOptions[idx];
        cBtns.forEach((b, bIdx) => {
          b.disabled = true;
          if (item.correctionOptions[bIdx].correct) b.classList.add("correct");
        });

        if (!ctx.isTraining) state.totalAttempts += 1;
        const correctSpeak = item.correctionOptions.find((o) => o.correct)?.text || "";
        if (chosen.correct) {
          if (!ctx.isTraining) state.correctActions += 1;
          ctx.onHit(
            ctx.isTraining ? "Correção perfeita!" : "Contra-ataque completo! (-100 HP no total)",
            item.explanation,
            correctSpeak,
            50
          );
        } else {
          btn.classList.add("wrong");
          ctx.onPartial(
            ctx.isTraining
              ? "Você achou o erro, mas a correção era outra:"
              : "Você achou o erro (-50 HP), mas a correção era outra:",
            item.explanation,
            correctSpeak
          );
        }
      });
    });
  }

  // ---------------------------------------------------------------------------
  // QUEST 3: The Help Board Strike (Montar frase tocando nos blocos)
  // ---------------------------------------------------------------------------
  function renderQuest3(item, ctx) {
    const c = ctx.container;
    state.builderSelected = [];

    c.innerHTML = `
      <p class="prompt-title">${item.prompt}</p>
      <div class="sentence-box">
        <span class="sentence-text">💬 "${item.hintPt}"</span>
      </div>
      <div data-builder="answer" class="builder-answer-zone">
        <span class="builder-placeholder">Toque nas palavras abaixo na ordem certa...</span>
      </div>
      <div data-builder="bank" class="builder-bank"></div>
      <div class="builder-actions">
        <button data-builder="clear" class="btn-secondary" type="button">Limpar</button>
        <button data-builder="check" class="btn-primary" type="button">⚡ ${ctx.isTraining ? "Conferir Frase!" : "Lançar Golpe!"}</button>
      </div>
    `;

    const answerZone = c.querySelector('[data-builder="answer"]');
    const bankZone = c.querySelector('[data-builder="bank"]');
    const clearBtn = c.querySelector('[data-builder="clear"]');
    const checkBtn = c.querySelector('[data-builder="check"]');

    function redrawBuilder(locked) {
      if (state.builderSelected.length === 0) {
        answerZone.innerHTML = `<span class="builder-placeholder">Toque nas palavras abaixo na ordem certa...</span>`;
      } else {
        answerZone.innerHTML = state.builderSelected
          .map(
            (tokenIdx, pos) =>
              `<button class="word-chip selected" type="button" data-pos="${pos}" ${
                locked ? "disabled" : ""
              }>${item.shuffledTokens[tokenIdx]}</button>`
          )
          .join("");

        if (!locked) {
          answerZone.querySelectorAll(".word-chip").forEach((chip) => {
            chip.addEventListener("click", () => {
              const pos = Number(chip.dataset.pos);
              state.builderSelected.splice(pos, 1);
              redrawBuilder(false);
            });
          });
        }
      }

      bankZone.innerHTML = item.shuffledTokens
        .map((word, idx) => {
          const isUsed = state.builderSelected.includes(idx);
          return `<button class="word-chip ${isUsed ? "used" : ""}" type="button" data-tidx="${idx}" ${
            isUsed || locked ? "disabled" : ""
          }>${word}</button>`;
        })
        .join("");

      if (!locked) {
        bankZone.querySelectorAll(".word-chip:not(.used)").forEach((chip) => {
          chip.addEventListener("click", () => {
            const tidx = Number(chip.dataset.tidx);
            state.builderSelected.push(tidx);
            redrawBuilder(false);
          });
        });
      }
    }

    clearBtn.addEventListener("click", () => {
      state.builderSelected = [];
      redrawBuilder(false);
    });

    checkBtn.addEventListener("click", () => {
      if (state.builderSelected.length < item.targetTokens.length) {
        ctx.onPartial(
          "Faltam palavras!",
          "Use todas as palavras disponíveis para montar a frase completa."
        );
        ctx.onToggleNext(false);
        return;
      }

      ctx.onToggleNext(true);
      clearBtn.disabled = true;
      checkBtn.disabled = true;
      redrawBuilder(true);

      const userSentence = state.builderSelected
        .map((idx) => item.shuffledTokens[idx])
        .join(" ");
      const targetSentence = item.targetTokens.join(" ");

      if (!ctx.isTraining) state.totalAttempts += 1;
      if (userSentence === targetSentence) {
        if (!ctx.isTraining) state.correctActions += 1;
        MemoryAudio.speakEnglish(item.speak);
        ctx.onHit(
          ctx.isTraining ? "Frase perfeita!" : "Golpe certeiro! (-100 HP)",
          item.explanation,
          item.speak,
          100
        );
      } else {
        const matches = state.builderSelected.filter(
          (idx, pos) => item.shuffledTokens[idx] === item.targetTokens[pos]
        ).length;
        const accuracyRatio = item.targetTokens.length > 0 ? matches / item.targetTokens.length : 0;

        if (accuracyRatio >= 0.5 && typeof ctx.onGlanceHit === "function") {
          if (!ctx.isTraining) state.correctActions += 0.5;
          MemoryAudio.speakEnglish(item.speak);
          ctx.onGlanceHit(
            ctx.isTraining
              ? "Quase lá! Faltou ajustar a ordem."
              : "Feitiço instável! (-50 HP de raspão)",
            `Ordem esperada: "${targetSentence}". ${item.explanation}`,
            item.speak,
            50
          );
        } else {
          ctx.onMiss(
            `Ordem esperada: "${targetSentence}"`,
            item.explanation,
            item.speak,
            '"Wrong order!"'
          );
        }
      }
    });

    redrawBuilder(false);
  }

  // ---------------------------------------------------------------------------
  // Navegação e Tela Final
  // ---------------------------------------------------------------------------
  function advanceStep() {
    els.btnNext.classList.remove("hidden");

    // Se o monstro já chegou a 0 HP, vitória imediata!
    if (state.hp <= 0) {
      finishGame();
      return;
    }

    const currentList =
      state.questIndex === 1
        ? state.deck.q1
        : state.questIndex === 2
        ? state.deck.q2
        : state.questIndex === 3
        ? state.deck.q3
        : state.deck.extras;

    if (state.stepIndex + 1 < currentList.length) {
      state.stepIndex += 1;
      renderCurrentStep();
    } else if (state.questIndex < 3) {
      state.questIndex += 1;
      state.stepIndex = 0;
      renderCurrentStep();
    } else if (state.questIndex === 3 && state.hp > 0 && state.deck.extras.length > 0) {
      // Entram até 5 questões extras se o monstro ainda sobreviveu após a Quest 3
      state.questIndex = 4;
      state.stepIndex = 0;
      renderCurrentStep();
    } else {
      finishGame();
    }
  }

  function finishGame() {
    showScreen("result");
    updateHud();

    const damageDealt = MAX_HP - state.hp;
    const accuracy =
      state.totalAttempts > 0
        ? Math.round((state.correctActions / state.totalAttempts) * 100)
        : 0;

    els.statDamage.textContent = String(damageDealt);
    els.statHpLeft.textContent = String(state.hp);
    els.statAccuracy.textContent = `${accuracy}%`;
    els.statRounds.textContent =
      state.questionsPlayed > 10
        ? `Partida concluída em ${state.questionsPlayed} questões (com Golpe Extra).`
        : `Partida concluída em ${state.questionsPlayed} questões.`;

    if (state.hp === 0) {
      els.resultMonsterSlot.innerHTML = MemorySprites.renderMemoryEater("defeated");
      els.resultBadge.textContent = "🏆 VICTORY! LEVEL UP!";
      els.resultBadge.classList.remove("escaped");
      els.resultTitle.textContent = "Você derrotou o Memory Eater!";
      els.resultMessage.textContent =
        "Parabéns! Suas memórias de Present Simple estão protegidas e o monstro foi vencido.";
      MemoryAudio.playVictory();
    } else {
      els.resultMonsterSlot.innerHTML = MemorySprites.renderMemoryEater("attacking");
      els.resultBadge.textContent = `💀 DERROTA! SOBROU ${state.hp} HP`;
      els.resultBadge.classList.add("escaped");
      els.resultTitle.textContent = "Você perdeu! O Memory Eater sobreviveu!";
      els.resultMessage.textContent =
        `Mesmo com os golpes extras, o monstro resistiu com ${state.hp} HP e escapou! Revise o resumo abaixo e tente uma revanche.`;
      MemoryAudio.playError();
    }
  }

  // Eventos globais
  els.btnTutorial.addEventListener("click", startTutorial);
  if (els.btnTrainingStart) els.btnTrainingStart.addEventListener("click", startTraining);
  els.btnSkipTut.addEventListener("click", startNewGame);
  els.btnTutPrev.addEventListener("click", () => {
    if (state.tutStep > 0) {
      state.tutStep -= 1;
      renderTutorialStep();
    }
  });
  els.btnTutNext.addEventListener("click", () => {
    if (state.tutStep < tutorialSteps.length - 1) {
      state.tutStep += 1;
      renderTutorialStep();
    } else {
      startTraining();
    }
  });
  if (els.btnTrainNext) els.btnTrainNext.addEventListener("click", advanceTraining);
  if (els.btnTrainFeedbackSpeak) {
    els.btnTrainFeedbackSpeak.addEventListener("click", () => {
      if (state.trainingSpeakText) MemoryAudio.speakEnglish(state.trainingSpeakText);
    });
  }

  els.btnStart.addEventListener("click", startNewGame);
  if (els.btnBossIntroGo) els.btnBossIntroGo.addEventListener("click", startNewGame);
  els.btnReplay.addEventListener("click", startNewGame);
  els.btnReplayTut.addEventListener("click", startTutorial);
  if (els.btnResultHome) els.btnResultHome.addEventListener("click", goHome);
  if (els.btnHomeTop) els.btnHomeTop.addEventListener("click", goHome);
  if (els.brandHome) {
    els.brandHome.addEventListener("click", goHome);
    els.brandHome.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        goHome();
      }
    });
  }
  els.btnNext.addEventListener("click", advanceStep);
  els.btnFeedbackSpeak.addEventListener("click", () => {
    if (state.feedbackSpeakText) {
      MemoryAudio.speakEnglish(state.feedbackSpeakText);
    }
  });

  els.btnSound.addEventListener("click", () => {
    const isMuted = MemoryAudio.toggleMute();
    els.btnSound.classList.toggle("is-muted", isMuted);
    els.btnSound.title = isMuted ? "Som desativado (tocar para ativar)" : "Som ativado";
  });

  function openHelpModal() {
    const isQuest3 = state.questIndex === 3 && screens.game.classList.contains("active");
    if (isQuest3) {
      showFeedback(
        "is-partial",
        "Help Board bloqueado!",
        "Na Quest 3 (Desafio de Memória), tente montar a frase sem consulta, como na sala de aula!"
      );
      els.btnNext.classList.add("hidden");
      return;
    }
    els.helpModal.classList.remove("hidden");
  }

  function closeHelpModal() {
    els.helpModal.classList.add("hidden");
  }

  els.btnHelpBoard.addEventListener("click", openHelpModal);
  els.btnCloseHelp.addEventListener("click", closeHelpModal);
  els.helpBackdrop.addEventListener("click", closeHelpModal);

  // Instalação PWA (Botão explícito no topo e na tela inicial + fallback iOS/Desktop)
  let deferredInstallPrompt = null;
  const installBox = document.getElementById("install-box");
  const installBtn = document.getElementById("btn-install-app");
  const installBtnLabel = document.getElementById("install-btn-label");
  const installTopBtn = document.getElementById("btn-install-top");
  const installHint = document.getElementById("install-hint");
  const installModal = document.getElementById("install-modal");
  const installBackdrop = document.getElementById("install-backdrop");
  const btnCloseInstall = document.getElementById("btn-close-install");

  const isStandalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;

  if (isStandalone) {
    if (installBox) installBox.classList.add("hidden");
    if (installTopBtn) installTopBtn.style.display = "none";
  }

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    if (installBtnLabel) installBtnLabel.textContent = "Instalar Aplicativo Agora";
    if (installHint) installHint.textContent = "Pronto para instalar com 1 clique neste dispositivo!";
  });

  window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    if (installBtn) installBtn.classList.add("installed");
    if (installBtnLabel) installBtnLabel.textContent = "✓ App Instalado!";
    if (installTopBtn) installTopBtn.style.display = "none";
    if (installHint) installHint.textContent = "O jogo já está na sua tela inicial.";
  });

  function openInstallModal() {
    if (installModal) installModal.classList.remove("hidden");
  }

  function closeInstallModal() {
    if (installModal) installModal.classList.add("hidden");
  }

  function handleInstallClick() {
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      deferredInstallPrompt.userChoice.then(() => {
        deferredInstallPrompt = null;
      });
    } else {
      openInstallModal();
    }
  }

  if (installBtn) installBtn.addEventListener("click", handleInstallClick);
  if (installTopBtn) installTopBtn.addEventListener("click", handleInstallClick);

  if (btnCloseInstall) btnCloseInstall.addEventListener("click", closeInstallModal);
  if (installBackdrop) installBackdrop.addEventListener("click", closeInstallModal);

  // Render inicial da tela de boas-vindas
  els.startMonsterSlot.innerHTML = MemorySprites.renderMemoryEater("idle");

  // Registro do Service Worker (PWA instalável no celular)
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }
})();
