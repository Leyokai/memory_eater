// =============================================================================
// Banco de Questões — 30 Questões de Present Simple + Anti-Repetição
// 10 Quest 1 + 12 Quest 2 + 8 Quest 3 = 30 questões únicas
// Partida base: 10 questões (3 Q1 + 4 Q2 + 3 Q3) + até 5 Questões Extras
// =============================================================================

window.MemoryQuestions = (function () {
  const SEEN_STORAGE_KEY = "memory_eater_seen_v1";

  // QUEST 1: THE SNARE SPELL + SPIN THE SPINNERS! (10 questões)
  const quest1Pool = [
    {
      id: "q1_01",
      type: "q1",
      spinnerPronoun: "She",
      spinnerTopic: "Daily Routine",
      prompt: "🎰 A roleta sorteou! Complete com a forma certa:",
      sentence: "She ___ English every day.",
      speak: "She studies English every day.",
      options: [
        { text: "studies", correct: true },
        { text: "study", correct: false },
        { text: "studys", correct: false }
      ],
      explanation: "'Study' termina em consoante + y: com 'She', trocamos o 'y' por '-ies' → studies!"
    },
    {
      id: "q1_02",
      type: "q1",
      spinnerPronoun: "She",
      spinnerTopic: "Home",
      prompt: "🎰 A roleta sorteou! Qual opção completa?",
      sentence: "She ___ the broken tap at home.",
      speak: "She fixes the broken tap at home.",
      options: [
        { text: "fixes", correct: true },
        { text: "fix", correct: false },
        { text: "fixs", correct: false }
      ],
      explanation: "Verbos terminados em '-x' (fix) ganham '-es' com 'He/She/It' → fixes!"
    },
    {
      id: "q1_03",
      type: "q1",
      spinnerPronoun: "He",
      spinnerTopic: "Transport to School",
      prompt: "🎰 A roleta sorteou! Paralise o monstro:",
      sentence: "He ___ to school by bus.",
      speak: "He goes to school by bus.",
      options: [
        { text: "goes", correct: true },
        { text: "go", correct: false },
        { text: "gos", correct: false }
      ],
      explanation: "Verbos terminados em '-o' (go) ganham '-es' com 'He/She/It' → goes!"
    },
    {
      id: "q1_04",
      type: "q1",
      spinnerPronoun: "They",
      spinnerTopic: "Daily Routine",
      prompt: "🎰 A roleta sorteou! Escolha o verbo certo:",
      sentence: "They ___ soccer after school.",
      speak: "They play soccer after school.",
      options: [
        { text: "play", correct: true },
        { text: "plays", correct: false },
        { text: "plaies", correct: false }
      ],
      explanation: "Com 'I / You / We / They', o verbo fica na forma normal, sem '-s' → play!"
    },
    {
      id: "q1_05",
      type: "q1",
      spinnerPronoun: "He",
      spinnerTopic: "Home",
      prompt: "🎰 A roleta sorteou! Complete o feitiço:",
      sentence: "He ___ the heavy box.",
      speak: "He carries the heavy box.",
      options: [
        { text: "carries", correct: true },
        { text: "carry", correct: false },
        { text: "carrys", correct: false }
      ],
      explanation: "'Carry' termina em consoante + y: com 'He', vira '-ies' → carries!"
    },
    {
      id: "q1_06",
      type: "q1",
      spinnerPronoun: "She",
      spinnerTopic: "Daily Routine",
      prompt: "🎰 A roleta sorteou! Lance o feitiço:",
      sentence: "She ___ TV in the evening.",
      speak: "She watches TV in the evening.",
      options: [
        { text: "watches", correct: true },
        { text: "watchs", correct: false },
        { text: "watch", correct: false }
      ],
      explanation: "Verbos terminados em '-ch' (watch) ganham '-es' com 'He/She/It' → watches!"
    },
    {
      id: "q1_07",
      type: "q1",
      spinnerPronoun: "It",
      spinnerTopic: "Nature",
      prompt: "🎰 A roleta sorteou! Complete a frase:",
      sentence: "The bee ___ near the flowers.",
      speak: "The bee buzzes near the flowers.",
      options: [
        { text: "buzzes", correct: true },
        { text: "buzz", correct: false },
        { text: "buzzs", correct: false }
      ],
      explanation: "'The bee' equivale a 'It'. Verbos terminados em '-z' ganham '-es' → buzzes!"
    },
    {
      id: "q1_08",
      type: "q1",
      spinnerPronoun: "He",
      spinnerTopic: "Home",
      prompt: "🎰 A roleta sorteou! Prenda o monstro:",
      sentence: "He ___ his bedroom every Saturday.",
      speak: "He tidies his bedroom every Saturday.",
      options: [
        { text: "tidies", correct: true },
        { text: "tidys", correct: false },
        { text: "tidy", correct: false }
      ],
      explanation: "'Tidy' termina em consoante + y: com 'He', vira '-ies' → tidies!"
    },
    {
      id: "q1_09",
      type: "q1",
      spinnerPronoun: "She",
      spinnerTopic: "Shopping",
      prompt: "🎰 A roleta sorteou! Escolha a forma certa:",
      sentence: "She ___ fresh fruit at the market.",
      speak: "She buys fresh fruit at the market.",
      options: [
        { text: "buys", correct: true },
        { text: "buies", correct: false },
        { text: "buy", correct: false }
      ],
      explanation: "'Buy' termina em vogal (u) + y: com 'She', apenas adicionamos '-s' → buys!"
    },
    {
      id: "q1_10",
      type: "q1",
      spinnerPronoun: "We",
      spinnerTopic: "Daily Routine",
      prompt: "🎰 A roleta sorteou! Complete o ataque:",
      sentence: "We ___ up early on weekdays.",
      speak: "We wake up early on weekdays.",
      options: [
        { text: "wake", correct: true },
        { text: "wakes", correct: false },
        { text: "waking", correct: false }
      ],
      explanation: "Com 'We' (nós), o verbo no Present Simple fica na forma normal → wake!"
    }
  ];

  // QUEST 2: BAÚ DO TESOURO vs. LIXEIRA (12 questões)
  const quest2Pool = [
    {
      id: "q2_01",
      type: "q2",
      sentence: "Emily sings loudly.",
      speak: "Emily sings loudly.",
      isCorrect: true,
      explanation: "Tesouro! 'Emily' (= She) recebe '-s' no verbo 'sing': Emily sings loudly."
    },
    {
      id: "q2_02",
      type: "q2",
      sentence: "She watchs the TV.",
      speak: "She watchs the TV.",
      isCorrect: false,
      correctionPrompt: "Direto para a Lixeira! Qual é a forma certa?",
      correctionOptions: [
        { text: "She watches the TV.", correct: true },
        { text: "She watch the TV.", correct: false },
        { text: "She watching the TV.", correct: false }
      ],
      explanation: "Verbos terminados em '-ch' (watch) ganham '-es', e não apenas '-s': watches!"
    },
    {
      id: "q2_03",
      type: "q2",
      sentence: "I likes tennis.",
      speak: "I likes tennis.",
      isCorrect: false,
      correctionPrompt: "Boa! Como corrigir essa frase da Lixeira?",
      correctionOptions: [
        { text: "I like tennis.", correct: true },
        { text: "I liking tennis.", correct: false },
        { text: "I does like tennis.", correct: false }
      ],
      explanation: "Com 'I' (eu), o verbo não ganha '-s': o correto é 'I like tennis.'"
    },
    {
      id: "q2_04",
      type: "q2",
      sentence: "We jump together.",
      speak: "We jump together.",
      isCorrect: true,
      explanation: "Tesouro! Com 'We', o verbo 'jump' fica na forma normal sem '-s'."
    },
    {
      id: "q2_05",
      type: "q2",
      sentence: "I rides my bike around the field.",
      speak: "I rides my bike around the field.",
      isCorrect: false,
      correctionPrompt: "Erro capturado! Qual é a frase correta?",
      correctionOptions: [
        { text: "I ride my bike around the field.", correct: true },
        { text: "I riding my bike around the field.", correct: false },
        { text: "I rided my bike around the field.", correct: false }
      ],
      explanation: "Com 'I', não colocamos '-s' no verbo: 'I ride my bike...'"
    },
    {
      id: "q2_06",
      type: "q2",
      sentence: "They jumps on the bouncy castle.",
      speak: "They jumps on the bouncy castle.",
      isCorrect: false,
      correctionPrompt: "Para a Lixeira! Como fica a frase certa?",
      correctionOptions: [
        { text: "They jump on the bouncy castle.", correct: true },
        { text: "They jumpes on the bouncy castle.", correct: false },
        { text: "They is jump on the bouncy castle.", correct: false }
      ],
      explanation: "Com 'They', o verbo fica normal sem '-s': 'They jump...'"
    },
    {
      id: "q2_07",
      type: "q2",
      sentence: "He doesn't like broccoli.",
      speak: "He doesn't like broccoli.",
      isCorrect: true,
      explanation: "Tesouro! Na negativa com 'He', usamos 'doesn't' e o verbo 'like' volta ao normal."
    },
    {
      id: "q2_08",
      type: "q2",
      sentence: "Do she study in the morning?",
      speak: "Do she study in the morning?",
      isCorrect: false,
      correctionPrompt: "Bloqueado! Qual é a pergunta correta?",
      correctionOptions: [
        { text: "Does she study in the morning?", correct: true },
        { text: "Do she studies in the morning?", correct: false },
        { text: "Does she studies in the morning?", correct: false }
      ],
      explanation: "Em perguntas com 'She', usamos 'Does' no início e 'study' sem '-s'!"
    },
    {
      id: "q2_09",
      type: "q2",
      sentence: "She fixes the broken tap.",
      speak: "She fixes the broken tap.",
      isCorrect: true,
      explanation: "Tesouro! 'Fix' termina em '-x', então ganha '-es' com 'She': fixes."
    },
    {
      id: "q2_10",
      type: "q2",
      sentence: "He don't eat pizza.",
      speak: "He don't eat pizza.",
      isCorrect: false,
      correctionPrompt: "Para a Lixeira! Como corrigir a negativa?",
      correctionOptions: [
        { text: "He doesn't eat pizza.", correct: true },
        { text: "He doesn't eats pizza.", correct: false },
        { text: "He not eat pizza.", correct: false }
      ],
      explanation: "Com 'He/She/It', a negativa usa 'doesn't' e o verbo 'eat' fica sem '-s'."
    },
    {
      id: "q2_11",
      type: "q2",
      sentence: "She know the answer.",
      speak: "She know the answer.",
      isCorrect: false,
      correctionPrompt: "Erro encontrado! Qual é a frase certa?",
      correctionOptions: [
        { text: "She knows the answer.", correct: true },
        { text: "She knowing the answer.", correct: false },
        { text: "She knowes the answer.", correct: false }
      ],
      explanation: "Com 'She', o verbo 'know' ganha '-s': She knows the answer."
    },
    {
      id: "q2_12",
      type: "q2",
      sentence: "Aisha speaks Farsi.",
      speak: "Aisha speaks Farsi.",
      isCorrect: true,
      explanation: "Tesouro! 'Aisha' (= She) recebe '-s' no verbo 'speak': Aisha speaks Farsi."
    }
  ];

  // QUEST 3: THE HELP BOARD STRIKE (8 questões)
  const quest3Pool = [
    {
      id: "q3_01",
      type: "q3",
      prompt: "🧠 Ordene a frase embaralhada:",
      hintPt: "Ela escova os dentes duas vezes por dia.",
      targetTokens: ["She", "brushes", "her", "teeth", "twice", "a", "day."],
      speak: "She brushes her teeth twice a day.",
      explanation: "Com 'She', 'brush' (termina em -sh) ganha '-es': She brushes her teeth twice a day."
    },
    {
      id: "q3_02",
      type: "q3",
      prompt: "🧠 Ordene a frase embaralhada:",
      hintPt: "Ele fala francês em casa.",
      targetTokens: ["He", "speaks", "French", "at", "home."],
      speak: "He speaks French at home.",
      explanation: "Com 'He', 'speak' ganha '-s': He speaks French at home."
    },
    {
      id: "q3_03",
      type: "q3",
      prompt: "🧠 Ordene a frase embaralhada:",
      hintPt: "Eles riem de uma piada engraçada.",
      targetTokens: ["They", "laugh", "at", "a", "funny", "joke."],
      speak: "They laugh at a funny joke.",
      explanation: "Com 'They', o verbo 'laugh' fica normal sem '-s': They laugh at a funny joke."
    },
    {
      id: "q3_04",
      type: "q3",
      prompt: "🧠 Monte a pergunta no Present Simple:",
      hintPt: "Ela estuda inglês?",
      targetTokens: ["Does", "she", "study", "English?"],
      speak: "Does she study English?",
      explanation: "Estrutura de pergunta: Does + sujeito (she) + verbo normal (study) + complemento!"
    },
    {
      id: "q3_05",
      type: "q3",
      prompt: "🧠 Monte a frase do Help Board:",
      hintPt: "Como se diz 'livro' em inglês?",
      targetTokens: ["How", "do", "you", "say", "'livro'", "in", "English?"],
      speak: "How do you say livro in English?",
      explanation: "Frase clássica do Help Board: 'How do you say ___ in English?'"
    },
    {
      id: "q3_06",
      type: "q3",
      prompt: "🧠 Monte a frase negativa:",
      hintPt: "Ele não joga futebol.",
      targetTokens: ["He", "doesn't", "play", "soccer."],
      speak: "He doesn't play soccer.",
      explanation: "Na negativa com 'He', usamos 'doesn't' e o verbo 'play' fica sem '-s'."
    },
    {
      id: "q3_07",
      type: "q3",
      prompt: "🧠 Monte a frase de rotina:",
      hintPt: "Nós caminhamos para a escola.",
      targetTokens: ["We", "walk", "to", "school."],
      speak: "We walk to school.",
      explanation: "Com 'We', o verbo 'walk' fica na forma normal sem '-s'."
    },
    {
      id: "q3_08",
      type: "q3",
      prompt: "🧠 Monte a pergunta com 'Do':",
      hintPt: "Você gosta de música?",
      targetTokens: ["Do", "you", "like", "music?"],
      speak: "Do you like music?",
      explanation: "Em perguntas com 'you', começamos com 'Do' + sujeito + verbo normal."
    }
  ];

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function loadSeenIds() {
    try {
      const raw = localStorage.getItem(SEEN_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? new Set(parsed) : new Set();
    } catch (_) {
      return new Set();
    }
  }

  function saveSeenIds(seenSet) {
    try {
      localStorage.setItem(SEEN_STORAGE_KEY, JSON.stringify(Array.from(seenSet)));
    } catch (_) {
      // Ignora se localStorage estiver bloqueado
    }
  }

  function pickUnseen(pool, count, seenSet, excludeIds) {
    const blocked = excludeIds || new Set();
    let available = pool.filter((q) => !seenSet.has(q.id) && !blocked.has(q.id));

    // Se acabarem as inéditas desse grupo, limpa apenas os IDs desse grupo para recomeçar o ciclo
    if (available.length < count) {
      pool.forEach((q) => seenSet.delete(q.id));
      available = pool.filter((q) => !blocked.has(q.id));
    }

    const picked = shuffle(available).slice(0, count);
    picked.forEach((q) => seenSet.add(q.id));
    return picked;
  }

  function prepareItem(item) {
    if (item.type === "q1") {
      return { ...item, options: shuffle(item.options) };
    }
    if (item.type === "q2") {
      return {
        ...item,
        correctionOptions: item.correctionOptions ? shuffle(item.correctionOptions) : null
      };
    }
    return { ...item, shuffledTokens: shuffle(item.targetTokens) };
  }

  function buildSessionDeck() {
    const seenSet = loadSeenIds();

    const q1 = pickUnseen(quest1Pool, 3, seenSet).map(prepareItem);
    const q2 = pickUnseen(quest2Pool, 4, seenSet).map(prepareItem);
    const q3 = pickUnseen(quest3Pool, 3, seenSet).map(prepareItem);

    // 5 questões extras (2 de Q1 + 2 de Q2 + 1 de Q3) sem repetir as da partida atual
    const usedNow = new Set([...q1, ...q2, ...q3].map((q) => q.id));
    const extras = shuffle([
      ...pickUnseen(quest1Pool, 2, seenSet, usedNow),
      ...pickUnseen(quest2Pool, 2, seenSet, usedNow),
      ...pickUnseen(quest3Pool, 1, seenSet, usedNow)
    ]).map(prepareItem);

    saveSeenIds(seenSet);

    return { q1, q2, q3, extras };
  }

  return {
    buildSessionDeck,
    shuffle
  };
})();
