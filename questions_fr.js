// База вопросов и топ-100 слов для французского языка (FR)
// Подключена к index.html как QUESTIONS_DB_FR и TOP_100_FRENCH_WORDS

const QUESTIONS_DB_FR = [
  /* ========================================================================
     TIER 0: A0 (22 ВОПРОСА)
     ======================================================================== */
  {
    id: "fr_a0_1",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Приветствия",
    prompt: "Как по-французски сказать «Здравствуйте / Добрый день»?",
    options: ["Bonjour", "Bonsoir", "Merci", "Pardon"],
    correct: 0,
    explanation: "«Bonjour» (бонжу́р) — универсальное вежливое приветствие утром и днём."
  },
  {
    id: "fr_a0_2",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Вежливость",
    prompt: "Как по-французски сказать «Спасибо»?",
    options: ["Merci", "De rien", "Salut", "Au revoir"],
    correct: 0,
    explanation: "«Merci» (мерси́) означает «Спасибо». В ответ часто говорят «De rien»."
  },
  {
    id: "fr_a0_3",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Вежливость",
    prompt: "Что отвечают на «Merci» (Не за что / Пожалуйста)?",
    options: ["De rien", "Pardon", "Bonne nuit", "Bonjour"],
    correct: 0,
    explanation: "«De rien» (дё рьен) переводится как «Не за что» в ответ на благодарность."
  },
  {
    id: "fr_a0_4",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Прощание",
    prompt: "Как сказать «До свидания» по-французски?",
    options: ["Au revoir", "Salut", "S'il vous plaît", "Oui"],
    correct: 0,
    explanation: "«Au revoir» (о рёвуа́р) — стандартное вежливое прощание."
  },
  {
    id: "fr_a0_5",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цифры",
    prompt: "Какое число идёт сразу после «un, deux, trois»?",
    options: ["Quatre", "Cinq", "Sept", "Dix"],
    correct: 0,
    explanation: "Счёт от 1 до 4: un (1), deux (2), trois (3), quatre (4)."
  },
  {
    id: "fr_a0_6",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цвета",
    prompt: "Как по-французски будет «Красный»?",
    options: ["Rouge", "Bleu", "Vert", "Noir"],
    correct: 0,
    explanation: "«Rouge» (руж) — красный цвет."
  },
  {
    id: "fr_a0_7",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда и напитки",
    prompt: "Что означает слово «Le pain»?",
    options: ["Хлеб", "Сыр", "Вода", "Молоко"],
    correct: 0,
    explanation: "«Le pain» (лё пэн) — хлеб, «le fromage» — сыр, «le lait» — молоко."
  },
  {
    id: "fr_a0_8",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Être",
    prompt: "Вставь правильную форму глагола «être» (быть):",
    subprompt: "Je _____ étudiant à Lyon. (Я студент в Лионе)",
    options: ["suis", "es", "est", "sommes"],
    correct: 0,
    explanation: "Для местоимения «je» форма глагола «être» — «suis» (же сюи́)."
  },
  {
    id: "fr_a0_9",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Avoir",
    prompt: "Вставь правильную форму глагола «avoir» (иметь):",
    subprompt: "Tu _____ un chien noir. (У тебя есть чёрная собака)",
    options: ["as", "ai", "a", "avons"],
    correct: 0,
    explanation: "Спряжение «avoir»: j'ai, tu as, il/elle a, nous avons."
  },
  {
    id: "fr_a0_10",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Артикли",
    prompt: "Выбери правильный неопределённый артикль для слова женского рода:",
    subprompt: "C'est _____ maison blanche.",
    options: ["une", "un", "le", "des"],
    correct: 0,
    explanation: "«Maison» (дом) во французском языке женского рода — «une maison»."
  },
  {
    id: "fr_a0_11",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Отрицание",
    prompt: "Как правильно построить отрицание с частицами «ne ... pas»?",
    subprompt: "Je _____ parle _____ espagnol.",
    options: ["ne ... pas", "pas ... ne", "non ... pas", "ne ... non"],
    correct: 0,
    explanation: "Отрицание во французском окружает глагол: «ne» перед глаголом, «pas» после него."
  },
  {
    id: "fr_a0_12",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <circle cx="65" cy="52" r="23" fill="#f59e0b"/>
            <polygon points="44,38 48,16 59,32" fill="#f59e0b"/>
            <polygon points="86,38 82,16 71,32" fill="#f59e0b"/>
            <circle cx="57" cy="48" r="3" fill="#0f172a"/>
            <circle cx="73" cy="48" r="3" fill="#0f172a"/>
            <polygon points="62,55 68,55 65,59" fill="#fb7185"/>
          </svg>`,
    prompt: "Кто изображён на картинке?",
    options: ["Le chat", "Le chien", "L'oiseau", "Le poisson"],
    correct: 0,
    explanation: "На рисунке кот — «le chat» (буква t на конце не читается)."
  },
  {
    id: "fr_a0_13",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <circle cx="65" cy="52" r="24" fill="#ef4444"/>
            <path d="M65 28 Q68 16 76 14" stroke="#92400e" stroke-width="4" fill="none" stroke-linecap="round"/>
            <ellipse cx="75" cy="22" rx="9" ry="5" fill="#22c55e" transform="rotate(-25 75 22)"/>
          </svg>`,
    prompt: "Как называется этот фрукт и какого он цвета?",
    options: ["La pomme rouge", "La maison bleue", "Le livre vert", "Le pain blanc"],
    correct: 0,
    explanation: "«La pomme» — яблоко, «rouge» — красное."
  },
  {
    id: "fr_a0_14",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <rect x="40" y="34" width="42" height="36" rx="6" fill="#f1f5f9"/>
            <path d="M82 40 h10 a8 8 0 0 1 0 18 h-10" fill="none" stroke="#f1f5f9" stroke-width="4"/>
            <ellipse cx="61" cy="36" rx="18" ry="4" fill="#78350f"/>
            <path d="M52 24 Q55 17 52 12 M66 24 Q69 17 66 12" stroke="#94a3b8" stroke-width="2.5" fill="none" stroke-linecap="round"/>
          </svg>`,
    prompt: "Что налито в горячую чашку?",
    options: ["Le café", "L'eau", "Le lait", "Le jus"],
    correct: 0,
    explanation: "На картинке горячий кофе — «le café»."
  },
  {
    id: "fr_a0_15",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0",
    svg: `<svg width="110" height="100" viewBox="0 0 110 100">
            <circle cx="55" cy="50" r="40" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
            <text x="55" y="21" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">12</text>
            <text x="85" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">3</text>
            <text x="55" y="85" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">6</text>
            <text x="25" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">9</text>
            <line x1="55" y1="50" x2="74" y2="50" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/>
            <line x1="55" y1="50" x2="55" y2="24" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
            <circle cx="55" cy="50" r="3.5" fill="#38bdf8"/>
          </svg>`,
    prompt: "Который час показывают часы?",
    options: ["Il est trois heures", "Il est cinq heures", "Il est dix heures", "Il est une heure"],
    correct: 0,
    explanation: "Стрелки показывают ровно 3:00 — «Il est trois heures»."
  },
  {
    id: "fr_a0_audio_1",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Приветствие",
    prompt: "Послушай фразу и выбери правильный перевод:",
    audioText: "Salut, comment ça va ?",
    options: ["Привет, как дела?", "Добрый вечер, как тебя зовут?", "Извините, который час?", "Спасибо, до завтра!"],
    correct: 0,
    explanation: "«Salut, comment ça va ?» — неформальное «Привет, как дела?»."
  },
  {
    id: "fr_a0_audio_2",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Знакомство",
    prompt: "Что говорит диктор?",
    audioText: "Je m'appelle Lucas et j'habite à Paris.",
    options: [
      "Меня зовут Люка, и я живу в Париже.",
      "Моего брата зовут Люка, он работает в Лионе.",
      "Я учу французский язык в Париже.",
      "Люка — мой лучший друг из Франции."
    ],
    correct: 0,
    explanation: "«Je m'appelle Lucas et j'habite à Paris» — Меня зовут Люка, и я живу в Париже."
  },
  {
    id: "fr_a0_audio_3",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Цифры",
    prompt: "Сколько кошек дома у диктора?",
    audioText: "J'ai sept chats à la maison.",
    options: ["7", "6", "8", "10"],
    correct: 0,
    explanation: "«Sept» (сет) — семь (7)."
  },
  {
    id: "fr_a0_audio_4",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Кафе",
    prompt: "Что заказывает гость?",
    audioText: "Un croissant et un thé chaud, s'il vous plaît.",
    options: [
      "Круассан и горячий чай, пожалуйста.",
      "Хлеб с сыром и кофе с молоком.",
      "Апельсиновый сок и яблочный пирог.",
      "Бутылку холодной воды, пожалуйста."
    ],
    correct: 0,
    explanation: "«Un croissant et un thé chaud, s'il vous plaît» — Круассан и горячий чай, пожалуйста."
  },
  {
    id: "fr_a0_build_1",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • База",
    prompt: "Собери на французском: «Я говорю немного по-французски»",
    words: ["un", "français", "Je", "peu", "parle", "beaucoup", "es"],
    answer: ["Je", "parle", "un", "peu", "français"],
    explanation: "«Je parle un peu français» — Я немного говорю по-французски."
  },
  {
    id: "fr_a0_build_2",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Кафе",
    prompt: "Собери на французском: «Кофе с молоком, пожалуйста»",
    words: ["lait", "vous", "Un", "plaît", "au", "café", "s'il", "eau", "du"],
    answer: ["Un", "café", "au", "lait", "s'il", "vous", "plaît"],
    explanation: "«Un café au lait, s'il vous plaît» — Один кофе с молоком, пожалуйста."
  },
  {
    id: "fr_a0_build_3",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Животные",
    prompt: "Собери на французском: «У меня есть чёрный кот»",
    words: ["chat", "J'ai", "noir", "un", "noire", "chien", "une"],
    answer: ["J'ai", "un", "chat", "noir"],
    explanation: "«J'ai un chat noir» — прилагательное цвета ставится после существительного."
  },

  /* ========================================================================
     TIER 1: A1 (20 ВОПРОСОВ)
     ======================================================================== */
  {
    id: "fr_a1_1",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Магазин",
    prompt: "Как спросить в магазине «Сколько это стоит?»?",
    options: ["C'est combien ?", "Où est la gare ?", "Quelle heure est-il ?", "Comment vous appelez-vous ?"],
    correct: 0,
    explanation: "«C'est combien ?» (или «Combien ça coûte ?») — Сколько это стоит?"
  },
  {
    id: "fr_a1_2",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Ресторан",
    prompt: "Как попросить счёт у официанта?",
    options: ["L'addition, s'il vous plaît", "La carte, s'il vous plaît", "La clé, s'il vous plaît", "La table, s'il vous plaît"],
    correct: 0,
    explanation: "«L'addition» (ладисьо́н) — счёт в кафе или ресторане."
  },
  {
    id: "fr_a1_3",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Погода",
    prompt: "Что означает фраза «Il pleut aujourd'hui»?",
    options: ["Сегодня идёт дождь", "Сегодня очень жарко", "Сегодня светит солнце", "Сегодня идёт снег"],
    correct: 0,
    explanation: "«Il pleut» (от глагола «pleuvoir») означает «Идёт дождь»."
  },
  {
    id: "fr_a1_4",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Время",
    prompt: "Что означает слово «Demain»?",
    options: ["Завтра", "Сегодня", "Вчера", "Всегда"],
    correct: 0,
    explanation: "«Aujourd'hui» — сегодня, «demain» — завтра, «hier» — вчера."
  },
  {
    id: "fr_a1_5",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Состояние",
    prompt: "Как по-французски сказать «Я голоден / хочу есть»?",
    options: ["J'ai faim", "J'ai soif", "J'ai froid", "J'ai chaud"],
    correct: 0,
    explanation: "Ощущения во французском строятся через «avoir»: «j'ai faim» (хочу есть), «j'ai soif» (хочу пить)."
  },
  {
    id: "fr_a1_6",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Покупки",
    prompt: "Как сказать «Я плачу картой»?",
    options: ["Je paie par carte", "Je paie en espèces", "J'achète un billet", "Je cherche la caisse"],
    correct: 0,
    explanation: "«Par carte» — банковской картой, «en espèces» — наличными."
  },
  {
    id: "fr_a1_7",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Глагол Aller",
    prompt: "Выбери правильную форму глагола «aller» (идти/ехать):",
    subprompt: "Nous _____ au musée demain matin.",
    options: ["allons", "vais", "vas", "vont"],
    correct: 0,
    explanation: "Спряжение «aller»: je vais, tu vas, il/elle va, nous allons, vous allez, ils vont."
  },
  {
    id: "fr_a1_8",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Частичный артикль",
    prompt: "Вставь правильный частичный артикль («Я пью воду»):",
    subprompt: "Je bois _____ eau froide.",
    options: ["de l'", "du", "de la", "des"],
    correct: 0,
    explanation: "Перед существительным на гласную или немую «h» («eau») частичный артикль имеет форму «de l'»."
  },
  {
    id: "fr_a1_9",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Направление (à + le)",
    prompt: "Выбери правильную стяжённую форму («Мы идём в парк»):",
    subprompt: "Les enfants jouent _____ parc.",
    options: ["au", "à le", "du", "en le"],
    correct: 0,
    explanation: "Предлог «à» и артикль мужского рода «le» всегда сливаются в «au»."
  },
  {
    id: "fr_a1_10",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Глагол Faire",
    prompt: "Вставь форму глагола «faire» (делать) для «vous»:",
    subprompt: "Qu'est-ce que vous _____ ce week-end ?",
    options: ["faites", "faisez", "faisons", "font"],
    correct: 0,
    explanation: "У глагола «faire» особая форма для «vous» — «vous faites» (без окончания -ez!)."
  },
  {
    id: "fr_a1_11",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Вопросы",
    prompt: "Выбери правильную форму «какой / какая» перед словом женского рода:",
    subprompt: "_____ heure est-il ?",
    options: ["Quelle", "Quel", "Quels", "Quelles"],
    correct: 0,
    explanation: "«Heure» (час) — слово женского рода единственного числа, поэтому «Quelle heure»."
  },
  {
    id: "fr_a1_12",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Знак",
    svg: `<svg width="120" height="96" viewBox="0 0 120 96">
            <rect x="15" y="28" width="90" height="42" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
            <text x="60" y="56" fill="#fbbf24" font-size="16" font-weight="bold" text-anchor="middle">SORTIE</text>
          </svg>`,
    prompt: "Что означает слово «SORTIE» на табличке?",
    options: ["Выход", "Вход", "Касса", "Закрыто"],
    correct: 0,
    explanation: "«Sortie» — выход (от глагола «sortir»), «entrée» — вход."
  },
  {
    id: "fr_a1_13",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Направление",
    svg: `<svg width="110" height="90" viewBox="0 0 110 90">
            <rect x="15" y="15" width="80" height="60" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
            <path d="M72 45 H38 M50 33 L36 45 L50 57" fill="none" stroke="#fbbf24" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>`,
    prompt: "Куда указывает стрелка на знаке?",
    options: ["À gauche", "À droite", "Tout droit", "En haut"],
    correct: 0,
    explanation: "«À gauche» — налево, «à droite» — направо, «tout droit» — прямо."
  },
  {
    id: "fr_a1_14",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Время",
    svg: `<svg width="110" height="100" viewBox="0 0 110 100">
            <circle cx="55" cy="50" r="40" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
            <text x="55" y="21" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">12</text>
            <text x="85" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">3</text>
            <text x="55" y="85" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">6</text>
            <text x="25" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">9</text>
            <line x1="55" y1="50" x2="71" y2="66" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/>
            <line x1="55" y1="50" x2="55" y2="75" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
            <circle cx="55" cy="50" r="3.5" fill="#38bdf8"/>
          </svg>`,
    prompt: "Который час показывают часы?",
    options: ["Il est quatre heures et demie", "Il est six heures et quart", "Il est trois heures pile", "Il est cinq heures moins le quart"],
    correct: 0,
    explanation: "Часовая стрелка между 4 и 5, минутная на 6 — половина пятого: «Il est quatre heures et demie»."
  },
  {
    id: "fr_a1_audio_1",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Город",
    prompt: "Что ищет человек?",
    audioText: "Pardon, où est la station de métro la plus proche ?",
    options: ["Ближайшую станцию метро", "Железнодорожный вокзал", "Круглосуточную аптеку", "Центральный музей"],
    correct: 0,
    explanation: "«La station de métro la plus proche» — ближайшая станция метро."
  },
  {
    id: "fr_a1_audio_2",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Повседневность",
    prompt: "Во сколько она обычно встаёт?",
    audioText: "En semaine, je me lève à sept heures et demie.",
    options: ["В 7:30", "В 7:00", "В 8:30", "В 6:30"],
    correct: 0,
    explanation: "«À sept heures et demie» — в семь тридцать."
  },
  {
    id: "fr_a1_audio_3",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Транспорт",
    prompt: "На чём он добирается до работы?",
    audioText: "D'habitude, je vais au bureau en train.",
    options: ["На поезде", "На автобусе", "На велосипеде", "Пешком"],
    correct: 0,
    explanation: "«Je vais au bureau en train» — Я езжу в офис на поезде."
  },
  {
    id: "fr_a1_build_1",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Город",
    prompt: "Собери на французском: «Извините, где находится вокзал?»",
    words: ["gare", "où", "la", "est", "Excusez-moi", "le", "quand"],
    answer: ["Excusez-moi", "où", "est", "la", "gare"],
    explanation: "«Excusez-moi, où est la gare ?» — Извините, где находится вокзал?"
  },
  {
    id: "fr_a1_build_2",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Ближайшее будущее",
    prompt: "Собери на французском: «Завтра мы собираемся пойти в кино»",
    words: ["cinéma", "aller", "Demain", "au", "allons", "nous", "hier", "à"],
    answer: ["Demain", "nous", "allons", "aller", "au", "cinéma"],
    explanation: "«Demain nous allons aller au cinéma» — конструкция Futur proche: «aller + инфинитив»."
  },
  {
    id: "fr_a1_build_3",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Привычки",
    prompt: "Собери на французском: «Я не люблю вставать рано»",
    words: ["tôt", "pas", "Je", "lever", "n'aime", "me", "tard", "se"],
    answer: ["Je", "n'aime", "pas", "me", "lever", "tôt"],
    explanation: "«Je n'aime pas me lever tôt» — Я не люблю вставать рано."
  },

  /* ========================================================================
     TIER 2: A2–B1 (18 ВОПРОСОВ)
     ======================================================================== */
  {
    id: "fr_b1_1",
    tier: 2,
    type: "translate",
    typeLabel: "Лексика A2–B1 • Ложные друзья",
    prompt: "Что означает французское слово «La librairie»?",
    options: ["Книжный магазин", "Библиотека", "Типография", "Канцелярский отдел"],
    correct: 0,
    explanation: "«La librairie» — книжный магазин (где книги покупают), а «библиотека» — «la bibliothèque»."
  },
  {
    id: "fr_b1_2",
    tier: 2,
    type: "translate",
    typeLabel: "Лексика A2–B1 • Ложные друзья",
    prompt: "Что означает наречие «Actuellement»?",
    options: ["В настоящее время / сейчас", "На самом деле", "Внезапно", "Обычно"],
    correct: 0,
    explanation: "«Actuellement» переводится как «сейчас / в наши дни» (а «на самом деле» — «en fait / en réalité»)."
  },
  {
    id: "fr_b1_3",
    tier: 2,
    type: "translate",
    typeLabel: "Лексика A2–B1 • Идиомы",
    prompt: "Что означает выражение «Avoir le coup de foudre»?",
    options: [
      "Влюбиться с первого взгляда",
      "Попасть под сильную грозу",
      "Сильно испугаться шума",
      "Принять поспешное решение"
    ],
    correct: 0,
    explanation: "«Le coup de foudre» (буквально «удар молнии») — любовь с первого взгляда."
  },
  {
    id: "fr_b1_4",
    tier: 2,
    type: "translate",
    typeLabel: "Лексика A2–B1 • Деньги",
    prompt: "Что означает «La monnaie» в фразе «Voici votre monnaie» на кассе?",
    options: ["Ваша сдача / мелочь", "Ваш чек", "Ваша скидка", "Ваша банковская карта"],
    correct: 0,
    explanation: "«La monnaie» на кассе означает сдачу (или мелкие монеты)."
  },
  {
    id: "fr_b1_5",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Passé composé",
    prompt: "Выбери правильный вспомогательный глагол для глагола движения «partir»:",
    subprompt: "Hier matin, Claire _____ partie très tôt.",
    options: ["est", "a", "était", "sera"],
    correct: 0,
    explanation: "Глагол «partir» (уезжать/уходить) в Passé composé спрягается с «être», и причастие согласуется с родом: «est partie»."
  },
  {
    id: "fr_b1_6",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Imparfait vs Passé composé",
    prompt: "Выбери правильную форму привычного действия в прошлом:",
    subprompt: "Quand j'étais petit, je _____ au football chaque dimanche.",
    options: ["jouais", "ai joué", "jouerai", "joue"],
    correct: 0,
    explanation: "Повторяющиеся действия и привычки в прошлом описываются через Imparfait: «je jouais»."
  },
  {
    id: "fr_b1_7",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Местоимение Y",
    prompt: "Замени обстоятельство места («Tu vas à Lyon ?» — «Да, я туда еду»):",
    subprompt: "Tu vas à Lyon ce week-end ? — Oui, j'_____ vais demain.",
    options: ["y", "en", "le", "lui"],
    correct: 0,
    explanation: "Местоимение «y» заменяет место, вводимое предлогами à / en / dans / sur («туда / там»)."
  },
  {
    id: "fr_b1_8",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Местоимение En",
    prompt: "Выбери правильное местоимение для количества («У меня есть три брата» → «У меня их три»):",
    subprompt: "Tu as des pommes ? — Oui, j'_____ ai quatre.",
    options: ["en", "y", "les", "leur"],
    correct: 0,
    explanation: "Когда указано точное количество или частичный артикль («des pommes»), существительное заменяется на «en»."
  },
  {
    id: "fr_b1_9",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Subjonctif présent",
    prompt: "Выбери форму Subjonctif после «Il faut que...» («Нужно, чтобы ты пошёл туда»):",
    subprompt: "Il faut que tu _____ chez le médecin aujourd'hui.",
    options: ["ailles", "vas", "iras", "allais"],
    correct: 0,
    explanation: "После безличного «il faut que» требуется Subjonctif; от глагола «aller» для «tu» — «que tu ailles»."
  },
  {
    id: "fr_b1_10",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Depuis vs Pendant",
    prompt: "Вставь правильный предлог для действия, которое началось в прошлом и длится до сих пор:",
    subprompt: "J'habite à Nice _____ trois ans. (Я живу в Ницце уже 3 года)",
    options: ["depuis", "pendant", "pour", "il y a"],
    correct: 0,
    explanation: "С настоящим временем для действия, которое всё ещё продолжается, используется «depuis»."
  },
  {
    id: "fr_b1_11",
    tier: 2,
    type: "visual",
    typeLabel: "Картинка B1 • Билет SNCF",
    svg: `<svg width="240" height="92" viewBox="0 0 240 92">
            <rect x="6" y="6" width="228" height="80" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
            <text x="18" y="28" fill="#38bdf8" font-size="11" font-weight="bold">SNCF • BILLET DE TRAIN</text>
            <text x="18" y="48" fill="#f1f5f9" font-size="12" font-weight="bold">PARIS → LYON</text>
            <text x="18" y="68" fill="#fbbf24" font-size="11">DÉPART: 14:30 • VOIE: 4</text>
          </svg>`,
    prompt: "Посмотри на билет: во сколько отправление и с какого пути?",
    options: [
      "В 14:30 с 4-го пути",
      "В 4:30 с 14-го пути",
      "В 14:30 из Лиона в Париж",
      "Поезд прибывает на 4-й путь"
    ],
    correct: 0,
    explanation: "«Départ» — отправление (14:30), «Voie» — путь / платформа (4)."
  },
  {
    id: "fr_b1_12",
    tier: 2,
    type: "visual",
    typeLabel: "Картинка B1 • Счёт в кафе",
    svg: `<svg width="230" height="98" viewBox="0 0 230 98">
            <rect x="10" y="6" width="210" height="86" rx="8" fill="#f8fafc"/>
            <text x="22" y="25" fill="#0f172a" font-size="11" font-weight="bold">L'ADDITION (СЧЁТ)</text>
            <text x="22" y="44" fill="#334155" font-size="11">2x Quiche lorraine ..... 24,00 €</text>
            <text x="22" y="60" fill="#334155" font-size="11">Service compris .........  2,00 €</text>
            <text x="22" y="80" fill="#0f172a" font-size="12" font-weight="bold">TOTAL: 26,00 €</text>
          </svg>`,
    prompt: "Что означает строка «Service compris» в чеке?",
    options: [
      "Обслуживание (чаевые) уже включено в счёт",
      "Скидка для постоянных гостей",
      "Оплата только наличными",
      "Напитки не входят в стоимость"
    ],
    correct: 0,
    explanation: "«Service compris» — обслуживание уже включено в итоговую сумму счёта."
  },
  {
    id: "fr_b1_audio_1",
    tier: 2,
    type: "audio",
    typeLabel: "Аудирование A2–B1 • Прошлое",
    prompt: "Послушай фразу и выбери правильный перевод:",
    audioText: "Le week-end dernier, nous sommes allés à la montagne.",
    options: [
      "В прошлые выходные мы ездили в горы.",
      "В следующие выходные мы поедем на море.",
      "Каждые выходные мы гуляем в парке.",
      "Вчера вечером мы вернулись из отпуска."
    ],
    correct: 0,
    explanation: "«Le week-end dernier, nous sommes allés à la montagne» — В прошлые выходные мы ездили в горы."
  },
  {
    id: "fr_b1_audio_2",
    tier: 2,
    type: "audio",
    typeLabel: "Аудирование A2–B1 • Планы",
    prompt: "Что планируют друзья?",
    audioText: "S'il fait beau demain, nous ferons un pique-nique dans le parc.",
    options: [
      "Если завтра будет хорошая погода, они устроят пикник в парке.",
      "Если завтра пойдёт дождь, они пойдут в музей.",
      "Вчера была отличная погода, и они гуляли в парке.",
      "Они надеются поехать на пляж в следующие выходные."
    ],
    correct: 0,
    explanation: "«S'il fait beau demain, nous ferons un pique-nique dans le parc» — реальное условие 1-го типа."
  },
  {
    id: "fr_b1_audio_3",
    tier: 2,
    type: "audio",
    typeLabel: "Аудирование A2–B1 • Опоздание",
    prompt: "Почему собеседник извиняется?",
    audioText: "Désolé pour le retard, il y avait beaucoup de circulation en ville.",
    options: [
      "Из-за плотного движения (пробок) в городе",
      "Потому что проспал и не услышал будильник",
      "Потому что перепутал время встречи",
      "Потому что поезд отменили из-за дождя"
    ],
    correct: 0,
    explanation: "«Désolé pour le retard, il y avait beaucoup de circulation» — Извините за опоздание, были сильные пробки."
  },
  {
    id: "fr_b1_build_1",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Passé composé",
    prompt: "Собери на французском: «Вчера вечером мы ходили в ресторан»",
    words: ["restaurant", "allés", "Hier", "au", "sommes", "soir", "nous", "avons", "allé"],
    answer: ["Hier", "soir", "nous", "sommes", "allés", "au", "restaurant"],
    explanation: "«Hier soir nous sommes allés au restaurant» — глагол «aller» спрягается с «être», причастие во мн. ч. («allés»)."
  },
  {
    id: "fr_b1_build_2",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Цель",
    prompt: "Собери на французском: «Я учу французский, чтобы работать в Париже»",
    words: ["Paris", "travailler", "J'étudie", "à", "pour", "français", "le", "par", "en"],
    answer: ["J'étudie", "le", "français", "pour", "travailler", "à", "Paris"],
    explanation: "«J'étudie le français pour travailler à Paris» — цель выражается через «pour + инфинитив», с городами ставится «à»."
  },
  {
    id: "fr_b1_build_3",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Subjonctif",
    prompt: "Собери на французском: «Нужно, чтобы ты пришёл вовремя»",
    words: ["l'heure", "tu", "faut", "que", "Il", "viennes", "à", "viens", "en"],
    answer: ["Il", "faut", "que", "tu", "viennes", "à", "l'heure"],
    explanation: "«Il faut que tu viennes à l'heure» — после «il faut que» используется Subjonctif («viennes»), а «вовремя» = «à l'heure»."
  },

  /* ========================================================================
     ДОПОЛНЕНИЕ: TIER 0 — A0 (+30 ВОПРОСОВ)
     ======================================================================== */
  {
    id: "fr_a0_16",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Приветствия",
    prompt: "Как пожелать собеседнику «Спокойной ночи»?",
    options: ["Bonne nuit", "Bonjour", "Bon appétit", "Bonne journée"],
    correct: 0,
    explanation: "«Bonne nuit» (бон нюи́) говорят перед сном."
  },
  {
    id: "fr_a0_17",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Вежливость",
    prompt: "Как сказать «Извините / Простите» (обращаясь вежливо)?",
    options: ["Excusez-moi", "Merci beaucoup", "À bientôt", "Très bien"],
    correct: 0,
    explanation: "«Excusez-moi» (экскюзе́-муа) или «Pardon» используется для извинения или обращения."
  },
  {
    id: "fr_a0_18",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Прощание",
    prompt: "Что означает фраза «À bientôt»?",
    options: ["До скорого", "Доброе утро", "Приятного аппетита", "Очень приятно"],
    correct: 0,
    explanation: "«À bientôt» (а бьянто́) — «До скорой встречи / Увидимся скоро»."
  },
  {
    id: "fr_a0_19",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Знакомство",
    prompt: "Что говорят при знакомстве («Очень приятно»)?",
    options: ["Enchanté", "Merci", "Salut", "Pardon"],
    correct: 0,
    explanation: "«Enchanté» (муж.) / «Enchantée» (жен.) — «Очень приятно познакомиться»."
  },
  {
    id: "fr_a0_20",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цифры",
    prompt: "Как по-французски будет число «5»?",
    options: ["Cinq", "Six", "Dix", "Deux"],
    correct: 0,
    explanation: "«Cinq» (сэнк) — пять (5)."
  },
  {
    id: "fr_a0_21",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цифры",
    prompt: "Какое число означает слово «Huit»?",
    options: ["8", "6", "9", "10"],
    correct: 0,
    explanation: "«Huit» (юи́т) — восемь (8)."
  },
  {
    id: "fr_a0_22",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цифры",
    prompt: "Как по-французски будет число «10»?",
    options: ["Dix", "Douze", "Deux", "Vingt"],
    correct: 0,
    explanation: "«Dix» (дис) — десять (10)."
  },
  {
    id: "fr_a0_23",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цвета",
    prompt: "Как по-французски сказать «Синий / голубой»?",
    options: ["Bleu", "Vert", "Jaune", "Blanc"],
    correct: 0,
    explanation: "«Bleu» (блё) — синий или голубой цвет."
  },
  {
    id: "fr_a0_24",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цвета",
    prompt: "Какой цвет по-французски называется «Vert»?",
    options: ["Зелёный", "Жёлтый", "Чёрный", "Серый"],
    correct: 0,
    explanation: "«Vert» (вер) — зелёный цвет."
  },
  {
    id: "fr_a0_25",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цвета",
    prompt: "Как по-французски будет «Белый»?",
    options: ["Blanc", "Noir", "Gris", "Marron"],
    correct: 0,
    explanation: "«Blanc» (блан) — белый, «blanche» — белая."
  },
  {
    id: "fr_a0_26",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Семья",
    prompt: "Как по-французски сказать «Мать и отец»?",
    options: ["La mère et le père", "La sœur et le frère", "La fille et le fils", "La tante et l'oncle"],
    correct: 0,
    explanation: "«La mère» — мать, «le père» — отец."
  },
  {
    id: "fr_a0_27",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Дни недели",
    prompt: "Какой день недели по-французски называется «Lundi»?",
    options: ["Понедельник", "Вторник", "Пятница", "Воскресенье"],
    correct: 0,
    explanation: "«Lundi» (лянди́) — понедельник."
  },
  {
    id: "fr_a0_28",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Определённый артикль",
    prompt: "Выбери артикль перед гласной (выпадение гласной):",
    subprompt: "_____ eau est très fraîche.",
    options: ["L'", "Le", "La", "Les"],
    correct: 0,
    explanation: "Перед словами на гласную или немую «h» артикли «le / la» сокращаются до «l'»: «l'eau»."
  },
  {
    id: "fr_a0_29",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Множественное число",
    prompt: "Выбери правильный артикль множественного числа:",
    subprompt: "_____ livres sont sur la table.",
    options: ["Les", "Le", "La", "Un"],
    correct: 0,
    explanation: "Во множественном числе для обоих родов используется определённый артикль «les»."
  },
  {
    id: "fr_a0_30",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол S'appeler",
    prompt: "Вставь правильную форму глагола «s'appeler» (зваться):",
    subprompt: "Il _____ Thomas.",
    options: ["s'appelle", "m'appelle", "t'appelles", "s'appellent"],
    correct: 0,
    explanation: "Для 3-го лица ед. числа («il / elle») форма — «s'appelle»."
  },
  {
    id: "fr_a0_31",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Être",
    prompt: "Выбери правильную форму глагола «être» для «nous»:",
    subprompt: "Nous _____ prêts pour le voyage.",
    options: ["sommes", "êtes", "sont", "suis"],
    correct: 0,
    explanation: "Для «nous» форма глагола «être» — «nous sommes»."
  },
  {
    id: "fr_a0_32",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Avoir",
    prompt: "Выбери правильную форму глагола «avoir» для «ils»:",
    subprompt: "Ils _____ une grande maison.",
    options: ["ont", "avons", "avez", "a"],
    correct: 0,
    explanation: "Для 3-го лица множественного числа («ils / elles») — «ont» (ильз он)."
  },
  {
    id: "fr_a0_33",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Род прилагательных",
    prompt: "Выбери правильную форму прилагательного женского рода:",
    subprompt: "C'est une _____ ville. (Маленький город)",
    options: ["petite", "petit", "petits", "petites"],
    correct: 0,
    explanation: "Слово «ville» (город) женского рода, поэтому к «petit» добавляется «-e»: «petite»."
  },
  {
    id: "fr_a0_34",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <circle cx="65" cy="45" r="20" fill="#fbbf24"/>
            <g stroke="#fbbf24" stroke-width="3.5" stroke-linecap="round">
              <line x1="65" y1="11" x2="65" y2="19"/>
              <line x1="65" y1="71" x2="65" y2="79"/>
              <line x1="31" y1="45" x2="39" y2="45"/>
              <line x1="91" y1="45" x2="99" y2="45"/>
              <line x1="41" y1="21" x2="47" y2="27"/>
              <line x1="83" y1="63" x2="89" y2="69"/>
              <line x1="89" y1="21" x2="83" y2="27"/>
              <line x1="47" y1="63" x2="41" y2="69"/>
            </g>
          </svg>`,
    prompt: "Что изображено на картинке?",
    options: ["Le soleil", "La lune", "L'eau", "La maison"],
    correct: 0,
    explanation: "«Le soleil» (лё соле́й) — солнце, «la lune» — луна."
  },
  {
    id: "fr_a0_35",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <polygon points="65,14 28,44 102,44" fill="#fb7185"/>
            <rect x="38" y="44" width="54" height="36" fill="#e2e8f0"/>
            <rect x="58" y="56" width="14" height="24" fill="#0284c7"/>
          </svg>`,
    prompt: "Как по-французски называется это здание?",
    options: ["La maison", "Le chat", "L'arbre", "Le livre"],
    correct: 0,
    explanation: "«La maison» — дом."
  },
  {
    id: "fr_a0_36",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <rect x="34" y="22" width="62" height="46" rx="4" fill="#38bdf8"/>
            <line x1="65" y1="22" x2="65" y2="68" stroke="#0f172a" stroke-width="3"/>
            <line x1="42" y1="34" x2="58" y2="34" stroke="#0f172a" stroke-width="2.5"/>
            <line x1="42" y1="44" x2="58" y2="44" stroke="#0f172a" stroke-width="2.5"/>
            <line x1="72" y1="34" x2="88" y2="34" stroke="#0f172a" stroke-width="2.5"/>
            <line x1="72" y1="44" x2="88" y2="44" stroke="#0f172a" stroke-width="2.5"/>
          </svg>`,
    prompt: "Какой предмет нарисован на картинке?",
    options: ["Le livre", "La fenêtre", "La porte", "La table"],
    correct: 0,
    explanation: "На рисунке открытая книга — «le livre»."
  },
  {
    id: "fr_a0_37",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Часы",
    svg: `<svg width="110" height="100" viewBox="0 0 110 100">
            <circle cx="55" cy="50" r="40" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
            <text x="55" y="21" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">12</text>
            <text x="85" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">3</text>
            <text x="55" y="85" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">6</text>
            <text x="25" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">9</text>
            <line x1="55" y1="50" x2="27" y2="50" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/>
            <line x1="55" y1="50" x2="55" y2="23" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
            <circle cx="55" cy="50" r="3.5" fill="#38bdf8"/>
          </svg>`,
    prompt: "Который час показывают часы?",
    options: ["Il est neuf heures", "Il est six heures", "Il est midi", "Il est trois heures"],
    correct: 0,
    explanation: "Часовая стрелка на 9, минутная на 12 — ровно 9:00: «Il est neuf heures»."
  },
  {
    id: "fr_a0_audio_5",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Семья",
    prompt: "О ком говорит диктор?",
    audioText: "Ma sœur a douze ans.",
    options: ["Моей сестре 12 лет.", "Моему брату 12 лет.", "Моей маме 20 лет.", "Моему сыну 10 лет."],
    correct: 0,
    explanation: "«Ma sœur a douze ans» — Моей сестре двенадцать лет."
  },
  {
    id: "fr_a0_audio_6",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Цвета",
    prompt: "Какого цвета машина?",
    audioText: "La voiture est bleue et très rapide.",
    options: ["Синяя", "Красная", "Чёрная", "Зелёная"],
    correct: 0,
    explanation: "«La voiture est bleue» — Машина синяя."
  },
  {
    id: "fr_a0_audio_7",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Дом",
    prompt: "Где находится собака?",
    audioText: "Le chien dort sous la table.",
    options: ["Собака спит под столом.", "Кот сидит на стуле.", "Собака бегает в саду.", "Птица поёт на окне."],
    correct: 0,
    explanation: "«Le chien dort sous la table» — Собака спит под столом («sous» = под)."
  },
  {
    id: "fr_a0_audio_8",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Вежливость",
    prompt: "Что говорит собеседник?",
    audioText: "Merci beaucoup, bonne journée !",
    options: ["Большое спасибо, хорошего дня!", "Извините, я не понимаю.", "Спокойной ночи, до завтра!", "Очень приятно познакомиться."],
    correct: 0,
    explanation: "«Merci beaucoup, bonne journée !» — Большое спасибо, хорошего дня!"
  },
  {
    id: "fr_a0_audio_9",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Еда",
    prompt: "Что человек любит есть на завтрак?",
    audioText: "J'aime manger du pain avec du fromage.",
    options: ["Хлеб с сыром", "Пирог с яблоками", "Суп с мясом", "Рыбу с рисом"],
    correct: 0,
    explanation: "«J'aime manger du pain avec du fromage» — Я люблю есть хлеб с сыром."
  },
  {
    id: "fr_a0_build_4",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Семья",
    prompt: "Собери на французском: «Мою сестру зовут Софи»",
    words: ["Sophie", "Ma", "s'appelle", "sœur", "Mon", "frère", "t'appelles"],
    answer: ["Ma", "sœur", "s'appelle", "Sophie"],
    explanation: "«Ma sœur s'appelle Sophie» — Мою сестру зовут Софи."
  },
  {
    id: "fr_a0_build_5",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Предметы",
    prompt: "Собери на французском: «Книга лежит на столе»",
    words: ["table", "sur", "Le", "la", "est", "livre", "sous", "un"],
    answer: ["Le", "livre", "est", "sur", "la", "table"],
    explanation: "«Le livre est sur la table» — предлог «sur» означает «на поверхности»."
  },
  {
    id: "fr_a0_build_6",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Семья и вещи",
    prompt: "Собери на французском: «У нас есть белая машина»",
    words: ["blanche", "voiture", "Nous", "une", "avons", "blanc", "sommes"],
    answer: ["Nous", "avons", "une", "voiture", "blanche"],
    explanation: "«Nous avons une voiture blanche» — «voiture» женского рода («une», «blanche»)."
  },

  /* ========================================================================
     ДОПОЛНЕНИЕ: TIER 1 — A1 (+30 ВОПРОСОВ)
     ======================================================================== */
  {
    id: "fr_a1_15",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Город",
    prompt: "Где во Франции покупают свежие багеты и круассаны?",
    options: ["À la boulangerie", "À la pharmacie", "À la bibliothèque", "À la poste"],
    correct: 0,
    explanation: "«La boulangerie» — булочная / пекарня."
  },
  {
    id: "fr_a1_16",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Город",
    prompt: "Что означает слово «La pharmacie»?",
    options: ["Аптека", "Больница", "Вокзал", "Магазин одежды"],
    correct: 0,
    explanation: "«La pharmacie» (ла фармаси́) — аптека."
  },
  {
    id: "fr_a1_17",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Состояние",
    prompt: "Как по-французски сказать «Я хочу пить»?",
    options: ["J'ai soif", "J'ai faim", "J'ai peur", "J'ai sommeil"],
    correct: 0,
    explanation: "«Avoir soif» — испытывать жажду («j'ai soif»)."
  },
  {
    id: "fr_a1_18",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Здоровье",
    prompt: "Как сказать «У меня болит голова»?",
    options: ["J'ai mal à la tête", "J'ai mal au dos", "J'ai de la fièvre", "Je suis fatigué"],
    correct: 0,
    explanation: "«Avoir mal à...» — иметь боль где-либо; «la tête» — голова."
  },
  {
    id: "fr_a1_19",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Погода",
    prompt: "Что означает выражение «Il fait beau»?",
    options: ["Хорошая погода", "Идёт сильный дождь", "Очень холодно", "Дует сильный ветер"],
    correct: 0,
    explanation: "«Il fait beau» — стоит хорошая, ясная погода; «il fait mauvais» — плохая погода."
  },
  {
    id: "fr_a1_20",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Транспорт",
    prompt: "Как сказать «Я иду пешком»?",
    options: ["Je vais à pied", "Je vais en bus", "Je prends le métro", "Je voyage en avion"],
    correct: 0,
    explanation: "С транспортом используется «en» («en bus», «en train»), а «пешком» — «à pied»."
  },
  {
    id: "fr_a1_21",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Покупки",
    prompt: "Что означает слово «Bon marché» или «Pas cher»?",
    options: ["Недорогой / дешёвый", "Очень дорогой", "Закрытый", "Большой размер"],
    correct: 0,
    explanation: "«Pas cher» / «bon marché» — недорогой, доступный по цене."
  },
  {
    id: "fr_a1_22",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Календарь",
    prompt: "Какой месяц называется «Août»?",
    options: ["Август", "Апрель", "Июнь", "Октябрь"],
    correct: 0,
    explanation: "«Août» (у / ут) — август."
  },
  {
    id: "fr_a1_23",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Частота",
    prompt: "Что означает наречие «Parfois»?",
    options: ["Иногда", "Всегда", "Никогда", "Обычно"],
    correct: 0,
    explanation: "«Parfois» (или «quelquefois») — иногда; «toujours» — всегда, «jamais» — никогда."
  },
  {
    id: "fr_a1_24",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Общение",
    prompt: "Как вежливо попросить «Говорите помедленнее, пожалуйста»?",
    options: [
      "Parlez plus lentement, s'il vous plaît",
      "Répétez plus fort, s'il vous plaît",
      "Écrivez votre adresse ici",
      "Attendez cinq minutes dehors"
    ],
    correct: 0,
    explanation: "«Plus lentement» — медленнее."
  },
  {
    id: "fr_a1_25",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Глагол Prendre",
    prompt: "Выбери правильную форму глагола «prendre» (брать / заказывать) для «nous»:",
    subprompt: "Nous _____ le bus numéro dix.",
    options: ["prenons", "prendons", "prenez", "prennent"],
    correct: 0,
    explanation: "У глагола «prendre» во множественном числе выпадает «d»: «nous prenons», «vous prenez»."
  },
  {
    id: "fr_a1_26",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Глагол Pouvoir",
    prompt: "Выбери правильную форму глагола «pouvoir» (мочь):",
    subprompt: "Est-ce que tu _____ m'aider ?",
    options: ["peux", "peut", "pouvons", "peuvent"],
    correct: 0,
    explanation: "Спряжение «pouvoir»: je peux, tu peux, il/elle peut."
  },
  {
    id: "fr_a1_27",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Глагол Vouloir",
    prompt: "Выбери правильную форму глагола «vouloir» (хотеть):",
    subprompt: "Elles _____ visiter le Louvre.",
    options: ["veulent", "voulent", "veux", "voulons"],
    correct: 0,
    explanation: "Для 3-го лица множественного числа («ils / elles») — «veulent»."
  },
  {
    id: "fr_a1_28",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Отрицание артикля",
    prompt: "Выбери правильный предлог после отрицания «ne ... pas» («У меня нет машины»):",
    subprompt: "Je n'ai pas _____ voiture.",
    options: ["de", "une", "la", "du"],
    correct: 0,
    explanation: "После отрицания неопределённые и частичные артикли (un, une, du, de la, des) заменяются на «de» (или «d'»)."
  },
  {
    id: "fr_a1_29",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Наличие (Il y a)",
    prompt: "Вставь безличную конструкцию «в комнате есть стол»:",
    subprompt: "Dans la chambre, _____ une grande table.",
    options: ["il y a", "c'est", "il est", "voilà"],
    correct: 0,
    explanation: "Для указания наличия предметов используется оборот «il y a» (иль я)."
  },
  {
    id: "fr_a1_30",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Притяжательные",
    prompt: "Выбери притяжательное местоимение перед множественным числом («мои друзья»):",
    subprompt: "_____ amis habitent à Marseille.",
    options: ["Mes", "Mon", "Ma", "Nos"],
    correct: 0,
    explanation: "Перед существительным во множественном числе «мой / моя» всегда имеет форму «mes»."
  },
  {
    id: "fr_a1_31",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Указательные",
    prompt: "Выбери указательное слово перед существительным м. р. на гласную («этот отель»):",
    subprompt: "_____ hôtel est très confortable.",
    options: ["Cet", "Ce", "Cette", "Ces"],
    correct: 0,
    explanation: "Перед мужским родом на гласную или немую «h» («hôtel») вместо «ce» ставится «cet»."
  },
  {
    id: "fr_a1_32",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Предлог Chez",
    prompt: "Какой предлог нужен, чтобы сказать «Я иду к врачу / домой к другу»?",
    subprompt: "Ce soir, je dîne _____ mes parents.",
    options: ["chez", "à", "dans", "sur"],
    correct: 0,
    explanation: "Когда речь идёт о доме человека или кабинете специалиста, используется предлог «chez»."
  },
  {
    id: "fr_a1_33",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Погода",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <circle cx="48" cy="46" r="18" fill="#fbbf24"/>
            <path d="M56 58 a14 14 0 0 1 6 -27 a18 18 0 0 1 34 4 a12 12 0 0 1 4 23 z" fill="#cbd5e1"/>
          </svg>`,
    prompt: "Какая погода изображена на картинке?",
    options: ["Il y a du soleil et des nuages", "Il neige beaucoup", "Il fait très froid", "Il fait nuit"],
    correct: 0,
    explanation: "На рисунке солнце и облака — «Il y a du soleil et des nuages»."
  },
  {
    id: "fr_a1_34",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Знак",
    svg: `<svg width="215" height="92" viewBox="0 0 215 92">
            <rect x="8" y="8" width="199" height="76" rx="10" fill="#1e293b" stroke="#ef4444" stroke-width="2.5"/>
            <circle cx="44" cy="46" r="22" fill="none" stroke="#ef4444" stroke-width="4"/>
            <rect x="31" y="43" width="22" height="5" fill="#f8fafc"/>
            <rect x="53" y="43" width="5" height="5" fill="#f97316"/>
            <line x1="29" y1="31" x2="59" y2="61" stroke="#ef4444" stroke-width="4"/>
            <text x="135" y="42" fill="#fda4af" font-size="11.5" font-weight="bold" text-anchor="middle">DÉFENSE DE</text>
            <text x="135" y="60" fill="#f8fafc" font-size="12" font-weight="bold" text-anchor="middle">FUMER</text>
          </svg>`,
    prompt: "Что запрещает табличка «DÉFENSE DE FUMER»?",
    options: ["Курить запрещено", "Фотографировать запрещено", "Вход с животными запрещён", "Шуметь запрещено"],
    correct: 0,
    explanation: "«Fumer» — курить, «défense de...» — запрещено..."
  },
  {
    id: "fr_a1_35",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Время",
    svg: `<svg width="110" height="100" viewBox="0 0 110 100">
            <circle cx="55" cy="50" r="40" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
            <text x="55" y="21" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">12</text>
            <text x="85" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">3</text>
            <text x="55" y="85" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">6</text>
            <text x="25" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">9</text>
            <line x1="55" y1="50" x2="55" y2="23" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/>
            <line x1="55" y1="50" x2="80" y2="50" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
            <circle cx="55" cy="50" r="3.5" fill="#38bdf8"/>
          </svg>`,
    prompt: "Который час показывают часы (днём)?",
    options: ["Il est midi et quart", "Il est trois heures pile", "Il est une heure moins le quart", "Il est six heures et demie"],
    correct: 0,
    explanation: "Полдень (12:00) по-французски — «midi», а 12:15 — «Il est midi et quart»."
  },
  {
    id: "fr_a1_audio_4",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Магазин",
    prompt: "Сколько стоит покупка?",
    audioText: "Ce pull bleu coûte vingt-cinq euros.",
    options: ["25 евро", "15 евро", "35 евро", "20 евро"],
    correct: 0,
    explanation: "«Ce pull bleu coûte vingt-cinq euros» — Этот синий свитер стоит двадцать пять евро."
  },
  {
    id: "fr_a1_audio_5",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Погода",
    prompt: "Какая сегодня погода?",
    audioText: "Aujourd'hui il fait froid et il y a beaucoup de vent.",
    options: [
      "Холодно и очень ветрено.",
      "Жарко и светит яркое солнце.",
      "Идёт сильный снег с утра.",
      "Тепло и идёт лёгкий дождь."
    ],
    correct: 0,
    explanation: "«Il fait froid et il y a beaucoup de vent» — Холодно и дует сильный ветер."
  },
  {
    id: "fr_a1_audio_6",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Ресторан",
    prompt: "Что заказывает посетитель на обед?",
    audioText: "Pour le déjeuner, je voudrais du poulet avec du riz.",
    options: [
      "Курицу с рисом",
      "Рыбу с картофелем",
      "Суп и зелёный салат",
      "Мясо с овощами"
    ],
    correct: 0,
    explanation: "«Je voudrais du poulet avec du riz» — Я бы хотел курицу с рисом."
  },
  {
    id: "fr_a1_audio_7",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Направление",
    prompt: "Куда нужно идти по инструкции?",
    audioText: "Allez tout droit, puis tournez à droite après la banque.",
    options: [
      "Идти прямо, затем повернуть направо после банка",
      "Повернуть налево сразу перед банком",
      "Перейти мост и вернуться на площадь",
      "Сесть на автобус на первой остановке"
    ],
    correct: 0,
    explanation: "«Allez tout droit, puis tournez à droite après la banque»."
  },
  {
    id: "fr_a1_audio_8",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Время",
    prompt: "Во сколько начинается фильм?",
    audioText: "Le film commence à vingt heures et quart.",
    options: ["В 20:15", "В 20:45", "В 21:15", "В 19:30"],
    correct: 0,
    explanation: "«À vingt heures et quart» — в 20:15."
  },
  {
    id: "fr_a1_build_4",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Город",
    prompt: "Собери на французском: «Аптека находится напротив парка»",
    words: ["parc", "est", "La", "du", "face", "pharmacie", "en", "au", "le"],
    answer: ["La", "pharmacie", "est", "en", "face", "du", "parc"],
    explanation: "«La pharmacie est en face du parc» — «en face de + le» сливается в «en face du»."
  },
  {
    id: "fr_a1_build_5",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Привычки",
    prompt: "Собери на французском: «Каждый день я пью кофе без сахара»",
    words: ["sucre", "du", "Tous", "café", "je", "jours", "sans", "bois", "les", "avec"],
    answer: ["Tous", "les", "jours", "je", "bois", "du", "café", "sans", "sucre"],
    explanation: "«Tous les jours je bois du café sans sucre» — после «sans» артикль не ставится."
  },
  {
    id: "fr_a1_build_6",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Поездки",
    prompt: "Собери на французском: «Я собираюсь купить билет на поезд»",
    words: ["train", "billet", "Je", "acheter", "de", "vais", "un", "aller", "du"],
    answer: ["Je", "vais", "acheter", "un", "billet", "de", "train"],
    explanation: "«Je vais acheter un billet de train» — Futur proche («aller + инфинитив»)."
  },
  {
    id: "fr_a1_build_7",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Планы",
    prompt: "Собери на французском: «Сегодня вечером мы идём в ресторан»",
    words: ["restaurant", "nous", "Ce", "au", "allons", "soir", "matin", "en"],
    answer: ["Ce", "soir", "nous", "allons", "au", "restaurant"],
    explanation: "«Ce soir nous allons au restaurant» — «à + le» сливается в «au»."
  },

  /* ========================================================================
     ДОПОЛНЕНИЕ: TIER 2 — A2–B1 (+25 ВОПРОСОВ)
     ======================================================================== */
  {
    id: "fr_b1_13",
    tier: 2,
    type: "translate",
    typeLabel: "Лексика A2–B1 • Ложные друзья",
    prompt: "Что означает французский глагол «Assister à» в фразе «Assister à une conférence»?",
    options: [
      "Присутствовать на конференции / посетить её",
      "Помогать докладчику готовить слайды",
      "Переносить встречу на другой день",
      "Организовать мероприятие с нуля"
    ],
    correct: 0,
    explanation: "«Assister à» = присутствовать, посещать (а «помогать» — «aider»)."
  },
  {
    id: "fr_b1_14",
    tier: 2,
    type: "translate",
    typeLabel: "Лексика A2–B1 • Ложные друзья",
    prompt: "Что означает глагол «Rester» (не путать с английским rest!)?",
    options: ["Оставаться", "Отдыхать", "Уезжать", "Забывать"],
    correct: 0,
    explanation: "«Rester» — оставаться (а «отдыхать» — «se reposer»)."
  },
  {
    id: "fr_b1_15",
    tier: 2,
    type: "translate",
    typeLabel: "Лексика A2–B1 • Идиомы",
    prompt: "Что означает выражение «Coûter les yeux de la tête»?",
    options: [
      "Стоить безумно дорого",
      "Стоить совсем дёшево",
      "Быть в идеальном состоянии",
      "Принести большую удачу"
    ],
    correct: 0,
    explanation: "«Coûter les yeux de la tête» (буквально «стоить глаз из головы») — стоить целое состояние."
  },
  {
    id: "fr_b1_16",
    tier: 2,
    type: "translate",
    typeLabel: "Лексика A2–B1 • Разговорное",
    prompt: "Что означает выражение «Avoir hâte de faire quelque chose»?",
    options: [
      "С нетерпением ждать чего-либо",
      "Бояться сделать ошибку",
      "Отказываться от предложения",
      "Делать что-то слишком поздно"
    ],
    correct: 0,
    explanation: "«J'ai hâte de te voir» — Я с нетерпением жду встречи с тобой."
  },
  {
    id: "fr_b1_17",
    tier: 2,
    type: "translate",
    typeLabel: "Лексика A2–B1 • Разговорное",
    prompt: "Что означает фраза «Ça m'est égal»?",
    options: ["Мне всё равно / без разницы", "Мне это очень нравится", "Я с этим не согласен", "Это невозможно"],
    correct: 0,
    explanation: "«Ça m'est égal» — устойчивое разговорное выражение «мне всё равно»."
  },
  {
    id: "fr_b1_18",
    tier: 2,
    type: "translate",
    typeLabel: "Лексика A2–B1 • Идиомы",
    prompt: "Что значит разговорное выражение «Poser un lapin à quelqu'un»?",
    options: [
      "Не прийти на назначенную встречу (динамить)",
      "Подарить милый подарок другу",
      "Пригласить кого-то на ужин",
      "Случайно перепутать адрес"
    ],
    correct: 0,
    explanation: "«Poser un lapin» — не явиться на свидание или встречу, заставив человека ждать зря."
  },
  {
    id: "fr_b1_19",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Passé composé",
    prompt: "Выбери правильное причастие от глагола «prendre» («Мы взяли такси»):",
    subprompt: "Hier soir, nous avons _____ un taxi pour rentrer.",
    options: ["pris", "prendu", "prenu", "prenez"],
    correct: 0,
    explanation: "У глагола «prendre» неправильное причастие прошедшего времени — «pris»."
  },
  {
    id: "fr_b1_20",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Passé composé",
    prompt: "Выбери правильное причастие от глагола «écrire» («Она написала письмо»):",
    subprompt: "Julie a _____ une longue lettre à sa grand-mère.",
    options: ["écrit", "écrivée", "écrivu", "écrire"],
    correct: 0,
    explanation: "Неправильное причастие от «écrire» — «écrit»."
  },
  {
    id: "fr_b1_21",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Futur simple",
    prompt: "Выбери правильную форму будущего времени от неправильного глагола «aller»:",
    subprompt: "L'année prochaine, j'_____ au Canada.",
    options: ["irai", "allerai", "vais", "allais"],
    correct: 0,
    explanation: "В Futur simple основа глагола «aller» — «ir-»: «j'irai, tu iras, il ira...»."
  },
  {
    id: "fr_b1_22",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Futur simple",
    prompt: "Выбери форму будущего времени от глагола «faire» («Завтра будет хорошая погода»):",
    subprompt: "Selon la météo, demain il _____ très beau.",
    options: ["fera", "faira", "faisait", "a fait"],
    correct: 0,
    explanation: "Основа Futur simple от «faire» — «fer-»: «il fera»."
  },
  {
    id: "fr_b1_23",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Conditionnel",
    prompt: "Выбери форму вежливого совета («Тебе следовало бы отдохнуть»):",
    subprompt: "Tu as l'air fatigué, tu _____ te reposer un peu.",
    options: ["devrais", "dois", "devais", "doives"],
    correct: 0,
    explanation: "Для совета используется Conditionnel présent от «devoir» — «tu devrais»."
  },
  {
    id: "fr_b1_24",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Прямое дополнение (COD)",
    prompt: "Замени дополнение местоимением («Ты знаешь этот фильм? — Да, я его смотрел»):",
    subprompt: "Tu connais ce film ? — Oui, je _____ ai vu hier.",
    options: ["l'", "lui", "y", "en"],
    correct: 0,
    explanation: "Прямое дополнение м. р. ед. ч. («ce film») заменяется на «le», которое перед гласной сокращается до «l'»."
  },
  {
    id: "fr_b1_25",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Косвенное дополнение (COI)",
    prompt: "Замени дополнение местоимением («Я звоню своему брату» → «Я ему звоню»):",
    subprompt: "Tu téléphones à ton frère ? — Oui, je _____ téléphone ce soir.",
    options: ["lui", "le", "la", "y"],
    correct: 0,
    explanation: "«Téléphoner à quelqu'un» — одушевлённое косвенное дополнение ед. числа заменяется на «lui» (и для мужского, и для женского рода)."
  },
  {
    id: "fr_b1_26",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Meilleur vs Mieux",
    prompt: "Вставь правильное слово («Этот ресторан лучше, чем тот»):",
    subprompt: "Ce restaurant est _____ que l'autre.",
    options: ["meilleur", "mieux", "plus bon", "bien"],
    correct: 0,
    explanation: "С существительными и глаголом «être» для качества («хороший → лучше») используется прилагательное «meilleur», а «mieux» — это наречие («хорошо → лучше»)."
  },
  {
    id: "fr_b1_27",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Subjonctif (уступка)",
    prompt: "Выбери форму после союза «bien que» (хотя):",
    subprompt: "Bien qu'il _____ tard, nous finissons ce projet.",
    options: ["soit", "est", "sera", "était"],
    correct: 0,
    explanation: "Союз «bien que» всегда требует Subjonctif: «bien qu'il soit tard»."
  },
  {
    id: "fr_b1_28",
    tier: 2,
    type: "visual",
    typeLabel: "Картинка A2–B1 • Аэропорт",
    svg: `<svg width="235" height="94" viewBox="0 0 235 94">
            <rect x="8" y="6" width="219" height="82" rx="8" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
            <text x="20" y="27" fill="#38bdf8" font-size="10" font-weight="bold">DÉPARTS / DEPARTURES</text>
            <text x="20" y="48" fill="#f1f5f9" font-size="12" font-weight="bold">AF 1240 → PARIS CDG</text>
            <text x="20" y="69" fill="#fbbf24" font-size="11" font-weight="bold">STATUT : RETARDÉ (45 MIN)</text>
          </svg>`,
    prompt: "Что сообщает табло о рейсе AF 1240 в Париж?",
    options: [
      "Рейс задерживается на 45 минут",
      "Посадка на рейс уже завершена",
      "Рейс отменён из-за погоды",
      "Вылет перенесён на следующий день"
    ],
    correct: 0,
    explanation: "«Retardé» — задержан / опаздывает."
  },
  {
    id: "fr_b1_29",
    tier: 2,
    type: "visual",
    typeLabel: "Картинка A2–B1 • Объявление",
    svg: `<svg width="230" height="96" viewBox="0 0 230 96">
            <rect x="8" y="6" width="214" height="84" rx="8" fill="#1e293b" stroke="#fbbf24" stroke-width="2"/>
            <text x="115" y="27" fill="#fbbf24" font-size="11.5" font-weight="bold" text-anchor="middle">APPARTEMENT À LOUER</text>
            <text x="115" y="48" fill="#f1f5f9" font-size="11" text-anchor="middle">2 pièces • Ascenseur</text>
            <text x="115" y="68" fill="#fda4af" font-size="11" font-weight="bold" text-anchor="middle">NON MEUBLÉ • 950 €/mois</text>
          </svg>`,
    prompt: "Что означает условие «NON MEUBLÉ» в объявлении об аренде?",
    options: [
      "Квартира сдаётся без мебели",
      "В доме нет лифта",
      "Коммунальные платежи включены",
      "Запрещено проживание с животными"
    ],
    correct: 0,
    explanation: "«Les meubles» — мебель, «non meublé» — без мебели (пустая квартира)."
  },
  {
    id: "fr_b1_audio_4",
    tier: 2,
    type: "audio",
    typeLabel: "Аудирование A2–B1 • Опыт",
    prompt: "Что говорит диктор о своём опыте?",
    audioText: "Je ne suis jamais allé au Québec, mais j'aimerais beaucoup y voyager.",
    options: [
      "Никогда не был в Квебеке, но очень хотел бы туда съездить.",
      "Жил в Квебеке два года и часто туда летает.",
      "Недавно вернулся из долгой поездки по Квебеку.",
      "Боится летать на самолёте на дальние расстояния."
    ],
    correct: 0,
    explanation: "«Je ne suis jamais allé au Québec, mais j'aimerais beaucoup y voyager»."
  },
  {
    id: "fr_b1_audio_5",
    tier: 2,
    type: "audio",
    typeLabel: "Аудирование A2–B1 • Условие",
    prompt: "Что бы сделал собеседник на твоём месте?",
    audioText: "À ta place, je parlerais franchement avec le directeur.",
    options: [
      "На твоём месте он бы откровенно поговорил с директором.",
      "Он считает, что директор уже принял решение.",
      "Он просит не рассказывать директору об ошибке.",
      "Он собирается уволиться без объяснения причин."
    ],
    correct: 0,
    explanation: "«À ta place, je parlerais franchement avec le directeur» — «franchement» = откровенно / честно."
  },
  {
    id: "fr_b1_audio_6",
    tier: 2,
    type: "audio",
    typeLabel: "Аудирование A2–B1 • Магазин",
    prompt: "Зачем покупатель вернулся в магазин?",
    audioText: "Je voudrais échanger cette chemise parce qu'elle est trop petite.",
    options: [
      "Хочет обменять рубашку, потому что она слишком мала.",
      "Хочет вернуть деньги, потому что нашёл брак.",
      "Забыл забрать чек после оплаты на кассе.",
      "Хочет купить такую же рубашку другого цвета."
    ],
    correct: 0,
    explanation: "«Échanger cette chemise parce qu'elle est trop petite» — обменять эту рубашку, потому что она слишком маленькая."
  },
  {
    id: "fr_b1_audio_7",
    tier: 2,
    type: "audio",
    typeLabel: "Аудирование A2–B1 • Прошлое",
    prompt: "Что случилось, когда они подошли к ресторану?",
    audioText: "Quand nous sommes arrivés, le restaurant avait déjà fermé la cuisine.",
    options: [
      "Кухню уже закрыли до их прихода.",
      "Официант сразу принёс им меню и воду.",
      "Все столики на террасе были свободны.",
      "Они успели заказать ужин за пять минут до закрытия."
    ],
    correct: 0,
    explanation: "«Avait déjà fermé» (Plus-que-parfait) — действие завершилось до момента их прихода."
  },
  {
    id: "fr_b1_build_4",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Imparfait",
    prompt: "Собери на французском: «Когда я был ребёнком, я жил у моря»",
    words: ["mer", "j'habitais", "Quand", "bord", "la", "enfant", "de", "j'étais", "au", "en"],
    answer: ["Quand", "j'étais", "enfant", "j'habitais", "au", "bord", "de", "la", "mer"],
    explanation: "«Quand j'étais enfant j'habitais au bord de la mer» — «au bord de la mer» = на берегу моря."
  },
  {
    id: "fr_b1_build_5",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Длительность",
    prompt: "Собери на французском: «Я живу в Париже уже пять лет»",
    words: ["ans", "Paris", "J'habite", "depuis", "à", "cinq", "pendant", "en"],
    answer: ["J'habite", "à", "Paris", "depuis", "cinq", "ans"],
    explanation: "«J'habite à Paris depuis cinq ans» — для продолжающегося до сих пор действия используется «depuis»."
  },
  {
    id: "fr_b1_build_6",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Conditionnel",
    prompt: "Собери на французском: «На твоём месте я бы поговорил с директором»",
    words: ["directeur", "je", "À", "place", "au", "parlerais", "ta", "parle", "en"],
    answer: ["À", "ta", "place", "je", "parlerais", "au", "directeur"],
    explanation: "«À ta place je parlerais au directeur» — условное наклонение для совета."
  },
  {
    id: "fr_b1_build_7",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Subjonctif",
    prompt: "Собери на французском: «Хотя он устал, он продолжает работать»",
    words: ["travailler", "soit", "Bien", "de", "continue", "fatigué", "il", "qu'il", "est"],
    answer: ["Bien", "qu'il", "soit", "fatigué", "il", "continue", "de", "travailler"],
    explanation: "«Bien qu'il soit fatigué il continue de travailler» — после «bien que» ставится Subjonctif («soit»)."
  },

  /* ========================================================================
     ТЕКСТЫ ДЛЯ ЧТЕНИЯ (READING): 10 ШТУК (A0, A1, A2–B1 + VRAI/FAUX)
     ======================================================================== */
  {
    id: "fr_read_a0_1",
    tier: 0,
    type: "reading",
    typeLabel: "Чтение A0 • Знакомство",
    readingTitle: "Bonjour, je m'appelle Camille",
    readingText: "Bonjour, je m'appelle Camille. J'habite à Lyon et j'ai vingt ans. Le matin, j'aime beaucoup boire un café au lait. J'ai un petit chien blanc qui s'appelle Filou.",
    readingTranslation: "Привет, меня зовут Камиль. Я живу в Лионе, и мне двадцать лет. Утром я очень люблю пить кофе с молоком. У меня есть маленькая белая собака, которую зовут Филу.",
    prompt: "Где живёт Camille и какая у неё собака?",
    options: [
      "В Лионе, маленькая белая собака",
      "В Париже, большой чёрный кот",
      "В Ницце, маленькая рыжая собака",
      "В Марселе, белый кролик"
    ],
    correct: 0,
    explanation: "В тексте сказано: «J'habite à Lyon» (Я живу в Лионе) и «un petit chien blanc» (маленькая белая собака)."
  },
  {
    id: "fr_read_vf_a0_2",
    tier: 0,
    type: "reading",
    typeLabel: "Чтение A0 • Vrai ou Faux",
    readingTitle: "Le samedi au marché",
    readingText: "Aujourd'hui c'est samedi et il fait beau. Je vais au marché avec ma mère à dix heures du matin. Nous achetons six pommes rouges, un peu de fromage et du pain frais. Nous n'achetons pas de viande parce que nous voulons préparer une grande salade.",
    readingTranslation: "Сегодня суббота и хорошая погода. В десять часов утра я иду на рынок со своей мамой. Мы покупаем шесть красных яблок, немного сыра и свежий хлеб. Мясо мы не покупаем, потому что хотим приготовить большой салат.",
    prompt: "Vrai ou Faux — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "Герой идёт на рынок с мамой в субботу утром.", isTrue: true },
      { text: "На улице идёт сильный дождь и очень холодно.", isTrue: false },
      { text: "Они покупают яблоки, сыр и свежий хлеб.", isTrue: true },
      { text: "Они покупают много мяса на ужин.", isTrue: false }
    ],
    explanation: "В тексте суббота и хорошая погода («il fait beau»), они покупают 6 яблок, сыр и хлеб, а мясо не берут («Nous n'achetons pas de viande»)."
  },
  {
    id: "fr_read_a0_3",
    tier: 0,
    type: "reading",
    typeLabel: "Чтение A0 • Дом и вещи",
    readingTitle: "Ma chambre lumineuse",
    readingText: "Ma chambre est petite mais très calme. Il y a une grande fenêtre, un lit confortable et une table bleue. Sur la table, il y a mes cahiers de français et une lampe jaune. Le soir, je lis un livre avant de dormir.",
    readingTranslation: "Моя комната маленькая, но очень тихая. Там есть большое окно, удобная кровать и синий стол. На столе лежат мои тетради по французскому и жёлтая лампа. Вечером я читаю книгу перед сном.",
    prompt: "Что лежит на синем столе в комнате?",
    options: [
      "Тетради по французскому и жёлтая лампа",
      "Компьютер и чашка чая",
      "Словарь и красная книга",
      "Ключи и солнечные очки"
    ],
    correct: 0,
    explanation: "«Sur la table, il y a mes cahiers de français et une lampe jaune»."
  },
  {
    id: "fr_read_a1_4",
    tier: 1,
    type: "reading",
    typeLabel: "Чтение A1 • В городе",
    readingTitle: "Un café près de la gare",
    readingText: "Aujourd'hui il y a du soleil et il fait doux. Je marche dans le centre avec mon ami Paul. Nous voulons acheter un croissant chaud à la boulangerie, puis prendre un café dans un petit bistrot près de la gare. L'addition n'est pas chère.",
    readingTranslation: "Сегодня солнечно и тепло. Я гуляю по центру со своим другом Полем. Мы хотим купить тёплый круассан в булочной, а потом выпить кофе в маленьком бистро рядом с вокзалом. Счёт недорогой.",
    prompt: "Что хотят купить друзья в первую очередь?",
    options: [
      "Тёплый круассан в булочной",
      "Билеты на утренний поезд",
      "Новую книгу в магазине",
      "Бутылку сока в супермаркете"
    ],
    correct: 0,
    explanation: "«Nous voulons acheter un croissant chaud à la boulangerie» — Они хотят купить тёплый круассан в булочной."
  },
  {
    id: "fr_read_vf_a1_5",
    tier: 1,
    type: "reading",
    typeLabel: "Чтение A1 • Vrai ou Faux",
    readingTitle: "Un voyage en train à Lyon",
    readingText: "Vendredi dernier, je suis allé à Lyon en TGV avec deux collègues. Le trajet depuis Paris a duré seulement deux heures et les billets étaient bon marché. Nous avons visité le vieux quartier et mangé dans un restaurant traditionnel. Nous sommes rentrés le soir très fatigués, mais contents.",
    readingTranslation: "В прошлую пятницу я ездил в Лион на скоростном поезде TGV с двумя коллегами. Поездка из Парижа заняла всего два часа, и билеты были недорогими. Мы посетили старый квартал и поели в традиционном ресторане. Мы вернулись вечером очень уставшими, но довольными.",
    prompt: "Vrai ou Faux — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "Герой поехал в Лион на скоростном поезде с коллегами.", isTrue: true },
      { text: "Дорога из Парижа до Лиона заняла пять часов.", isTrue: false },
      { text: "Билеты на поезд стоили недорого.", isTrue: true },
      { text: "Они вернулись в Париж только через неделю.", isTrue: false }
    ],
    explanation: "Поездка на TGV заняла 2 часа («deux heures»), билеты были недорогими («bon marché»), а вернулись они тем же вечером («le soir»)."
  },
  {
    id: "fr_read_a1_6",
    tier: 1,
    type: "reading",
    typeLabel: "Чтение A1 • Погода и планы",
    readingText: "Dimanche matin, nous voulions faire une promenade à la campagne, mais il a commencé à pleuvoir très fort. Alors nous sommes restés à la maison pour préparer des crêpes et regarder une comédie française. Finalement, nous avons passé une excellente journée.",
    readingTranslation: "В воскресенье утром мы хотели погулять за городом, но начался сильный дождь. Поэтому мы остались дома, чтобы приготовить блины и посмотреть французскую комедию. В итоге мы провели отличный день.",
    prompt: "Почему герои остались дома в воскресенье?",
    options: [
      "Пошёл сильный дождь",
      "Сломалась машина",
      "Закрылся ближайший парк",
      "Они слишком поздно проснулись"
    ],
    correct: 0,
    explanation: "«Il a commencé à pleuvoir très fort» — начался сильный дождь, поэтому они остались дома."
  },
  {
    id: "fr_read_a1_7",
    tier: 1,
    type: "reading",
    typeLabel: "Чтение A1 • Повседневность",
    readingTitle: "À la boulangerie du quartier",
    readingText: "Chaque matin avant d'aller au bureau, Léa passe par la petite boulangerie en face du parc. Le boulanger est très souriant et prépare toujours du pain encore tiède. Léa achète une baguette et parfois une tarte aux pommes pour le goûter.",
    readingTranslation: "Каждое утро перед тем, как пойти в офис, Леа заходит в маленькую булочную напротив парка. Пекарь очень приветливый и всегда готовит ещё тёплый хлеб. Леа покупает багет, а иногда яблочный тарт на полдник.",
    prompt: "Где находится булочная, куда заходит Léa?",
    options: [
      "Напротив парка",
      "Внутри здания вокзала",
      "Рядом с аптекой на углу",
      "За центральным музеем"
    ],
    correct: 0,
    explanation: "«La petite boulangerie en face du parc» — маленькая булочная напротив парка."
  },
  {
    id: "fr_read_vf_b1_8",
    tier: 2,
    type: "reading",
    typeLabel: "Чтение A2–B1 • Vrai ou Faux",
    readingTitle: "Les bouquinistes de la Seine",
    readingText: "En se promenant le long de la Seine à Paris, on remarque aussitôt de grandes boîtes vertes installées sur les quais. Ce sont les célèbres bouquinistes, qui vendent des livres d'occasion, d'anciennes cartes postales et des affiches de cinéma. Cette tradition existe depuis plusieurs siècles et fait aujourd'hui partie du patrimoine culturel de la ville. Même par temps frais, de nombreux curieux s'arrêtent pour feuilleter un roman rare.",
    readingTranslation: "Прогуливаясь вдоль Сены в Париже, сразу замечаешь большие зелёные ящики, установленные на набережных. Это знаменитые букинисты, которые продают подержанные книги, старинные открытки и киноафиши. Эта традиция существует уже несколько веков и сегодня входит в культурное наследие города. Даже в прохладную погоду многие любопытные прохожие останавливаются, чтобы полистать редкий роман.",
    prompt: "Vrai ou Faux — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "Ящики букинистов вдоль Сены окрашены в зелёный цвет.", isTrue: true },
      { text: "Букинисты продают исключительно новые учебники и электронику.", isTrue: false },
      { text: "Эта парижская традиция насчитывает уже несколько веков.", isTrue: true },
      { text: "В прохладную погоду прохожие никогда не останавливаются у киосков.", isTrue: false }
    ],
    explanation: "Букинисты держат зелёные ящики на набережных Сены, продают подержанные книги («livres d'occasion»), открытки и афиши, а традиция существует несколько веков."
  },
  {
    id: "fr_read_b1_9",
    tier: 2,
    type: "reading",
    typeLabel: "Чтение A2–B1 • Работа и привычки",
    readingTitle: "Travailler depuis un café calme",
    readingText: "Depuis que je travaille à distance, j'ai remarqué que changer d'environnement améliore ma concentration. Deux fois par semaine, j'emporte mon ordinateur portable dans un café tranquille près de chez moi. J'en profite pour terminer les dossiers les plus difficiles le matin, avant l'arrivée des clients du déjeuner.",
    readingTranslation: "С тех пор как я работаю удалённо, я заметил, что смена обстановки улучшает мою концентрацию. Два раза в неделю я беру ноутбук в тихое кафе рядом с домом. Я пользуюсь этим, чтобы закончить самые сложные задачи утром, до прихода гостей на обед.",
    prompt: "Когда автор предпочитает выполнять самые сложные задачи в кафе?",
    options: [
      "Утром, до прихода гостей на обед",
      "Поздно вечером перед закрытием",
      "Только по выходным дням",
      "Сразу после обеденного перерыва"
    ],
    correct: 0,
    explanation: "«Terminer les dossiers les plus difficiles le matin, avant l'arrivée des clients du déjeuner»."
  },
  {
    id: "fr_read_vf_b1_10",
    tier: 2,
    type: "reading",
    typeLabel: "Чтение A2–B1 • Vrai ou Faux",
    readingTitle: "Voyager avec un simple bagage cabine",
    readingText: "De plus en plus de voyageurs choisissent de partir uniquement avec un sac à dos ou une petite valise cabine, même pour un séjour d'une semaine. De cette façon, ils évitent d'attendre devant les tapis à bagages à l'arrivée et réduisent le risque de perdre leurs affaires lors d'une correspondance. Bien qu'il faille sélectionner des vêtements faciles à associer, la liberté de mouvement dans les gares compense largement cet effort.",
    readingTranslation: "Всё больше путешественников выбирают поездки только с рюкзаком или небольшим чемоданом ручной клади, даже на неделю. Таким образом они избегают ожидания у багажных лент по прилёте и снижают риск потерять вещи при пересадке. Хотя приходится подбирать одежду, которая легко сочетается между собой, свобода передвижения на вокзалах с лихвой окупает эти усилия.",
    prompt: "Vrai ou Faux — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "Путешествие с ручной кладью позволяет не ждать у багажной ленты.", isTrue: true },
      { text: "С ручной кладью невозможно поехать на целую неделю.", isTrue: false },
      { text: "Отказ от сдаваемого чемодана снижает риск потери вещей при пересадке.", isTrue: true },
      { text: "При таком формате путешествия совсем не важно, какую одежду брать.", isTrue: false }
    ],
    explanation: "Ручная кладь подходит даже для поездки на неделю («séjour d'une semaine»), избавляет от ожидания у ленты и снижает риск потери при пересадке («correspondance»)."
  },

  /* ========================================================================
     БОЛЬШОЕ ПОПОЛНЕНИЕ: TIER 0 — A0 (+55 НОВЫХ ВОПРОСОВ)
     ======================================================================== */
  {
    id: "fr_a0_38",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Да и нет",
    prompt: "Как по-французски сказать «Да»?",
    options: ["Oui", "Non", "Très", "Bien"],
    correct: 0,
    explanation: "«Oui» (уи) означает «Да», а «non» (нон) — «нет»."
  },
  {
    id: "fr_a0_39",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Приветствия",
    prompt: "Как поприветствовать кого-то вечером («Добрый вечер»)?",
    options: ["Bonsoir", "Bonjour", "Bonne nuit", "Au revoir"],
    correct: 0,
    explanation: "«Bonsoir» (бонсуа́р) говорят при встрече вечером."
  },
  {
    id: "fr_a0_40",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цифры",
    prompt: "Как по-французски будет цифра «0»?",
    options: ["Zéro", "Un", "Dix", "Cent"],
    correct: 0,
    explanation: "«Zéro» (зеро́) — ноль (0)."
  },
  {
    id: "fr_a0_41",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цифры",
    prompt: "Какое число означает слово «Six»?",
    options: ["6", "5", "7", "16"],
    correct: 0,
    explanation: "«Six» (сис) — шесть (6)."
  },
  {
    id: "fr_a0_42",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цифры",
    prompt: "Как по-французски будет число «9»?",
    options: ["Neuf", "Huit", "Sept", "Dix"],
    correct: 0,
    explanation: "«Neuf» (нёф) — девять (9)."
  },
  {
    id: "fr_a0_43",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цифры",
    prompt: "Какое число означает слово «Douze»?",
    options: ["12", "2", "10", "20"],
    correct: 0,
    explanation: "«Douze» (дуз) — двенадцать (12)."
  },
  {
    id: "fr_a0_44",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цифры",
    prompt: "Как по-французски будет число «15»?",
    options: ["Quinze", "Cinq", "Cinquante", "Quatorze"],
    correct: 0,
    explanation: "«Quinze» (кэнз) — пятнадцать (15)."
  },
  {
    id: "fr_a0_45",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цифры",
    prompt: "Какое число означает слово «Vingt»?",
    options: ["20", "12", "2", "30"],
    correct: 0,
    explanation: "«Vingt» (вэн) — двадцать (20)."
  },
  {
    id: "fr_a0_46",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цвета",
    prompt: "Как по-французски сказать «Жёлтый»?",
    options: ["Jaune", "Rouge", "Bleu", "Vert"],
    correct: 0,
    explanation: "«Jaune» (жон) — жёлтый цвет."
  },
  {
    id: "fr_a0_47",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цвета",
    prompt: "Что означает слово «Noir»?",
    options: ["Чёрный", "Белый", "Серый", "Коричневый"],
    correct: 0,
    explanation: "«Noir» (нуа́р) — чёрный."
  },
  {
    id: "fr_a0_48",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цвета",
    prompt: "Как по-французски будет «Серый»?",
    options: ["Gris", "Blanc", "Rose", "Orange"],
    correct: 0,
    explanation: "«Gris» (гри) — серый (женский род — «grise»)."
  },
  {
    id: "fr_a0_49",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цвета",
    prompt: "Какое слово означает «Оранжевый» (и «апельсин»)?",
    options: ["Orange", "Jaune", "Violet", "Marron"],
    correct: 0,
    explanation: "«Orange» (ора́нж) означает и апельсин, и оранжевый цвет."
  },
  {
    id: "fr_a0_50",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Дни недели",
    prompt: "Какой день недели по-французски называется «Vendredi»?",
    options: ["Пятница", "Четверг", "Суббота", "Среда"],
    correct: 0,
    explanation: "«Vendredi» — пятница."
  },
  {
    id: "fr_a0_51",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Дни недели",
    prompt: "Как по-французски будет «Воскресенье»?",
    options: ["Dimanche", "Samedi", "Mardi", "Jeudi"],
    correct: 0,
    explanation: "«Samedi» — суббота, «dimanche» — воскресенье."
  },
  {
    id: "fr_a0_52",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Семья",
    prompt: "Как по-французски сказать «Брат»?",
    options: ["Le frère", "Le père", "Le fils", "L'oncle"],
    correct: 0,
    explanation: "«Le frère» — брат, «la sœur» — сестра."
  },
  {
    id: "fr_a0_53",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Семья",
    prompt: "Что означает слово «La grand-mère»?",
    options: ["Бабушка", "Тётя", "Мама", "Дочь"],
    correct: 0,
    explanation: "«La grand-mère» — бабушка, «le grand-père» — дедушка."
  },
  {
    id: "fr_a0_54",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Семья",
    prompt: "Как по-французски будет «Сын»?",
    options: ["Le fils", "La fille", "Le frère", "Le cousin"],
    correct: 0,
    explanation: "«Le fils» (читается «фис») — сын, «la fille» — дочь / девочка."
  },
  {
    id: "fr_a0_55",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Фрукты",
    prompt: "Как по-французски называется «Банан»?",
    options: ["La banane", "La pomme", "La poire", "La fraise"],
    correct: 0,
    explanation: "«La banane» — банан (во французском женского рода)."
  },
  {
    id: "fr_a0_56",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Ягоды",
    prompt: "Что означает слово «La fraise»?",
    options: ["Клубника", "Вишня", "Груша", "Лимон"],
    correct: 0,
    explanation: "«La fraise» (ла фрез) — клубника."
  },
  {
    id: "fr_a0_57",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Что означает слово «L'œuf»?",
    options: ["Яйцо", "Сыр", "Масло", "Суп"],
    correct: 0,
    explanation: "«L'œuf» (лёф) — яйцо (во множественном числе «les œufs» читается «ле зё»)."
  },
  {
    id: "fr_a0_58",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Дом",
    prompt: "Что означает слово «La fenêtre»?",
    options: ["Окно", "Дверь", "Стена", "Крыша"],
    correct: 0,
    explanation: "«La fenêtre» — окно, «la porte» — дверь."
  },
  {
    id: "fr_a0_59",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Мебель",
    prompt: "Как по-французски называется «Стул»?",
    options: ["La chaise", "La table", "Le lit", "L'armoire"],
    correct: 0,
    explanation: "«La chaise» — стул, «la table» — стол, «le lit» — кровать."
  },
  {
    id: "fr_a0_60",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Être",
    prompt: "Вставь правильную форму глагола «être» для «vous»:",
    subprompt: "Vous _____ très gentils.",
    options: ["êtes", "sommes", "sont", "es"],
    correct: 0,
    explanation: "Для местоимения «vous» форма глагола «être» — «êtes» (ву зэт)."
  },
  {
    id: "fr_a0_61",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Être",
    prompt: "Вставь правильную форму глагола «être» для «tu»:",
    subprompt: "Tu _____ d'accord avec moi ?",
    options: ["es", "est", "suis", "êtes"],
    correct: 0,
    explanation: "Для «tu» глагол «être» имеет форму «es» (тю э)."
  },
  {
    id: "fr_a0_62",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Avoir",
    prompt: "Вставь правильную форму глагола «avoir» для «nous»:",
    subprompt: "Nous _____ deux chats à la maison.",
    options: ["avons", "avez", "ont", "ai"],
    correct: 0,
    explanation: "Для «nous» форма глагола «avoir» — «avons» (ну заво́н)."
  },
  {
    id: "fr_a0_63",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глаголы на -er",
    prompt: "Вставь правильную форму глагола «habiter» (жить) для «nous»:",
    subprompt: "Nous _____ à Nice.",
    options: ["habitons", "habite", "habitez", "habitent"],
    correct: 0,
    explanation: "Для «nous» все регулярные глаголы на -er получают окончание «-ons»: «habitons»."
  },
  {
    id: "fr_a0_64",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глаголы на -er",
    prompt: "Вставь правильную форму глагола «aimer» (любить) для «tu»:",
    subprompt: "Tu _____ le chocolat noir ?",
    options: ["aimes", "aime", "aimez", "aimons"],
    correct: 0,
    explanation: "Для «tu» глаголы на -er имеют окончание «-es»: «tu aimes»."
  },
  {
    id: "fr_a0_65",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Артикли мн. ч.",
    prompt: "Выбери неопределённый артикль множественного числа («у меня есть друзья»):",
    subprompt: "J'ai _____ amis à Paris.",
    options: ["des", "les", "un", "une"],
    correct: 0,
    explanation: "Во множественном числе неопределённый артикль для обоих родов — «des»."
  },
  {
    id: "fr_a0_66",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <circle cx="65" cy="46" r="22" fill="#e2e8f0"/>
            <circle cx="74" cy="40" r="18" fill="#0d1322"/>
          </svg>`,
    prompt: "Что изображено на ночном небе?",
    options: ["La lune", "Le soleil", "La fleur", "Le nuage"],
    correct: 0,
    explanation: "«La lune» — луна."
  },
  {
    id: "fr_a0_67",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <rect x="28" y="42" width="74" height="22" rx="6" fill="#38bdf8"/>
            <polygon points="42,42 52,26 82,26 90,42" fill="#7dd3fc"/>
            <circle cx="46" cy="66" r="9" fill="#0f172a"/>
            <circle cx="84" cy="66" r="9" fill="#0f172a"/>
          </svg>`,
    prompt: "Какой транспорт изображён на картинке?",
    options: ["La voiture", "L'avion", "Le train", "Le vélo"],
    correct: 0,
    explanation: "На картинке легковой автомобиль — «la voiture»."
  },
  {
    id: "fr_a0_68",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <ellipse cx="62" cy="46" rx="26" ry="15" fill="#fb7185"/>
            <polygon points="86,46 104,34 104,58" fill="#fb7185"/>
            <circle cx="48" cy="43" r="3" fill="#0f172a"/>
          </svg>`,
    prompt: "Кто изображён на картинке?",
    options: ["Le poisson", "Le chat", "Le chien", "L'oiseau"],
    correct: 0,
    explanation: "«Le poisson» — рыба."
  },
  {
    id: "fr_a0_69",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <rect x="60" y="52" width="10" height="28" rx="2" fill="#92400e"/>
            <circle cx="65" cy="36" r="22" fill="#16a34a"/>
            <circle cx="46" cy="48" r="13" fill="#22c55e"/>
            <circle cx="84" cy="48" r="13" fill="#22c55e"/>
            <circle cx="65" cy="28" r="11" fill="#22c55e"/>
          </svg>`,
    prompt: "Что изображено на картинке?",
    options: ["L'arbre", "La fleur", "La maison", "La montagne"],
    correct: 0,
    explanation: "«L'arbre» (м. р., с усечённым артиклем l') — дерево."
  },
  {
    id: "fr_a0_audio_10",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Знакомство",
    prompt: "Сколько лет говорящему и как его зовут?",
    audioText: "Je m'appelle Paul et j'ai vingt ans.",
    options: ["Его зовут Поль, ему 20 лет.", "Его зовут Пьер, ему 12 лет.", "Его зовут Поль, ему 15 лет.", "Его зовут Марк, ему 22 года."],
    correct: 0,
    explanation: "«Je m'appelle Paul et j'ai vingt ans» — Меня зовут Поль, и мне двадцать лет."
  },
  {
    id: "fr_a0_audio_11",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Семья и работа",
    prompt: "Где работает его брат?",
    audioText: "Mon frère travaille dans une école.",
    options: ["В школе", "В больнице", "В банке", "В магазине"],
    correct: 0,
    explanation: "«Mon frère travaille dans une école» — Мой брат работает в школе."
  },
  {
    id: "fr_a0_audio_12",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Дом",
    prompt: "Что открыто в комнате и почему?",
    audioText: "La porte est ouverte parce qu'il fait chaud.",
    options: [
      "Дверь открыта, потому что жарко.",
      "Окно закрыто, потому что холодно.",
      "Дверь закрыта, потому что идёт дождь.",
      "Окно открыто, потому что светит солнце."
    ],
    correct: 0,
    explanation: "«La porte est ouverte parce qu'il fait chaud» — Дверь открыта, потому что жарко."
  },
  {
    id: "fr_a0_audio_13",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Школа и вещи",
    prompt: "Сколько ручек лежит на письменном столе?",
    audioText: "Il y a quatre stylos bleus sur le bureau.",
    options: ["4 синие ручки", "3 чёрные ручки", "5 синих карандашей", "2 красные ручки"],
    correct: 0,
    explanation: "«Quatre stylos bleus sur le bureau» — четыре синие ручки на письменном столе."
  },
  {
    id: "fr_a0_audio_14",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Одежда",
    prompt: "Что хочет купить девушка?",
    audioText: "Je veux acheter une robe jaune.",
    options: ["Жёлтое платье", "Красную юбку", "Синюю рубашку", "Белую шляпу"],
    correct: 0,
    explanation: "«Une robe jaune» — жёлтое платье."
  },
  {
    id: "fr_a0_audio_15",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Животные",
    prompt: "Где поёт маленькая птица?",
    audioText: "Le petit oiseau chante dans le jardin.",
    options: ["В саду", "На кухне", "В лесу", "На пляже"],
    correct: 0,
    explanation: "«Le petit oiseau chante dans le jardin» — Маленькая птичка поёт в саду."
  },
  {
    id: "fr_a0_audio_16",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Еда",
    prompt: "Что они едят сегодня вечером?",
    audioText: "Ce soir nous mangeons de la soupe et du pain.",
    options: ["Суп и хлеб", "Мясо и рис", "Рыбу и салат", "Сыр и яблоки"],
    correct: 0,
    explanation: "«De la soupe et du pain» — суп и хлеб."
  },
  {
    id: "fr_a0_audio_17",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Общение",
    prompt: "Что говорит собеседник?",
    audioText: "Excusez-moi, je ne parle pas bien français.",
    options: [
      "Извините, я не очень хорошо говорю по-французски.",
      "Извините, я не знаю, где находится вокзал.",
      "Спасибо, я уже немного понимаю по-французски.",
      "Пожалуйста, повторите ваш вопрос ещё раз."
    ],
    correct: 0,
    explanation: "«Excusez-moi, je ne parle pas bien français»."
  },
  {
    id: "fr_a0_audio_18",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Время",
    prompt: "Во сколько отправляется поезд?",
    audioText: "Le train part à huit heures du matin.",
    options: ["В 8:00 утра", "В 9:00 утра", "В 7:00 вечера", "В 10:00 утра"],
    correct: 0,
    explanation: "«À huit heures du matin» — в восемь часов утра."
  },
  {
    id: "fr_a0_audio_19",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Семья",
    prompt: "Что любит делать дедушка?",
    audioText: "Mon grand-père aime écouter la radio.",
    options: ["Слушать радио", "Читать газеты", "Смотреть телевизор", "Гулять в парке"],
    correct: 0,
    explanation: "«Aime écouter la radio» — любит слушать радио."
  },
  {
    id: "fr_a0_audio_20",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Предметы",
    prompt: "Где лежат ключи?",
    audioText: "Les clés sont dans mon sac noir.",
    options: ["В чёрной сумке", "На кухонном столе", "В кармане пальто", "Под книгой"],
    correct: 0,
    explanation: "«Dans mon sac noir» — в моей чёрной сумке."
  },
  {
    id: "fr_a0_audio_21",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Напитки",
    prompt: "Что предлагает собеседник?",
    audioText: "Tu préfères le thé vert ou le café ?",
    options: [
      "Ты предпочитаешь зелёный чай или кофе?",
      "Ты хочешь холодное молоко или сок?",
      "Ты пьёшь чай с сахаром или без?",
      "Где ты покупаешь вкусный кофе?"
    ],
    correct: 0,
    explanation: "«Tu préfères le thé vert ou le café ?» — Ты предпочитаешь зелёный чай или кофе?"
  },
  {
    id: "fr_a0_audio_22",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Времена года",
    prompt: "Куда они часто ездят летом?",
    audioText: "En été, nous allons souvent à la plage.",
    options: ["На пляж", "В горы", "В деревню", "В музей"],
    correct: 0,
    explanation: "«En été» — летом, «à la plage» — на пляж."
  },
  {
    id: "fr_a0_audio_23",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Еда",
    prompt: "Где лежит красный помидор?",
    audioText: "La tomate rouge est sur l'assiette.",
    options: ["На тарелке", "В холодильнике", "На полу", "В корзине"],
    correct: 0,
    explanation: "«Sur l'assiette» — на тарелке."
  },
  {
    id: "fr_a0_audio_24",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Прощание",
    prompt: "Переведи услышанную фразу:",
    audioText: "À demain, passe une bonne soirée !",
    options: ["До завтра, хорошего вечера!", "Доброе утро, как дела?", "Извините, хорошего пути!", "До понедельника, спокойной ночи!"],
    correct: 0,
    explanation: "«À demain, passe une bonne soirée !» — До завтра, хорошего вечера!"
  },
  {
    id: "fr_a0_build_7",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Еда",
    prompt: "Собери на французском: «Я очень люблю французский сыр»",
    words: ["français", "J'aime", "le", "beaucoup", "fromage", "la", "très"],
    answer: ["J'aime", "beaucoup", "le", "fromage", "français"],
    explanation: "«J'aime beaucoup le fromage français» — с глаголом «aimer» используется «beaucoup», а не «très»."
  },
  {
    id: "fr_a0_build_8",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Семья",
    prompt: "Собери на французском: «Мой отец работает в больнице»",
    words: ["hôpital", "Mon", "dans", "père", "un", "travaille", "une", "Ma"],
    answer: ["Mon", "père", "travaille", "dans", "un", "hôpital"],
    explanation: "«Mon père travaille dans un hôpital» — слово «hôpital» мужского рода («un hôpital»)."
  },
  {
    id: "fr_a0_build_9",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Отрицание",
    prompt: "Собери на французском: «Я не понимаю этот вопрос»",
    words: ["question", "pas", "Je", "cette", "comprends", "ne", "ce", "sais"],
    answer: ["Je", "ne", "comprends", "pas", "cette", "question"],
    explanation: "«Je ne comprends pas cette question» — «question» женского рода («cette»)."
  },
  {
    id: "fr_a0_build_10",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Дом",
    prompt: "Собери на французском: «Окно кухни открыто»",
    words: ["ouverte", "La", "cuisine", "de", "fenêtre", "est", "la", "ouvert", "le"],
    answer: ["La", "fenêtre", "de", "la", "cuisine", "est", "ouverte"],
    explanation: "«La fenêtre de la cuisine est ouverte» — «fenêtre» женского рода, поэтому «ouverte»."
  },
  {
    id: "fr_a0_build_11",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Напитки",
    prompt: "Собери на французском: «Мы пьём холодный апельсиновый сок»",
    words: ["froid", "Nous", "jus", "du", "buvons", "d'orange", "froide", "de"],
    answer: ["Nous", "buvons", "du", "jus", "d'orange", "froid"],
    explanation: "«Nous buvons du jus d'orange froid» — слово «le jus» мужского рода («du», «froid»)."
  },
  {
    id: "fr_a0_build_12",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Животные",
    prompt: "Собери на французском: «Серый кот спит на кровати»",
    words: ["lit", "Le", "dort", "sur", "gris", "chat", "le", "grise", "sous"],
    answer: ["Le", "chat", "gris", "dort", "sur", "le", "lit"],
    explanation: "«Le chat gris dort sur le lit» — Серый кот спит на кровати."
  },
  {
    id: "fr_a0_build_13",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Знакомство",
    prompt: "Собери вопрос на французском: «Из какого вы города?»",
    words: ["ville", "êtes", "Vous", "quelle", "de", "quel", "sommes"],
    answer: ["Vous", "êtes", "de", "quelle", "ville"],
    explanation: "«Vous êtes de quelle ville ?» — «ville» женского рода, поэтому «quelle»."
  },
  {
    id: "fr_a0_build_14",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Досуг",
    prompt: "Собери на французском: «Она читает очень интересную книгу»",
    words: ["intéressant", "livre", "Elle", "très", "un", "lit", "beaucoup", "une"],
    answer: ["Elle", "lit", "un", "livre", "très", "intéressant"],
    explanation: "«Elle lit un livre très intéressant» — перед прилагательным ставится «très»."
  },

  /* ========================================================================
     ДОПОЛНЕНИЕ: TIER 0 — A0 (+15 НОВЫХ ВОПРОСОВ)
     ======================================================================== */
  {
    id: "fr_a0_70",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Одежда",
    prompt: "Как по-французски называется «Пальто»?",
    options: ["Le manteau", "La chemise", "Le pull", "La jupe"],
    correct: 0,
    explanation: "«Le manteau» (лё манто́) — пальто."
  },
  {
    id: "fr_a0_71",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Одежда",
    prompt: "Что означает слово «Les chaussures»?",
    options: ["Обувь / туфли", "Брюки", "Носки", "Перчатки"],
    correct: 0,
    explanation: "«Les chaussures» (ле шосю́р) — обувь, туфли или ботинки."
  },
  {
    id: "fr_a0_72",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Как по-французски называется «Сыр»?",
    options: ["Le fromage", "Le beurre", "Le riz", "Le gâteau"],
    correct: 0,
    explanation: "«Le fromage» (лё фрома́ж) — сыр."
  },
  {
    id: "fr_a0_73",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Что означает слово «Le sucre»?",
    options: ["Сахар", "Соль", "Мёд", "Мука"],
    correct: 0,
    explanation: "«Le sucre» — сахар, «le sel» — соль."
  },
  {
    id: "fr_a0_74",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Природа",
    prompt: "Как по-французски будет «Море»?",
    options: ["La mer", "Le lac", "La rivière", "La forêt"],
    correct: 0,
    explanation: "«La mer» (ла мер) — море (женского рода)."
  },
  {
    id: "fr_a0_75",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Природа",
    prompt: "Как по-французски называется «Звезда»?",
    options: ["L'étoile", "Le nuage", "La neige", "La pluie"],
    correct: 0,
    explanation: "«L'étoile» (летуа́ль, ж. р.) — звезда."
  },
  {
    id: "fr_a0_76",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Прилагательные",
    prompt: "Как по-французски сказать «Быстрый»?",
    options: ["Rapide", "Lent", "Froid", "Vieux"],
    correct: 0,
    explanation: "«Rapide» — быстрый, «lent» — медленный."
  },
  {
    id: "fr_a0_77",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Прилагательные",
    prompt: "Что означает слово «Grand»?",
    options: ["Большой / высокий", "Маленький", "Лёгкий", "Красивый"],
    correct: 0,
    explanation: "«Grand / grande» — большой или высокий."
  },
  {
    id: "fr_a0_78",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Дни недели",
    prompt: "Какой день недели называется «Samedi»?",
    options: ["Суббота", "Пятница", "Вторник", "Четверг"],
    correct: 0,
    explanation: "«Samedi» — суббота."
  },
  {
    id: "fr_a0_audio_25",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Фрукты и числа",
    prompt: "Сколько фруктов купил говорящий?",
    audioText: "J'ai trois pommes et deux bananes.",
    options: ["3 яблока и 2 банана", "2 яблока и 3 банана", "4 яблока и 1 банан", "3 груши и 2 апельсина"],
    correct: 0,
    explanation: "«Trois pommes et deux bananes» — три яблока и два банана."
  },
  {
    id: "fr_a0_audio_26",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Одежда",
    prompt: "Какого цвета рубашка?",
    audioText: "La chemise blanche est très jolie.",
    options: ["Белая", "Чёрная", "Синяя", "Серая"],
    correct: 0,
    explanation: "«La chemise blanche» — белая рубашка."
  },
  {
    id: "fr_a0_audio_27",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Семья",
    prompt: "Где живёт его дядя?",
    audioText: "Mon oncle habite à Marseille avec sa famille.",
    options: ["В Марселе со своей семьёй", "В Париже с друзьями", "В Лионе со своим сыном", "В Ницце в маленьком доме"],
    correct: 0,
    explanation: "«Mon oncle habite à Marseille avec sa famille» — Мой дядя живёт в Марселе со своей семьёй."
  },
  {
    id: "fr_a0_audio_28",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Напитки",
    prompt: "Что человек пьёт по утрам?",
    audioText: "Le matin, je bois toujours du lait chaud.",
    options: ["Тёплое молоко", "Холодную воду", "Чёрный кофе", "Зелёный чай"],
    correct: 0,
    explanation: "«Je bois toujours du lait chaud» — Я всегда пью тёплое молоко."
  },
  {
    id: "fr_a0_build_15",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Семья",
    prompt: "Собери на французском: «Я пишу письмо моей маме»",
    words: ["mère", "J'écris", "ma", "lettre", "à", "une", "mon", "un"],
    answer: ["J'écris", "une", "lettre", "à", "ma", "mère"],
    explanation: "«J'écris une lettre à ma mère» — «кому?» вводится предлогом «à»."
  },
  {
    id: "fr_a0_build_16",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Природа",
    prompt: "Собери на французском: «Красивый цветок растёт в саду»",
    words: ["jardin", "pousse", "Une", "dans", "jolie", "le", "fleur", "joli", "sur"],
    answer: ["Une", "jolie", "fleur", "pousse", "dans", "le", "jardin"],
    explanation: "«Une jolie fleur pousse dans le jardin» — «joli/jolie» обычно ставится перед существительным."
  },

  /* ========================================================================
     БОЛЬШОЕ ПОПОЛНЕНИЕ: TIER 1 — A1 (+30 НОВЫХ ВОПРОСОВ)
     ======================================================================== */
  {
    id: "fr_a1_36",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Путешествия",
    prompt: "Как по-французски называется «Аэропорт»?",
    options: ["L'aéroport", "La gare", "Le port", "L'arrêt de bus"],
    correct: 0,
    explanation: "«L'aéroport» (м. р.) — аэропорт, «la gare» — железнодорожный вокзал."
  },
  {
    id: "fr_a1_37",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Путешествия",
    prompt: "Что означает слово «La valise»?",
    options: ["Чемодан", "Билет", "Паспорт", "Карта"],
    correct: 0,
    explanation: "«La valise» — чемодан (женского рода)."
  },
  {
    id: "fr_a1_38",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Поездки",
    prompt: "Как в кассе вокзала попросить «Билет туда и обратно»?",
    options: [
      "Un billet aller-retour",
      "Un billet aller simple",
      "Une chambre double",
      "Une table pour deux"
    ],
    correct: 0,
    explanation: "«Aller-retour» — туда и обратно; «aller simple» — в один конец."
  },
  {
    id: "fr_a1_39",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Времена года",
    prompt: "Какое время года называется «Le printemps»?",
    options: ["Весна", "Лето", "Осень", "Зима"],
    correct: 0,
    explanation: "«Le printemps» (лё прэнта́н) — весна (используется с предлогом «au»: au printemps)."
  },
  {
    id: "fr_a1_40",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Времена года",
    prompt: "Как по-французски будет «Зима»?",
    options: ["L'hiver", "L'été", "L'automne", "Le printemps"],
    correct: 0,
    explanation: "«L'hiver» (ливэ́р, м. р.) — зима."
  },
  {
    id: "fr_a1_41",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Календарь",
    prompt: "Какой месяц называется «Janvier»?",
    options: ["Январь", "Февраль", "Июнь", "Июль"],
    correct: 0,
    explanation: "«Janvier» — январь, первый месяц года."
  },
  {
    id: "fr_a1_42",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Состояние",
    prompt: "Как сказать по-французски «Я хочу спать»?",
    options: ["J'ai sommeil", "J'ai peur", "J'ai raison", "J'ai honte"],
    correct: 0,
    explanation: "«Avoir sommeil» — хотеть спать («j'ai sommeil»)."
  },
  {
    id: "fr_a1_43",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Состояние",
    prompt: "Что означает фраза «Je suis pressé»?",
    options: ["Я спешу / тороплюсь", "Я очень рад", "Я устал", "Я голоден"],
    correct: 0,
    explanation: "«Être pressé(e)» — торопиться, спешить."
  },
  {
    id: "fr_a1_44",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Профессии",
    prompt: "Кто такой «Le serveur» в ресторане?",
    options: ["Официант", "Повар", "Менеджер", "Водитель"],
    correct: 0,
    explanation: "«Le serveur / la serveuse» — официант / официантка."
  },
  {
    id: "fr_a1_45",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Магазин",
    prompt: "Что означает табличка «Fermé» на двери магазина?",
    options: ["Закрыто", "Открыто", "Скидки", "Вход"],
    correct: 0,
    explanation: "«Fermé» — закрыто, «ouvert» — открыто."
  },
  {
    id: "fr_a1_46",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Глагол Devoir",
    prompt: "Выбери правильную форму глагола «devoir» (быть должным) для «tu»:",
    subprompt: "Tu _____ finir tes devoirs ce soir.",
    options: ["dois", "doit", "devons", "devez"],
    correct: 0,
    explanation: "Спряжение «devoir»: je dois, tu dois, il/elle doit."
  },
  {
    id: "fr_a1_47",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Глагол Savoir",
    prompt: "Выбери правильную форму глагола «savoir» (знать факт / уметь):",
    subprompt: "Je ne _____ pas où est la rue Victor Hugo.",
    options: ["sais", "sait", "savons", "connais"],
    correct: 0,
    explanation: "Для «je» и «tu» форма глагола «savoir» — «sais»."
  },
  {
    id: "fr_a1_48",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Savoir vs Connaître",
    prompt: "Выбери правильный глагол для знакомства с местом или человеком:",
    subprompt: "Est-ce que tu _____ bien ce quartier ?",
    options: ["connais", "sais", "connaît", "savons"],
    correct: 0,
    explanation: "Для знакомства с городами, районами и людьми используется «connaître» («tu connais»)."
  },
  {
    id: "fr_a1_49",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Venir de + страна",
    prompt: "Вставь правильный предлог/артикль для страны мужского рода («из Марокко»):",
    subprompt: "Mon ami vient _____ Maroc.",
    options: ["du", "de la", "des", "au"],
    correct: 0,
    explanation: "«Le Maroc» — страна мужского рода; «de + le» всегда сливается в «du»."
  },
  {
    id: "fr_a1_50",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Сравнение",
    prompt: "Вставь правильное слово в сравнении («Лион больше, чем Ницца»):",
    subprompt: "Lyon est plus grand _____ Nice.",
    options: ["que", "de", "comme", "qui"],
    correct: 0,
    explanation: "В сравнительных конструкциях «plus ... que» (более ... чем) используется союз «que»."
  },
  {
    id: "fr_a1_51",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Très vs Beaucoup",
    prompt: "Вставь правильное слово перед прилагательным («Сегодня очень жарко»):",
    subprompt: "Il fait _____ chaud aujourd'hui.",
    options: ["très", "beaucoup", "trop de", "plus de"],
    correct: 0,
    explanation: "Перед прилагательными и наречиями ставится «très» (очень), а «beaucoup» используется с глаголами и существительными («beaucoup de»)."
  },
  {
    id: "fr_a1_52",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Прилагательные",
    prompt: "Выбери правильную форму женского рода от «beau» (красивый):",
    subprompt: "C'est une _____ histoire.",
    options: ["belle", "beau", "bel", "beaux"],
    correct: 0,
    explanation: "Женский род от «beau» (красивый) — «belle»."
  },
  {
    id: "fr_a1_53",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Возвратные глаголы",
    prompt: "Вставь правильное возвратное местоимение для «nous»:",
    subprompt: "Nous _____ levons à sept heures tous les matins.",
    options: ["nous", "se", "me", "vous"],
    correct: 0,
    explanation: "С подлежащим «nous» возвратная частица повторяется — «nous nous levons»."
  },
  {
    id: "fr_a1_54",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Время",
    svg: `<svg width="110" height="100" viewBox="0 0 110 100">
            <circle cx="55" cy="50" r="40" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
            <text x="55" y="21" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">12</text>
            <text x="85" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">3</text>
            <text x="55" y="85" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">6</text>
            <text x="25" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">9</text>
            <line x1="55" y1="50" x2="55" y2="74" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/>
            <line x1="55" y1="50" x2="55" y2="23" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
            <circle cx="55" cy="50" r="3.5" fill="#38bdf8"/>
          </svg>`,
    prompt: "Который час показывают часы?",
    options: ["Il est six heures", "Il est midi", "Il est trois heures", "Il est neuf heures"],
    correct: 0,
    explanation: "Часовая стрелка на 6, минутная на 12 — ровно шесть часов: «Il est six heures»."
  },
  {
    id: "fr_a1_55",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Знак",
    svg: `<svg width="215" height="92" viewBox="0 0 215 92">
            <rect x="8" y="8" width="199" height="76" rx="10" fill="#0f172a" stroke="#22c55e" stroke-width="2.5"/>
            <text x="107" y="41" fill="#6ee7b7" font-size="14" font-weight="bold" text-anchor="middle">ENTRÉE LIBRE</text>
            <text x="107" y="62" fill="#f1f5f9" font-size="11" text-anchor="middle">Musée d'Art • Aujourd'hui</text>
          </svg>`,
    prompt: "Что означает вывеска «ENTRÉE LIBRE» в музее?",
    options: [
      "Вход свободный (бесплатный)",
      "Вход только по записи",
      "Выход на улицу",
      "Музей закрыт на ремонт"
    ],
    correct: 0,
    explanation: "«Entrée libre» означает «свободный (бесплатный) вход»."
  },
  {
    id: "fr_a1_audio_9",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Магазин",
    prompt: "Что спрашивает покупатель?",
    audioText: "Combien coûte cette veste noire, s'il vous plaît ?",
    options: [
      "Сколько стоит эта чёрная куртка, пожалуйста?",
      "Где находится примерочная, пожалуйста?",
      "У вас есть эта куртка синего цвета?",
      "Можно ли оплатить покупку картой?"
    ],
    correct: 0,
    explanation: "«Combien coûte cette veste noire, s'il vous plaît ?» — Сколько стоит эта чёрная куртка/пиджак?"
  },
  {
    id: "fr_a1_audio_10",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Расписание",
    prompt: "Как работает музей?",
    audioText: "Le musée ouvre à neuf heures et ferme à dix-huit heures.",
    options: [
      "Открывается в 9:00 и закрывается в 18:00.",
      "Открывается в 8:00 и закрывается в 19:00.",
      "Открывается в 10:00 и закрывается в 17:00.",
      "Закрыт весь день по понедельникам."
    ],
    correct: 0,
    explanation: "«Ouvre à neuf heures et ferme à dix-huit heures» — открывается в 9, закрывается в 18."
  },
  {
    id: "fr_a1_audio_11",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Здоровье",
    prompt: "Почему собеседник не может прийти?",
    audioText: "Je ne peux pas venir parce que j'ai mal à la gorge.",
    options: [
      "У него болит горло.",
      "У него сильно болит голова.",
      "Он опоздал на последний поезд.",
      "Он должен работать до вечера."
    ],
    correct: 0,
    explanation: "«J'ai mal à la gorge» — у меня болит горло."
  },
  {
    id: "fr_a1_audio_12",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Погода",
    prompt: "Какая погода осенью?",
    audioText: "En automne il pleut souvent et il fait frais.",
    options: [
      "Часто идёт дождь и прохладно.",
      "Всегда солнечно и жарко.",
      "Идёт сильный снег и морозно.",
      "Дует тёплый морской бриз."
    ],
    correct: 0,
    explanation: "«En automne il pleut souvent et il fait frais» — Осенью часто идёт дождь и свежо/прохладно."
  },
  {
    id: "fr_a1_audio_13",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Досуг",
    prompt: "Что друзья делают по субботам вечером?",
    audioText: "Les samedis soir, nous sortons dîner au restaurant.",
    options: [
      "Ходят ужинать в ресторан.",
      "Смотрят кино дома на диване.",
      "Гуляют в парке с собакой.",
      "Готовят завтрак на всю семью."
    ],
    correct: 0,
    explanation: "«Nous sortons dîner au restaurant» — мы выходим поужинать в ресторан."
  },
  {
    id: "fr_a1_build_8",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Время",
    prompt: "Собери на французском: «Поезд отправляется в половине десятого»",
    words: ["demie", "train", "Le", "heures", "à", "part", "neuf", "et", "demi"],
    answer: ["Le", "train", "part", "à", "neuf", "heures", "et", "demie"],
    explanation: "«Le train part à neuf heures et demie» — со словом «heures» (ж. р.) используется форма «demie»."
  },
  {
    id: "fr_a1_build_9",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Помощь",
    prompt: "Собери вопрос на французском: «Тебе нужна помощь?»",
    words: ["d'aide", "tu", "Est-ce", "besoin", "que", "as", "es", "de"],
    answer: ["Est-ce", "que", "tu", "as", "besoin", "d'aide"],
    explanation: "«Est-ce que tu as besoin d'aide ?» — оборот «avoir besoin de» = нуждаться в чём-либо."
  },
  {
    id: "fr_a1_build_10",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Покупки",
    prompt: "Собери на французском: «Эта рубашка слишком дорогая для меня»",
    words: ["moi", "chemise", "Cette", "trop", "pour", "est", "chère", "cher", "Ce"],
    answer: ["Cette", "chemise", "est", "trop", "chère", "pour", "moi"],
    explanation: "«Cette chemise est trop chère pour moi» — «chemise» женского рода («cette», «chère»)."
  },
  {
    id: "fr_a1_build_11",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Город",
    prompt: "Собери на французском: «Рядом со мной (моим домом) есть булочная»",
    words: ["moi", "boulangerie", "Il", "près", "a", "chez", "y", "une", "de", "loin"],
    answer: ["Il", "y", "a", "une", "boulangerie", "près", "de", "chez", "moi"],
    explanation: "«Il y a une boulangerie près de chez moi» — «près de chez moi» = недалеко от моего дома."
  },
  {
    id: "fr_a1_build_12",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Транспорт",
    prompt: "Собери на французском: «Мы должны поехать на метро сейчас»",
    words: ["maintenant", "prendre", "Nous", "métro", "devons", "le", "prends", "la"],
    answer: ["Nous", "devons", "prendre", "le", "métro", "maintenant"],
    explanation: "«Nous devons prendre le métro maintenant» — «devoir + инфинитив» = должны что-то сделать."
  },

  /* ========================================================================
     БОЛЬШОЕ ПОПОЛНЕНИЕ: TIER 2 — A2–B1 (+15 НОВЫХ ВОПРОСОВ)
     ======================================================================== */
  {
    id: "fr_b1_30",
    tier: 2,
    type: "translate",
    typeLabel: "Лексика A2–B1 • Характер",
    prompt: "Что означает слово «Sympathique» при описании человека?",
    options: ["Приятный в общении / милый", "Жадный", "Сочувствующий чужой беде", "Равнодушный"],
    correct: 0,
    explanation: "«Sympathique» (разг. «sympa») означает «приятный, дружелюбный, располагающий к себе»."
  },
  {
    id: "fr_b1_31",
    tier: 2,
    type: "translate",
    typeLabel: "Лексика A2–B1 • Устойчивые фразы",
    prompt: "Что означает выражение «Se rendre compte de quelque chose»?",
    options: ["Осознать / понять что-либо", "Ошибиться в расчётах", "Передумать в последний момент", "Забыть о встрече"],
    correct: 0,
    explanation: "«Se rendre compte de» — отдавать себе отчёт, осознавать что-либо."
  },
  {
    id: "fr_b1_32",
    tier: 2,
    type: "translate",
    typeLabel: "Лексика A2–B1 • Разговорное",
    prompt: "Что означает фраза «Tu as de la chance !»?",
    options: ["Тебе повезло!", "Ты абсолютно прав!", "У тебя всё готово!", "Будь осторожен!"],
    correct: 0,
    explanation: "«Avoir de la chance» — быть везучим («мне повезло» = «j'ai de la chance»)."
  },
  {
    id: "fr_b1_33",
    tier: 2,
    type: "translate",
    typeLabel: "Лексика A2–B1 • Повседневность",
    prompt: "Что означает слово «Le rendez-vous»?",
    options: ["Назначенная встреча / запись к врачу", "Собеседование", "Отпуск", "Расписание поездов"],
    correct: 0,
    explanation: "«Prendre rendez-vous» — записаться на приём или договориться о встрече."
  },
  {
    id: "fr_b1_34",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Passé récent",
    prompt: "Как сказать «Я только что приехал на вокзал» (venir de + инфинитив)?",
    subprompt: "Je _____ arriver à la gare.",
    options: ["viens d'", "vais", "suis", "viens à"],
    correct: 0,
    explanation: "Недавнее прошедшее время (только что) строится через «venir de + инфинитив»: «je viens d'arriver»."
  },
  {
    id: "fr_b1_35",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Passé composé (être)",
    prompt: "Выбери вспомогательный глагол для глагола «tomber» (упасть):",
    subprompt: "Elle _____ tombée devant la porte.",
    options: ["est", "a", "était", "sera"],
    correct: 0,
    explanation: "Глагол «tomber» в Passé composé спрягается с «être», а причастие согласуется в женском роде («tombée»)."
  },
  {
    id: "fr_b1_36",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Plus-que-parfait",
    prompt: "Выбери форму предпрошедшего времени («Автобус уже ушёл к моему приходу»):",
    subprompt: "Quand je suis arrivé, le bus _____ déjà parti.",
    options: ["était", "est", "a", "avait"],
    correct: 0,
    explanation: "«Partir» спрягается с «être», поэтому в Plus-que-parfait используется Imparfait от «être» — «était parti»."
  },
  {
    id: "fr_b1_37",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Условие 2 типа",
    prompt: "Выбери правильную форму Conditionnel («Если бы у меня было время, я бы читал больше»):",
    subprompt: "Si j'avais le temps, je _____ plus de livres.",
    options: ["lirais", "lis", "ai lu", "lirai"],
    correct: 0,
    explanation: "В связке «Si + Imparfait» во второй части ставится Conditionnel présent: «je lirais»."
  },
  {
    id: "fr_b1_38",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Subjonctif (эмоции)",
    prompt: "Выбери правильную форму Subjonctif после выражения радости «Je suis content que...»:",
    subprompt: "Je suis ravi que tu _____ ici ce soir.",
    options: ["sois", "es", "seras", "étais"],
    correct: 0,
    explanation: "После эмоций («être content/ravi que...») нужен Subjonctif: от «être» для «tu» — «sois»."
  },
  {
    id: "fr_b1_audio_8",
    tier: 2,
    type: "audio",
    typeLabel: "Аудирование A2–B1 • Новости",
    prompt: "Что только что произошло?",
    audioText: "Je viens de recevoir un message important de mon chef.",
    options: [
      "Он только что получил важное сообщение от начальника.",
      "Он собирается отправить письмо своему начальнику.",
      "Он забыл ответить на звонок коллеги.",
      "Начальник перенёс встречу на завтра."
    ],
    correct: 0,
    explanation: "«Je viens de recevoir un message important» — Я только что получил важное сообщение."
  },
  {
    id: "fr_b1_audio_9",
    tier: 2,
    type: "audio",
    typeLabel: "Аудирование A2–B1 • Погода и планы",
    prompt: "Что решили сделать друзья?",
    audioText: "Bien qu'il fasse froid, nous avons décidé de sortir.",
    options: [
      "Несмотря на холод, они решили выйти из дома.",
      "Из-за холода они остались пить чай дома.",
      "Они вернулись домой раньше, чем планировали.",
      "Они надеются, что завтра станет теплее."
    ],
    correct: 0,
    explanation: "«Bien qu'il fasse froid» — хотя на улице холодно (после «bien que» стоит Subjonctif «fasse»)."
  },
  {
    id: "fr_b1_audio_10",
    tier: 2,
    type: "audio",
    typeLabel: "Аудирование A2–B1 • Привычки",
    prompt: "Что изменилось в жизни говорящего?",
    audioText: "Depuis que je travaille de chez moi, je gagne du temps.",
    options: [
      "С тех пор как он работает из дома, он экономит время.",
      "Он устал работать дома и хочет вернуться в офис.",
      "Теперь он тратит больше времени на дорогу.",
      "Он работает в коворкинге два раза в неделю."
    ],
    correct: 0,
    explanation: "«Depuis que» = с тех пор как; «gagner du temps» = экономить время."
  },
  {
    id: "fr_b1_build_8",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Passé récent",
    prompt: "Собери на французском: «Я только что закончил свою работу»",
    words: ["travail", "de", "Je", "finir", "viens", "mon", "à", "fini"],
    answer: ["Je", "viens", "de", "finir", "mon", "travail"],
    explanation: "«Je viens de finir mon travail» — конструкция «venir de + инфинитив» («только что сделать»)."
  },
  {
    id: "fr_b1_build_9",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Conditionnel",
    prompt: "Собери на французском: «Если бы у меня были деньги, я бы купил дом»",
    words: ["maison", "j'achèterais", "Si", "l'argent", "une", "j'avais", "de", "j'ai", "un"],
    answer: ["Si", "j'avais", "de", "l'argent", "j'achèterais", "une", "maison"],
    explanation: "«Si j'avais de l'argent j'achèterais une maison» — «si + Imparfait» + «Conditionnel»."
  },
  {
    id: "fr_b1_build_10",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Косвенная речь",
    prompt: "Собери на французском: «Он мне сказал, что придёт завтра»",
    words: ["demain", "dit", "Il", "viendrait", "m'a", "qu'il", "viendra", "a"],
    answer: ["Il", "m'a", "dit", "qu'il", "viendrait", "demain"],
    explanation: "«Il m'a dit qu'il viendrait demain» — при согласовании времён в прошлом будущее переходит в Conditionnel («viendrait»)."
  },
  /* ========================================================================
     ДОПОЛНЕНИЕ: TIER 0 — A0 (+65 НОВЫХ ВОПРОСОВ)
     ======================================================================== */
  {
    id: "fr_a0_79",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цифры",
    prompt: "Как по-французски будет число «11»?",
    options: ["Onze", "Douze", "Dix", "Un"],
    correct: 0,
    explanation: "«Onze» (онз) — одиннадцать (11)."
  },
  {
    id: "fr_a0_80",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цифры",
    prompt: "Какое число означает слово «Quatorze»?",
    options: ["14", "4", "40", "15"],
    correct: 0,
    explanation: "«Quatorze» (като́рз) — четырнадцать (14)."
  },
  {
    id: "fr_a0_81",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цифры",
    prompt: "Как по-французски будет число «30»?",
    options: ["Trente", "Treize", "Trois", "Vingt"],
    correct: 0,
    explanation: "«Trente» (трант) — тридцать (30), а «treize» — тринадцать (13)."
  },
  {
    id: "fr_a0_82",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цифры",
    prompt: "Какое число означает слово «Cent»?",
    options: ["100", "50", "10", "1000"],
    correct: 0,
    explanation: "«Cent» (сан) — сто (100)."
  },
  {
    id: "fr_a0_83",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цвета",
    prompt: "Как по-французски сказать «Розовый»?",
    options: ["Rose", "Rouge", "Violet", "Orange"],
    correct: 0,
    explanation: "«Rose» (роз) — розовый цвет (а также цветок роза)."
  },
  {
    id: "fr_a0_84",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цвета",
    prompt: "Что означает цвет «Violet»?",
    options: ["Фиолетовый", "Коричневый", "Голубой", "Жёлтый"],
    correct: 0,
    explanation: "«Violet» (вьоле́) — фиолетовый (женский род — «violette»)."
  },
  {
    id: "fr_a0_85",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цвета",
    prompt: "Как по-французски будет «Коричневый»?",
    options: ["Marron", "Gris", "Noir", "Blanc"],
    correct: 0,
    explanation: "«Marron» (маро́н) — коричневый цвет (неизменяемое прилагательное)."
  },
  {
    id: "fr_a0_86",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Дни недели",
    prompt: "Какой день недели по-французски называется «Mardi»?",
    options: ["Вторник", "Среда", "Четверг", "Пятница"],
    correct: 0,
    explanation: "«Mardi» (марди́) — вторник."
  },
  {
    id: "fr_a0_87",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Дни недели",
    prompt: "Как по-французски будет «Среда»?",
    options: ["Mercredi", "Jeudi", "Lundi", "Dimanche"],
    correct: 0,
    explanation: "«Mercredi» (меркрёди́) — среда."
  },
  {
    id: "fr_a0_88",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Дни недели",
    prompt: "Какой день недели называется «Jeudi»?",
    options: ["Четверг", "Вторник", "Суббота", "Понедельник"],
    correct: 0,
    explanation: "«Jeudi» (жёди́) — четверг."
  },
  {
    id: "fr_a0_89",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Тело человека",
    prompt: "Что означает слово «La main»?",
    options: ["Рука (кисть)", "Нога", "Голова", "Ухо"],
    correct: 0,
    explanation: "«La main» (ла мэн) — рука (кисть руки), «le pied» — нога (стопа)."
  },
  {
    id: "fr_a0_90",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Тело человека",
    prompt: "Как по-французски сказать «Глаза»?",
    options: ["Les yeux", "Les oreilles", "Les dents", "Les cheveux"],
    correct: 0,
    explanation: "Один глаз — «un œil» (лёй), во множественном числе — «les yeux» (ле зьё)."
  },
  {
    id: "fr_a0_91",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Тело человека",
    prompt: "Что означает слово «La bouche»?",
    options: ["Рот", "Нос", "Щека", "Шея"],
    correct: 0,
    explanation: "«La bouche» (ла буш) — рот."
  },
  {
    id: "fr_a0_92",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Тело человека",
    prompt: "Как по-французски называется «Нос»?",
    options: ["Le nez", "Le bras", "Le dos", "Le pied"],
    correct: 0,
    explanation: "«Le nez» (лё не) — нос."
  },
  {
    id: "fr_a0_93",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Что означает слово «Le beurre»?",
    options: ["Сливочное масло", "Сыр", "Молоко", "Хлеб"],
    correct: 0,
    explanation: "«Le beurre» (лё бёр) — сливочное масло."
  },
  {
    id: "fr_a0_94",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Как по-французски будет «Соль»?",
    options: ["Le sel", "Le sucre", "Le poivre", "Le miel"],
    correct: 0,
    explanation: "«Le sel» (лё сель) — соль, «le poivre» — перец."
  },
  {
    id: "fr_a0_95",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Что означает слово «Le gâteau»?",
    options: ["Торт / пирожное", "Суп", "Салат", "Бутерброд"],
    correct: 0,
    explanation: "«Le gâteau» (лё гато́) — торт, кекс или пирожное."
  },
  {
    id: "fr_a0_96",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Овощи",
    prompt: "Как по-французски называется «Морковь»?",
    options: ["La carotte", "La tomate", "La pomme", "La cerise"],
    correct: 0,
    explanation: "«La carotte» — морковь."
  },
  {
    id: "fr_a0_97",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Одежда",
    prompt: "Что означает слово «Le chapeau»?",
    options: ["Шляпа", "Пальто", "Шарф", "Юбка"],
    correct: 0,
    explanation: "«Le chapeau» (лё шапо́) — шляпа."
  },
  {
    id: "fr_a0_98",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Одежда",
    prompt: "Как по-французски называются «Брюки»?",
    options: ["Le pantalon", "La jupe", "La robe", "Le pull"],
    correct: 0,
    explanation: "«Le pantalon» — брюки (во французском употребляется в единственном числе)."
  },
  {
    id: "fr_a0_99",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Предметы",
    prompt: "Что означает слово «Les lunettes»?",
    options: ["Очки", "Часы", "Ключи", "Перчатки"],
    correct: 0,
    explanation: "«Les lunettes» (ле люне́т) — очки."
  },
  {
    id: "fr_a0_100",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Школа",
    prompt: "Как по-французски называется «Карандаш»?",
    options: ["Le crayon", "Le stylo", "Le cahier", "La gomme"],
    correct: 0,
    explanation: "«Le crayon» — карандаш, «le stylo» — ручка, «le cahier» — тетрадь."
  },
  {
    id: "fr_a0_101",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Прилагательные",
    prompt: "Что означает прилагательное «Content»?",
    options: ["Довольный / радостный", "Грустный", "Злой", "Уставший"],
    correct: 0,
    explanation: "«Content / contente» — довольный, радостный."
  },
  {
    id: "fr_a0_102",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Прилагательные",
    prompt: "Как по-французски сказать «Лёгкий / простой»?",
    options: ["Facile", "Difficile", "Lourd", "Long"],
    correct: 0,
    explanation: "«Facile» (фаси́ль) — лёгкий, простой; «difficile» — трудный."
  },
  {
    id: "fr_a0_103",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Être",
    prompt: "Вставь правильную форму глагола «être» для «elles»:",
    subprompt: "Elles _____ très sympathiques.",
    options: ["sont", "sommes", "êtes", "est"],
    correct: 0,
    explanation: "Для 3-го лица множественного числа («ils / elles») форма «être» — «sont»."
  },
  {
    id: "fr_a0_104",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Être",
    prompt: "Вставь правильную форму глагола «être» для «il / elle»:",
    subprompt: "Mon ami _____ professeur de musique.",
    options: ["est", "es", "suis", "sont"],
    correct: 0,
    explanation: "Для 3-го лица единственного числа («il / elle / mon ami») форма «être» — «est»."
  },
  {
    id: "fr_a0_105",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Avoir",
    prompt: "Вставь правильную форму глагола «avoir» для «elle»:",
    subprompt: "Elle _____ les yeux bleus.",
    options: ["a", "as", "ai", "ont"],
    correct: 0,
    explanation: "Для «il / elle» форма глагола «avoir» — «a» (без ударения)."
  },
  {
    id: "fr_a0_106",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Avoir",
    prompt: "Вставь правильную форму глагола «avoir» для «vous»:",
    subprompt: "Vous _____ l'heure, s'il vous plaît ?",
    options: ["avez", "avons", "ont", "as"],
    correct: 0,
    explanation: "Для «vous» форма глагола «avoir» — «avez» (ву заве́)."
  },
  {
    id: "fr_a0_107",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глаголы на -er",
    prompt: "Вставь правильную форму глагола «travailler» (работать) для «ils»:",
    subprompt: "Ils _____ ensemble à Paris.",
    options: ["travaillent", "travaille", "travaillez", "travaillons"],
    correct: 0,
    explanation: "Для «ils / elles» глаголы на -er получают окончание «-ent» (не произносится): «travaillent»."
  },
  {
    id: "fr_a0_108",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глаголы на -er",
    prompt: "Вставь правильную форму глагола «regarder» (смотреть) для «vous»:",
    subprompt: "Vous _____ la télévision le soir ?",
    options: ["regardez", "regardes", "regardons", "regardent"],
    correct: 0,
    explanation: "Для «vous» глаголы на -er имеют окончание «-ez»: «regardez»."
  },
  {
    id: "fr_a0_109",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Определённый артикль",
    prompt: "Выбери определённый артикль для слова мужского рода («солнце светит»):",
    subprompt: "_____ soleil brille dans le ciel.",
    options: ["Le", "La", "Les", "Une"],
    correct: 0,
    explanation: "«Soleil» — существительное мужского рода единственного числа, поэтому «Le soleil»."
  },
  {
    id: "fr_a0_110",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Притяжательные",
    prompt: "Выбери правильное слово перед существительным женского рода («моя сестра»):",
    subprompt: "_____ sœur adore le chocolat.",
    options: ["Ma", "Mon", "Mes", "Le"],
    correct: 0,
    explanation: "Перед словами женского рода, начинающимися с согласной («sœur»), ставится «ma»."
  },
  {
    id: "fr_a0_111",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Притяжательные",
    prompt: "Выбери правильное слово перед существительным мужского рода («твой брат»):",
    subprompt: "Comment s'appelle _____ frère ?",
    options: ["ton", "ta", "tes", "ma"],
    correct: 0,
    explanation: "«Frère» — слово мужского рода единственного числа, поэтому «ton frère»."
  },
  {
    id: "fr_a0_112",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Оборот C'est / Ce sont",
    prompt: "Выбери правильный оборот перед множественным числом («Это мои друзья»):",
    subprompt: "_____ mes meilleurs amis.",
    options: ["Ce sont", "C'est", "Il est", "Elle est"],
    correct: 0,
    explanation: "Для указания на несколько предметов или людей используется «Ce sont»."
  },
  {
    id: "fr_a0_113",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Вопросительные слова",
    prompt: "Выбери правильное вопросительное слово («Как тебя зовут?»):",
    subprompt: "_____ t'appelles-tu ?",
    options: ["Comment", "Où", "Quand", "Qui"],
    correct: 0,
    explanation: "«Comment» означает «Как»; «Comment t'appelles-tu ?» — Как тебя зовут?"
  },
  {
    id: "fr_a0_114",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Вопросительные слова",
    prompt: "Выбери правильное вопросительное слово («Где ты живёшь?»):",
    subprompt: "_____ habites-tu ?",
    options: ["Où", "Qui", "Combien", "Pourquoi"],
    correct: 0,
    explanation: "«Où» означает «Где / Куда»."
  },
  {
    id: "fr_a0_115",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <circle cx="38" cy="60" r="16" fill="none" stroke="#38bdf8" stroke-width="4"/>
            <circle cx="92" cy="60" r="16" fill="none" stroke="#38bdf8" stroke-width="4"/>
            <polyline points="38,60 56,38 78,38 92,60" fill="none" stroke="#fbbf24" stroke-width="4" stroke-linejoin="round"/>
            <line x1="56" y1="38" x2="64" y2="60" stroke="#fbbf24" stroke-width="4"/>
            <line x1="38" y1="60" x2="64" y2="60" stroke="#fbbf24" stroke-width="4"/>
            <line x1="78" y1="38" x2="74" y2="28" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
            <line x1="50" y1="32" x2="60" y2="32" stroke="#f1f5f9" stroke-width="4" stroke-linecap="round"/>
          </svg>`,
    prompt: "Какой транспорт изображён на картинке?",
    options: ["Le vélo", "La voiture", "Le bus", "Le bateau"],
    correct: 0,
    explanation: "«Le vélo» (лё вело́) — велосипед."
  },
  {
    id: "fr_a0_116",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <line x1="65" y1="44" x2="65" y2="82" stroke="#22c55e" stroke-width="4" stroke-linecap="round"/>
            <circle cx="65" cy="24" r="9" fill="#f472b6"/>
            <circle cx="51" cy="34" r="9" fill="#f472b6"/>
            <circle cx="79" cy="34" r="9" fill="#f472b6"/>
            <circle cx="56" cy="48" r="9" fill="#f472b6"/>
            <circle cx="74" cy="48" r="9" fill="#f472b6"/>
            <circle cx="65" cy="37" r="7" fill="#fbbf24"/>
          </svg>`,
    prompt: "Что изображено на картинке?",
    options: ["La fleur", "L'arbre", "La pomme", "L'étoile"],
    correct: 0,
    explanation: "«La fleur» (ла флёр) — цветок."
  },
  {
    id: "fr_a0_117",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <path d="M28 48 A37 32 0 0 1 102 48 Z" fill="#38bdf8"/>
            <line x1="65" y1="16" x2="65" y2="70" stroke="#e2e8f0" stroke-width="3.5" stroke-linecap="round"/>
            <path d="M65 70 A7 7 0 0 0 78 70" fill="none" stroke="#fbbf24" stroke-width="3.5" stroke-linecap="round"/>
          </svg>`,
    prompt: "Что изображено на картинке?",
    options: ["Le parapluie", "Le chapeau", "La lampe", "Le sac"],
    correct: 0,
    explanation: "«Le parapluie» (лё параплюи́) — зонт (буквально «против дождя»)."
  },
  {
    id: "fr_a0_118",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <circle cx="40" cy="45" r="14" fill="none" stroke="#fbbf24" stroke-width="5"/>
            <line x1="54" y1="45" x2="100" y2="45" stroke="#fbbf24" stroke-width="5" stroke-linecap="round"/>
            <line x1="84" y1="45" x2="84" y2="57" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/>
            <line x1="96" y1="45" x2="96" y2="57" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/>
          </svg>`,
    prompt: "Какой предмет нарисован на картинке?",
    options: ["La clé", "Le stylo", "Le livre", "La table"],
    correct: 0,
    explanation: "«La clé» (ла кле) — ключ."
  },
  {
    id: "fr_a0_119",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <rect x="26" y="42" width="78" height="14" rx="7" fill="#e2e8f0"/>
            <polygon points="52,42 66,18 76,18 68,42" fill="#38bdf8"/>
            <polygon points="52,56 66,76 76,76 68,56" fill="#38bdf8"/>
            <polygon points="26,45 16,30 24,30 34,45" fill="#fb7185"/>
          </svg>`,
    prompt: "Что летит на картинке?",
    options: ["L'avion", "Le train", "Le vélo", "L'oiseau"],
    correct: 0,
    explanation: "«L'avion» (лавио́н, м. р.) — самолёт."
  },
  {
    id: "fr_a0_120",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <circle cx="65" cy="45" r="24" fill="#f8fafc" stroke="#0f172a" stroke-width="3"/>
            <polygon points="65,33 76,41 72,54 58,54 54,41" fill="#0f172a"/>
            <line x1="65" y1="21" x2="65" y2="33" stroke="#0f172a" stroke-width="2.5"/>
            <line x1="76" y1="41" x2="88" y2="38" stroke="#0f172a" stroke-width="2.5"/>
            <line x1="54" y1="41" x2="42" y2="38" stroke="#0f172a" stroke-width="2.5"/>
            <line x1="72" y1="54" x2="79" y2="65" stroke="#0f172a" stroke-width="2.5"/>
            <line x1="58" y1="54" x2="51" y2="65" stroke="#0f172a" stroke-width="2.5"/>
          </svg>`,
    prompt: "Что это за спортивный предмет?",
    options: ["Le ballon", "La chaise", "La pomme", "Le chapeau"],
    correct: 0,
    explanation: "«Le ballon» — большой мяч (например, футбольный)."
  },
  {
    id: "fr_a0_121",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Часы",
    svg: `<svg width="110" height="100" viewBox="0 0 110 100">
            <circle cx="55" cy="50" r="40" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
            <text x="55" y="21" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">12</text>
            <text x="85" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">3</text>
            <text x="55" y="85" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">6</text>
            <text x="25" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">9</text>
            <line x1="55" y1="50" x2="67" y2="70" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/>
            <line x1="55" y1="50" x2="55" y2="23" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
            <circle cx="55" cy="50" r="3.5" fill="#38bdf8"/>
          </svg>`,
    prompt: "Который час показывают часы?",
    options: ["Il est cinq heures", "Il est deux heures", "Il est huit heures", "Il est onze heures"],
    correct: 0,
    explanation: "Короткая стрелка на 5, длинная на 12 — ровно 5:00: «Il est cinq heures»."
  },
  {
    id: "fr_a0_122",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Часы",
    svg: `<svg width="110" height="100" viewBox="0 0 110 100">
            <circle cx="55" cy="50" r="40" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
            <text x="55" y="21" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">12</text>
            <text x="85" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">3</text>
            <text x="55" y="85" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">6</text>
            <text x="25" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">9</text>
            <line x1="55" y1="50" x2="36" y2="37" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/>
            <line x1="55" y1="50" x2="55" y2="23" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
            <circle cx="55" cy="50" r="3.5" fill="#38bdf8"/>
          </svg>`,
    prompt: "Который час показывают часы?",
    options: ["Il est dix heures", "Il est quatre heures", "Il est sept heures", "Il est midi"],
    correct: 0,
    explanation: "Короткая стрелка на 10, длинная на 12 — ровно 10:00: «Il est dix heures»."
  },
  {
    id: "fr_a0_audio_29",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Дни недели",
    prompt: "Что говорит диктор о сегодняшнем дне?",
    audioText: "Aujourd'hui c'est mercredi et il fait beau.",
    options: [
      "Сегодня среда и хорошая погода.",
      "Сегодня вторник и идёт дождь.",
      "Сегодня пятница и очень холодно.",
      "Сегодня воскресенье и светит луна."
    ],
    correct: 0,
    explanation: "«Aujourd'hui c'est mercredi et il fait beau» — Сегодня среда и хорошая погода."
  },
  {
    id: "fr_a0_audio_30",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Семья",
    prompt: "Сколько детей в семье?",
    audioText: "J'ai un frère et deux sœurs.",
    options: [
      "Один брат и две сестры",
      "Два брата и одна сестра",
      "Три брата и две сестры",
      "Один брат и три сестры"
    ],
    correct: 0,
    explanation: "«J'ai un frère et deux sœurs» — У меня один брат и две сестры."
  },
  {
    id: "fr_a0_audio_31",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Одежда",
    prompt: "Что носит мальчик?",
    audioText: "Le garçon porte un pantalon gris et des chaussures noires.",
    options: [
      "Серые брюки и чёрную обувь.",
      "Синие джинсы и белую рубашку.",
      "Чёрное пальто и красную шапку.",
      "Жёлтый свитер и серые носки."
    ],
    correct: 0,
    explanation: "«Un pantalon gris et des chaussures noires» — серые брюки и чёрные туфли/ботинки."
  },
  {
    id: "fr_a0_audio_32",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Школа",
    prompt: "Что находится в рюкзаке?",
    audioText: "Dans mon sac, il y a trois cahiers et un crayon rouge.",
    options: [
      "Три тетради и красный карандаш.",
      "Две книги и синяя ручка.",
      "Четыре тетради и зелёный карандаш.",
      "Яблоко, вода и маленькие ключи."
    ],
    correct: 0,
    explanation: "«Trois cahiers et un crayon rouge» — три тетради и один красный карандаш."
  },
  {
    id: "fr_a0_audio_33",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Еда",
    prompt: "Что любит девочка?",
    audioText: "Ma petite fille aime beaucoup les fraises et les bananes.",
    options: [
      "Клубнику и бананы",
      "Яблоки и груши",
      "Сыр и свежий хлеб",
      "Шоколадный торт и молоко"
    ],
    correct: 0,
    explanation: "«Les fraises et les bananes» — клубнику и бананы."
  },
  {
    id: "fr_a0_audio_34",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Животные",
    prompt: "Какая собака у соседа?",
    audioText: "Notre voisin a un grand chien marron.",
    options: [
      "Большая коричневая собака",
      "Маленький серый кот",
      "Большая белая лошадь",
      "Маленькая чёрная собака"
    ],
    correct: 0,
    explanation: "«Un grand chien marron» — большая коричневая собака."
  },
  {
    id: "fr_a0_audio_35",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Внешность",
    prompt: "Как выглядит Мария?",
    audioText: "Marie a les yeux verts et les cheveux longs.",
    options: [
      "У неё зелёные глаза и длинные волосы.",
      "У неё голубые глаза и короткие волосы.",
      "У неё карие глаза и светлые волосы.",
      "Она носит очки и жёлтую шляпу."
    ],
    correct: 0,
    explanation: "«Les yeux verts et les cheveux longs» — зелёные глаза и длинные волосы."
  },
  {
    id: "fr_a0_audio_36",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Дом",
    prompt: "Что делает бабушка сейчас?",
    audioText: "Maintenant, ma grand-mère regarde une fleur dans le jardin.",
    options: [
      "Смотрит на цветок в саду.",
      "Спит в комнате на диване.",
      "Пьёт чай на кухне.",
      "Читает книгу у окна."
    ],
    correct: 0,
    explanation: "«Regarde une fleur dans le jardin» — смотрит на цветок в саду."
  },
  {
    id: "fr_a0_audio_37",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Досуг",
    prompt: "Что мальчики делают после школы?",
    audioText: "Après l'école, les garçons jouent au football dans le parc.",
    options: [
      "Играют в футбол в парке.",
      "Делают уроки дома.",
      "Едут на велосипеде к морю.",
      "Слушают музыку в комнате."
    ],
    correct: 0,
    explanation: "«Jouent au football dans le parc» — играют в футбол в парке."
  },
  {
    id: "fr_a0_audio_38",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Просьба",
    prompt: "Что просит собеседник?",
    audioText: "Un verre d'eau et un peu de sel, s'il vous plaît.",
    options: [
      "Стакан воды и немного соли, пожалуйста.",
      "Чашку кофе и немного сахара, пожалуйста.",
      "Бутылку сока и кусок хлеба, пожалуйста.",
      "Тарелку супа и вилку, пожалуйста."
    ],
    correct: 0,
    explanation: "«Un verre d'eau et un peu de sel» — стакан воды и немного соли."
  },
  {
    id: "fr_a0_build_17",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Хобби",
    prompt: "Собери на французском: «Она слушает французскую музыку»",
    words: ["musique", "Elle", "française", "écoute", "la", "de", "français", "du"],
    answer: ["Elle", "écoute", "de", "la", "musique", "française"],
    explanation: "«Elle écoute de la musique française» — «musique» женского рода («de la», «française»)."
  },
  {
    id: "fr_a0_build_18",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Дом",
    prompt: "Собери на французском: «Мы смотрим фильм дома»",
    words: ["maison", "un", "Nous", "film", "à", "regardons", "la", "une", "dans"],
    answer: ["Nous", "regardons", "un", "film", "à", "la", "maison"],
    explanation: "«Nous regardons un film à la maison» — «дома» переводится как «à la maison»."
  },
  {
    id: "fr_a0_build_19",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Семья и спорт",
    prompt: "Собери на французском: «Мой брат играет в футбол»",
    words: ["football", "joue", "Mon", "au", "frère", "Ma", "le"],
    answer: ["Mon", "frère", "joue", "au", "football"],
    explanation: "«Mon frère joue au football» — с играми и спортом после «jouer» ставится предлог «à» («au»)."
  },
  {
    id: "fr_a0_build_20",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Вкусы",
    prompt: "Собери на французском: «Ты любишь зелёный чай»",
    words: ["vert", "Tu", "thé", "aimes", "le", "verte", "la"],
    answer: ["Tu", "aimes", "le", "thé", "vert"],
    explanation: "«Tu aimes le thé vert» — «le thé» мужского рода, поэтому прилагательное «vert»."
  },
  {
    id: "fr_a0_build_21",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Еда",
    prompt: "Собери на французском: «Дети едят шоколадный торт»",
    words: ["chocolat", "Les", "gâteau", "mangent", "enfants", "un", "au", "mange"],
    answer: ["Les", "enfants", "mangent", "un", "gâteau", "au", "chocolat"],
    explanation: "«Les enfants mangent un gâteau au chocolat» — для мн. ч. форма глагола «mangent»."
  },
  {
    id: "fr_a0_build_22",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Семья",
    prompt: "Собери на французском: «Его отец — учитель в школе»",
    words: ["école", "est", "Son", "professeur", "père", "une", "dans", "un"],
    answer: ["Son", "père", "est", "professeur", "dans", "une", "école"],
    explanation: "«Son père est professeur dans une école» — перед профессией после «être» артикль обычно опускается."
  },
  {
    id: "fr_a0_build_23",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Одежда",
    prompt: "Собери на французском: «Я надеваю тёплое пальто»",
    words: ["chaud", "un", "Je", "manteau", "mets", "chaude", "une"],
    answer: ["Je", "mets", "un", "manteau", "chaud"],
    explanation: "«Je mets un manteau chaud» — от глагола «mettre» (класть / надевать)."
  },
  {
    id: "fr_a0_build_24",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Вопрос",
    prompt: "Собери вопрос на французском: «Сколько у тебя карандашей?»",
    words: ["as-tu", "Combien", "crayons", "de", "des", "es-tu"],
    answer: ["Combien", "de", "crayons", "as-tu"],
    explanation: "«Combien de crayons as-tu ?» — после «combien de» артикль не ставится."
  },
  {
    id: "fr_read_a0_4",
    tier: 0,
    type: "reading",
    typeLabel: "Чтение A0 • Мой день",
    readingTitle: "Le matin de Nicolas",
    readingText: "Je m'appelle Nicolas et j'ai dix ans. Le mardi matin, je mets mon manteau bleu et je prends mon sac jaune. Je vais à l'école à vélo avec mon frère Luc. À midi, nous mangeons du poulet, des carottes et une banane.",
    readingTranslation: "Меня зовут Николя, и мне десять лет. Во вторник утром я надеваю своё синее пальто и беру свой жёлтый рюкзак. Я еду в школу на велосипеде со своим братом Люком. В полдень мы едим курицу, морковь и банан.",
    prompt: "Как Nicolas добирается до школы во вторник?",
    options: [
      "На велосипеде с братом Люком",
      "На синем автобусе с мамой",
      "Пешком с двумя друзьями",
      "На машине с отцом"
    ],
    correct: 0,
    explanation: "«Je vais à l'école à vélo avec mon frère Luc» — Я еду в школу на велосипеде со своим братом Люком."
  },
  {
    id: "fr_read_vf_a0_5",
    tier: 0,
    type: "reading",
    typeLabel: "Чтение A0 • Vrai ou Faux",
    readingTitle: "La famille de Claire",
    readingText: "Claire habite dans une maison blanche avec un petit jardin. Elle a un chat noir et un poisson rouge. Son père travaille dans un hôpital et sa mère est professeur de français. Le dimanche, toute la famille boit du thé et mange un gâteau au chocolat.",
    readingTranslation: "Клэр живёт в белом доме с маленьким садом. У неё есть чёрный кот и красная рыбка. Её отец работает в больнице, а мама — учительница французского языка. В воскресенье вся семья пьёт чай и ест шоколадный торт.",
    prompt: "Vrai ou Faux — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "Клэр живёт в белом доме, где есть маленький сад.", isTrue: true },
      { text: "У Клэр есть большая собака и две птицы.", isTrue: false },
      { text: "Мама Клэр преподаёт французский язык.", isTrue: true },
      { text: "По воскресеньям вся семья ест рыбный суп.", isTrue: false }
    ],
    explanation: "У Клэр чёрный кот и рыбка (собаки и птиц нет), мама — учительница французского, а по воскресеньям они пьют чай с шоколадным тортом."
  },
  {
    id: "fr_read_a0_6",
    tier: 0,
    type: "reading",
    typeLabel: "Чтение A0 • Вечер дома",
    readingTitle: "Un soir calme à la maison",
    readingText: "Il est huit heures du soir. Dehors, la lune et les étoiles brillent dans le ciel noir. Dans le salon, mon grand-père écoute la radio sur une chaise confortable. Moi, je lis un livre facile avec ma sœur Emma.",
    readingTranslation: "Сейчас восемь часов вечера. На улице луна и звёзды сияют на чёрном небе. В гостиной мой дедушка слушает радио на удобном стуле. А я читаю лёгкую книгу со своей сестрой Эммой.",
    prompt: "Что делает дедушка в восемь часов вечера?",
    options: [
      "Слушает радио в гостиной",
      "Спит в спальне на кровати",
      "Читает газету в саду",
      "Готовит ужин на кухне"
    ],
    correct: 0,
    explanation: "«Dans le salon, mon grand-père écoute la radio» — В гостиной мой дедушка слушает радио."
  },
  /* ========================================================================
     НОВЫЕ 25 ВОПРОСОВ: ФРАНЦУЗСКИЙ A0 (tier: 0)
     9 translate + 6 grammar + 3 visual + 4 audio + 2 builder + 1 reading
     ======================================================================== */
  {
    id: "fr_a0_123",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цифры",
    prompt: "Как по-французски будет число «13»?",
    options: ["Treize", "Trente", "Trois", "Douze"],
    correct: 0,
    explanation: "«Treize» (трез) — тринадцать (13)."
  },
  {
    id: "fr_a0_124",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Семья",
    prompt: "Что означает слово «La tante»?",
    options: ["Сестра", "Тётя", "Бабушка", "Двоюродная сестра"],
    correct: 1,
    explanation: "«La tante» (ла тант) — тётя, «l'oncle» — дядя."
  },
  {
    id: "fr_a0_125",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Как по-французски называется «Корова»?",
    options: ["Le cheval", "Le canard", "La vache", "Le lapin"],
    correct: 2,
    explanation: "«La vache» (ла ваш) — корова."
  },
  {
    id: "fr_a0_126",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Что означает слово «La glace» в меню десертов?",
    options: ["Пирог", "Печенье", "Шоколад", "Мороженое"],
    correct: 3,
    explanation: "«La glace» (ла глас) — мороженое (а также лёд)."
  },
  {
    id: "fr_a0_127",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Тело человека",
    prompt: "Как по-французски будет «Ухо»?",
    options: ["L'oreille", "La bouche", "La dent", "Le bras"],
    correct: 0,
    explanation: "«L'oreille» (лоре́й, ж. р.) — ухо."
  },
  {
    id: "fr_a0_128",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Одежда",
    prompt: "Что означает слово «La jupe»?",
    options: ["Платье", "Юбка", "Рубашка", "Шарф"],
    correct: 1,
    explanation: "«La jupe» (ла жюп) — юбка, «la robe» — платье."
  },
  {
    id: "fr_a0_129",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Посуда",
    prompt: "Как по-французски называется «Ложка»?",
    options: ["La fourchette", "Le couteau", "La cuillère", "L'assiette"],
    correct: 2,
    explanation: "«La cuillère» (ла кюйе́р) — ложка, «la fourchette» — вилка, «le couteau» — нож."
  },
  {
    id: "fr_a0_130",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Прилагательные",
    prompt: "Что означает прилагательное «Triste»?",
    options: ["Весёлый", "Быстрый", "Сильный", "Грустный"],
    correct: 3,
    explanation: "«Triste» — грустный (одинаковая форма для мужского и женского рода)."
  },
  {
    id: "fr_a0_131",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Глаголы",
    prompt: "Как по-французски будет глагол «Плавать»?",
    options: ["Nager", "Courir", "Danser", "Chanter"],
    correct: 0,
    explanation: "«Nager» (наже́) — плавать."
  },
  {
    id: "fr_a0_132",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глаголы на -er",
    prompt: "Вставь правильную форму глагола «chanter» (петь) для «elles»:",
    subprompt: "Elles _____ une chanson française.",
    options: ["chante", "chantent", "chantons", "chantez"],
    correct: 1,
    explanation: "Для 3-го лица множественного числа («ils / elles») глаголы на -er получают окончание «-ent»: «chantent»."
  },
  {
    id: "fr_a0_133",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Manger",
    prompt: "Выбери правильную форму глагола «manger» для «nous» (сохраняется буква «e»):",
    subprompt: "Nous _____ une pomme rouge.",
    options: ["mangons", "mangez", "mangeons", "mangent"],
    correct: 2,
    explanation: "В глаголах на «-ger» для «nous» после «g» сохраняется немая «e», чтобы «g» читалось как [ж]: «mangeons»."
  },
  {
    id: "fr_a0_134",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Артикли с глаголом Aimer",
    prompt: "Какой артикль ставится после глаголов вкуса («aimer / adorer / préférer»)?",
    subprompt: "J'aime beaucoup _____ musique classique.",
    options: ["de la", "du", "une", "la"],
    correct: 3,
    explanation: "После глаголов «aimer, adorer, préférer, détester» всегда ставится определённый артикль («le / la / l' / les»): «la musique»."
  },
  {
    id: "fr_a0_135",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Род прилагательных",
    prompt: "Выбери форму женского рода от прилагательного «blanc» (белый):",
    subprompt: "C'est une robe _____.",
    options: ["blanche", "blanc", "blancs", "blanches"],
    correct: 0,
    explanation: "Прилагательное «blanc» в женском роде единственного числа имеет особую форму «blanche»."
  },
  {
    id: "fr_a0_136",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Указательные",
    prompt: "Выбери указательное прилагательное для множественного числа («эти книги»):",
    subprompt: "_____ livres sont très faciles.",
    options: ["Ce", "Ces", "Cette", "Cet"],
    correct: 1,
    explanation: "Во множественном числе для обоих родов используется «ces»."
  },
  {
    id: "fr_a0_137",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Aller",
    prompt: "Вставь правильную форму глагола «aller» (идти / ехать) для 3-го лица:",
    subprompt: "Mon père _____ au bureau en voiture.",
    options: ["vais", "vas", "va", "vont"],
    correct: 2,
    explanation: "Для 3-го лица единственного числа («il / elle / mon père») форма глагола «aller» — «va»."
  },
  {
    id: "fr_a0_138",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Фрукты",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <ellipse cx="65" cy="48" rx="30" ry="20" fill="#fde047"/>
            <circle cx="34" cy="48" r="5" fill="#fde047"/>
            <circle cx="96" cy="48" r="5" fill="#fde047"/>
            <ellipse cx="72" cy="24" rx="10" ry="5" fill="#22c55e" transform="rotate(-20 72 24)"/>
          </svg>`,
    prompt: "Какой фрукт изображён на картинке?",
    options: ["Le citron", "La fraise", "La banane", "La carotte"],
    correct: 0,
    explanation: "Жёлтый лимон по-французски — «le citron»."
  },
  {
    id: "fr_a0_139",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Природа",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <polygon points="18,74 58,20 98,74" fill="#64748b"/>
            <polygon points="58,20 45,38 54,34 62,40 71,38" fill="#f8fafc"/>
            <polygon points="62,74 92,32 118,74" fill="#475569"/>
            <polygon points="92,32 82,46 92,43 101,46" fill="#f8fafc"/>
          </svg>`,
    prompt: "Что изображено на картинке?",
    options: ["La mer", "La montagne", "La ville", "La forêt"],
    correct: 1,
    explanation: "Гора по-французски — «la montagne»."
  },
  {
    id: "fr_a0_140",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Животные",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <path d="M35 58 A26 24 0 0 1 87 58 Z" fill="#15803d"/>
            <circle cx="96" cy="52" r="9" fill="#84cc16"/>
            <circle cx="99" cy="50" r="2" fill="#0f172a"/>
            <rect x="40" y="58" width="9" height="12" rx="3" fill="#84cc16"/>
            <rect x="73" y="58" width="9" height="12" rx="3" fill="#84cc16"/>
            <path d="M27 54 L35 58" stroke="#84cc16" stroke-width="4" stroke-linecap="round"/>
          </svg>`,
    prompt: "Кто изображён на картинке?",
    options: ["Le lapin", "Le cheval", "La tortue", "Le canard"],
    correct: 2,
    explanation: "Черепаха по-французски — «la tortue»."
  },
  {
    id: "fr_a0_audio_39",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Животные",
    prompt: "Послушай фразу и выбери правильный перевод:",
    audioText: "Le lapin blanc saute dans l'herbe verte.",
    options: [
      "Белый кролик прыгает по зелёной траве.",
      "Маленькая утка плавает в синем озере.",
      "Большая корова стоит на жёлтом поле.",
      "Чёрный кот спит под деревом в саду."
    ],
    correct: 0,
    explanation: "«Le lapin blanc saute dans l'herbe verte» — Белый кролик прыгает по зелёной траве."
  },
  {
    id: "fr_a0_audio_40",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Одежда",
    prompt: "Что надевает человек и почему?",
    audioText: "Je mets une écharpe rouge parce qu'il fait froid.",
    options: [
      "Надевает летнюю шляпу, потому что светит солнце.",
      "Надевает синюю куртку, потому что идёт дождь.",
      "Надевает чёрные ботинки, потому что спешит.",
      "Надевает красный шарф, потому что холодно."
    ],
    correct: 3,
    explanation: "«Je mets une écharpe rouge parce qu'il fait froid» — Я надеваю красный шарф, потому что холодно."
  },
  {
    id: "fr_a0_audio_41",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Дом",
    prompt: "Что находится на кухне?",
    audioText: "Dans la cuisine, il y a une table et quatre chaises.",
    options: [
      "Диван и два кресла",
      "Стол и четыре стула",
      "Большое окно и зелёная лампа",
      "Холодильник и белая дверь"
    ],
    correct: 1,
    explanation: "«Une table et quatre chaises» — стол и четыре стула."
  },
  {
    id: "fr_a0_audio_42",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Напитки",
    prompt: "Что предлагает собеседник?",
    audioText: "Tu veux du miel avec ton thé chaud ?",
    options: [
      "Ты хочешь сахара в свой кофе?",
      "Ты любишь пить молоко перед сном?",
      "Ты хочешь мёд к своему горячему чаю?",
      "Ты будешь пить сок со льдом?"
    ],
    correct: 2,
    explanation: "«Tu veux du miel avec ton thé chaud ?» — Ты хочешь мёд с твоим горячим чаем?"
  },
  {
    id: "fr_a0_build_25",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Природа",
    prompt: "Собери на французском: «Эта гора очень высокая (большая)»",
    words: ["grande", "Cette", "est", "montagne", "très", "beaucoup", "Ce"],
    answer: ["Cette", "montagne", "est", "très", "grande"],
    explanation: "«Cette montagne est très grande» — «montagne» женского рода («cette», «grande»)."
  },
  {
    id: "fr_a0_build_26",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Животные",
    prompt: "Собери на французском: «Утка плавает в синем озере»",
    words: ["bleu", "Le", "dans", "nage", "lac", "canard", "le", "bleue", "sur"],
    answer: ["Le", "canard", "nage", "dans", "le", "lac", "bleu"],
    explanation: "«Le canard nage dans le lac bleu» — «le lac» мужского рода («bleu»)."
  },
  {
    id: "fr_read_vf_a0_7",
    tier: 0,
    type: "reading",
    typeLabel: "Чтение A0 • Vrai ou Faux",
    readingTitle: "Le pique-nique dans le parc",
    readingText: "Aujourd'hui c'est dimanche et il y a du soleil. Je fais un pique-nique dans le parc avec ma tante Julie et mon cousin Léo. Nous avons du pain, du fromage, des carottes et deux bouteilles d'eau froide. Après le repas, Léo joue avec son ballon rouge sur l'herbe.",
    readingTranslation: "Сегодня воскресенье и светит солнце. Я устраиваю пикник в парке со своей тётей Жюли и двоюродным братом Лео. У нас есть хлеб, сыр, морковь и две бутылки холодной воды. После еды Лео играет со своим красным мячом на траве.",
    prompt: "Vrai ou Faux — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "Пикник проходит в воскресенье в солнечную погоду.", isTrue: true },
      { text: "Герой пошёл в парк только со своими родителями.", isTrue: false },
      { text: "Среди еды у них есть хлеб, сыр и морковь.", isTrue: true },
      { text: "После еды Лео читает книгу на скамейке.", isTrue: false }
    ],
    explanation: "Воскресенье, солнечно; герой отдыхает с тётей Жюли и кузеном Лео; они взяли хлеб, сыр, морковь и воду, а после еды Лео играет с красным мячом на траве."
  },

  /* ========================================================================
     НОВЫЕ 25 ВОПРОСОВ: ФРАНЦУЗСКИЙ A1 (tier: 1)
     9 translate + 7 grammar + 2 visual + 4 audio + 2 builder + 1 reading
     ======================================================================== */
  {
    id: "fr_a1_56",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Числительные",
    prompt: "Какое число во французском языке обозначает «Soixante-dix»?",
    options: ["70", "60", "17", "600"],
    correct: 0,
    explanation: "Во французском 70 строится как «60 + 10» — «soixante-dix»."
  },
  {
    id: "fr_a1_57",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Числительные",
    prompt: "Какое число означает словосочетание «Quatre-vingts»?",
    options: ["40", "80", "24", "90"],
    correct: 1,
    explanation: "80 по-французски — «quatre-vingts» (дословно «четыре раза по двадцать»)."
  },
  {
    id: "fr_a1_58",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Время",
    prompt: "Что означает слово «Après-demain»?",
    options: ["Позавчера", "На прошлой неделе", "Послезавтра", "Вчера вечером"],
    correct: 2,
    explanation: "«Après-demain» — послезавтра, «avant-hier» — позавчера."
  },
  {
    id: "fr_a1_59",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Здания",
    prompt: "Как по-французски называется «Лифт»?",
    options: ["L'escalier", "Le couloir", "Le sous-sol", "L'ascenseur"],
    correct: 3,
    explanation: "«L'ascenseur» (ласансёр, м. р.) — лифт."
  },
  {
    id: "fr_a1_60",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Здания",
    prompt: "Что означает выражение «Le rez-de-chaussée» во французском доме или отеле?",
    options: [
      "Первый (нижний) этаж на уровне улицы",
      "Последний этаж под крышей",
      "Подземная парковка",
      "Запасной выход во двор"
    ],
    correct: 0,
    explanation: "Во Франции «le rez-de-chaussée» — нижний этаж на уровне земли, а «le premier étage» — этаж над ним."
  },
  {
    id: "fr_a1_61",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Состояние",
    prompt: "Как сказать «Я боюсь / мне страшно»?",
    options: ["J'ai raison", "J'ai peur", "J'ai chaud", "J'ai besoin"],
    correct: 1,
    explanation: "«Avoir peur» — бояться («j'ai peur»)."
  },
  {
    id: "fr_a1_62",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Выражения с Avoir",
    prompt: "Что означает фраза «Tu as raison»?",
    options: ["Ты устал", "Ты спешишь", "Ты прав", "Тебе повезло"],
    correct: 2,
    explanation: "«Avoir raison» — быть правым; «avoir tort» — ошибаться."
  },
  {
    id: "fr_a1_63",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Магазин",
    prompt: "Что означает вывеска «Les soldes» на витрине магазина?",
    options: ["Магазин закрыт", "Только наличные", "Новая коллекция", "Сезонная распродажа"],
    correct: 3,
    explanation: "«Les soldes» (м. р., мн. ч.) — сезонная распродажа / скидки."
  },
  {
    id: "fr_a1_64",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Профессии",
    prompt: "Кто такой «Le pompier»?",
    options: ["Пожарный", "Полицейский", "Строитель", "Врач"],
    correct: 0,
    explanation: "«Le pompier» (лё помпье́) — пожарный."
  },
  {
    id: "fr_a1_65",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Предлоги со странами",
    prompt: "Выбери правильный предлог перед страной женского рода («во Франции»):",
    subprompt: "J'habite _____ France depuis un an.",
    options: ["au", "en", "dans", "à la"],
    correct: 1,
    explanation: "Перед странами женского рода (оканчиваются на -e, как «la France», «l'Espagne») ставится предлог «en»."
  },
  {
    id: "fr_a1_66",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Предлоги со странами",
    prompt: "Выбери правильный предлог перед страной мужского рода («в Японии / в Японию»):",
    subprompt: "Mon frère voyage _____ Japon cet été.",
    options: ["en", "à", "au", "du"],
    correct: 2,
    explanation: "Перед странами мужского рода, начинающимися с согласной («le Japon», «le Canada»), используется «au»."
  },
  {
    id: "fr_a1_67",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Глагол Venir",
    prompt: "Выбери правильную форму глагола «venir» (приходить / приезжать) для «они»:",
    subprompt: "Mes cousins _____ à Lyon ce week-end.",
    options: ["venons", "venez", "vient", "viennent"],
    correct: 3,
    explanation: "Для 3-го лица множественного числа («ils / elles») глагол «venir» имеет форму «viennent»."
  },
  {
    id: "fr_a1_68",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Глагол Sortir",
    prompt: "Выбери правильную форму глагола «sortir» (выходить) для «je»:",
    subprompt: "Je _____ de la maison à huit heures.",
    options: ["sors", "sort", "sorte", "sortons"],
    correct: 0,
    explanation: "Спряжение «sortir»: je sors, tu sors, il/elle sort."
  },
  {
    id: "fr_a1_69",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Действие прямо сейчас",
    prompt: "Выбери правильную конструкцию для действия в момент речи («Я сейчас готовлю ужин»):",
    subprompt: "Je suis _____ préparer le dîner.",
    options: ["en train", "en train de", "train de", "en cours"],
    correct: 1,
    explanation: "Конструкция «être en train de + инфинитив» передаёт действие, происходящее прямо сейчас."
  },
  {
    id: "fr_a1_70",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Согласие с отрицанием",
    prompt: "Как согласиться с отрицанием («Я тоже не ем мясо»)?",
    subprompt: "Je ne mange pas de viande. — Moi _____.",
    options: ["aussi", "non", "non plus", "pas aussi"],
    correct: 2,
    explanation: "«Moi aussi» = я тоже (в утверждении), а в отрицании используется «Moi non plus»."
  },
  {
    id: "fr_a1_71",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Предлоги места",
    prompt: "Выбери правильную стяжённую форму («рядом с кинотеатром»):",
    subprompt: "Le café est à côté _____ cinéma.",
    options: ["de le", "au", "des", "du"],
    correct: 3,
    explanation: "Предлог «de» и артикль мужского рода «le» всегда сливаются в «du»: «à côté du cinéma»."
  },
  {
    id: "fr_a1_72",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Время",
    svg: `<svg width="110" height="100" viewBox="0 0 110 100">
            <circle cx="55" cy="50" r="40" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
            <text x="55" y="21" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">12</text>
            <text x="85" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">3</text>
            <text x="55" y="85" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">6</text>
            <text x="25" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">9</text>
            <line x1="55" y1="50" x2="36" y2="38" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/>
            <line x1="55" y1="50" x2="29" y2="50" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
            <circle cx="55" cy="50" r="3.5" fill="#38bdf8"/>
          </svg>`,
    prompt: "Который час показывают часы?",
    options: [
      "Il est dix heures moins le quart",
      "Il est neuf heures et quart",
      "Il est neuf heures et demie",
      "Il est dix heures pile"
    ],
    correct: 0,
    explanation: "Часовая стрелка почти на 10, минутная на 9 (без четверти десять) — «Il est dix heures moins le quart»."
  },
  {
    id: "fr_a1_73",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Дверь",
    svg: `<svg width="210" height="90" viewBox="0 0 210 90">
            <rect x="10" y="10" width="190" height="70" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="2.5"/>
            <text x="105" y="42" fill="#fbbf24" font-size="16" font-weight="bold" text-anchor="middle">POUSSEZ</text>
            <text x="105" y="63" fill="#94a3b8" font-size="11" text-anchor="middle">Porte d'entrée</text>
          </svg>`,
    prompt: "Что нужно сделать с дверью, на которой написано «POUSSEZ»?",
    options: [
      "Потянуть дверь на себя",
      "Толкнуть дверь от себя",
      "Позвонить в звонок",
      "Подождать открытия"
    ],
    correct: 1,
    explanation: "«Pousser» — толкать («POUSSEZ» = От себя), а «tirer» — тянуть («TIREZ» = На себя)."
  },
  {
    id: "fr_a1_audio_14",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Здания",
    prompt: "Что случилось в здании?",
    audioText: "L'ascenseur est en panne, nous prenons l'escalier.",
    options: [
      "Лестница закрыта на ремонт.",
      "Лифт работает только до пятого этажа.",
      "Лифт сломан, они идут по лестнице.",
      "Нужно подождать лифт пять минут."
    ],
    correct: 2,
    explanation: "«Être en panne» — сломаться, выйти из строя; «l'escalier» — лестница."
  },
  {
    id: "fr_a1_audio_15",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Транспорт",
    prompt: "Что необходимо сделать пассажирам?",
    audioText: "Il faut acheter des billets avant de monter dans le train.",
    options: [
      "Купить билеты до посадки в поезд.",
      "Показать паспорт при выходе из вагона.",
      "Сдать большой багаж в камеру хранения.",
      "Проверить номер платформы на табло."
    ],
    correct: 0,
    explanation: "«Avant de monter dans le train» — до того, как сесть в поезд."
  },
  {
    id: "fr_a1_audio_16",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Погода",
    prompt: "Какая погода в Альпах в феврале?",
    audioText: "En février, il neige souvent dans les Alpes.",
    options: [
      "Дует тёплый ветер с юга.",
      "По утрам стоит густой туман.",
      "Каждый день идёт сильный дождь.",
      "Часто идёт снег."
    ],
    correct: 3,
    explanation: "«En février, il neige souvent dans les Alpes» — В феврале в Альпах часто идёт снег."
  },
  {
    id: "fr_a1_audio_17",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Город",
    prompt: "Когда закрыта городская библиотека?",
    audioText: "La bibliothèque municipale est fermée le lundi.",
    options: [
      "По воскресеньям",
      "По понедельникам",
      "По вторникам",
      "По пятницам"
    ],
    correct: 1,
    explanation: "«Le lundi» в расписании означает «по понедельникам»."
  },
  {
    id: "fr_a1_build_13",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Действие сейчас",
    prompt: "Собери на французском: «Я прямо сейчас читаю французскую газету»",
    words: ["français", "Je", "de", "suis", "lire", "en", "train", "journal", "un", "à"],
    answer: ["Je", "suis", "en", "train", "de", "lire", "un", "journal", "français"],
    explanation: "«Je suis en train de lire un journal français» — конструкция «être en train de» обозначает действие в момент речи."
  },
  {
    id: "fr_a1_build_14",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Город",
    prompt: "Собери на французском: «Почта находится между банком и музеем»",
    words: ["musée", "La", "et", "est", "poste", "banque", "entre", "la", "le", "dans"],
    answer: ["La", "poste", "est", "entre", "la", "banque", "et", "le", "musée"],
    explanation: "«La poste est entre la banque et le musée» — «entre A et B» переводится как «между А и Б»."
  },
  {
    id: "fr_read_vf_a1_8",
    tier: 1,
    type: "reading",
    typeLabel: "Чтение A1 • Vrai ou Faux",
    readingTitle: "Un week-end au bord du lac d'Annecy",
    readingText: "Samedi dernier, nous sommes allés à Annecy pour le week-end. La ville est très jolie avec ses canaux et ses maisons fleuries. L'après-midi, nous avons loué un petit bateau pour faire un tour sur le lac bleu. Le soir, nous avons dîné dans un restaurant chaleureux et goûté une fondue au fromage.",
    readingTranslation: "В прошлую субботу мы поехали в Анси на выходные. Город очень красивый, с каналами и домами в цветах. Днём мы арендовали маленькую лодку, чтобы прокатиться по синему озеру. Вечером мы поужинали в уютном ресторане и попробовали сырное фондю.",
    prompt: "Vrai ou Faux — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "Друзья поехали в Анси в прошлую субботу на выходные.", isTrue: true },
      { text: "В городе Анси совсем нет каналов и цветов на домах.", isTrue: false },
      { text: "Днём они арендовали маленькую лодку на озере.", isTrue: true },
      { text: "На ужин в ресторане они заказали пиццу с морепродуктами.", isTrue: false }
    ],
    explanation: "Они поехали в Анси на выходные в субботу, в городе есть каналы и дома в цветах («ses canaux et ses maisons fleuries»), днём катались на лодке по озеру, а вечером пробовали сырное фондю («une fondue au fromage»)."
  },
  /* ========================================================================
     НОВЫЕ 40 ВОПРОСОВ: ФРАНЦУЗСКИЙ A0 (tier: 0)
     16 translate + 8 grammar + 5 visual + 6 audio + 3 builder + 2 reading
     ======================================================================== */
  {
    id: "fr_a0_141",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Как по-французски называется «Лошадь»?",
    options: ["Le cheval", "La vache", "Le mouton", "Le lapin"],
    correct: 0,
    explanation: "«Le cheval» (лё шёва́ль) — лошадь (во множественном числе — «les chevaux»)."
  },
  {
    id: "fr_a0_142",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Что означает слово «L'ours»?",
    options: ["Волк", "Медведь", "Лиса", "Лев"],
    correct: 1,
    explanation: "«L'ours» (люрс, м. р.) — медведь."
  },
  {
    id: "fr_a0_143",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Как по-французски будет «Мышь»?",
    options: ["La grenouille", "La tortue", "La souris", "L'abeille"],
    correct: 2,
    explanation: "«La souris» (ла сури́) — мышь (в том числе компьютерная)."
  },
  {
    id: "fr_a0_144",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Что означает слово «Le papillon»?",
    options: ["Пчела", "Птица", "Муравей", "Бабочка"],
    correct: 3,
    explanation: "«Le papillon» (лё папийо́н) — бабочка (мужского рода во французском!)."
  },
  {
    id: "fr_a0_145",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Как по-французски называется «Мясо»?",
    options: ["La viande", "Le poisson", "Le poulet", "Le riz"],
    correct: 0,
    explanation: "«La viande» (ла вьянд) — мясо."
  },
  {
    id: "fr_a0_146",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Фрукты",
    prompt: "Что означает слово «La poire»?",
    options: ["Яблоко", "Груша", "Персик", "Вишня"],
    correct: 1,
    explanation: "«La poire» (ла пуа́р) — груша."
  },
  {
    id: "fr_a0_147",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Как по-французски будет «Мёд»?",
    options: ["Le sucre", "Le beurre", "Le miel", "La confiture"],
    correct: 2,
    explanation: "«Le miel» (лё мьель) — мёд."
  },
  {
    id: "fr_a0_148",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Посуда",
    prompt: "Что означает слово «La fourchette»?",
    options: ["Ложка", "Нож", "Тарелка", "Вилка"],
    correct: 3,
    explanation: "«La fourchette» (ла фурше́т) — вилка."
  },
  {
    id: "fr_a0_149",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Посуда",
    prompt: "Как по-французски называется «Нож»?",
    options: ["Le couteau", "La cuillère", "Le verre", "La tasse"],
    correct: 0,
    explanation: "«Le couteau» (лё куто́) — нож."
  },
  {
    id: "fr_a0_150",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Одежда",
    prompt: "Что означает слово «La chemise»?",
    options: ["Юбка", "Рубашка", "Куртка", "Платье"],
    correct: 1,
    explanation: "«La chemise» (ла шёми́з) — рубашка."
  },
  {
    id: "fr_a0_151",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Одежда",
    prompt: "Как по-французски называются «Носки»?",
    options: ["Les gants", "Les bottes", "Les chaussettes", "Les chaussures"],
    correct: 2,
    explanation: "«Les chaussettes» (ле шосе́т) — носки."
  },
  {
    id: "fr_a0_152",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Школа",
    prompt: "Что означает слово «Le cahier»?",
    options: ["Учебник", "Словарь", "Линейка", "Тетрадь"],
    correct: 3,
    explanation: "«Le cahier» (лё кайе́) — тетрадь."
  },
  {
    id: "fr_a0_153",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Природа",
    prompt: "Как по-французски будет «Лес»?",
    options: ["La forêt", "La rivière", "La plage", "La campagne"],
    correct: 0,
    explanation: "«La forêt» (ла форе́) — лес (женского рода)."
  },
  {
    id: "fr_a0_154",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Природа",
    prompt: "Что означает слово «La neige»?",
    options: ["Дождь", "Снег", "Облако", "Ветер"],
    correct: 1,
    explanation: "«La neige» (ла неж) — снег."
  },
  {
    id: "fr_a0_155",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цифры",
    prompt: "Как по-французски будет число «16»?",
    options: ["Six", "Soixante", "Seize", "Sept"],
    correct: 2,
    explanation: "«Seize» (сез) — шестнадцать (16)."
  },
  {
    id: "fr_a0_156",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Глаголы",
    prompt: "Что означает глагол «Danser»?",
    options: ["Петь", "Прыгать", "Рисовать", "Танцевать"],
    correct: 3,
    explanation: "«Danser» (дансе́) — танцевать."
  },
  {
    id: "fr_a0_157",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Avoir",
    prompt: "Выбери правильную форму глагола «avoir» для местоимения «je» («У меня есть младший брат»):",
    subprompt: "_____ un petit frère.",
    options: ["J'ai", "Je as", "J'a", "Je suis"],
    correct: 0,
    explanation: "Перед гласной «ai» местоимение «je» сокращается до «j'»: «J'ai»."
  },
  {
    id: "fr_a0_158",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Parler",
    prompt: "Вставь правильную форму глагола «parler» («Мы говорим по-французски на уроке»):",
    subprompt: "Nous _____ français en classe.",
    options: ["parlez", "parlons", "parle", "parlent"],
    correct: 1,
    explanation: "Для местоимения «nous» регулярные глаголы на -er имеют окончание «-ons»: «parlons»."
  },
  {
    id: "fr_a0_159",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Écouter",
    prompt: "Вставь правильную форму глагола «écouter» («Ты слушаешь эту песню?»):",
    subprompt: "Est-ce que tu _____ cette chanson ?",
    options: ["écoute", "écoutez", "écoutes", "écoutons"],
    correct: 2,
    explanation: "Для «tu» регулярные глаголы на -er получают окончание «-es»: «écoutes»."
  },
  {
    id: "fr_a0_160",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Lire",
    prompt: "Вставь правильную форму глагола «lire» (читать) для «elle»:",
    subprompt: "Elle _____ un journal tous les matins.",
    options: ["lis", "lisons", "lisez", "lit"],
    correct: 3,
    explanation: "Спряжение «lire» в ед. ч.: je lis, tu lis, il/elle lit."
  },
  {
    id: "fr_a0_161",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Множественное число (-eau)",
    prompt: "Выбери правильное множественное число от «un gâteau» (торт):",
    subprompt: "Sur la table, il y a deux _____ au chocolat.",
    options: ["gâteaux", "gâteaus", "gâteau", "gâteaues"],
    correct: 0,
    explanation: "Французские слова на «-eau» («gâteau», «bateau», «chapeau») образуют множественное число с окончанием «-x»: «gâteaux»."
  },
  {
    id: "fr_a0_162",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Род прилагательных",
    prompt: "Выбери форму женского рода от «nouveau» (новый) для слова «voiture»:",
    subprompt: "J'ai acheté une _____ voiture.",
    options: ["nouveau", "nouvelle", "nouvel", "nouvelles"],
    correct: 1,
    explanation: "Прилагательное «nouveau» в женском роде единственного числа имеет форму «nouvelle»."
  },
  {
    id: "fr_a0_163",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Союзы",
    prompt: "Вставь союз «или» («Ты предпочитаешь чай или кофе?»):",
    subprompt: "Tu préfères le thé _____ le café ?",
    options: ["et", "mais", "ou", "où"],
    correct: 2,
    explanation: "Союз «или» пишется «ou» (без акцента над u, в отличие от вопросительного слова «où» — где)."
  },
  {
    id: "fr_a0_164",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Вопросительные слова",
    prompt: "Подбери вопросительное слово («Когда начинается фильм?»):",
    subprompt: "_____ commence le film ?",
    options: ["Qui", "Où", "Combien", "Quand"],
    correct: 3,
    explanation: "«Quand» (кан) означает «Когда?»."
  },
  {
    id: "fr_a0_165",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Транспорт",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <polygon points="28,54 102,54 88,72 42,72" fill="#92400e"/>
            <line x1="65" y1="16" x2="65" y2="54" stroke="#e2e8f0" stroke-width="3"/>
            <polygon points="67,18 96,48 67,48" fill="#f8fafc"/>
            <polygon points="63,24 40,48 63,48" fill="#38bdf8"/>
          </svg>`,
    prompt: "Какой вид транспорта изображён на картинке?",
    options: ["Le bateau", "L'avion", "Le train", "Le vélo"],
    correct: 0,
    explanation: "Парусная лодка / корабль по-французски — «le bateau»."
  },
  {
    id: "fr_a0_166",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Ягоды",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <path d="M52 54 Q62 24 72 20 Q78 24 84 54" fill="none" stroke="#22c55e" stroke-width="3.5" stroke-linecap="round"/>
            <circle cx="50" cy="60" r="12" fill="#e11d48"/>
            <circle cx="84" cy="60" r="12" fill="#e11d48"/>
          </svg>`,
    prompt: "Какая ягода изображена на картинке?",
    options: ["La fraise", "La cerise", "La pomme", "La banane"],
    correct: 1,
    explanation: "Вишня / черешня по-французски — «la cerise»."
  },
  {
    id: "fr_a0_167",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Природа",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <path d="M36 60 a15 15 0 0 1 8 -28 a20 20 0 0 1 38 4 a14 14 0 0 1 6 24 z" fill="#e2e8f0"/>
          </svg>`,
    prompt: "Что изображено на картинке?",
    options: ["Le soleil", "La lune", "Le nuage", "L'étoile"],
    correct: 2,
    explanation: "Облако по-французски — «le nuage»."
  },
  {
    id: "fr_a0_168",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Вещи",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <rect x="26" y="34" width="30" height="22" rx="6" fill="#0ea5e9" fill-opacity="0.35" stroke="#f1f5f9" stroke-width="3.5"/>
            <rect x="74" y="34" width="30" height="22" rx="6" fill="#0ea5e9" fill-opacity="0.35" stroke="#f1f5f9" stroke-width="3.5"/>
            <path d="M56 43 Q65 39 74 43" fill="none" stroke="#f1f5f9" stroke-width="3.5"/>
            <line x1="16" y1="42" x2="26" y2="42" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
            <line x1="104" y1="42" x2="114" y2="42" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
          </svg>`,
    prompt: "Какой предмет нарисован на картинке?",
    options: ["Les clés", "Les gants", "Les chaussures", "Les lunettes"],
    correct: 3,
    explanation: "Очки по-французски — «les lunettes»."
  },
  {
    id: "fr_a0_169",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Часы",
    svg: `<svg width="110" height="100" viewBox="0 0 110 100">
            <circle cx="55" cy="50" r="40" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
            <text x="55" y="21" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">12</text>
            <text x="85" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">3</text>
            <text x="55" y="85" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">6</text>
            <text x="25" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">9</text>
            <line x1="55" y1="50" x2="76" y2="38" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/>
            <line x1="55" y1="50" x2="55" y2="23" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
            <circle cx="55" cy="50" r="3.5" fill="#38bdf8"/>
          </svg>`,
    prompt: "Который час показывают часы?",
    options: ["Il est deux heures", "Il est quatre heures", "Il est huit heures", "Il est midi"],
    correct: 0,
    explanation: "Часовая стрелка на 2, минутная на 12 — ровно два часа: «Il est deux heures»."
  },
  {
    id: "fr_a0_audio_43",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Животные",
    prompt: "Послушай фразу и выбери правильный перевод:",
    audioText: "Le cheval court vite dans le champ.",
    options: [
      "Лошадь быстро бежит по полю.",
      "Корова медленно идёт по дороге.",
      "Собака играет с мячом в саду.",
      "Птица летит над синим морем."
    ],
    correct: 0,
    explanation: "«Le cheval court vite dans le champ» — Лошадь быстро бежит по полю."
  },
  {
    id: "fr_a0_audio_44",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Школа и цифры",
    prompt: "Сколько учеников в классе?",
    audioText: "Il y a dix-huit élèves dans ma classe.",
    options: ["18", "8", "16", "28"],
    correct: 0,
    explanation: "«Dix-huit élèves» — восемнадцать учеников («dix-huit» = 18)."
  },
  {
    id: "fr_a0_audio_45",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Школа",
    prompt: "Что ищет говорящий?",
    audioText: "Je cherche mon stylo noir et ma gomme.",
    options: [
      "Синюю тетрадь и линейку",
      "Свою чёрную ручку и ластик",
      "Красный карандаш и словарь",
      "Новую книгу и рюкзак"
    ],
    correct: 1,
    explanation: "«Je cherche mon stylo noir et ma gomme» — Я ищу свою чёрную ручку и ластик."
  },
  {
    id: "fr_a0_audio_46",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Погода",
    prompt: "Что говорит диктор о зиме?",
    audioText: "En hiver, il y a beaucoup de neige blanche.",
    options: [
      "Весной в парке много цветов.",
      "Осенью дует сильный ветер.",
      "Зимой много белого снега.",
      "Летом светит яркое солнце."
    ],
    correct: 2,
    explanation: "«En hiver, il y a beaucoup de neige blanche» — Зимой много белого снега."
  },
  {
    id: "fr_a0_audio_47",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Семья и еда",
    prompt: "Что готовит бабушка?",
    audioText: "Ma grand-mère prépare une tarte aux poires.",
    options: [
      "Яблочный пирог",
      "Шоколадный торт",
      "Овощной суп",
      "Грушевый пирог"
    ],
    correct: 3,
    explanation: "«Une tarte aux poires» — пирог с грушами (грушевый тарт)."
  },
  {
    id: "fr_a0_audio_48",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Дом",
    prompt: "Что делает отец?",
    audioText: "Mon père ouvre la porte du garage.",
    options: [
      "Открывает дверь гаража",
      "Закрывает окно на кухне",
      "Моет машину перед домом",
      "Ставит стулья в саду"
    ],
    correct: 0,
    explanation: "«Mon père ouvre la porte du garage» — Мой папа открывает дверь гаража."
  },
  {
    id: "fr_a0_build_27",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Покупки",
    prompt: "Собери на французском: «Я покупаю красные яблоки на рынке»",
    words: ["marché", "J'achète", "rouges", "des", "pommes", "au", "rouge", "du"],
    answer: ["J'achète", "des", "pommes", "rouges", "au", "marché"],
    explanation: "«J'achète des pommes rouges au marché» — с множественным числом прилагательное «rouges» получает «-s»."
  },
  {
    id: "fr_a0_build_28",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Животные",
    prompt: "Собери на французском: «Маленький кролик живёт в лесу»",
    words: ["forêt", "Le", "habite", "petit", "dans", "lapin", "la", "petite", "sur"],
    answer: ["Le", "petit", "lapin", "habite", "dans", "la", "forêt"],
    explanation: "«Le petit lapin habite dans la forêt» — «petit» ставится перед существительным «lapin»."
  },
  {
    id: "fr_a0_build_29",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Напитки",
    prompt: "Собери на французском: «Мы пьём тёплое молоко утром»",
    words: ["matin", "Nous", "lait", "du", "buvons", "chaud", "le", "chaude", "de"],
    answer: ["Nous", "buvons", "du", "lait", "chaud", "le", "matin"],
    explanation: "«Nous buvons du lait chaud le matin» — слово «le lait» мужского рода («du», «chaud»)."
  },
  {
    id: "fr_read_a0_11",
    tier: 0,
    type: "reading",
    typeLabel: "Чтение A0 • Ферма",
    readingTitle: "Une journée à la ferme",
    readingText: "Le samedi, je visite la ferme de mon oncle Pierre. Dans le pré, je vois trois vaches noires et blanches, deux chevaux rapides et cinq canards jaunes près du lac. À midi, nous mangeons du fromage frais et des poires douces.",
    readingTranslation: "В субботу я навещаю ферму моего дяди Пьера. На лугу я вижу трёх чёрно-белых коров, двух быстрых лошадей и пять жёлтых уток у озера. В полдень мы едим свежий сыр и сладкие груши.",
    prompt: "Сколько лошадей и где находятся утки согласно тексту?",
    options: [
      "Две лошади, а утки у озера",
      "Три лошади, а утки в саду",
      "Пять лошадей, а утки у реки",
      "Одна лошадь, а утки на ферме"
    ],
    correct: 0,
    explanation: "В тексте написано: «deux chevaux rapides» (две быстрые лошади) и «cinq canards jaunes près du lac» (пять жёлтых уток у озера)."
  },
  {
    id: "fr_read_vf_a0_12",
    tier: 0,
    type: "reading",
    typeLabel: "Чтение A0 • Vrai ou Faux",
    readingTitle: "Mon nouveau sac d'école",
    readingText: "Aujourd'hui c'est lundi et je prépare mon sac bleu pour l'école. Dedans, je mets deux cahiers, un crayon jaune, une gomme blanche et une petite bouteille d'eau. Je ne prends pas de parapluie parce qu'il y a du soleil dehors. Mon sac est très léger.",
    readingTranslation: "Сегодня понедельник, и я собираю свой синий рюкзак в школу. Внутрь я кладу две тетради, жёлтый карандаш, белый ластик и маленькую бутылку воды. Зонт я не беру, потому что на улице светит солнце. Мой рюкзак очень лёгкий.",
    prompt: "Vrai ou Faux — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "Школьный рюкзак героя синего цвета.", isTrue: true },
      { text: "Внутри рюкзака лежит чёрная ручка и словарь.", isTrue: false },
      { text: "Герой не берёт зонт, так как на улице солнечно.", isTrue: true },
      { text: "Рюкзак получился очень тяжёлым.", isTrue: false }
    ],
    explanation: "Рюкзак синий («sac bleu»), в нём тетради, жёлтый карандаш, ластик и вода; зонт не нужен из-за солнца, а рюкзак очень лёгкий («très léger»)."
  },

  /* ========================================================================
     НОВЫЕ 10 ВОПРОСОВ: ФРАНЦУЗСКИЙ A1 (tier: 1)
     3 translate + 3 grammar + 1 visual + 1 audio + 1 builder + 1 reading
     ======================================================================== */
  {
    id: "fr_a1_74",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Числительные",
    prompt: "Какое число во французском языке обозначает «Quatre-vingt-dix»?",
    options: ["80", "90", "70", "94"],
    correct: 1,
    explanation: "90 по-французски — «quatre-vingt-dix» (буквально «четыре раза по двадцать и десять»)."
  },
  {
    id: "fr_a1_75",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Город",
    prompt: "Что продают в магазине под названием «La pâtisserie»?",
    options: [
      "Свежую рыбу и морепродукты",
      "Книги и тетради",
      "Пирожные, торты и сладкую выпечку",
      "Лекарства и витамины"
    ],
    correct: 2,
    explanation: "«La pâtisserie» (ла патисри́) — кондитерская."
  },
  {
    id: "fr_a1_76",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Повседневность",
    prompt: "Что означает выражение «Faire la queue» в магазине или на вокзале?",
    options: [
      "Платить наличными на кассе",
      "Спрашивать дорогу у прохожих",
      "Проверять расписание поездов",
      "Стоять в очереди"
    ],
    correct: 3,
    explanation: "«Faire la queue» (фэр ла кё) — стоять в очереди."
  },
  {
    id: "fr_a1_77",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Притяжательные (особенность)",
    prompt: "Выбери правильное притяжательное слово перед словом женского рода на гласную («моя подруга»):",
    subprompt: "_____ amie Claire habite à Toulouse.",
    options: ["Mon", "Ma", "Mes", "Ton"],
    correct: 0,
    explanation: "Во французском перед словом женского рода, начинающимся с гласной или немой «h» («amie», «école»), ради благозвучия вместо «ma» ставится «mon»."
  },
  {
    id: "fr_a1_78",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Безличное Il faut",
    prompt: "Вставь безличную конструкцию «нужно / необходимо»:",
    subprompt: "Pour bien parler français, _____ pratiquer un peu chaque jour.",
    options: ["tu dois", "il faut", "c'est", "il y a"],
    correct: 1,
    explanation: "Безличное «нужно / следует» без конкретного лица передаётся конструкцией «il faut + инфинитив»."
  },
  {
    id: "fr_a1_79",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Глагол Dormir",
    prompt: "Выбери правильную форму глагола «dormir» (спать) для «je»:",
    subprompt: "Le dimanche matin, je _____ parfois jusqu'à dix heures.",
    options: ["dormes", "dormis", "dors", "dort"],
    correct: 2,
    explanation: "У глагола «dormir» в единственном числе основа сокращается (выпадает m): «je dors, tu dors, il dort»."
  },
  {
    id: "fr_a1_80",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Аэропорт",
    svg: `<svg width="215" height="90" viewBox="0 0 215 90">
            <rect x="8" y="8" width="199" height="74" rx="10" fill="#0f172a" stroke="#22c55e" stroke-width="2.5"/>
            <text x="107" y="38" fill="#6ee7b7" font-size="15" font-weight="bold" text-anchor="middle">ARRIVÉES</text>
            <text x="107" y="60" fill="#94a3b8" font-size="11" text-anchor="middle">Terminal 2 • Porte C</text>
          </svg>`,
    prompt: "Какая зона аэропорта или вокзала обозначена табличкой «ARRIVÉES»?",
    options: [
      "Зона вылета / отправления",
      "Паспортный контроль",
      "Камера хранения багажа",
      "Зона прилёта / прибытия"
    ],
    correct: 3,
    explanation: "От глагола «arriver» (прибывать): «arrivées» — прилёты / прибытие (а «départs» — вылеты / отправление)."
  },
  {
    id: "fr_a1_audio_18",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Техника",
    prompt: "Что нужно человеку и почему?",
    audioText: "J'ai besoin d'un chargeur parce que mon téléphone n'a plus de batterie.",
    options: [
      "Ему нужно зарядное устройство, потому что телефон разрядился.",
      "Ему нужны наушники, чтобы послушать музыку в поезде.",
      "Он хочет купить новый телефон с большим экраном.",
      "Он ищет бесплатный Wi-Fi на вокзале."
    ],
    correct: 0,
    explanation: "«J'ai besoin d'un chargeur parce que mon téléphone n'a plus de batterie» — «chargeur» = зарядка."
  },
  {
    id: "fr_a1_build_15",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Город",
    prompt: "Собери на французском: «В этом городе есть два больших музея»",
    words: ["musées", "Dans", "y", "ville", "grands", "il", "cette", "a", "deux", "ce", "grand"],
    answer: ["Dans", "cette", "ville", "il", "y", "a", "deux", "grands", "musées"],
    explanation: "«Dans cette ville il y a deux grands musées» — «ville» женского рода («cette»), а «musées» мужского («grands»)."
  },
  {
    id: "fr_read_vf_a1_13",
    tier: 1,
    type: "reading",
    typeLabel: "Чтение A1 • Vrai ou Faux",
    readingTitle: "Dimanche matin à la pâtisserie",
    readingText: "Ce dimanche matin, je vais à la pâtisserie du quartier pour acheter un dessert pour le déjeuner en famille. Il y a beaucoup de monde, donc je fais la queue pendant dix minutes. Je choisis quatre tartelettes aux fraises et je paie par carte. Comme il fait beau, je rentre chez moi à pied.",
    readingTranslation: "В это воскресное утро я иду в районную кондитерскую, чтобы купить десерт к семейному обеду. Людей много, поэтому я стою в очереди десять минут. Я выбираю четыре тарталетки с клубникой и плачу картой. Так как погода хорошая, я возвращаюсь домой пешком.",
    prompt: "Vrai ou Faux — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "Герой пошёл в кондитерскую в воскресенье утром.", isTrue: true },
      { text: "В кондитерской никого не было, и он сразу подошёл к кассе.", isTrue: false },
      { text: "Он выбрал четыре тарталетки с клубникой и оплатил покупку картой.", isTrue: true },
      { text: "Домой он поехал на автобусе из-за дождя.", isTrue: false }
    ],
    explanation: "В кондитерской было много людей, пришлось постоять в очереди 10 минут («je fais la queue pendant dix minutes»), он купил 4 клубничные тарталетки по карте и пошёл домой пешком в хорошую погоду."
  },
  /* ========================================================================
     НОВЫЕ 30 ВОПРОСОВ: ФРАНЦУЗСКИЙ A0 (tier: 0)
     fr_a0_170..191 + fr_a0_audio_49..52 + fr_a0_build_30..32 + fr_read_vf_a0_14
     ======================================================================== */
  {
    id: "fr_a0_170",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Напитки",
    prompt: "Как по-французски будет «Молоко»?",
    options: ["Le lait", "L'eau", "Le jus", "Le thé"],
    correct: 0,
    explanation: "«Le lait» (лё ле) — молоко."
  },
  {
    id: "fr_a0_171",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Овощи",
    prompt: "Что означает слово «La tomate»?",
    options: ["Огурец", "Помидор", "Морковь", "Лук"],
    correct: 1,
    explanation: "«La tomate» (ла тома́т) — помидор."
  },
  {
    id: "fr_a0_172",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Как по-французски называется «Свинья / поросёнок»?",
    options: ["Le mouton", "Le loup", "Le cochon", "Le renard"],
    correct: 2,
    explanation: "«Le cochon» (лё кошо́н) — свинья / поросёнок."
  },
  {
    id: "fr_a0_173",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Что означает слово «La grenouille»?",
    options: ["Черепаха", "Змея", "Утка", "Лягушка"],
    correct: 3,
    explanation: "«La grenouille» (ла грену́й) — лягушка."
  },
  {
    id: "fr_a0_174",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Тело человека",
    prompt: "Как по-французски сказать «Голова»?",
    options: ["La tête", "Le bras", "La jambe", "Le dos"],
    correct: 0,
    explanation: "«La tête» (ла тэт) — голова."
  },
  {
    id: "fr_a0_175",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Тело человека",
    prompt: "Что означает слово «Le doigt»?",
    options: ["Зуб", "Палец", "Шея", "Ухо"],
    correct: 1,
    explanation: "«Le doigt» (лё дуа́) — палец."
  },
  {
    id: "fr_a0_176",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Одежда",
    prompt: "Как по-французски называется «Куртка / пиджак»?",
    options: ["Le manteau", "Le pull", "La veste", "La jupe"],
    correct: 2,
    explanation: "«La veste» (ла вест) — куртка или пиджак."
  },
  {
    id: "fr_a0_177",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Посуда",
    prompt: "Что означает слово «L'assiette»?",
    options: ["Чашка", "Стакан", "Бутылка", "Тарелка"],
    correct: 3,
    explanation: "«L'assiette» (ласье́т, ж. р.) — тарелка."
  },
  {
    id: "fr_a0_178",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Мебель",
    prompt: "Как по-французски называется «Кровать»?",
    options: ["Le lit", "Le canapé", "L'armoire", "Le miroir"],
    correct: 0,
    explanation: "«Le lit» (лё ли) — кровать."
  },
  {
    id: "fr_a0_179",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Природа",
    prompt: "Что означает слово «La rivière»?",
    options: ["Озеро", "Река", "Море", "Остров"],
    correct: 1,
    explanation: "«La rivière» (ла ривье́р) — река."
  },
  {
    id: "fr_a0_180",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Прилагательные",
    prompt: "Как по-французски сказать «Трудный / сложный»?",
    options: ["Facile", "Rapide", "Difficile", "Propre"],
    correct: 2,
    explanation: "«Difficile» (дифиси́ль) — трудный, сложный (антоним к «facile»)."
  },
  {
    id: "fr_a0_181",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Глаголы",
    prompt: "Что означает глагол «Chercher»?",
    options: ["Покупать", "Открывать", "Рисовать", "Искать"],
    correct: 3,
    explanation: "«Chercher» (шерше́) — искать."
  },
  {
    id: "fr_a0_182",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Aller",
    prompt: "Вставь правильную форму глагола «aller» («Я еду в школу на автобусе»):",
    subprompt: "Je _____ à l'école en bus.",
    options: ["vais", "vas", "va", "allons"],
    correct: 0,
    explanation: "Для местоимения «je» форма глагола «aller» — «vais» (же ве)."
  },
  {
    id: "fr_a0_183",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Boire",
    prompt: "Вставь правильную форму глагола «boire» (пить) для «nous»:",
    subprompt: "Nous _____ de l'eau froide.",
    options: ["bois", "buvons", "boit", "boivent"],
    correct: 1,
    explanation: "Спряжение «boire»: je bois, tu bois, il boit, nous buvons, vous buvez, ils boivent."
  },
  {
    id: "fr_a0_184",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Множественное число (-al)",
    prompt: "Как будет «лошади» во множественном числе от «un cheval»?",
    subprompt: "Dans le pré, il y a trois _____.",
    options: ["chevals", "cheval", "chevaux", "chevaus"],
    correct: 2,
    explanation: "Большинство существительных на «-al» во множественном числе меняют окончание на «-aux»: «un cheval» → «trois chevaux»."
  },
  {
    id: "fr_a0_185",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Род прилагательных",
    prompt: "Выбери форму женского рода от прилагательного «heureux» (счастливый):",
    subprompt: "Ma mère est très _____ aujourd'hui.",
    options: ["heureux", "heureuxes", "heureu", "heureuse"],
    correct: 3,
    explanation: "Прилагательные на «-eux» в женском роде получают окончание «-euse»: «heureux» → «heureuse»."
  },
  {
    id: "fr_a0_186",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Вопросительные слова",
    prompt: "Выбери правильное вопросительное слово («Кто этот мужчина?»):",
    subprompt: "_____ est ce monsieur ?",
    options: ["Qui", "Que", "Où", "Quand"],
    correct: 0,
    explanation: "Для одушевлённых лиц («Кто?») используется слово «Qui» (ки)."
  },
  {
    id: "fr_a0_187",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Притяжательные",
    prompt: "Выбери притяжательное слово перед множественным числом («твои туфли»):",
    subprompt: "Où sont _____ chaussures noires ?",
    options: ["ton", "tes", "ta", "ma"],
    correct: 1,
    explanation: "Перед существительным во множественном числе «твой / твоя» становится «tes»: «tes chaussures»."
  },
  {
    id: "fr_a0_188",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Фрукты",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <rect x="36" y="42" width="58" height="24" rx="10" fill="#fde047"/>
            <path d="M36 48 Q24 38 28 30 Q36 34 42 42" fill="#fde047"/>
            <circle cx="84" cy="50" r="2.5" fill="#0f172a"/>
          </svg>`,
    prompt: "Какой фрукт изображён на картинке?",
    options: ["La pomme", "La poire", "La banane", "Le citron"],
    correct: 2,
    explanation: "Банан по-французски — «la banane»."
  },
  {
    id: "fr_a0_189",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Посуда",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <polygon points="44,22 86,22 80,74 50,74" fill="#38bdf8" fill-opacity="0.25" stroke="#e2e8f0" stroke-width="3" stroke-linejoin="round"/>
            <polygon points="48,44 82,44 78,72 52,72" fill="#38bdf8" fill-opacity="0.75"/>
          </svg>`,
    prompt: "Что изображено на картинке?",
    options: ["La tasse", "L'assiette", "La bouteille", "Le verre"],
    correct: 3,
    explanation: "Стакан по-французски — «le verre»."
  },
  {
    id: "fr_a0_190",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Природа",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <path d="M20 70 A45 45 0 0 1 110 70" fill="none" stroke="#ef4444" stroke-width="6" stroke-linecap="round"/>
            <path d="M27 70 A38 38 0 0 1 103 70" fill="none" stroke="#fbbf24" stroke-width="6" stroke-linecap="round"/>
            <path d="M34 70 A31 31 0 0 1 96 70" fill="none" stroke="#22c55e" stroke-width="6" stroke-linecap="round"/>
            <path d="M41 70 A24 24 0 0 1 89 70" fill="none" stroke="#38bdf8" stroke-width="6" stroke-linecap="round"/>
          </svg>`,
    prompt: "Какое природное явление изображено на картинке?",
    options: ["L'arc-en-ciel", "Le nuage", "La neige", "La lune"],
    correct: 0,
    explanation: "Радуга по-французски — «l'arc-en-ciel» (буквально «дуга в небе»)."
  },
  {
    id: "fr_a0_191",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Часы",
    svg: `<svg width="110" height="100" viewBox="0 0 110 100">
            <circle cx="55" cy="50" r="40" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
            <text x="55" y="21" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">12</text>
            <text x="85" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">3</text>
            <text x="55" y="85" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">6</text>
            <text x="25" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">9</text>
            <line x1="55" y1="50" x2="72" y2="62" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/>
            <line x1="55" y1="50" x2="55" y2="23" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
            <circle cx="55" cy="50" r="3.5" fill="#38bdf8"/>
          </svg>`,
    prompt: "Который час показывают часы?",
    options: ["Il est deux heures", "Il est quatre heures", "Il est sept heures", "Il est huit heures"],
    correct: 1,
    explanation: "Часовая стрелка на 4, минутная на 12 — ровно четыре часа: «Il est quatre heures»."
  },
  {
    id: "fr_a0_audio_49",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Животные",
    prompt: "Послушай фразу и выбери правильный перевод:",
    audioText: "La grenouille verte saute dans l'eau.",
    options: [
      "Зелёная лягушка прыгает в воду.",
      "Маленькая рыба плавает в реке.",
      "Белая утка сидит на траве.",
      "Большая черепаха спит на камне."
    ],
    correct: 0,
    explanation: "«La grenouille verte saute dans l'eau» — Зелёная лягушка прыгает в воду."
  },
  {
    id: "fr_a0_audio_50",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Завтрак",
    prompt: "Что человек пьёт на завтрак?",
    audioText: "Je prends du chocolat chaud pour le petit-déjeuner.",
    options: [
      "Холодное молоко",
      "Горячий шоколад",
      "Чёрный кофе с сахаром",
      "Свежий апельсиновый сок"
    ],
    correct: 1,
    explanation: "«Je prends du chocolat chaud pour le petit-déjeuner» — Я беру (пью) горячий шоколад на завтрак."
  },
  {
    id: "fr_a0_audio_51",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Одежда",
    prompt: "Что ищет его брат?",
    audioText: "Mon frère cherche ses chaussettes propres.",
    options: [
      "Свои чёрные ботинки",
      "Свою новую куртку",
      "Свои чистые носки",
      "Свои синие перчатки"
    ],
    correct: 2,
    explanation: "«Mon frère cherche ses chaussettes propres» — Мой брат ищет свои чистые носки."
  },
  {
    id: "fr_a0_audio_52",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Город",
    prompt: "Что говорится о библиотеке?",
    audioText: "La bibliothèque est fermée aujourd'hui.",
    options: [
      "Библиотека открывается в девять часов.",
      "Библиотека находится рядом со школой.",
      "В библиотеке много новых книг.",
      "Библиотека сегодня закрыта."
    ],
    correct: 3,
    explanation: "«La bibliothèque est fermée aujourd'hui» — Библиотека сегодня закрыта."
  },
  {
    id: "fr_a0_build_30",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Дом",
    prompt: "Собери на французском: «Я открываю дверь комнаты»",
    words: ["chambre", "J'ouvre", "la", "de", "porte", "la", "le", "ferme"],
    answer: ["J'ouvre", "la", "porte", "de", "la", "chambre"],
    explanation: "«J'ouvre la porte de la chambre» — принадлежность передаётся предлогом «de»."
  },
  {
    id: "fr_a0_build_31",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Творчество",
    prompt: "Собери на французском: «Девочка рисует зелёное дерево»",
    words: ["vert", "La", "un", "dessine", "arbre", "fille", "verte", "une"],
    answer: ["La", "fille", "dessine", "un", "arbre", "vert"],
    explanation: "«La fille dessine un arbre vert» — «un arbre» мужского рода, поэтому «vert»."
  },
  {
    id: "fr_a0_build_32",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Семья",
    prompt: "Собери на французском: «Мой дедушка живёт в спокойной деревне»",
    words: ["calme", "Mon", "un", "habite", "village", "grand-père", "dans", "une", "sur"],
    answer: ["Mon", "grand-père", "habite", "dans", "un", "village", "calme"],
    explanation: "«Mon grand-père habite dans un village calme» — «un village» мужского рода."
  },
  {
    id: "fr_read_vf_a0_14",
    tier: 0,
    type: "reading",
    typeLabel: "Чтение A0 • Vrai ou Faux",
    readingTitle: "Le matin de Léa",
    readingText: "Léa se réveille à sept heures et demie. Dans la cuisine, elle boit du chocolat chaud et mange du pain frais avec du beurre. Ensuite, elle met sa veste verte et prend une petite bouteille d'eau dans son sac. Elle marche vers l'école le long de la rivière calme.",
    readingTranslation: "Леа просыпается в половине восьмого. На кухне она пьёт горячий шоколад и ест свежий хлеб со сливочным маслом. Затем она надевает свою зелёную куртку и берёт маленькую бутылку воды в сумку. Она идёт в школу вдоль спокойной реки.",
    prompt: "Vrai ou Faux — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "Утром на кухне Леа пьёт кофе с молоком.", isTrue: false },
      { text: "Она ест свежий хлеб со сливочным маслом.", isTrue: true },
      { text: "Леа надевает зелёную куртку и берёт воду.", isTrue: true },
      { text: "В школу она едет на синем автобусе.", isTrue: false }
    ],
    explanation: "Леа пьёт горячий шоколад («chocolat chaud»), ест хлеб с маслом, надевает зелёную куртку, берёт воду и идёт в школу пешком вдоль реки («elle marche... le long de la rivière»)."
  },

  /* ========================================================================
     НОВЫЕ 20 ВОПРОСОВ: ФРАНЦУЗСКИЙ A1 (tier: 1)
     fr_a1_81..94 + fr_a1_audio_19..21 + fr_a1_build_16..17 + fr_read_vf_a1_15
     ======================================================================== */
  {
    id: "fr_a1_81",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Календарь",
    prompt: "Какой месяц по-французски называется «Avril»?",
    options: ["Апрель", "Август", "Март", "Июнь"],
    correct: 0,
    explanation: "«Avril» (аври́ль) — апрель."
  },
  {
    id: "fr_a1_82",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Времена года",
    prompt: "Как по-французски будет «Осень»?",
    options: ["L'hiver", "L'automne", "Le printemps", "L'été"],
    correct: 1,
    explanation: "«L'automne» (лото́н, м. р.) — осень."
  },
  {
    id: "fr_a1_83",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Вокзал",
    prompt: "Что означает слово «Le quai» на железнодорожном вокзале?",
    options: ["Билетная касса", "Зал ожидания", "Платформа / перрон", "Камера хранения"],
    correct: 2,
    explanation: "«Le quai» (лё ке) — платформа / перрон на вокзале (а также набережная)."
  },
  {
    id: "fr_a1_84",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Профессии",
    prompt: "Кто такой «Le coiffeur»?",
    options: ["Пекарь", "Врач", "Повар", "Парикмахер"],
    correct: 3,
    explanation: "«Le coiffeur / la coiffeuse» — парикмахер."
  },
  {
    id: "fr_a1_85",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Здоровье",
    prompt: "Что означает слово «L'ordonnance» (у врача или в аптеке)?",
    options: ["Рецепт на лекарство", "Температура", "Пластырь", "Кашель"],
    correct: 0,
    explanation: "«L'ordonnance» (ж. р.) — врачебный рецепт на лекарство (а рецепт блюда — «la recette»)."
  },
  {
    id: "fr_a1_86",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Техника",
    prompt: "Что означает выражение «Le mot de passe»?",
    options: ["Экран", "Пароль", "Наушники", "Клавиатура"],
    correct: 1,
    explanation: "«Le mot de passe» — пароль (например, от Wi-Fi или учётной записи)."
  },
  {
    id: "fr_a1_87",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Частотность",
    prompt: "Как по-французски будет «Часто»?",
    options: ["Jamais", "Parfois", "Souvent", "Tard"],
    correct: 2,
    explanation: "«Souvent» (сува́н) — часто."
  },
  {
    id: "fr_a1_88",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Глаголы 2-й группы (Finir)",
    prompt: "Выбери правильную форму глагола «finir» (заканчивать) для «nous»:",
    subprompt: "Nous _____ notre travail à six heures.",
    options: ["finons", "finissez", "finit", "finissons"],
    correct: 3,
    explanation: "Глаголы 2-й группы на «-ir» во множественном числе получают суффикс «-iss-»: «nous finissons»."
  },
  {
    id: "fr_a1_89",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Глаголы 2-й группы (Choisir)",
    prompt: "Выбери правильную форму глагола «choisir» (выбирать) для «tu»:",
    subprompt: "Qu'est-ce que tu _____ comme dessert ?",
    options: ["choisis", "choisit", "choisissons", "choisissez"],
    correct: 0,
    explanation: "Спряжение «choisir» в ед. ч.: je choisis, tu choisis, il choisit."
  },
  {
    id: "fr_a1_90",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Количественные выражения",
    prompt: "Какой предлог ставится после «beaucoup» перед существительным?",
    subprompt: "Il y a beaucoup _____ monde dans le métro.",
    options: ["des", "de", "du", "les"],
    correct: 1,
    explanation: "После наречий количества («beaucoup», «peu», «trop», «assez») всегда ставится предлог «de» (без артикля!): «beaucoup de monde»."
  },
  {
    id: "fr_a1_91",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Слияние (à + les)",
    prompt: "Выбери правильную стяжённую форму («Преподаватель обращается к студентам»):",
    subprompt: "Le professeur parle _____ étudiants.",
    options: ["à les", "des", "aux", "au"],
    correct: 2,
    explanation: "Предлог «à» и артикль множественного числа «les» всегда сливаются в «aux»."
  },
  {
    id: "fr_a1_92",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Страны во мн. ч.",
    prompt: "Выбери правильный предлог со страной во множественном числе («в США»):",
    subprompt: "Mon cousin habite _____ États-Unis.",
    options: ["en", "au", "à", "aux"],
    correct: 3,
    explanation: "Со странами во множественном числе («les États-Unis») всегда используется «aux»."
  },
  {
    id: "fr_a1_93",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Время",
    svg: `<svg width="110" height="100" viewBox="0 0 110 100">
            <circle cx="55" cy="50" r="40" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
            <text x="55" y="21" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">12</text>
            <text x="85" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">3</text>
            <text x="55" y="85" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">6</text>
            <text x="25" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">9</text>
            <line x1="55" y1="50" x2="36" y2="62" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/>
            <line x1="55" y1="50" x2="80" y2="50" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
            <circle cx="55" cy="50" r="3.5" fill="#38bdf8"/>
          </svg>`,
    prompt: "Который час показывают часы?",
    options: [
      "Il est huit heures et quart",
      "Il est huit heures et demie",
      "Il est trois heures quarante",
      "Il est huit heures moins le quart"
    ],
    correct: 0,
    explanation: "Часовая стрелка чуть за 8, минутная на 3 (15 минут = et quart) — «Il est huit heures et quart»."
  },
  {
    id: "fr_a1_94",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Кафе",
    svg: `<svg width="225" height="92" viewBox="0 0 225 92">
            <rect x="8" y="6" width="209" height="80" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
            <text x="112" y="28" fill="#6ee7b7" font-size="12" font-weight="bold" text-anchor="middle">WI-FI GRATUIT</text>
            <text x="112" y="49" fill="#f1f5f9" font-size="11" text-anchor="middle">RÉSEAU : BistrotSoleil</text>
            <text x="112" y="69" fill="#fbbf24" font-size="10.5" font-weight="bold" text-anchor="middle">MOT DE PASSE : cafe2025</text>
          </svg>`,
    prompt: "Что означает надпись «WI-FI GRATUIT» на табличке в кафе?",
    options: [
      "Пароль меняется каждый час",
      "Бесплатный Wi-Fi",
      "Сеть работает только для персонала",
      "Доступ открыт только в выходные"
    ],
    correct: 1,
    explanation: "«Gratuit» (гратюи́) — бесплатный."
  },
  {
    id: "fr_a1_audio_19",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Вокзал",
    prompt: "Откуда отправляется поезд?",
    audioText: "Le train pour Bordeaux part du quai numéro cinq.",
    options: [
      "Поезд в Бордо отправляется с 5-й платформы.",
      "Поезд из Бордо прибывает на 2-ю платформу.",
      "Поезд в Бордо задерживается на 5 минут.",
      "Поезд в Лион отправляется с 5-го пути."
    ],
    correct: 0,
    explanation: "«Le train pour Bordeaux part du quai numéro cinq» — Поезд в Бордо отправляется с пятой платформы."
  },
  {
    id: "fr_a1_audio_20",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Здоровье",
    prompt: "Как чувствует себя собеседник?",
    audioText: "J'ai de la fièvre et je reste au lit aujourd'hui.",
    options: [
      "Он хочет пойти в аптеку за лекарством.",
      "У него температура, и сегодня он остаётся в постели.",
      "Он устал, но собирается пойти на работу.",
      "У него болит спина после спорта."
    ],
    correct: 1,
    explanation: "«J'ai de la fièvre et je reste au lit aujourd'hui» — У меня жар (температура), и я остаюсь в постели сегодня."
  },
  {
    id: "fr_a1_audio_21",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Ресторан",
    prompt: "Где сядут посетители?",
    audioText: "Nous choisissons une table près de la fenêtre.",
    options: [
      "За стойкой у входа",
      "На улице на террасе",
      "За столиком рядом с окном",
      "В углу зала у двери"
    ],
    correct: 2,
    explanation: "«Nous choisissons une table près de la fenêtre» — Мы выбираем столик рядом с окном."
  },
  {
    id: "fr_a1_build_16",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Планы",
    prompt: "Собери на французском: «Завтра вечером мы приглашаем наших друзей»",
    words: ["amis", "Demain", "invitons", "nos", "soir", "nous", "notre", "invitez"],
    answer: ["Demain", "soir", "nous", "invitons", "nos", "amis"],
    explanation: "«Demain soir nous invitons nos amis» — перед множественным числом «наши» = «nos»."
  },
  {
    id: "fr_a1_build_17",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Сравнение",
    prompt: "Собери на французском: «Этот поезд менее быстрый, чем самолёт»",
    words: ["l'avion", "Ce", "rapide", "moins", "train", "que", "est", "de", "plus"],
    answer: ["Ce", "train", "est", "moins", "rapide", "que", "l'avion"],
    explanation: "«Ce train est moins rapide que l'avion» — конструкция сравнения «moins ... que»."
  },
  {
    id: "fr_read_vf_a1_15",
    tier: 1,
    type: "reading",
    typeLabel: "Чтение A1 • Vrai ou Faux",
    readingTitle: "Chez le coiffeur et à la pharmacie",
    readingText: "Ce matin, je suis allé chez le coiffeur à neuf heures et demie. Ensuite, je suis passé à la pharmacie avec l'ordonnance de mon médecin pour acheter un sirop contre la toux. Comme il pleut beaucoup en automne cette semaine, j'ai pris le tramway pour rentrer chez moi sans me mouiller.",
    readingTranslation: "Сегодня утром в половине десятого я сходил к парикмахеру. Затем я зашёл в аптеку с рецептом от моего врача, чтобы купить сироп от кашля. Поскольку этой осенью на этой неделе часто идёт дождь, я поехал домой на трамвае, чтобы не промокнуть.",
    prompt: "Vrai ou Faux — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "Утром в 9:30 герой ходил к парикмахеру.", isTrue: true },
      { text: "В аптеке он покупал сироп от кашля без рецепта врача.", isTrue: false },
      { text: "На этой неделе осенью идёт сильный дождь.", isTrue: true },
      { text: "Домой герой вернулся пешком под дождём.", isTrue: false }
    ],
    explanation: "В 9:30 он был у парикмахера, затем в аптеке с рецептом врача («avec l'ordonnance de mon médecin»), а домой в дождь уехал на трамвае («j'ai pris le tramway»)."
  }
];

const TOP_100_FRENCH_WORDS = [
  { word: "être", pos: "глагол", tier: "A0", ru: "быть, являться", ex: "Je suis étudiant." },
  { word: "avoir", pos: "глагол", tier: "A0", ru: "иметь", ex: "J'ai un chien." },
  { word: "faire", pos: "глагол", tier: "A0", ru: "делать", ex: "Qu'est-ce que tu fais ?" },
  { word: "dire", pos: "глагол", tier: "A1", ru: "говорить, сказать", ex: "Dis-moi la vérité." },
  { word: "aller", pos: "глагол", tier: "A0", ru: "идти, ехать", ex: "Nous allons au parc." },
  { word: "voir", pos: "глагол", tier: "A0", ru: "видеть", ex: "Je vois la mer." },
  { word: "savoir", pos: "глагол", tier: "A1", ru: "знать (факт/уметь)", ex: "Je ne sais pas." },
  { word: "pouvoir", pos: "глагол", tier: "A0", ru: "мочь", ex: "Tu peux m'aider ?" },
  { word: "falloir", pos: "глагол", tier: "A1", ru: "быть нужным (надо)", ex: "Il faut partir tôt." },
  { word: "vouloir", pos: "глагол", tier: "A0", ru: "хотеть", ex: "Je veux un café." },
  { word: "venir", pos: "глагол", tier: "A1", ru: "приходить, приезжать", ex: "Elle vient demain." },
  { word: "prendre", pos: "глагол", tier: "A1", ru: "брать, садиться (в транспорт)", ex: "Je prends le métro." },
  { word: "arriver", pos: "глагол", tier: "A1", ru: "прибывать, случаться", ex: "Le train arrive à midi." },
  { word: "croire", pos: "глагол", tier: "A1", ru: "верить, думать", ex: "Je crois que oui." },
  { word: "mettre", pos: "глагол", tier: "A1", ru: "класть, надевать", ex: "Mets ton manteau." },
  { word: "passer", pos: "глагол", tier: "A1", ru: "проходить, проводить", ex: "Passe une bonne journée !" },
  { word: "devoir", pos: "глагол", tier: "A1", ru: "быть должным", ex: "Je dois travailler." },
  { word: "parler", pos: "глагол", tier: "A0", ru: "говорить, беседовать", ex: "Je parle un peu français." },
  { word: "trouver", pos: "глагол", tier: "A1", ru: "находить, считать", ex: "Je trouve ce film super." },
  { word: "donner", pos: "глагол", tier: "A1", ru: "давать", ex: "Donne-moi le livre." },

  { word: "le / la / l'", pos: "артикль", tier: "A0", ru: "определённый артикль", ex: "Le soleil et la lune." },
  { word: "un / une", pos: "артикль", tier: "A0", ru: "неопределённый артикль", ex: "J'ai une question." },
  { word: "des", pos: "артикль", tier: "A0", ru: "артикль мн. ч. / частичный", ex: "Il achète des pommes." },
  { word: "de", pos: "предлог", tier: "A0", ru: "из, от, принадлежность", ex: "Un verre d'eau." },
  { word: "à", pos: "предлог", tier: "A0", ru: "в, на, к", ex: "J'habite à Paris." },
  { word: "en", pos: "предлог", tier: "A0", ru: "в (стране), на (транспорте)", ex: "Je voyage en train." },
  { word: "dans", pos: "предлог", tier: "A0", ru: "внутри, через (время)", ex: "Le chat est dans la boîte." },
  { word: "pour", pos: "предлог", tier: "A1", ru: "для, чтобы", ex: "C'est un cadeau pour toi." },
  { word: "avec", pos: "предлог", tier: "A0", ru: "с", ex: "Du thé avec du citron." },
  { word: "sans", pos: "предлог", tier: "A1", ru: "без", ex: "Un café sans sucre." },
  { word: "sur", pos: "предлог", tier: "A0", ru: "на, о", ex: "Le livre est sur la table." },
  { word: "sous", pos: "предлог", tier: "A1", ru: "под", ex: "Le chien dort sous le lit." },
  { word: "entre", pos: "предлог", tier: "A1", ru: "между, среди", ex: "Entre la banque et le parc." },
  { word: "chez", pos: "предлог", tier: "A1", ru: "у (кого-то дома / в кабинете)", ex: "Je vais chez le médecin." },
  { word: "depuis", pos: "предлог", tier: "A2–B1", ru: "с (момента), уже", ex: "J'étudie ici depuis deux ans." },
  { word: "et", pos: "союз", tier: "A0", ru: "и", ex: "Toi et moi." },
  { word: "ou", pos: "союз", tier: "A0", ru: "или", ex: "Thé ou café ?" },
  { word: "mais", pos: "союз", tier: "A0", ru: "но", ex: "C'est petit, mais joli." },
  { word: "parce que", pos: "союз", tier: "A1", ru: "потому что", ex: "Parce que j'ai du temps." },
  { word: "si", pos: "союз", tier: "A1", ru: "если, ли", ex: "S'il pleut, nous restons." },

  { word: "je", pos: "местоимение", tier: "A0", ru: "я", ex: "Je suis prêt." },
  { word: "tu", pos: "местоимение", tier: "A0", ru: "ты", ex: "Tu aimes la musique ?" },
  { word: "il / elle", pos: "местоимение", tier: "A0", ru: "он / она", ex: "Elle est très gentille." },
  { word: "on", pos: "местоимение", tier: "A1", ru: "мы (разг.), люди", ex: "On va au cinéma ?" },
  { word: "nous", pos: "местоимение", tier: "A0", ru: "мы", ex: "Nous sommes à la maison." },
  { word: "vous", pos: "местоимение", tier: "A0", ru: "вы / Вы", ex: "Comment allez-vous ?" },
  { word: "ils / elles", pos: "местоимение", tier: "A0", ru: "они", ex: "Ils arrivent demain." },
  { word: "me", pos: "местоимение", tier: "A0", ru: "мне, меня", ex: "Tu m'aides ?" },
  { word: "te", pos: "местоимение", tier: "A0", ru: "тебе, тебя", ex: "Je te téléphone ce soir." },
  { word: "lui", pos: "местоимение", tier: "A1", ru: "ему, ей", ex: "Je lui donne les clés." },
  { word: "ce / cette", pos: "местоимение", tier: "A0", ru: "этот / эта", ex: "Ce café est bon." },
  { word: "mon / ma / mes", pos: "местоимение", tier: "A0", ru: "мой / моя / мои", ex: "Ma sœur habite ici." },
  { word: "ton / ta / tes", pos: "местоимение", tier: "A0", ru: "твой / твоя / твои", ex: "Où est ton sac ?" },
  { word: "son / sa / ses", pos: "местоимение", tier: "A1", ru: "его / её", ex: "Il cherche ses lunettes." },
  { word: "notre / nos", pos: "местоимение", tier: "A1", ru: "наш / наши", ex: "Voici notre appartement." },
  { word: "tout / tous", pos: "местоимение", tier: "A0", ru: "весь, всё, все", ex: "Tout va bien." },
  { word: "quelque chose", pos: "местоимение", tier: "A1", ru: "что-то", ex: "Tu veux quelque chose ?" },
  { word: "rien", pos: "местоимение", tier: "A0", ru: "ничего", ex: "Ce n'est rien." },
  { word: "quelqu'un", pos: "местоимение", tier: "A1", ru: "кто-то", ex: "Il y a quelqu'un ?" },
  { word: "personne", pos: "местоимение", tier: "A1", ru: "никто", ex: "Je ne vois personne." },

  { word: "ne ... pas", pos: "наречие", tier: "A0", ru: "не (отрицание)", ex: "Je ne comprends pas." },
  { word: "oui", pos: "наречие", tier: "A0", ru: "да", ex: "Oui, bien sûr !" },
  { word: "non", pos: "наречие", tier: "A0", ru: "нет", ex: "Non, merci." },
  { word: "très", pos: "наречие", tier: "A0", ru: "очень", ex: "Il fait très chaud." },
  { word: "beaucoup", pos: "наречие", tier: "A0", ru: "много, сильно", ex: "Merci beaucoup !" },
  { word: "peu", pos: "наречие", tier: "A0", ru: "мало, немного", ex: "Un peu d'eau, s'il vous plaît." },
  { word: "plus", pos: "наречие", tier: "A0", ru: "больше, ещё", ex: "C'est plus rapide." },
  { word: "moins", pos: "наречие", tier: "A1", ru: "меньше, без", ex: "Il est dix heures moins cinq." },
  { word: "déjà", pos: "наречие", tier: "A1", ru: "уже", ex: "Il est déjà parti." },
  { word: "encore", pos: "наречие", tier: "A1", ru: "ещё, снова", ex: "Encore un café, s'il vous plaît." },
  { word: "toujours", pos: "наречие", tier: "A0", ru: "всегда, всё ещё", ex: "Elle arrive toujours à l'heure." },
  { word: "jamais", pos: "наречие", tier: "A1", ru: "никогда", ex: "Je ne mange jamais tard." },
  { word: "aujourd'hui", pos: "наречие", tier: "A0", ru: "сегодня", ex: "Aujourd'hui il fait beau." },
  { word: "hier", pos: "наречие", tier: "A1", ru: "вчера", ex: "Hier soir je suis resté chez moi." },
  { word: "demain", pos: "наречие", tier: "A0", ru: "завтра", ex: "À demain !" },
  { word: "maintenant", pos: "наречие", tier: "A0", ru: "сейчас", ex: "Je pars maintenant." },
  { word: "ici", pos: "наречие", tier: "A0", ru: "здесь", ex: "Viens ici !" },
  { word: "là-bas", pos: "наречие", tier: "A1", ru: "там", ex: "La gare est là-bas." },
  { word: "bien", pos: "наречие", tier: "A0", ru: "хорошо", ex: "Ça va très bien." },
  { word: "mal", pos: "наречие", tier: "A0", ru: "плохо", ex: "Pas mal !" },

  { word: "temps", pos: "существительное", tier: "A1", ru: "время, погода", ex: "Je n'ai pas le temps." },
  { word: "jour", pos: "существительное", tier: "A0", ru: "день", ex: "Tous les jours." },
  { word: "an / année", pos: "существительное", tier: "A0", ru: "год", ex: "Bonne année !" },
  { word: "fois", pos: "существительное", tier: "A1", ru: "раз", ex: "Une autre fois." },
  { word: "chose", pos: "существительное", tier: "A0", ru: "вещь, дело", ex: "C'est une bonne chose." },
  { word: "vie", pos: "существительное", tier: "A2–B1", ru: "жизнь", ex: "C'est la vie !" },
  { word: "monde", pos: "существительное", tier: "A1", ru: "мир, люди", ex: "Tout le monde est là." },
  { word: "personne", pos: "существительное", tier: "A0", ru: "человек", ex: "Une personne sympathique." },
  { word: "homme", pos: "существительное", tier: "A0", ru: "мужчина, человек", ex: "Cet homme lit un journal." },
  { word: "femme", pos: "существительное", tier: "A0", ru: "женщина, жена", ex: "La femme travaille ici." },
  { word: "ami / amie", pos: "существительное", tier: "A0", ru: "друг / подруга", ex: "C'est mon meilleur ami." },
  { word: "maison", pos: "существительное", tier: "A0", ru: "дом", ex: "Je rentre à la maison." },
  { word: "pays", pos: "существительное", tier: "A1", ru: "страна", ex: "La France est un beau pays." },
  { word: "ville", pos: "существительное", tier: "A1", ru: "город", ex: "Une grande ville." },
  { word: "eau", pos: "существительное", tier: "A0", ru: "вода", ex: "Une bouteille d'eau." },
  { word: "grand", pos: "прилагательное", tier: "A0", ru: "большой, высокий", ex: "Un grand parc." },
  { word: "petit", pos: "прилагательное", tier: "A0", ru: "маленький", ex: "Un petit chien." },
  { word: "bon", pos: "прилагательное", tier: "A0", ru: "хороший, вкусный", ex: "Ce gâteau est très bon." },
  { word: "nouveau", pos: "прилагательное", tier: "A0", ru: "новый", ex: "Un nouveau livre." },
  { word: "autre", pos: "прилагательное", tier: "A0", ru: "другой, ещё один", ex: "Un autre café, s'il vous plaît." }
];