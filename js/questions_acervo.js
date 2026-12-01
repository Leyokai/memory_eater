// =============================================================================
// Banco Expandido do Acervo Pedagógico (6º Ano C — E.M. Santos Dumont)
// Fontes reais:
//  - Worksheet_Convencional_6Ano_C_Simple_Present_v1_R1.html (Gabarito R1)
//  - Dailyville_English_Quest.html
//  - Mission Survival — Training Challenges (Lista de Fixação 6º ano).html
//  - 6º Ano - 4º Bimestre - Inglês.html
// Mantido separado das 30 questões originais conforme diretriz de governança.
// =============================================================================

window.MemoryQuestionsAcervo = (function () {
  // 10 novas questões para Quest 1 (The Snare Spell)
  const q1Acervo = [
    {
      id: "q1_11",
      type: "q1",
      source: "Worksheet 6º Ano C (Ex. 3a)",
      topic: "Daily Routine",
      skill: "Forma base (I)",
      difficulty: 1,
      spinnerPronoun: "I",
      spinnerTopic: "Daily Routine",
      prompt: "🎰 A roleta sorteou! Complete a rotina:",
      sentence: "I ___ early every morning.",
      speak: "I wake up early every morning.",
      options: [
        { text: "wake up", correct: true },
        { text: "wakes up", correct: false },
        { text: "waking up", correct: false }
      ],
      explanation: "Com o sujeito 'I' (1ª pessoa), o verbo fica na forma base sem '-s': wake up!"
    },
    {
      id: "q1_12",
      type: "q1",
      source: "Worksheet 6º Ano C (Ex. 3b)",
      topic: "Daily Routine",
      skill: "3ª pessoa (-es)",
      difficulty: 2,
      spinnerPronoun: "Marina (She)",
      spinnerTopic: "Daily Routine",
      prompt: "🎰 A roleta sorteou! Complete com atenção:",
      sentence: "Marina ___ her teeth after lunch.",
      speak: "Marina brushes her teeth after lunch.",
      options: [
        { text: "brushes", correct: true },
        { text: "brush", correct: false },
        { text: "brushs", correct: false }
      ],
      explanation: "Marina equivale a 'She'. Verbos terminados em '-sh' (brush) ganham '-es': brushes!"
    },
    {
      id: "q1_13",
      type: "q1",
      source: "Worksheet 6º Ano C (Ex. 3c)",
      topic: "Daily Routine",
      skill: "Verbo irregular do -> does",
      difficulty: 2,
      spinnerPronoun: "Lucas (He)",
      spinnerTopic: "Homework",
      prompt: "🎰 A roleta sorteou! Escolha a forma certa:",
      sentence: "Lucas ___ his homework in the afternoon.",
      speak: "Lucas does his homework in the afternoon.",
      options: [
        { text: "does", correct: true },
        { text: "do", correct: false },
        { text: "dos", correct: false }
      ],
      explanation: "Lucas equivale a 'He'. O verbo 'do' termina em '-o' e ganha '-es': does!"
    },
    {
      id: "q1_14",
      type: "q1",
      source: "Worksheet 6º Ano C (Ex. 3d)",
      topic: "Daily Routine",
      skill: "Forma base (We)",
      difficulty: 1,
      spinnerPronoun: "We",
      spinnerTopic: "Daily Routine",
      prompt: "🎰 A roleta sorteou! Complete a frase:",
      sentence: "We ___ breakfast at 7 o'clock.",
      speak: "We have breakfast at 7 o'clock.",
      options: [
        { text: "have", correct: true },
        { text: "has", correct: false },
        { text: "haves", correct: false }
      ],
      explanation: "Com 'We' (nós), usamos a forma base do verbo: We have breakfast!"
    },
    {
      id: "q1_15",
      type: "q1",
      source: "Worksheet 6º Ano C (Ex. 3f)",
      topic: "School",
      skill: "Sujeito plural (They)",
      difficulty: 2,
      spinnerPronoun: "The students",
      spinnerTopic: "School",
      prompt: "🎰 A roleta sorteou! Atenção ao sujeito:",
      sentence: "The students ___ English on Tuesday.",
      speak: "The students study English on Tuesday.",
      options: [
        { text: "study", correct: true },
        { text: "studies", correct: false },
        { text: "studys", correct: false }
      ],
      explanation: "'The students' está no plural (= They), por isso o verbo fica normal: study!"
    },
    {
      id: "q1_16",
      type: "q1",
      source: "Dailyville Quest (M2)",
      topic: "Adverbs of Frequency",
      skill: "Advérbio 100% (always)",
      difficulty: 1,
      spinnerPronoun: "He",
      spinnerTopic: "Frequency (100%)",
      prompt: "🎰 A roleta sorteou! Ele treina TODOS os dias (100%):",
      sentence: "Sir Arthur ___ trains in the morning.",
      speak: "Sir Arthur always trains in the morning.",
      options: [
        { text: "always", correct: true },
        { text: "never", correct: false },
        { text: "rarely", correct: false }
      ],
      explanation: "'Always' significa 'sempre' (100% das vezes)!"
    },
    {
      id: "q1_17",
      type: "q1",
      source: "Avaliação 4º Bimestre (Q2)",
      topic: "Adverbs of Frequency",
      skill: "Advérbio 0% (never)",
      difficulty: 1,
      spinnerPronoun: "Ada (She)",
      spinnerTopic: "Frequency (0%)",
      prompt: "🎰 A roleta sorteou! Ela conta seus segredos 0% do tempo:",
      sentence: "Ada ___ tells her secrets.",
      speak: "Ada never tells her secrets.",
      options: [
        { text: "never", correct: true },
        { text: "always", correct: false },
        { text: "usually", correct: false }
      ],
      explanation: "'Never' indica 0% do tempo ('nunca')!"
    },
    {
      id: "q1_18",
      type: "q1",
      source: "Avaliação 4º Bimestre (Q4)",
      topic: "Adverbs + 3ª pessoa",
      skill: "Advérbio + verbo com -s",
      difficulty: 3,
      spinnerPronoun: "Jill (She)",
      spinnerTopic: "Teamwork",
      prompt: "🎰 A roleta sorteou! Atenção à 3ª pessoa:",
      sentence: "Jill sometimes ___ Claire.",
      speak: "Jill sometimes helps Claire.",
      options: [
        { text: "helps", correct: true },
        { text: "help", correct: false },
        { text: "helping", correct: false }
      ],
      explanation: "Mesmo com o advérbio 'sometimes', 'Jill' (= She) exige '-s' no verbo: helps!"
    },
    {
      id: "q1_19",
      type: "q1",
      source: "Mission Survival (Ch. 1)",
      topic: "Adverbs of Frequency",
      skill: "Advérbio rarely",
      difficulty: 2,
      spinnerPronoun: "Leon (He)",
      spinnerTopic: "Frequency",
      prompt: "🎰 A roleta sorteou! Só 1 ou 2 vezes por ano:",
      sentence: "He ___ goes to the cinema.",
      speak: "He rarely goes to the cinema.",
      options: [
        { text: "rarely", correct: true },
        { text: "always", correct: false },
        { text: "usually", correct: false }
      ],
      explanation: "'Rarely' significa 'raramente' (quase nunca)!"
    },
    {
      id: "q1_20",
      type: "q1",
      source: "Dailyville Quest (M1)",
      topic: "Daily Routine",
      skill: "3ª pessoa (have -> has)",
      difficulty: 3,
      spinnerPronoun: "She",
      spinnerTopic: "Daily Routine",
      prompt: "🎰 A roleta sorteou! Verbo especial com 'She':",
      sentence: "She ___ lunch at 12 o'clock.",
      speak: "She has lunch at 12 o'clock.",
      options: [
        { text: "has", correct: true },
        { text: "have", correct: false },
        { text: "haves", correct: false }
      ],
      explanation: "O verbo 'have' é irregular na 3ª pessoa (He/She/It): vira 'has'!"
    }
  ];

  // 8 novas questões para Quest 2 (Baú vs. Lixeira — 4 Certas + 4 Erradas)
  const q2Acervo = [
    {
      id: "q2_13",
      type: "q2",
      source: "Dailyville Quest (Ch. 2)",
      topic: "3ª pessoa afirmativa",
      skill: "Concordância (He)",
      difficulty: 2,
      sentence: "He play basketball.",
      speak: "He play basketball.",
      isCorrect: false,
      correctionPrompt: "Para a Lixeira! Como corrigir?",
      correctionOptions: [
        { text: "He plays basketball.", correct: true },
        { text: "He playes basketball.", correct: false },
        { text: "He playing basketball.", correct: false }
      ],
      explanation: "Com 'He', o verbo 'play' (vogal + y) ganha '-s': He plays basketball."
    },
    {
      id: "q2_14",
      type: "q2",
      source: "Dailyville Quest (Ch. 2)",
      topic: "3ª pessoa plural",
      skill: "Sujeito plural (They)",
      difficulty: 2,
      sentence: "They plays video games.",
      speak: "They plays video games.",
      isCorrect: false,
      correctionPrompt: "Erro capturado! Qual é a frase certa?",
      correctionOptions: [
        { text: "They play video games.", correct: true },
        { text: "They playing video games.", correct: false },
        { text: "They does play video games.", correct: false }
      ],
      explanation: "Com 'They', o verbo permanece na forma base sem '-s': They play video games."
    },
    {
      id: "q2_15",
      type: "q2",
      source: "Worksheet 6º Ano C (Ex. 4a)",
      topic: "Forma Negativa",
      skill: "doesn't + verbo base",
      difficulty: 3,
      sentence: "Pedro doesn't go to school in the morning.",
      speak: "Pedro doesn't go to school in the morning.",
      isCorrect: true,
      explanation: "Tesouro! Com 'Pedro' (= He), usamos 'doesn't' e o verbo 'go' volta à forma normal."
    },
    {
      id: "q2_16",
      type: "q2",
      source: "Worksheet 6º Ano C (Ex. 4b)",
      topic: "Forma Interrogativa",
      skill: "Do + sujeito plural",
      difficulty: 3,
      sentence: "Do the students study English on Tuesday?",
      speak: "Do the students study English on Tuesday?",
      isCorrect: true,
      explanation: "Tesouro! 'The students' é plural (= They), então a pergunta começa com 'Do'."
    },
    {
      id: "q2_17",
      type: "q2",
      source: "Avaliação 4º Bimestre (Q5)",
      topic: "Advérbio + To Be",
      skill: "Posição do advérbio",
      difficulty: 3,
      sentence: "Chris is always ready.",
      speak: "Chris is always ready.",
      isCorrect: true,
      explanation: "Tesouro! Com o verbo 'to be' (is/am/are), o advérbio de frequência vem DEPOIS do verbo: is always!"
    },
    {
      id: "q2_18",
      type: "q2",
      source: "Avaliação 4º Bimestre (Q9)",
      topic: "Forma Negativa",
      skill: "doesn't vs don't",
      difficulty: 3,
      sentence: "Ada don't tell Leon everything.",
      speak: "Ada don't tell Leon everything.",
      isCorrect: false,
      correctionPrompt: "Para a Lixeira! Como fica a negativa com 'Ada'?",
      correctionOptions: [
        { text: "Ada doesn't tell Leon everything.", correct: true },
        { text: "Ada doesn't tells Leon everything.", correct: false },
        { text: "Ada isn't tell Leon everything.", correct: false }
      ],
      explanation: "'Ada' equivale a 'She', então a negativa usa 'doesn't' + verbo normal ('tell')."
    },
    {
      id: "q2_19",
      type: "q2",
      source: "Dailyville Quest (M3)",
      topic: "Advérbio + To Be",
      skill: "Posição do advérbio",
      difficulty: 3,
      sentence: "He never is late for school.",
      speak: "He never is late for school.",
      isCorrect: false,
      correctionPrompt: "Erro de posição! Onde entra 'never' com 'is'?",
      correctionOptions: [
        { text: "He is never late for school.", correct: true },
        { text: "He never are late for school.", correct: false },
        { text: "Never he is late for school.", correct: false }
      ],
      explanation: "Com o verbo 'to be' (is), o advérbio vem DEPOIS: He is never late for school."
    },
    {
      id: "q2_20",
      type: "q2",
      source: "Avaliação 4º Bimestre (Q7)",
      topic: "Daily Routine",
      skill: "Concordância (They)",
      difficulty: 2,
      sentence: "They brush their teeth every day.",
      speak: "They brush their teeth every day.",
      isCorrect: true,
      explanation: "Tesouro! Com 'They', o verbo 'brush' fica na forma normal sem '-es'."
    }
  ];

  // 8 novas questões para Quest 3 (Help Board Strike — Ordem de palavras)
  const q3Acervo = [
    {
      id: "q3_09",
      type: "q3",
      source: "Dailyville Quest (M2)",
      topic: "Adverbs of Frequency",
      skill: "Ordem (advérbio antes do verbo)",
      difficulty: 3,
      prompt: "🧠 Ordene a rotina com advérbio:",
      hintPt: "Eu sempre estudo inglês.",
      targetTokens: ["I", "always", "study", "English."],
      speak: "I always study English.",
      explanation: "Com verbos comuns (study), o advérbio de frequência vem ANTES do verbo: I always study."
    },
    {
      id: "q3_10",
      type: "q3",
      source: "Dailyville Quest (M2)",
      topic: "Adverbs + 3ª pessoa",
      skill: "Advérbio + verbo com -s",
      difficulty: 4,
      prompt: "🧠 Ordene a frase de rotina:",
      hintPt: "Ela geralmente joga vôlei.",
      targetTokens: ["She", "usually", "plays", "volleyball."],
      speak: "She usually plays volleyball.",
      explanation: "Advérbio antes do verbo ('usually') e verbo com '-s' para 'She' ('plays')!"
    },
    {
      id: "q3_11",
      type: "q3",
      source: "Dailyville Quest (M2)",
      topic: "Adverbs + 3ª pessoa",
      skill: "never + verbo com -s",
      difficulty: 4,
      prompt: "🧠 Ordene a frase sobre hábitos:",
      hintPt: "Ele nunca come peixe.",
      targetTokens: ["He", "never", "eats", "fish."],
      speak: "He never eats fish.",
      explanation: "Com 'He' e 'never', o verbo ainda recebe '-s': He never eats fish."
    },
    {
      id: "q3_12",
      type: "q3",
      source: "Dailyville Quest (M3)",
      topic: "Advérbio + To Be",
      skill: "To Be antes do advérbio",
      difficulty: 4,
      prompt: "🧠 Atenção ao verbo 'is'!",
      hintPt: "Ela está sempre feliz.",
      targetTokens: ["She", "is", "always", "happy."],
      speak: "She is always happy.",
      explanation: "Com o verbo 'to be' (is), o advérbio vem DEPOIS: She is always happy."
    },
    {
      id: "q3_13",
      type: "q3",
      source: "Worksheet 6º Ano C (Ex. 4c)",
      topic: "Forma Interrogativa",
      skill: "Does + sujeito + verbo base",
      difficulty: 4,
      prompt: "🧠 Monte a pergunta sobre a Ana:",
      hintPt: "A Ana acorda cedo?",
      targetTokens: ["Does", "Ana", "wake", "up", "early?"],
      speak: "Does Ana wake up early?",
      explanation: "Ana = She. Pergunta começa com 'Does' e o verbo 'wake up' fica na forma base!"
    },
    {
      id: "q3_14",
      type: "q3",
      source: "Worksheet 6º Ano C (Ex. 5a)",
      topic: "Forma Negativa",
      skill: "doesn't + verbo base",
      difficulty: 4,
      prompt: "🧠 Monte a frase negativa:",
      hintPt: "Ela não assiste TV de manhã.",
      targetTokens: ["She", "doesn't", "watch", "TV", "in", "the", "morning."],
      speak: "She doesn't watch TV in the morning.",
      explanation: "Na negativa com 'She', usamos 'doesn't' e 'watch' volta à forma base!"
    },
    {
      id: "q3_15",
      type: "q3",
      source: "Worksheet 6º Ano C (Ex. 5b)",
      topic: "Forma Interrogativa",
      skill: "Do + they + have",
      difficulty: 4,
      prompt: "🧠 Monte a pergunta sobre rotina:",
      hintPt: "Eles tomam café da manhã às 7 horas?",
      targetTokens: ["Do", "they", "have", "breakfast", "at", "7", "o'clock?"],
      speak: "Do they have breakfast at 7 o'clock?",
      explanation: "Pergunta com 'they': 'Do' + sujeito + verbo normal ('have') + complemento!"
    },
    {
      id: "q3_16",
      type: "q3",
      source: "Worksheet 6º Ano C (Ex. 5d)",
      topic: "Daily Routine",
      skill: "Frase coordenada (I)",
      difficulty: 3,
      prompt: "🧠 Monte a frase de rotina:",
      hintPt: "Eu estudo inglês e faço a tarefa.",
      targetTokens: ["I", "study", "English", "and", "do", "homework."],
      speak: "I study English and do homework.",
      explanation: "Com 'I', ambos os verbos ('study' e 'do') ficam na forma base!"
    }
  ];

  // Banco dedicado para a FASE PREPARATÓRIA (Campo de Treinamento — 6 desafios Nível 1-2)
  // Não consome as questões inéditas do Boss Fight!
  const trainingPool = [
    {
      id: "tr_01",
      type: "q1",
      difficulty: 1,
      spinnerPronoun: "I",
      spinnerTopic: "Warm-up",
      prompt: "🛡️ Treino 1 (Nível Fácil): Escolha a forma certa para 'I':",
      sentence: "I ___ to school every day.",
      speak: "I walk to school every day.",
      options: [
        { text: "walk", correct: true },
        { text: "walks", correct: false },
        { text: "walking", correct: false }
      ],
      explanation: "Ótimo começo! Com 'I / You / We / They', o verbo fica na forma normal: walk."
    },
    {
      id: "tr_02",
      type: "q1",
      difficulty: 1,
      spinnerPronoun: "She",
      spinnerTopic: "Warm-up",
      prompt: "🛡️ Treino 1 (Nível Fácil): Agora com 'She'!",
      sentence: "She ___ English at school.",
      speak: "She speaks English at school.",
      options: [
        { text: "speaks", correct: true },
        { text: "speak", correct: false },
        { text: "speaking", correct: false }
      ],
      explanation: "Isso mesmo! Na afirmativa com 'He / She / It', o verbo ganha '-s': speaks."
    },
    {
      id: "tr_03",
      type: "q2",
      difficulty: 2,
      sentence: "He wash his hands.",
      speak: "He wash his hands.",
      isCorrect: false,
      correctionPrompt: "Bom olho! Como corrigir com 'He'?",
      correctionOptions: [
        { text: "He washes his hands.", correct: true },
        { text: "He washs his hands.", correct: false },
        { text: "He washing his hands.", correct: false }
      ],
      explanation: "Verbos terminados em '-sh' (wash) ganham '-es' com He/She/It: washes!"
    },
    {
      id: "tr_04",
      type: "q2",
      difficulty: 2,
      sentence: "They study together.",
      speak: "They study together.",
      isCorrect: true,
      explanation: "Perfeito! Com 'They', o verbo 'study' fica na forma normal sem '-ies'."
    },
    {
      id: "tr_05",
      type: "q3",
      difficulty: 2,
      prompt: "🛡️ Treino Final: Monte a frase curta antes do Boss!",
      hintPt: "Ela joga futebol.",
      targetTokens: ["She", "plays", "soccer."],
      speak: "She plays soccer.",
      explanation: "Excelente! 'Play' (vogal + y) ganha '-s' com 'She': She plays soccer."
    },
    {
      id: "tr_06",
      type: "q3",
      difficulty: 2,
      prompt: "🛡️ Treino Final: Monte a pergunta curta!",
      hintPt: "Você estuda inglês?",
      targetTokens: ["Do", "you", "study", "English?"],
      speak: "Do you study English?",
      explanation: "Muito bem! Perguntas com 'you' começam com 'Do' + verbo normal."
    }
  ];

  return {
    q1Acervo,
    q2Acervo,
    q3Acervo,
    trainingPool
  };
})();
