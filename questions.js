/* ==========================================================================
   LINGUADUEL — ВОПРОСНИК (A0, A1, A2–B1)
   Добавляй новые объекты в QUESTIONS_DB по образцу ниже.
   tier: 0 -> A0, tier: 1 -> A1, tier: 2 -> A2–B1
   correct: индекс правильного ответа в массиве options (0..3)
   ========================================================================== */

var QUESTIONS_DB = [
  /* ========================================================================
     TIER 0: A0 (50 QUESTIONS)
     ======================================================================== */
  {
    id: "a0_1",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Приветствия",
    prompt: "Как по-испански сказать «Привет»?",
    options: ["Hola", "Adiós", "Gracias", "Perdón"],
    correct: 0,
    explanation: "«Hola» (читается «Ола», буква H не читается) — универсальное приветствие."
  },
  {
    id: "a0_2",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Вежливость",
    prompt: "Как по-испански сказать «Спасибо»?",
    options: ["Gracias", "De nada", "Buenos días", "Hola"],
    correct: 0,
    explanation: "«Gracias» означает «Спасибо». В ответ обычно говорят «De nada»."
  },
  {
    id: "a0_3",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Вежливость",
    prompt: "Что отвечают на «Gracias» (Не за что / Пожалуйста)?",
    options: ["De nada", "Perdón", "Buenas noches", "Adiós"],
    correct: 0,
    explanation: "«De nada» переводится как «Не за что / Пожалуйста» в ответ на благодарность."
  },
  {
    id: "a0_4",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Приветствия",
    prompt: "Как пожелать собеседнику «Доброе утро»?",
    options: ["Buenos días", "Buenas noches", "Hasta luego", "Mucho gusto"],
    correct: 0,
    explanation: "«Buenos días» используется утром и в первой половине дня."
  },
  {
    id: "a0_5",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Прощание",
    prompt: "Как сказать «Спокойной ночи» или «Добрый вечер»?",
    options: ["Buenas noches", "Buenos días", "Por favor", "Hola"],
    correct: 0,
    explanation: "«Buenas noches» говорят вечером при встрече и перед сном."
  },
  {
    id: "a0_6",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Вежливость",
    prompt: "Как по-испански попросить «Пожалуйста» (при просьбе)?",
    options: ["Por favor", "De nada", "Gracias", "Adiós"],
    correct: 0,
    explanation: "«Por favor» добавляют к просьбе: «Un café, por favor»."
  },
  {
    id: "a0_7",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Вежливость",
    prompt: "Как сказать «Извини / Прости»?",
    options: ["Perdón", "Gracias", "Hola", "Bienvenido"],
    correct: 0,
    explanation: "«Perdón» используется, когда нужно извиниться или привлечь внимание."
  },
  {
    id: "a0_8",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Прощание",
    prompt: "Как сказать «Пока / До свидания»?",
    options: ["Adiós", "Hola", "Gracias", "Por favor"],
    correct: 0,
    explanation: "«Adiós» — стандартное прощание в испанском языке."
  },
  {
    id: "a0_9",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цифры",
    prompt: "Какое число идёт сразу после «uno, dos, tres»?",
    options: ["Cuatro", "Cinco", "Siete", "Diez"],
    correct: 0,
    explanation: "Счёт от 1 до 4: uno (1), dos (2), tres (3), cuatro (4)."
  },
  {
    id: "a0_10",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цифры",
    prompt: "Как по-испански будет цифра «5»?",
    options: ["Cinco", "Dos", "Siete", "Diez"],
    correct: 0,
    explanation: "«Cinco» — пять. Например, «cinco minutos» — пять минут."
  },
  {
    id: "a0_11",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цифры",
    prompt: "Какое из этих слов означает «10»?",
    options: ["Diez", "Uno", "Tres", "Cuatro"],
    correct: 0,
    explanation: "«Diez» — десять (10)."
  },
  {
    id: "a0_12",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цифры",
    prompt: "Сколько будет «dos + cinco»?",
    options: ["Siete", "Tres", "Cuatro", "Diez"],
    correct: 0,
    explanation: "Dos (2) + cinco (5) = siete (7)."
  },
  {
    id: "a0_13",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цифры",
    prompt: "Какое слово означает единицу «1»?",
    options: ["Uno", "Dos", "Tres", "Cinco"],
    correct: 0,
    explanation: "«Uno» — один (1)."
  },
  {
    id: "a0_14",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цвета",
    prompt: "Как по-испански сказать «Синий / голубой»?",
    options: ["Azul", "Rojo", "Verde", "Negro"],
    correct: 0,
    explanation: "«Azul» — синий или голубой цвет."
  },
  {
    id: "a0_15",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цвета",
    prompt: "Какой цвет по-испански называется «Verde»?",
    options: ["Зелёный", "Красный", "Белый", "Жёлтый"],
    correct: 0,
    explanation: "«Verde» означает зелёный цвет."
  },
  {
    id: "a0_16",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цвета",
    prompt: "Как по-испански будет «Белый»?",
    options: ["Blanco", "Negro", "Rojo", "Azul"],
    correct: 0,
    explanation: "«Blanco» — белый, а противоположный ему чёрный — «negro»."
  },
  {
    id: "a0_17",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цвета",
    prompt: "Какое слово переводится как «Чёрный»?",
    options: ["Negro", "Blanco", "Amarillo", "Verde"],
    correct: 0,
    explanation: "«Negro» — чёрный цвет."
  },
  {
    id: "a0_18",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цвета",
    prompt: "Какого цвета лимон по-испански?",
    options: ["Amarillo", "Azul", "Negro", "Blanco"],
    correct: 0,
    explanation: "«Amarillo» — жёлтый цвет."
  },
  {
    id: "a0_19",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Как по-испански будет «Собака»?",
    options: ["El perro", "El gato", "El pájaro", "El pez"],
    correct: 0,
    explanation: "«El perro» — собака, «el gato» — кот."
  },
  {
    id: "a0_20",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Как в пекарне попросить «Хлеб»?",
    options: ["El pan", "El agua", "La leche", "El café"],
    correct: 0,
    explanation: "«El pan» — хлеб."
  },
  {
    id: "a0_21",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Напитки",
    prompt: "Что означает слово «La leche»?",
    options: ["Молоко", "Вода", "Яблоко", "Хлеб"],
    correct: 0,
    explanation: "«La leche» — молоко (например, «café con leche» — кофе с молоком)."
  },
  {
    id: "a0_22",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Семья",
    prompt: "Как по-испански сказать «Друг»?",
    options: ["El amigo", "El padre", "El niño", "La madre"],
    correct: 0,
    explanation: "«El amigo» — друг, «la amiga» — подруга."
  },
  {
    id: "a0_23",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Семья",
    prompt: "Что означают слова «La madre y el padre»?",
    options: ["Мать и отец", "Брат и сестра", "Друг и подруга", "Мальчик и девочка"],
    correct: 0,
    explanation: "«La madre» — мать, «el padre» — отец."
  },
  {
    id: "a0_24",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Предметы",
    prompt: "Как по-испански называется «Книга»?",
    options: ["El libro", "La casa", "La luna", "El sol"],
    correct: 0,
    explanation: "«El libro» — книга, «la casa» — дом."
  },
  {
    id: "a0_25",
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
    options: ["El gato", "El perro", "El pájaro", "El pez"],
    correct: 0,
    explanation: "На рисунке кот — «el gato»."
  },
  {
    id: "a0_26",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <circle cx="65" cy="52" r="24" fill="#ef4444"/>
            <path d="M65 28 Q68 16 76 14" stroke="#92400e" stroke-width="4" fill="none" stroke-linecap="round"/>
            <ellipse cx="75" cy="22" rx="9" ry="5" fill="#22c55e" transform="rotate(-25 75 22)"/>
          </svg>`,
    prompt: "Как называется этот фрукт и какого он цвета?",
    options: ["La manzana roja", "La casa azul", "El libro verde", "El pan blanco"],
    correct: 0,
    explanation: "«La manzana» — яблоко, «roja» — красное."
  },
  {
    id: "a0_27",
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
    options: ["El café", "El agua", "La leche", "La manzana"],
    correct: 0,
    explanation: "На картинке горячий кофе — «el café»."
  },
  {
    id: "a0_28",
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
    options: ["El sol", "La luna", "El agua", "La casa"],
    correct: 0,
    explanation: "«El sol» — солнце, «la luna» — луна."
  },
  {
    id: "a0_29",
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
    options: ["Son las tres", "Son las cinco", "Son las diez", "Es la una"],
    correct: 0,
    explanation: "Стрелки показывают ровно 3:00 — «Son las tres»."
  },
  {
    id: "a0_30",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <path d="M42 52 a14 14 0 0 1 6 -27 a18 18 0 0 1 34 4 a12 12 0 0 1 4 23 z" fill="#94a3b8"/>
            <line x1="48" y1="60" x2="44" y2="74" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
            <line x1="64" y1="60" x2="60" y2="74" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
            <line x1="80" y1="60" x2="76" y2="74" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
          </svg>`,
    prompt: "Что падает из тучи на картинке?",
    options: ["El agua", "El pan", "El fuego", "El sol"],
    correct: 0,
    explanation: "Из дождевой тучи капает вода — «el agua»."
  },
  {
    id: "a0_31",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <line x1="65" y1="45" x2="65" y2="82" stroke="#22c55e" stroke-width="4" stroke-linecap="round"/>
            <circle cx="65" cy="24" r="10" fill="#fb7185"/>
            <circle cx="65" cy="50" r="10" fill="#fb7185"/>
            <circle cx="52" cy="37" r="10" fill="#fb7185"/>
            <circle cx="78" cy="37" r="10" fill="#fb7185"/>
            <circle cx="65" cy="37" r="8" fill="#fbbf24"/>
          </svg>`,
    prompt: "Что нарисовано на картинке?",
    options: ["La flor", "El libro", "El perro", "El café"],
    correct: 0,
    explanation: "«La flor» — цветок."
  },
  {
    id: "a0_32",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <polygon points="65,14 28,44 102,44" fill="#fb7185"/>
            <rect x="38" y="44" width="54" height="36" fill="#e2e8f0"/>
            <rect x="58" y="56" width="14" height="24" fill="#0284c7"/>
          </svg>`,
    prompt: "Как по-испански называется это здание?",
    options: ["La casa", "El gato", "El agua", "La luna"],
    correct: 0,
    explanation: "«La casa» — дом."
  },
  {
    id: "a0_33",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Да и нет",
    prompt: "Как по-испански сказать «Да»?",
    options: ["Sí", "No", "Hoy", "Muy"],
    correct: 0,
    explanation: "«Sí» (с ударением на í) означает «Да», а «no» — «нет»."
  },
  {
    id: "a0_34",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цифры",
    prompt: "Какое число стоит между «cinco» и «siete»?",
    options: ["Seis", "Ocho", "Nueve", "Cuatro"],
    correct: 0,
    explanation: "Счёт подряд: cinco (5), seis (6), siete (7)."
  },
  {
    id: "a0_35",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цифры",
    prompt: "Какое из этих слов означает «8»?",
    options: ["Ocho", "Seis", "Nueve", "Dos"],
    correct: 0,
    explanation: "«Ocho» — восемь (8)."
  },
  {
    id: "a0_36",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цифры",
    prompt: "Какое слово означает цифру «9»?",
    options: ["Nueve", "Ocho", "Diez", "Uno"],
    correct: 0,
    explanation: "«Nueve» — девять (9)."
  },
  {
    id: "a0_37",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Знакомство",
    prompt: "Что говорят при знакомстве («Очень приятно»)?",
    options: ["Mucho gusto", "Hasta luego", "Buenas tardes", "Por favor"],
    correct: 0,
    explanation: "«Mucho gusto» говорят при знакомстве — «Очень приятно»."
  },
  {
    id: "a0_38",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Приветствия",
    prompt: "Как поприветствовать кого-то днём («Добрый день»)?",
    options: ["Buenas tardes", "Buenas noches", "Buenos días", "Adiós"],
    correct: 0,
    explanation: "«Buenas tardes» используют после полудня и до вечера."
  },
  {
    id: "a0_39",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Что означает слово «El agua»?",
    options: ["Вода", "Хлеб", "Молоко", "Книга"],
    correct: 0,
    explanation: "«El agua» — вода."
  },
  {
    id: "a0_40",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цвета",
    prompt: "Как по-испански сказать «Красный»?",
    options: ["Rojo", "Azul", "Verde", "Amarillo"],
    correct: 0,
    explanation: "«Rojo» — красный цвет."
  },
  {
    id: "a0_41",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <circle cx="65" cy="46" r="22" fill="#e2e8f0"/>
            <circle cx="74" cy="40" r="18" fill="#0d1322"/>
          </svg>`,
    prompt: "Что изображено на ночном небе?",
    options: ["La luna", "El sol", "La flor", "El pan"],
    correct: 0,
    explanation: "«La luna» — луна."
  },
  {
    id: "a0_42",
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
    options: ["El libro", "La casa", "El gato", "El perro"],
    correct: 0,
    explanation: "На рисунке открытая книга — «el libro»."
  },
  {
    id: "a0_43",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Прощание",
    prompt: "Как сказать «До скорого / Увидимся»?",
    options: ["Hasta luego", "Buenos días", "Mucho gusto", "Por favor"],
    correct: 0,
    explanation: "«Hasta luego» — распространённая фраза при прощании («До скорого»)."
  },
  {
    id: "a0_44",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Как по-испански называется «Яблоко»?",
    options: ["La manzana", "La leche", "El pan", "El café"],
    correct: 0,
    explanation: "«La manzana» — яблоко."
  },
  {
    id: "a0_45",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Что означает слово «El gato»?",
    options: ["Кот / кошка", "Собака", "Птица", "Рыба"],
    correct: 0,
    explanation: "«El gato» — кот."
  },
  {
    id: "a0_46",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Семья",
    prompt: "Как по-испански сказать «Брат»?",
    options: ["El hermano", "El padre", "El amigo", "El niño"],
    correct: 0,
    explanation: "«El hermano» — брат, «la hermana» — сестра."
  },
  {
    id: "a0_47",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Семья",
    prompt: "Что означает слово «La hermana»?",
    options: ["Сестра", "Мать", "Подруга", "Девочка"],
    correct: 0,
    explanation: "«La hermana» — сестра."
  },
  {
    id: "a0_48",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цифры",
    prompt: "Как по-испански будет цифра «2»?",
    options: ["Dos", "Tres", "Uno", "Cuatro"],
    correct: 0,
    explanation: "«Dos» — два (2)."
  },
  {
    id: "a0_49",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цифры",
    prompt: "Какое из этих слов означает «3»?",
    options: ["Tres", "Dos", "Seis", "Ocho"],
    correct: 0,
    explanation: "«Tres» — три (3)."
  },
  {
    id: "a0_50",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <ellipse cx="65" cy="54" rx="28" ry="18" fill="#d97706"/>
            <ellipse cx="65" cy="50" rx="22" ry="12" fill="#fbbf24"/>
            <path d="M44 44 L52 54 M62 42 L68 54 M78 44 L84 54" stroke="#92400e" stroke-width="2.5" stroke-linecap="round"/>
          </svg>`,
    prompt: "Что изображено на картинке?",
    options: ["El pan", "El sol", "La flor", "La casa"],
    correct: 0,
    explanation: "На картинке хлеб / батон — «el pan»."
  },

  /* ========================================================================
     TIER 1: A1 (28 QUESTIONS)
     ======================================================================== */
  {
    id: "a1_1",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1",
    prompt: "Переведи: «Quiero un café con leche, por favor»",
    options: [
      "Я хочу кофе с молоком, пожалуйста",
      "Я пью чай без сахара, спасибо",
      "Где находится ближайшее кафе?",
      "Счёт, пожалуйста, я спешу"
    ],
    correct: 0,
    explanation: "«Quiero» — я хочу, «un café con leche» — кофе с молоком."
  },
  {
    id: "a1_2",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1",
    prompt: "Выбери правильную форму глагола «tener»:",
    subprompt: "Yo _____ veinticinco años. (Мне 25 лет)",
    options: ["tengo", "tienes", "tiene", "tenemos"],
    correct: 0,
    explanation: "Возраст в испанском выражается через «tener»: «Yo tengo 25 años»."
  },
  {
    id: "a1_3",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1",
    prompt: "Как спросить «Сколько это стоит?» в магазине?",
    options: ["¿Cuánto cuesta?", "¿Dónde está?", "¿Qué hora es?", "¿Cómo te llamas?"],
    correct: 0,
    explanation: "«¿Cuánto cuesta?» — сколько стоит?"
  },
  {
    id: "a1_4",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1",
    prompt: "Подбери правильный артикль:",
    subprompt: "_____ libro es muy interesante.",
    options: ["El", "La", "Las", "Unas"],
    correct: 0,
    explanation: "«Libro» — существительное мужского рода ед. числа, нужен артикль «El»."
  },
  {
    id: "a1_5",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Знак",
    svg: `<svg width="110" height="96" viewBox="0 0 110 96">
            <polygon points="55,10 98,84 12,84" fill="#fef08a" stroke="#e11d48" stroke-width="6" stroke-linejoin="round"/>
            <text x="55" y="70" fill="#0f172a" font-size="34" font-weight="900" text-anchor="middle">!</text>
          </svg>`,
    prompt: "Что означает слово «¡Cuidado!» на предупреждающем знаке?",
    options: ["Осторожно!", "Вход свободный", "Поворот направо", "Закрыто на обед"],
    correct: 0,
    explanation: "«¡Cuidado!» — «Осторожно! / Берегись!»."
  },
  {
    id: "a1_6",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1",
    prompt: "Переведи на испанский: «Я не понимаю»",
    options: ["No entiendo", "No quiero", "No tengo", "No sé dónde"],
    correct: 0,
    explanation: "«Entender» — понимать. «No entiendo» — я не понимаю."
  },
  {
    id: "a1_7",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1",
    prompt: "Выбери правильную форму глагола «vivir» (жить):",
    subprompt: "Nosotros _____ en Madrid.",
    options: ["vivimos", "vivo", "viven", "vives"],
    correct: 0,
    explanation: "Для «nosotros» окончание глаголов на -ir — «-imos»: vivimos."
  },
  {
    id: "a1_8",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1",
    prompt: "Что означает вопрос «¿Dónde está la estación?»",
    options: ["Где находится вокзал?", "Когда отправляется поезд?", "Сколько стоит билет?", "Как тебя зовут?"],
    correct: 0,
    explanation: "«¿Dónde está...?» — где находится...?, «la estación» — станция / вокзал."
  },
  {
    id: "a1_9",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1",
    prompt: "Вставь глагол «ir» (идти/ехать):",
    subprompt: "Mañana yo _____ a la playa.",
    options: ["voy", "vas", "va", "vamos"],
    correct: 0,
    explanation: "Спряжение глагола «ir» для «yo» — «voy»."
  },
  {
    id: "a1_10",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1",
    prompt: "Как сказать «Мне нравится музыка»?",
    options: ["Me gusta la música", "Tengo la música", "Soy música", "Quiero música"],
    correct: 0,
    explanation: "«Me gusta...» используется для выражения симпатии к объекту в ед. числе."
  },
  {
    id: "a1_11",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1",
    prompt: "Как спросить «Как тебя зовут?»?",
    options: ["¿Cómo te llamas?", "¿Cuántos años tienes?", "¿De dónde eres?", "¿Qué hora es?"],
    correct: 0,
    explanation: "«¿Cómo te llamas?» — стандартный вопрос «Как тебя зовут?»."
  },
  {
    id: "a1_12",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1",
    prompt: "Что означает фраза «¿De dónde eres?»?",
    options: ["Откуда ты родом?", "Куда ты идёшь?", "Где ты работаешь?", "Сколько с меня?"],
    correct: 0,
    explanation: "«¿De dónde eres?» спрашивает о стране или городе происхождения."
  },
  {
    id: "a1_13",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1",
    prompt: "Выбери правильную форму глагола «hablar» (говорить):",
    subprompt: "Ella _____ un poco de español.",
    options: ["habla", "hablo", "hablas", "hablamos"],
    correct: 0,
    explanation: "Для «él / ella / usted» в настоящем времени окончание «-a»: ella habla."
  },
  {
    id: "a1_14",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Время",
    prompt: "Что означает слово «Hoy»?",
    options: ["Сегодня", "Завтра", "Вчера", "Всегда"],
    correct: 0,
    explanation: "«Hoy» — сегодня, «mañana» — завтра, «ayer» — вчера."
  },
  {
    id: "a1_15",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Время",
    prompt: "Как по-испански сказать «Завтра»?",
    options: ["Mañana", "Hoy", "Ayer", "Nunca"],
    correct: 0,
    explanation: "«Mañana» переводится как «завтра»."
  },
  {
    id: "a1_16",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1",
    prompt: "Подбери правильный артикль женского рода:",
    subprompt: "_____ casa es grande y bonita.",
    options: ["La", "El", "Los", "Unos"],
    correct: 0,
    explanation: "«Casa» — существительное женского рода ед. числа, поэтому «La casa»."
  },
  {
    id: "a1_17",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Кафе",
    prompt: "Как попросить счёт в ресторане?",
    options: ["La cuenta, por favor", "La mesa, por favor", "La llave, por favor", "La calle, por favor"],
    correct: 0,
    explanation: "«La cuenta» — счёт в кафе или ресторане."
  },
  {
    id: "a1_18",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1",
    prompt: "Выбери правильную форму «ser»:",
    subprompt: "Yo _____ estudiante de español.",
    options: ["soy", "eres", "es", "somos"],
    correct: 0,
    explanation: "Форма глагола «ser» для «yo» — «soy»."
  },
  {
    id: "a1_19",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Погода",
    prompt: "Что означает выражение «Hace calor»?",
    options: ["Жарко", "Холодно", "Идёт снег", "Ветрено"],
    correct: 0,
    explanation: "«Hace calor» — жарко, «hace frío» — холодно."
  },
  {
    id: "a1_20",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Погода",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <circle cx="48" cy="46" r="18" fill="#fbbf24"/>
            <path d="M56 58 a14 14 0 0 1 6 -27 a18 18 0 0 1 34 4 a12 12 0 0 1 4 23 z" fill="#cbd5e1"/>
          </svg>`,
    prompt: "Какая погода изображена на картинке?",
    options: ["Hay sol y nubes", "Está nevando", "Hace mucho frío", "Es de noche"],
    correct: 0,
    explanation: "На рисунке солнце и облака — «hay sol y nubes»."
  },
  {
    id: "a1_21",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Погода",
    prompt: "Что означает фраза «Hace frío»?",
    options: ["Холодно", "Жарко", "Солнечно", "Тепло"],
    correct: 0,
    explanation: "«Hace frío» — холодно."
  },
  {
    id: "a1_22",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1",
    prompt: "Выбери правильную форму глагола «comer» (есть):",
    subprompt: "Tú _____ una manzana.",
    options: ["comes", "como", "come", "comemos"],
    correct: 0,
    explanation: "Для «tú» окончание глаголов на -er — «-es»: tú comes."
  },
  {
    id: "a1_23",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1",
    prompt: "Как перевести «¿Qué hora es?»?",
    options: ["Который час?", "Какой сегодня день?", "Где ты живёшь?", "Что это такое?"],
    correct: 0,
    explanation: "«¿Qué hora es?» — «Который час?»."
  },
  {
    id: "a1_24",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1",
    prompt: "Подбери множественное число слова «libro»:",
    subprompt: "En la mesa hay dos _____.",
    options: ["libros", "libro", "libras", "libres"],
    correct: 0,
    explanation: "После «dos» ставится множественное число: «dos libros»."
  },
  {
    id: "a1_25",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1",
    prompt: "Что означает фраза «No tengo tiempo»?",
    options: ["У меня нет времени", "Я не хочу есть", "Я не знаю ответа", "У меня нет денег"],
    correct: 0,
    explanation: "«No tengo tiempo» — у меня нет времени."
  },
  {
    id: "a1_26",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1",
    prompt: "Выбери правильную форму «estar» для состояния:",
    subprompt: "Hoy yo _____ muy cansado.",
    options: ["estoy", "estás", "está", "soy"],
    correct: 0,
    explanation: "Временное состояние передаётся через «estar»: «Estoy cansado»."
  },
  {
    id: "a1_27",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1",
    prompt: "Как сказать «Я работаю здесь»?",
    options: ["Trabajo aquí", "Vivo allí", "Como ahora", "Voy mañana"],
    correct: 0,
    explanation: "«Trabajar» — работать, «aquí» — здесь."
  },
  {
    id: "a1_28",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Город",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <rect x="20" y="38" width="90" height="14" rx="4" fill="#334155"/>
            <line x1="28" y1="45" x2="40" y2="45" stroke="#fbbf24" stroke-width="2.5"/>
            <line x1="56" y1="45" x2="68" y2="45" stroke="#fbbf24" stroke-width="2.5"/>
            <line x1="84" y1="45" x2="96" y2="45" stroke="#fbbf24" stroke-width="2.5"/>
            <rect x="28" y="18" width="24" height="16" fill="#64748b"/>
            <rect x="76" y="16" width="28" height="18" fill="#475569"/>
          </svg>`,
    prompt: "Как по-испански называется «улица»?",
    options: ["La calle", "La playa", "La montaña", "La estación"],
    correct: 0,
    explanation: "«La calle» — улица."
  },

  /* ========================================================================
     TIER 2: A2–B1 (10 QUESTIONS)
     ======================================================================== */
  {
    id: "b1_1",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика B1 • Ser vs Estar",
    prompt: "Выбери правильный глагол (географическое положение):",
    subprompt: "Madrid _____ en el centro de España.",
    options: ["está", "es", "son", "están"],
    correct: 0,
    explanation: "Для местоположения объектов в пространстве всегда используется «estar»."
  },
  {
    id: "b1_2",
    tier: 2,
    type: "visual",
    typeLabel: "Картинка B1 • Билет",
    svg: `<svg width="240" height="92" viewBox="0 0 240 92">
            <rect x="6" y="6" width="228" height="80" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
            <text x="18" y="28" fill="#38bdf8" font-size="11" font-weight="bold">RENFE • BILLETE DE TREN</text>
            <text x="18" y="48" fill="#f1f5f9" font-size="12" font-weight="bold">MADRID → SEVILLA</text>
            <text x="18" y="68" fill="#fbbf24" font-size="11">SALIDA: 14:30 • ANDÉN: 4</text>
          </svg>`,
    prompt: "Посмотри на билет: во сколько отправление и с какой платформы?",
    options: [
      "В 14:30 с 4-й платформы",
      "В 4:30 с 14-й платформы",
      "В 14:30 из Севильи в Мадрид",
      "Поезд прибывает на 4-й путь"
    ],
    correct: 0,
    explanation: "«Salida» — отправление (14:30), «Andén» — платформа (4)."
  },
  {
    id: "b1_3",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика B1 • Por vs Para",
    prompt: "Вставь верный предлог цели:",
    subprompt: "Estudio español _____ viajar por Latinoamérica.",
    options: ["para", "por", "en", "con"],
    correct: 0,
    explanation: "Для обозначения цели используется «para + инфинитив»."
  },
  {
    id: "b1_4",
    tier: 2,
    type: "translate",
    typeLabel: "Перевод B1 • Indefinido",
    prompt: "Переведи: «Вчера мы ходили в кино»",
    options: [
      "Ayer fuimos al cine",
      "Mañana vamos al cine",
      "Ayer íbamos en casa",
      "Hoy hemos ido al trabajo"
    ],
    correct: 0,
    explanation: "«Ayer» требует Pretérito Indefinido: форма «ir» для «мы» — «fuimos»."
  },
  {
    id: "b1_5",
    tier: 2,
    type: "visual",
    typeLabel: "Картинка B1 • Счёт в кафе",
    svg: `<svg width="230" height="98" viewBox="0 0 230 98">
            <rect x="10" y="6" width="210" height="86" rx="8" fill="#f8fafc"/>
            <text x="22" y="25" fill="#0f172a" font-size="11" font-weight="bold">LA CUENTA (СЧЁТ)</text>
            <text x="22" y="44" fill="#334155" font-size="11">2x Paella ............. 28,00 €</text>
            <text x="22" y="60" fill="#334155" font-size="11">Propina incluida ......  2,00 €</text>
            <text x="22" y="80" fill="#0f172a" font-size="12" font-weight="bold">TOTAL: 30,00 €</text>
          </svg>`,
    prompt: "Что означает строка «Propina incluida» в чеке?",
    options: [
      "Чаевые уже включены в счёт",
      "Скидка для постоянных гостей",
      "Оплата только наличными",
      "Напитки не входят в стоимость"
    ],
    correct: 0,
    explanation: "«Propina» — чаевые, «incluida» — включены."
  },
  {
    id: "b1_6",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика B1 • Местоимения",
    prompt: "Замени прямое дополнение местоимением:",
    subprompt: "¿Compraste el regalo? — Sí, _____ compré ayer.",
    options: ["lo", "le", "la", "los"],
    correct: 0,
    explanation: "«El regalo» — мужской род единственного числа, заменяется на «lo»."
  },
  {
    id: "b1_7",
    tier: 2,
    type: "translate",
    typeLabel: "Ложные друзья B1",
    prompt: "Что означает испанское слово «embarazada»?",
    options: ["Беременная", "Смущённая", "Опоздавшая", "Разочарованная"],
    correct: 0,
    explanation: "«Embarazada» = беременная, а «смущённая» будет «avergonzada»."
  },
  {
    id: "b1_8",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика B1 • Gustar",
    prompt: "Выбери правильный вариант:",
    subprompt: "A mis amigos les _____ mucho las películas de terror.",
    options: ["gustan", "gusta", "gustamos", "gusto"],
    correct: 0,
    explanation: "Подлежащее «las películas» во множественном числе требует «gustan»."
  },
  {
    id: "b1_9",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика B1 • Imperfecto",
    prompt: "Выбери форму повторяющегося действия в прошлом:",
    subprompt: "Cuando era niño, siempre _____ al fútbol en el parque.",
    options: ["jugaba", "jugué", "juego", "jugaré"],
    correct: 0,
    explanation: "Регулярные действия в детстве описываются через Pretérito Imperfecto: «jugaba»."
  },
  {
    id: "b1_10",
    tier: 2,
    type: "translate",
    typeLabel: "Ложные друзья B1",
    prompt: "Что означает испанское слово «constipado»?",
    options: ["Простуженный", "Упрямый", "Уставший", "Занятой"],
    correct: 0,
    explanation: "«Estar constipado» означает «быть простуженным / иметь насморк».",
},
/* ========================================================================
     TIER 0: A0 — ДОПОЛНИТЕЛЬНЫЕ 25 ВОПРОСОВ (a0_51 .. a0_75)
     ======================================================================== */
  {
    id: "a0_51",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Дни недели",
    prompt: "Какой день недели по-испански называется «Lunes»?",
    options: ["Понедельник", "Среда", "Пятница", "Воскресенье"],
    correct: 0,
    explanation: "«Lunes» — понедельник, с него начинается испанская неделя."
  },
  {
    id: "a0_52",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Дни недели",
    prompt: "Какое слово означает «Пятница»?",
    options: ["Viernes", "Martes", "Jueves", "Sábado"],
    correct: 0,
    explanation: "«Viernes» — пятница."
  },
  {
    id: "a0_53",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Дни недели",
    prompt: "Как по-испански будет «Воскресенье»?",
    options: ["Domingo", "Sábado", "Lunes", "Miércoles"],
    correct: 0,
    explanation: "«Sábado» — суббота, «domingo» — воскресенье."
  },
  {
    id: "a0_54",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Что означает слово «El queso»?",
    options: ["Сыр", "Мясо", "Рис", "Суп"],
    correct: 0,
    explanation: "«El queso» — сыр."
  },
  {
    id: "a0_55",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Фрукты",
    prompt: "Как по-испански называется «Банан»?",
    options: ["El plátano", "La naranja", "La fresa", "La uva"],
    correct: 0,
    explanation: "«El plátano» — банан, «la naranja» — апельсин."
  },
  {
    id: "a0_56",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Фрукты",
    prompt: "Что означает слово «La naranja»?",
    options: ["Апельсин", "Груша", "Арбуз", "Лимон"],
    correct: 0,
    explanation: "«La naranja» — апельсин (и оранжевый цвет)."
  },
  {
    id: "a0_57",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Как по-испански будет «Птица»?",
    options: ["El pájaro", "El caballo", "La vaca", "El perro"],
    correct: 0,
    explanation: "«El pájaro» — птица."
  },
  {
    id: "a0_58",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Что означает слово «El caballo»?",
    options: ["Лошадь / конь", "Корова", "Рыба", "Кот"],
    correct: 0,
    explanation: "«El caballo» — лошадь / конь."
  },
  {
    id: "a0_59",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Тело",
    prompt: "Как по-испански сказать «Рука / кисть»?",
    options: ["La mano", "El pie", "La cabeza", "El ojo"],
    correct: 0,
    explanation: "«La mano» — рука (исключение: женский род, хотя заканчивается на -o)."
  },
  {
    id: "a0_60",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Тело",
    prompt: "Что означает слово «La cabeza»?",
    options: ["Голова", "Нога", "Спина", "Шея"],
    correct: 0,
    explanation: "«La cabeza» — голова."
  },
  {
    id: "a0_61",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Места",
    prompt: "Как по-испански будет «Школа»?",
    options: ["La escuela", "El banco", "La playa", "El hotel"],
    correct: 0,
    explanation: "«La escuela» — школа."
  },
  {
    id: "a0_62",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Места",
    prompt: "Что означает слово «La playa»?",
    options: ["Пляж", "Гора", "Лес", "Река"],
    correct: 0,
    explanation: "«La playa» — пляж."
  },
  {
    id: "a0_63",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Прилагательные",
    prompt: "Как по-испански сказать «Большой»?",
    options: ["Grande", "Pequeño", "Nuevo", "Bueno"],
    correct: 0,
    explanation: "«Grande» — большой, «pequeño» — маленький."
  },
  {
    id: "a0_64",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Прилагательные",
    prompt: "Что означает слово «Pequeño»?",
    options: ["Маленький", "Хороший", "Плохой", "Старый"],
    correct: 0,
    explanation: "«Pequeño» — маленький."
  },
  {
    id: "a0_65",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Прилагательные",
    prompt: "Как сказать «Хороший»?",
    options: ["Bueno", "Malo", "Frío", "Caliente"],
    correct: 0,
    explanation: "«Bueno» — хороший, «malo» — плохой."
  },
  {
    id: "a0_66",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Напитки",
    prompt: "Что означает слово «El té»?",
    options: ["Чай", "Кофе", "Сок", "Вино"],
    correct: 0,
    explanation: "«El té» — чай."
  },
  {
    id: "a0_67",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Напитки",
    prompt: "Как по-испански будет «Сок»?",
    options: ["El jugo", "La leche", "El agua", "El té"],
    correct: 0,
    explanation: "«El jugo» (в Испании также часто говорят «el zumo») — сок."
  },
  {
    id: "a0_68",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Семья",
    prompt: "Что означает слово «El hijo»?",
    options: ["Сын", "Дочь", "Дедушка", "Внук"],
    correct: 0,
    explanation: "«El hijo» — сын, «la hija» — дочь."
  },
  {
    id: "a0_69",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Семья",
    prompt: "Как по-испански сказать «Дочь»?",
    options: ["La hija", "La madre", "La abuela", "La tía"],
    correct: 0,
    explanation: "«La hija» — дочь."
  },
  {
    id: "a0_70",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <circle cx="65" cy="48" r="22" fill="#fb923c"/>
            <circle cx="65" cy="24" r="5" fill="#22c55e"/>
          </svg>`,
    prompt: "Какой фрукт изображён на картинке?",
    options: ["La naranja", "La manzana", "El plátano", "La flor"],
    correct: 0,
    explanation: "Оранжевый плод — «la naranja» (апельсин)."
  },
  {
    id: "a0_71",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <rect x="36" y="42" width="58" height="24" rx="10" fill="#fde047"/>
            <path d="M36 48 Q24 38 28 30 Q36 34 42 42" fill="#fde047"/>
            <circle cx="84" cy="50" r="2.5" fill="#0f172a"/>
          </svg>`,
    prompt: "Какой фрукт нарисован на картинке?",
    options: ["El plátano", "El pan", "El queso", "El sol"],
    correct: 0,
    explanation: "«El plátano» — банан."
  },
  {
    id: "a0_72",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <rect x="35" y="34" width="60" height="34" rx="6" fill="#facc15"/>
            <circle cx="52" cy="46" r="5" fill="#eab308"/>
            <circle cx="74" cy="54" r="6" fill="#eab308"/>
            <circle cx="58" cy="58" r="4" fill="#eab308"/>
          </svg>`,
    prompt: "Что изображено на картинке?",
    options: ["El queso", "La casa", "El libro", "El agua"],
    correct: 0,
    explanation: "Кусочек сыра с дырочками — «el queso»."
  },
  {
    id: "a0_73",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Предметы",
    prompt: "Как по-испански называется «Стол»?",
    options: ["La mesa", "La silla", "La puerta", "La ventana"],
    correct: 0,
    explanation: "«La mesa» — стол, «la silla» — стул."
  },
  {
    id: "a0_74",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Предметы",
    prompt: "Что означает слово «La silla»?",
    options: ["Стул", "Кровать", "Окно", "Дверь"],
    correct: 0,
    explanation: "«La silla» — стул."
  },
  {
    id: "a0_75",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Местоимения",
    prompt: "Как по-испански будет «Я»?",
    options: ["Yo", "Tú", "Él", "Nosotros"],
    correct: 0,
    explanation: "«Yo» — я, «tú» — ты."
  },

  /* ========================================================================
     TIER 1: A1 — ДОПОЛНИТЕЛЬНЫЕ 25 ВОПРОСОВ (a1_29 .. a1_53)
     ======================================================================== */
  {
    id: "a1_29",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Querér",
    prompt: "Выбери правильную форму глагола «querer» (хотеть):",
    subprompt: "Ellos _____ ir al parque.",
    options: ["quieren", "quiero", "quieres", "queremos"],
    correct: 0,
    explanation: "Для «ellos / ellas / ustedes» глагол «querer» имеет форму «quieren»."
  },
  {
    id: "a1_30",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Вопросы",
    prompt: "Как перевести вопрос «¿Cuándo es el concierto?»?",
    options: ["Когда концерт?", "Где концерт?", "Сколько стоит билет?", "Кто поёт?"],
    correct: 0,
    explanation: "«¿Cuándo...?» — когда...?"
  },
  {
    id: "a1_31",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Вопросы",
    prompt: "Что означает вопрос «¿Por qué estudias español?»?",
    options: ["Почему ты учишь испанский?", "Когда ты приехал?", "Как дела в школе?", "Где твой словарь?"],
    correct: 0,
    explanation: "«¿Por qué...?» — почему / зачем...?"
  },
  {
    id: "a1_32",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Артикли",
    prompt: "Подбери неопределённый артикль мужского рода:",
    subprompt: "En la mochila tengo _____ cuaderno.",
    options: ["un", "una", "unos", "unas"],
    correct: 0,
    explanation: "«Cuaderno» (тетрадь) — мужской род ед. числа, нужен артикль «un»."
  },
  {
    id: "a1_33",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Артикли",
    prompt: "Подбери неопределённый артикль женского рода:",
    subprompt: "Quiero comprar _____ botella de agua.",
    options: ["una", "un", "unos", "el"],
    correct: 0,
    explanation: "«Botella» (бутылка) — женский род ед. числа, поэтому «una botella»."
  },
  {
    id: "a1_34",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Повседневность",
    prompt: "Как сказать «Я открываю дверь»?",
    options: ["Abro la puerta", "Cierro la ventana", "Limpio la mesa", "Busco la llave"],
    correct: 0,
    explanation: "«Abrir» — открывать («abro»), «la puerta» — дверь."
  },
  {
    id: "a1_35",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Повседневность",
    prompt: "Что означает фраза «Cierro la ventana»?",
    options: ["Я закрываю окно", "Я мою посуду", "Я читаю газету", "Я жду автобус"],
    correct: 0,
    explanation: "«Cerrar» — закрывать, «la ventana» — окно."
  },
  {
    id: "a1_36",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Poder",
    prompt: "Выбери правильную форму глагола «poder» (мочь):",
    subprompt: "¿_____ ayudarme, por favor?",
    options: ["Puedes", "Puedo", "Puede", "Podemos"],
    correct: 0,
    explanation: "При обращении на «ты» к собеседнику используется «¿Puedes ayudarme?»."
  },
  {
    id: "a1_37",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Общение",
    prompt: "Что означает фраза «Habla más despacio, por favor»?",
    options: [
      "Говори помедленнее, пожалуйста",
      "Повтори это громче, пожалуйста",
      "Напиши адрес на бумаге",
      "Я уже заплатил за всё"
    ],
    correct: 0,
    explanation: "«Más despacio» означает «медленнее»."
  },
  {
    id: "a1_38",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Согласование",
    prompt: "Выбери правильную форму прилагательного:",
    subprompt: "Las chicas son muy _____.",
    options: ["simpáticas", "simpático", "simpáticos", "simpática"],
    correct: 0,
    explanation: "«Las chicas» — женский род множественное число, окончание «-as»: simpáticas."
  },
  {
    id: "a1_39",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Еда",
    prompt: "Как сказать «Я пью воду»?",
    options: ["Bebo agua", "Como pan", "Leo un libro", "Escucho música"],
    correct: 0,
    explanation: "«Beber» — пить («bebo»), «agua» — вода."
  },
  {
    id: "a1_40",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Досуг",
    prompt: "Что означает фраза «Escucho música»?",
    options: ["Я слушаю музыку", "Я смотрю фильм", "Я пишу письмо", "Я гуляю в парке"],
    correct: 0,
    explanation: "«Escuchar» — слушать, «la música» — музыка."
  },
  {
    id: "a1_41",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Hay",
    prompt: "Выбери правильную форму для «в комнате есть стол»:",
    subprompt: "En la habitación _____ una mesa.",
    options: ["hay", "es", "somos", "estás"],
    correct: 0,
    explanation: "Безличная форма «hay» обозначает наличие чего-либо («есть / имеется»)."
  },
  {
    id: "a1_42",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Город",
    prompt: "Как спросить «Где находится метро?»?",
    options: ["¿Dónde está el metro?", "¿Qué hora tiene el metro?", "¿Quién toma el metro?", "¿Por qué hay metro?"],
    correct: 0,
    explanation: "«¿Dónde está el metro?» — где метро?"
  },
  {
    id: "a1_43",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Предлоги",
    prompt: "Выбери правильный предлог места:",
    subprompt: "El gato está _____ de la mesa.",
    options: ["debajo", "antes", "después", "sin"],
    correct: 0,
    explanation: "«Debajo de» означает «под чем-то»."
  },
  {
    id: "a1_44",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Семья",
    prompt: "Что означает фраза «Tengo dos hermanos»?",
    options: ["У меня два брата", "У меня две сестры", "Я живу один", "Мои родители дома"],
    correct: 0,
    explanation: "«Dos hermanos» — два брата (или брат и сестра в общем роде)."
  },
  {
    id: "a1_45",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Gustar",
    prompt: "Вставь правильное местоимение для «мне»:",
    subprompt: "_____ gusta mucho el chocolate.",
    options: ["Me", "Te", "Le", "Nos"],
    correct: 0,
    explanation: "«Me gusta» — мне нравится."
  },
  {
    id: "a1_46",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Кафе",
    prompt: "Как сказать «Без сахара, пожалуйста»?",
    options: ["Sin azúcar, por favor", "Con mucho hielo", "Para llevar aquí", "La cuenta, por favor"],
    correct: 0,
    explanation: "«Sin» — без, «azúcar» — сахар."
  },
  {
    id: "a1_47",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Saber",
    prompt: "Выбери правильную форму глагола «saber» (знать):",
    subprompt: "Yo no _____ la respuesta.",
    options: ["sé", "sabes", "sabe", "sabemos"],
    correct: 0,
    explanation: "Форма «saber» для «yo» — «sé» (с ударением)."
  },
  {
    id: "a1_48",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Время",
    prompt: "Что означает выражение «Por la mañana»?",
    options: ["Утром", "Вечером", "Вчера", "Каждую неделю"],
    correct: 0,
    explanation: "«Por la mañana» — утром, «por la tarde» — днём/вечером."
  },
  {
    id: "a1_49",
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
    prompt: "Который час показывают часы?",
    options: ["Son las doce y cuarto", "Son las tres en punto", "Es la una menos cuarto", "Son las seis y media"],
    correct: 0,
    explanation: "Часовая на 12, минутная на 3 (15 минут = cuarto) — «Son las doce y cuarto»."
  },
  {
    id: "a1_50",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Место",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <rect x="15" y="58" width="100" height="18" rx="4" fill="#fbbf24"/>
            <path d="M25 58 Q45 28 65 58 Q85 32 105 58" fill="#10b981"/>
          </svg>`,
    prompt: "Что изображено на картинке?",
    options: ["La playa y el mar", "La estación de tren", "La biblioteca", "El supermercado"],
    correct: 0,
    explanation: "Песок и волны — «la playa y el mar» (пляж и море)."
  },
  {
    id: "a1_51",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Покупки",
    prompt: "Как сказать «Я плачу картой»?",
    options: ["Pago con tarjeta", "Compro un billete", "Busco un taxi", "Abro la tienda"],
    correct: 0,
    explanation: "«Pagar» — платить, «tarjeta» — банковская карта."
  },
  {
    id: "a1_52",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Estar",
    prompt: "Выбери правильную форму «estar» для «мы»:",
    subprompt: "Nosotros _____ en casa ahora.",
    options: ["estamos", "estoy", "están", "somos"],
    correct: 0,
    explanation: "Для «nosotros» форма глагола «estar» — «estamos»."
  },
  {
    id: "a1_53",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Общение",
    prompt: "Что означает фраза «Hasta mañana»?",
    options: ["До завтра", "До скорого", "Доброе утро", "Приятного аппетита"],
    correct: 0,
    explanation: "«Hasta mañana» — «До завтра»."
  },
  /* ========================================================================
     TIER 0: A0 — ДОПОЛНИТЕЛЬНЫЕ 10 ВОПРОСОВ (a0_76 .. a0_85)
     ======================================================================== */
  {
    id: "a0_76",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Одежда",
    prompt: "Как по-испански называется «Рубашка»?",
    options: ["La camisa", "El zapato", "El sombrero", "La falda"],
    correct: 0,
    explanation: "«La camisa» — рубашка."
  },
  {
    id: "a0_77",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Одежда",
    prompt: "Что означает слово «Los zapatos»?",
    options: ["Туфли / ботинки", "Брюки", "Куртка", "Носки"],
    correct: 0,
    explanation: "«Los zapatos» — обувь (туфли или ботинки)."
  },
  {
    id: "a0_78",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Времена года",
    prompt: "Как по-испански будет «Лето»?",
    options: ["El verano", "El invierno", "El otoño", "La primavera"],
    correct: 0,
    explanation: "«El verano» — лето, «el invierno» — зима."
  },
  {
    id: "a0_79",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Времена года",
    prompt: "Что означает слово «El invierno»?",
    options: ["Зима", "Весна", "Осень", "Лето"],
    correct: 0,
    explanation: "«El invierno» — зима."
  },
  {
    id: "a0_80",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Транспорт",
    prompt: "Как по-испански сказать «Машина / автомобиль»?",
    options: ["El coche", "El tren", "El avión", "La bicicleta"],
    correct: 0,
    explanation: "«El coche» (в Испании) или «el carro» (в Латинской Америке) — машина."
  },
  {
    id: "a0_81",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Транспорт",
    prompt: "Что означает слово «El avión»?",
    options: ["Самолёт", "Поезд", "Автобус", "Корабль"],
    correct: 0,
    explanation: "«El avión» — самолёт."
  },
  {
    id: "a0_82",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Семья",
    prompt: "Как по-испански будет «Дедушка»?",
    options: ["El abuelo", "El tío", "El primo", "El padre"],
    correct: 0,
    explanation: "«El abuelo» — дедушка, «la abuela» — бабушка."
  },
  {
    id: "a0_83",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Местоимения",
    prompt: "Как переводится местоимение «Nosotros»?",
    options: ["Мы", "Они", "Вы", "Он"],
    correct: 0,
    explanation: "«Nosotros» — мы."
  },
  {
    id: "a0_84",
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
    options: ["El coche", "El avión", "La casa", "El libro"],
    correct: 0,
    explanation: "На рисунке автомобиль — «el coche»."
  },
  {
    id: "a0_85",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <ellipse cx="62" cy="46" rx="26" ry="15" fill="#fb7185"/>
            <polygon points="86,46 104,34 104,58" fill="#fb7185"/>
            <circle cx="48" cy="43" r="3" fill="#0f172a"/>
          </svg>`,
    prompt: "Кто изображён на картинке?",
    options: ["El pez", "El gato", "El perro", "El caballo"],
    correct: 0,
    explanation: "«El pez» — рыба (живая рыба в воде)."
  },

  /* ========================================================================
     TIER 1: A1 — ДОПОЛНИТЕЛЬНЫЕ 10 ВОПРОСОВ (a1_54 .. a1_63)
     ======================================================================== */
  {
    id: "a1_54",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Возвратные глаголы",
    prompt: "Выбери правильную форму глагола «llamarse» (зваться):",
    subprompt: "Mi hermana _____ Ana.",
    options: ["se llama", "me llamo", "te llamas", "nos llamamos"],
    correct: 0,
    explanation: "Для 3-го лица ед. числа («ella / mi hermana») используется «se llama»."
  },
  {
    id: "a1_55",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Указательные",
    prompt: "Выбери правильное указательное местоимение («эта»):",
    subprompt: "_____ camisa es muy bonita.",
    options: ["Esta", "Este", "Estos", "Ese"],
    correct: 0,
    explanation: "«Camisa» — женский род ед. числа, поэтому «Esta camisa»."
  },
  {
    id: "a1_56",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Распорядок дня",
    prompt: "Как сказать «Я встаю в семь утра»?",
    options: [
      "Me levanto a las siete",
      "Me acuesto a las diez",
      "Trabajo hasta las cinco",
      "Ceno con mi familia"
    ],
    correct: 0,
    explanation: "«Levantarse» — вставать с постели («me levanto»)."
  },
  {
    id: "a1_57",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Профессии",
    prompt: "Что означает фраза «Mi madre es médica»?",
    options: ["Моя мама — врач", "Моя мама — учительница", "Моя мама — повар", "Моя мама — переводчик"],
    correct: 0,
    explanation: "«Médico / médica» — врач, доктор."
  },
  {
    id: "a1_58",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Притяжательные",
    prompt: "Вставь правильное притяжательное местоимение («наши»):",
    subprompt: "_____ amigos viven en Barcelona.",
    options: ["Nuestros", "Nuestro", "Nuestra", "Mis"],
    correct: 0,
    explanation: "«Amigos» — мужской род множественное число, нужна форма «Nuestros»."
  },
  {
    id: "a1_59",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Направления",
    prompt: "Как перевести указание «Gira a la derecha»?",
    options: ["Поверни направо", "Иди прямо", "Поверни налево", "Остановись здесь"],
    correct: 0,
    explanation: "«A la derecha» — направо, «a la izquierda» — налево."
  },
  {
    id: "a1_60",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Ir a + инфинитив",
    prompt: "Выбери правильную конструкцию ближайшего будущего:",
    subprompt: "Esta tarde nosotros _____ estudiar español.",
    options: ["vamos a", "vamos", "van a", "voy a"],
    correct: 0,
    explanation: "Конструкция «ir a + инфинитив» для «nosotros» — «vamos a estudiar»."
  },
  {
    id: "a1_61",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Частота",
    prompt: "Что означает наречие «A veces»?",
    options: ["Иногда", "Всегда", "Никогда", "Часто"],
    correct: 0,
    explanation: "«A veces» переводится как «иногда»."
  },
  {
    id: "a1_62",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Muy vs Mucho",
    prompt: "Вставь правильное слово («очень»):",
    subprompt: "Este libro es _____ interesante.",
    options: ["muy", "mucho", "mucha", "muchos"],
    correct: 0,
    explanation: "Перед прилагательными («interesante») всегда ставится неизменяемое «muy»."
  },
  {
    id: "a1_63",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Направление",
    svg: `<svg width="110" height="90" viewBox="0 0 110 90">
            <rect x="15" y="15" width="80" height="60" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
            <path d="M72 45 H38 M50 33 L36 45 L50 57" fill="none" stroke="#fbbf24" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>`,
    prompt: "Куда указывает стрелка на знаке?",
    options: ["A la izquierda", "A la derecha", "Todo recto", "Hacia arriba"],
    correct: 0,
    explanation: "Стрелка указывает влево — «a la izquierda»."
  },
  /* ========================================================================
     TIER 0: A0 — ДОПОЛНИТЕЛЬНЫЕ 25 ВОПРОСОВ (a0_86 .. a0_110)
     ======================================================================== */
  {
    id: "a0_86",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цифры",
    prompt: "Какое число означает слово «Seis»?",
    options: ["6", "5", "7", "9"],
    correct: 0,
    explanation: "«Seis» — шесть (6)."
  },
  {
    id: "a0_87",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цифры",
    prompt: "Как по-испански будет цифра «7»?",
    options: ["Siete", "Seis", "Ocho", "Nueve"],
    correct: 0,
    explanation: "«Siete» — семь (7)."
  },
  {
    id: "a0_88",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цифры",
    prompt: "Какое слово означает цифру «4»?",
    options: ["Cuatro", "Cinco", "Tres", "Ocho"],
    correct: 0,
    explanation: "«Cuatro» — четыре (4)."
  },
  {
    id: "a0_89",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цвета",
    prompt: "Как по-испански сказать «Зелёный»?",
    options: ["Verde", "Rojo", "Azul", "Gris"],
    correct: 0,
    explanation: "«Verde» — зелёный."
  },
  {
    id: "a0_90",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цвета",
    prompt: "Что означает слово «Gris»?",
    options: ["Серый", "Коричневый", "Розовый", "Оранжевый"],
    correct: 0,
    explanation: "«Gris» — серый цвет."
  },
  {
    id: "a0_91",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Дни недели",
    prompt: "Какой день недели по-испански называется «Martes»?",
    options: ["Вторник", "Среда", "Четверг", "Понедельник"],
    correct: 0,
    explanation: "«Martes» — вторник."
  },
  {
    id: "a0_92",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Дни недели",
    prompt: "Какое слово означает «Четверг»?",
    options: ["Jueves", "Martes", "Viernes", "Lunes"],
    correct: 0,
    explanation: "«Jueves» — четверг."
  },
  {
    id: "a0_93",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Дни недели",
    prompt: "Как по-испански будет «Суббота»?",
    options: ["Sábado", "Domingo", "Viernes", "Lunes"],
    correct: 0,
    explanation: "«Sábado» — суббота."
  },
  {
    id: "a0_94",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Дни недели",
    prompt: "Что означает слово «Miércoles»?",
    options: ["Среда", "Понедельник", "Пятница", "Вторник"],
    correct: 0,
    explanation: "«Miércoles» — среда."
  },
  {
    id: "a0_95",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Семья",
    prompt: "Как по-испански сказать «Бабушка»?",
    options: ["La abuela", "La madre", "La tía", "La hija"],
    correct: 0,
    explanation: "«La abuela» — бабушка, «el abuelo» — дедушка."
  },
  {
    id: "a0_96",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Семья",
    prompt: "Что означает слово «El tío»?",
    options: ["Дядя", "Брат", "Отец", "Дедушка"],
    correct: 0,
    explanation: "«El tío» — дядя, «la tía» — тётя."
  },
  {
    id: "a0_97",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Как по-испански называется «Курица / курятина»?",
    options: ["El pollo", "El pescado", "La carne", "El arroz"],
    correct: 0,
    explanation: "«El pollo» — курица (как блюдо — курятина)."
  },
  {
    id: "a0_98",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Что означает слово «El arroz»?",
    options: ["Рис", "Сыр", "Мясо", "Суп"],
    correct: 0,
    explanation: "«El arroz» — рис."
  },
  {
    id: "a0_99",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Напитки",
    prompt: "Как по-испански будет «Вино»?",
    options: ["El vino", "La cerveza", "El zumo", "El agua"],
    correct: 0,
    explanation: "«El vino» — вино, «la cerveza» — пиво."
  },
  {
    id: "a0_100",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Что означает слово «La vaca»?",
    options: ["Корова", "Лошадь", "Свинья", "Овца"],
    correct: 0,
    explanation: "«La vaca» — корова."
  },
  {
    id: "a0_101",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Тело",
    prompt: "Как по-испански сказать «Глаз»?",
    options: ["El ojo", "La boca", "La nariz", "La oreja"],
    correct: 0,
    explanation: "«El ojo» — глаз."
  },
  {
    id: "a0_102",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Тело",
    prompt: "Что означает слово «El pie»?",
    options: ["Нога / ступня", "Рука", "Голова", "Палец"],
    correct: 0,
    explanation: "«El pie» — ступня / нога."
  },
  {
    id: "a0_103",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Места",
    prompt: "Как по-испански называется «Банк»?",
    options: ["El banco", "La tienda", "El mercado", "La farmacia"],
    correct: 0,
    explanation: "«El banco» — банк (а также «скамейка»)."
  },
  {
    id: "a0_104",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Предметы",
    prompt: "Что означает слово «La ventana»?",
    options: ["Окно", "Дверь", "Стена", "Пол"],
    correct: 0,
    explanation: "«La ventana» — окно, «la puerta» — дверь."
  },
  {
    id: "a0_105",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Прилагательные",
    prompt: "Как по-испански сказать «Плохой»?",
    options: ["Malo", "Bueno", "Grande", "Nuevo"],
    correct: 0,
    explanation: "«Malo» — плохой, «bueno» — хороший."
  },
  {
    id: "a0_106",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Местоимения",
    prompt: "Как переводится местоимение «Él»?",
    options: ["Он", "Она", "Ты", "Мы"],
    correct: 0,
    explanation: "«Él» — он, «ella» — она."
  },
  {
    id: "a0_107",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Часы",
    svg: `<svg width="110" height="100" viewBox="0 0 110 100">
            <circle cx="55" cy="50" r="40" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
            <text x="55" y="21" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">12</text>
            <text x="85" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">3</text>
            <text x="55" y="85" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">6</text>
            <text x="25" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">9</text>
            <line x1="55" y1="50" x2="55" y2="23" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/>
            <line x1="55" y1="50" x2="55" y2="75" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
            <circle cx="55" cy="50" r="3.5" fill="#38bdf8"/>
          </svg>`,
    prompt: "Который час показывают часы?",
    options: ["Son las seis en punto", "Son las doce y media", "Es la una menos cuarto", "Son las tres y cuarto"],
    correct: 0,
    explanation: "Обе стрелки показывают на 12 и 6 — ровно 6:00, «Son las seis en punto»."
  },
  {
    id: "a0_108",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <polygon points="65,16 78,50 65,46 52,50" fill="#38bdf8"/>
            <rect x="55" y="48" width="20" height="16" rx="6" fill="#f1f5f9"/>
            <polygon points="49,54 34,60 34,56 49,50" fill="#0ea5e9"/>
            <polygon points="81,54 96,60 96,56 81,50" fill="#0ea5e9"/>
            <line x1="52" y1="70" x2="48" y2="80" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
            <line x1="78" y1="70" x2="82" y2="80" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
          </svg>`,
    prompt: "Какой транспорт изображён на картинке?",
    options: ["El avión", "El barco", "El tren", "El coche"],
    correct: 0,
    explanation: "«El avión» — самолёт."
  },
  {
    id: "a0_109",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <rect x="38" y="14" width="54" height="64" rx="4" fill="#92400e"/>
            <rect x="43" y="19" width="44" height="54" fill="#78350f"/>
            <circle cx="80" cy="48" r="3" fill="#fbbf24"/>
            <line x1="50" y1="27" x2="58" y2="27" stroke="#fbbf24" stroke-width="1.5"/>
            <line x1="50" y1="35" x2="58" y2="35" stroke="#fbbf24" stroke-width="1.5"/>
          </svg>`,
    prompt: "Что изображено на картинке?",
    options: ["La puerta", "La ventana", "La mesa", "La silla"],
    correct: 0,
    explanation: "«La puerta» — дверь."
  },
  {
    id: "a0_110",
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
    options: ["El árbol", "La flor", "La casa", "La luna"],
    correct: 0,
    explanation: "«El árbol» — дерево."
  },

  /* ========================================================================
     TIER 1: A1 — ДОПОЛНИТЕЛЬНЫЕ 25 ВОПРОСОВ (a1_64 .. a1_88)
     ======================================================================== */
  {
    id: "a1_64",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Tener",
    prompt: "Выбери правильную форму глагола «tener»:",
    subprompt: "Nosotros _____ una casa grande.",
    options: ["tenemos", "tengo", "tienes", "tienen"],
    correct: 0,
    explanation: "Для «nosotros» глагол «tener» имеет форму «tenemos»."
  },
  {
    id: "a1_65",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Venir",
    prompt: "Выбери правильную форму глагола «venir» (приходить):",
    subprompt: "Yo _____ de México.",
    options: ["vengo", "vienes", "viene", "venimos"],
    correct: 0,
    explanation: "Для «yo» глагол «venir» имеет форму «vengo»."
  },
  {
    id: "a1_66",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Hacer",
    prompt: "Выбери правильную форму глагола «hacer» (делать):",
    subprompt: "¿Qué _____ tú los fines de semana?",
    options: ["haces", "hago", "hace", "hacemos"],
    correct: 0,
    explanation: "Для «tú» глагол «hacer» имеет форму «haces»."
  },
  {
    id: "a1_67",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Gustar (мн. ч.)",
    prompt: "Выбери правильную форму:",
    subprompt: "Me _____ los libros de aventuras.",
    options: ["gustan", "gusta", "gusto", "gustamos"],
    correct: 0,
    explanation: "«Los libros» — множественное число, поэтому «gustan»."
  },
  {
    id: "a1_68",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Presente continuo",
    prompt: "Выбери правильную форму продолженного времени:",
    subprompt: "Ahora mismo yo _____ leyendo un libro.",
    options: ["estoy", "soy", "tengo", "voy"],
    correct: 0,
    explanation: "Конструкция «estar + герундий»: «estoy leyendo» — я читаю прямо сейчас."
  },
  {
    id: "a1_69",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1",
    prompt: "Как сказать «Я живу в Москве»?",
    options: ["Vivo en Moscú", "Trabajo en Moscú", "Voy a Moscú", "Como en Moscú"],
    correct: 0,
    explanation: "«Vivir» — жить, «en» — в: «Vivo en Moscú»."
  },
  {
    id: "a1_70",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1",
    prompt: "Как сказать «У меня есть кошка»?",
    options: ["Tengo un gato", "Soy un gato", "Quiero un gato", "Veo un gato"],
    correct: 0,
    explanation: "«Tener» — иметь: «Tengo un gato» (у меня есть кот)."
  },
  {
    id: "a1_71",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Места",
    prompt: "Как спросить «Где туалет?»?",
    options: ["¿Dónde está el baño?", "¿Cuánto cuesta el baño?", "¿Qué hora es en el baño?", "¿Quién usa el baño?"],
    correct: 0,
    explanation: "«¿Dónde está...?» — где находится...?, «el baño» — туалет."
  },
  {
    id: "a1_72",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Состояние",
    prompt: "Как сказать «Мне холодно»?",
    options: ["Tengo frío", "Soy frío", "Hace frío", "Estoy frío"],
    correct: 0,
    explanation: "«Tener frío» — чувствовать холод: «Tengo frío»."
  },
  {
    id: "a1_73",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Вопросы",
    prompt: "Как спросить «Сколько тебе лет?»?",
    options: ["¿Cuántos años tienes?", "¿Cuánto dinero tienes?", "¿Cuántas horas son?", "¿Cuántos hermanos eres?"],
    correct: 0,
    explanation: "Возраст спрашивают через «tener»: «¿Cuántos años tienes?»."
  },
  {
    id: "a1_74",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Приветствия",
    prompt: "Что означает фраза «¿Cómo estás?»?",
    options: ["Как дела?", "Где ты?", "Кто ты?", "Сколько тебе лет?"],
    correct: 0,
    explanation: "«¿Cómo estás?» — как дела / как ты?"
  },
  {
    id: "a1_75",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1",
    prompt: "Как сказать «Мы идём в ресторан»?",
    options: ["Vamos al restaurante", "Venimos del restaurante", "Estamos en el restaurante", "Salimos del restaurante"],
    correct: 0,
    explanation: "«Ir a + al» (a + el) = «Vamos al restaurante»."
  },
  {
    id: "a1_76",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Вопросы",
    prompt: "Что означает вопрос «¿Qué estás haciendo?»?",
    options: ["Что ты делаешь?", "Где ты живёшь?", "Куда ты идёшь?", "Что ты хочешь?"],
    correct: 0,
    explanation: "«¿Qué estás haciendo?» — что ты (сейчас) делаешь?"
  },
  {
    id: "a1_77",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Ser vs Estar",
    prompt: "Выбери правильный глагол (постоянное качество):",
    subprompt: "María _____ alta y muy simpática.",
    options: ["es", "está", "hay", "son"],
    correct: 0,
    explanation: "Постоянные качества описываются через «ser»: «María es alta»."
  },
  {
    id: "a1_78",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Указательные",
    prompt: "Выбери указательное местоимение («эти»):",
    subprompt: "_____ zapatos son nuevos.",
    options: ["Estos", "Este", "Esta", "Estas"],
    correct: 0,
    explanation: "«Zapatos» — мужской род множественное число, поэтому «Estos»."
  },
  {
    id: "a1_79",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Personal a",
    prompt: "Выбери правильный вариант с предлогом:",
    subprompt: "Veo _____ mi amigo en el parque.",
    options: ["a", "en", "con", "de"],
    correct: 0,
    explanation: "Перед прямым дополнением-лицом ставится «a»: «Veo a mi amigo»."
  },
  {
    id: "a1_80",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Эмоции",
    prompt: "Как сказать «Я тебя люблю»?",
    options: ["Te quiero", "Te veo", "Te espero", "Te llamo"],
    correct: 0,
    explanation: "«Te quiero» — я тебя люблю (или «te amo» в более сильном смысле)."
  },
  {
    id: "a1_81",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Ir a",
    prompt: "Выбери правильную конструкцию ближайшего будущего:",
    subprompt: "Mañana yo _____ a trabajar temprano.",
    options: ["voy", "vas", "va", "vamos"],
    correct: 0,
    explanation: "Для «yo» глагол «ir» имеет форму «voy»: «voy a trabajar»."
  },
  {
    id: "a1_82",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Время",
    prompt: "Как спросить «Который час?»?",
    options: ["¿Qué hora es?", "¿Cuánto tiempo hay?", "¿Cuántos días son?", "¿A qué hora vienes?"],
    correct: 0,
    explanation: "«¿Qué hora es?» — стандартный вопрос о времени."
  },
  {
    id: "a1_83",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Кафе",
    prompt: "Как сказать «Я предпочитаю кофе»?",
    options: ["Prefiero café", "Bebo agua", "Quiero la cuenta", "Tomo té"],
    correct: 0,
    explanation: "«Preferir» — предпочитать («prefiero» — я предпочитаю)."
  },
  {
    id: "a1_84",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Muy vs Mucho",
    prompt: "Вставь правильное слово:",
    subprompt: "Tengo _____ trabajo esta semana.",
    options: ["mucho", "muy", "mucha", "muchos"],
    correct: 0,
    explanation: "Перед существительным мужского рода ед. числа «trabajo» ставится «mucho»."
  },
  {
    id: "a1_85",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Покупки",
    prompt: "Что означает вопрос «¿Cuánto cuesta esta camisa?»?",
    options: ["Сколько стоит эта рубашка?", "Какая рубашка тебе нравится?", "Где купить рубашку?", "Какого цвета рубашка?"],
    correct: 0,
    explanation: "«¿Cuánto cuesta...?» — сколько стоит...?"
  },
  {
    id: "a1_86",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Часы",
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
    options: ["Son las nueve en punto", "Son las seis y cuarto", "Es la una y media", "Son las doce menos cuarto"],
    correct: 0,
    explanation: "Часовая стрелка на 9, минутная на 12 — ровно 9:00, «Son las nueve en punto»."
  },
  {
    id: "a1_87",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Распорядок",
    prompt: "Что означает фраза «Me acuesto a las once»?",
    options: ["Я ложусь спать в одиннадцать", "Я встаю в одиннадцать", "Я обедаю в одиннадцать", "Я работаю до одиннадцати"],
    correct: 0,
    explanation: "«Acostarse» — ложиться спать («me acuesto»)."
  },
  {
    id: "a1_88",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Знак",
    svg: `<svg width="120" height="96" viewBox="0 0 120 96">
            <rect x="15" y="28" width="90" height="42" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
            <text x="60" y="56" fill="#fbbf24" font-size="16" font-weight="bold" text-anchor="middle">SALIDA</text>
          </svg>`,
    prompt: "Что означает слово «SALIDA» на табличке?",
    options: ["Выход", "Вход", "Касса", "Туалет"],
    correct: 0,
    explanation: "«Salida» — выход, «entrada» — вход."
  },
  /* ========================================================================
     TIER 0: A0 — ДОПОЛНИТЕЛЬНЫЕ 20 ВОПРОСОВ (a0_111 .. a0_130)
     ======================================================================== */
  {
    id: "a0_111",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Семья",
    prompt: "Как по-испански будет «Тётя»?",
    options: ["La tía", "La prima", "La abuela", "La hermana"],
    correct: 0,
    explanation: "«La tía» — тётя, «el tío» — дядя."
  },
  {
    id: "a0_112",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Семья",
    prompt: "Что означает слово «El niño»?",
    options: ["Мальчик / ребёнок", "Старик", "Учитель", "Сосед"],
    correct: 0,
    explanation: "«El niño» — мальчик / ребёнок, «la niña» — девочка."
  },
  {
    id: "a0_113",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Как по-испански называется «Яйцо»?",
    options: ["El huevo", "El pan", "El queso", "El arroz"],
    correct: 0,
    explanation: "«El huevo» — яйцо."
  },
  {
    id: "a0_114",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Что означает слово «La carne»?",
    options: ["Мясо", "Рыба", "Овощи", "Фрукты"],
    correct: 0,
    explanation: "«La carne» — мясо."
  },
  {
    id: "a0_115",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Как по-испански будет «Суп»?",
    options: ["La sopa", "La ensalada", "La fruta", "La sal"],
    correct: 0,
    explanation: "«La sopa» — суп, «la ensalada» — салат."
  },
  {
    id: "a0_116",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Что означает слово «La fresa»?",
    options: ["Клубника", "Вишня", "Арбуз", "Дыня"],
    correct: 0,
    explanation: "«La fresa» — клубника."
  },
  {
    id: "a0_117",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Как по-испански сказать «Мышь»?",
    options: ["El ratón", "El oso", "El lobo", "El pato"],
    correct: 0,
    explanation: "«El ratón» — мышь (а также компьютерная мышка)."
  },
  {
    id: "a0_118",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Что означает слово «El oso»?",
    options: ["Медведь", "Волк", "Лиса", "Заяц"],
    correct: 0,
    explanation: "«El oso» — медведь."
  },
  {
    id: "a0_119",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цвета",
    prompt: "Как по-испански будет «Розовый»?",
    options: ["Rosa", "Morado", "Marrón", "Dorado"],
    correct: 0,
    explanation: "«Rosa» — розовый цвет."
  },
  {
    id: "a0_120",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цвета",
    prompt: "Что означает слово «Marrón»?",
    options: ["Коричневый", "Фиолетовый", "Серый", "Голубой"],
    correct: 0,
    explanation: "«Marrón» — коричневый цвет."
  },
  {
    id: "a0_121",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Тело",
    prompt: "Как по-испански сказать «Рот»?",
    options: ["La boca", "La nariz", "El pelo", "El dedo"],
    correct: 0,
    explanation: "«La boca» — рот."
  },
  {
    id: "a0_122",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Тело",
    prompt: "Что означает слово «El pelo»?",
    options: ["Волосы", "Ухо", "Зуб", "Спина"],
    correct: 0,
    explanation: "«El pelo» — волосы."
  },
  {
    id: "a0_123",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Одежда",
    prompt: "Как по-испански называется «Шляпа / шапка»?",
    options: ["El sombrero", "La chaqueta", "El vestido", "Los pantalones"],
    correct: 0,
    explanation: "«El sombrero» — шляпа / головной убор."
  },
  {
    id: "a0_124",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Одежда",
    prompt: "Что означает слово «El vestido»?",
    options: ["Платье", "Юбка", "Пальто", "Свитер"],
    correct: 0,
    explanation: "«El vestido» — платье."
  },
  {
    id: "a0_125",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Дом",
    prompt: "Как по-испански будет «Кровать»?",
    options: ["La cama", "El sofá", "La cocina", "El jardín"],
    correct: 0,
    explanation: "«La cama» — кровать."
  },
  {
    id: "a0_126",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Дом",
    prompt: "Что означает слово «La cocina»?",
    options: ["Кухня", "Спальня", "Балкон", "Крыша"],
    correct: 0,
    explanation: "«La cocina» — кухня."
  },
  {
    id: "a0_127",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Природа",
    prompt: "Как по-испански сказать «Море»?",
    options: ["El mar", "El río", "El lago", "La nube"],
    correct: 0,
    explanation: "«El mar» — море."
  },
  {
    id: "a0_128",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Природа",
    prompt: "Что означает слово «La estrella»?",
    options: ["Звезда", "Облако", "Ветер", "Дождь"],
    correct: 0,
    explanation: "«La estrella» — звезда."
  },
  {
    id: "a0_129",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Прилагательные",
    prompt: "Как по-испански будет «Новый»?",
    options: ["Nuevo", "Viejo", "Rápido", "Lento"],
    correct: 0,
    explanation: "«Nuevo» — новый, «viejo» — старый."
  },
  {
    id: "a0_130",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Прилагательные",
    prompt: "Что означает слово «Feliz»?",
    options: ["Счастливый", "Грустный", "Злой", "Усталый"],
    correct: 0,
    explanation: "«Feliz» — счастливый (например, «¡Feliz cumpleaños!» — С днём рождения!)."
  },

  /* ========================================================================
     TIER 1: A1 — ДОПОЛНИТЕЛЬНЫЕ 20 ВОПРОСОВ (a1_89 .. a1_108)
     ======================================================================== */
  {
    id: "a1_89",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Salir",
    prompt: "Выбери правильную форму глагола «salir» (выходить):",
    subprompt: "Yo _____ de casa a las ocho.",
    options: ["salgo", "sales", "sale", "salimos"],
    correct: 0,
    explanation: "Глагол «salir» имеет особую форму для «yo»: «salgo»."
  },
  {
    id: "a1_90",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Poner",
    prompt: "Выбери правильную форму глагола «poner» (класть / ставить):",
    subprompt: "Yo _____ los libros encima de la mesa.",
    options: ["pongo", "pones", "pone", "ponemos"],
    correct: 0,
    explanation: "Для «yo» глагол «poner» имеет форму «pongo»."
  },
  {
    id: "a1_91",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Dormir",
    prompt: "Выбери правильную форму глагола «dormir» (спать):",
    subprompt: "El bebé _____ ocho horas cada noche.",
    options: ["duerme", "dormo", "dormes", "duermen"],
    correct: 0,
    explanation: "В глаголе «dormir» корневая «o» меняется на «ue»: «él/ella duerme»."
  },
  {
    id: "a1_92",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Вопросы",
    prompt: "Подбери правильное вопросительное слово («Кто?»):",
    subprompt: "¿_____ es tu profesor de español?",
    options: ["Quién", "Qué", "Dónde", "Cuándo"],
    correct: 0,
    explanation: "«¿Quién?» спрашивает о человеке — «Кто?»."
  },
  {
    id: "a1_93",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Притяжательные",
    prompt: "Вставь правильное притяжательное слово («твои»):",
    subprompt: "¿Dónde están _____ llaves?",
    options: ["tus", "tu", "mi", "su"],
    correct: 0,
    explanation: "«Llaves» (ключи) во множественном числе требует форму «tus»."
  },
  {
    id: "a1_94",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Город",
    prompt: "Где можно купить свежий хлеб в Испании?",
    options: ["En la panadería", "En la farmacia", "En la biblioteca", "En el correo"],
    correct: 0,
    explanation: "«La panadería» — булочная / пекарня, «la farmacia» — аптека."
  },
  {
    id: "a1_95",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Город",
    prompt: "Что означает слово «La farmacia»?",
    options: ["Аптека", "Больница", "Почта", "Вокзал"],
    correct: 0,
    explanation: "«La farmacia» — аптека."
  },
  {
    id: "a1_96",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Еда",
    prompt: "Как сказать «Я голоден / хочу есть»?",
    options: ["Tengo hambre", "Tengo sed", "Tengo sueño", "Tengo prisa"],
    correct: 0,
    explanation: "«Tener hambre» — хотеть есть, «tener sed» — хотеть пить."
  },
  {
    id: "a1_97",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Состояние",
    prompt: "Что означает выражение «Tengo sed»?",
    options: ["Я хочу пить", "Я хочу спать", "Я спешу", "Мне жарко"],
    correct: 0,
    explanation: "«Tener sed» — испытывать жажду (хотеть пить)."
  },
  {
    id: "a1_98",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Транспорт",
    prompt: "Как сказать «Я еду на автобусе»?",
    options: ["Voy en autobús", "Voy a pie", "Voy en barco", "Voy en bici"],
    correct: 0,
    explanation: "«En autobús» — на автобусе, «a pie» — пешком."
  },
  {
    id: "a1_99",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Погода",
    prompt: "Что означает фраза «Está lloviendo»?",
    options: ["Идёт дождь", "Идёт снег", "Светит солнце", "Очень ветрено"],
    correct: 0,
    explanation: "«Llover» — идти (о дожде): «está lloviendo» — сейчас идёт дождь."
  },
  {
    id: "a1_100",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Погода",
    prompt: "Как перевести «Hace mucho viento»?",
    options: ["Очень ветрено", "Очень жарко", "Идёт сильный снег", "На улице туман"],
    correct: 0,
    explanation: "«El viento» — ветер, «hace mucho viento» — дует сильный ветер."
  },
  {
    id: "a1_101",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Который час",
    prompt: "Выбери правильный глагол для обозначения «1:00» (час дня):",
subprompt: "_____ la una de la tarde.",
options: ["Es", "Son", "Está", "Hay"],
correct: 0,
explanation: "Для одного часа («la una») используется единственное число «Es la una», для остальных часов — «Son las...»."
},
{
id: "a1_102",
tier: 1,
type: "translate",
typeLabel: "Перевод A1 • Предлоги",
prompt: "Что означает «Al lado del banco»?",
options: ["Рядом с банком", "Напротив банка", "Внутри банка", "За банком"],
correct: 0,
explanation: "«Al lado de» — рядом с / сбоку от чего-либо."
},
{
id: "a1_103",
tier: 1,
type: "translate",
typeLabel: "Перевод A1 • Предлоги",
prompt: "Как сказать «Напротив парка»?",
options: ["Enfrente del parque", "Debajo del parque", "Encima del parque", "Lejos del parque"],
correct: 0,
explanation: "«Enfrente de» — напротив."
},
{
id: "a1_104",
tier: 1,
type: "grammar",
typeLabel: "Грамматика A1 • Числительные",
prompt: "Как по-испански будет число «50»?",
options: ["Cincuenta", "Quince", "Cinco", "Quinientos"],
correct: 0,
explanation: "«Cincuenta» — 50, а «quince» — 15."
},
{
id: "a1_105",
tier: 1,
type: "grammar",
typeLabel: "Грамматика A1 • Числительные",
prompt: "Какое число означает слово «Cien»?",
options: ["100", "10", "1000", "20"],
correct: 0,
explanation: "«Cien» — сто (100)."
},
{
id: "a1_106",
tier: 1,
type: "translate",
typeLabel: "Перевод A1 • Профессии",
prompt: "Кто такой «El camarero»?",
options: ["Официант", "Водитель", "Строитель", "Полицейский"],
correct: 0,
explanation: "«El camarero / la camarera» — официант / официантка."
},
{
id: "a1_107",
tier: 1,
type: "translate",
typeLabel: "Перевод A1 • Досуг",
prompt: "Что означает фраза «Me gusta cocinar»?",
options: ["Мне нравится готовить", "Мне нравится танцевать", "Мне нравится плавать", "Мне нравится бегать"],
correct: 0,
explanation: "«Cocinar» — готовить еду."
},
{
id: "a1_108",
tier: 1,
type: "translate",
typeLabel: "Перевод A1 • Общение",
prompt: "Как вежливо попросить повторить фразу?",
options: ["¿Puedes repetir, por favor?", "¿Dónde vives ahora?", "¿Cuánto dinero tienes?", "¿Qué comes hoy?"],
correct: 0,
explanation: "«Repetir» — повторять: «¿Puedes repetir, por favor?»."
},
  /* ========================================================================
     TIER 0: A0 — ЕЩЁ 15 ВОПРОСОВ (a0_131 .. a0_145)
     ======================================================================== */
  {
    id: "a0_131",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Семья",
    prompt: "Как по-испански будет «Сын»?",
    options: ["El hijo", "El primo", "El nieto", "El tío"],
    correct: 0,
    explanation: "«El hijo» — сын, «la hija» — дочь."
  },
  {
    id: "a0_132",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Семья",
    prompt: "Что означает слово «La abuela»?",
    options: ["Бабушка", "Тётя", "Мама", "Сестра"],
    correct: 0,
    explanation: "«La abuela» — бабушка, «el abuelo» — дедушка."
  },
  {
    id: "a0_133",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Как по-испански называется «Сыр»?",
    options: ["El queso", "El pan", "El arroz", "La sal"],
    correct: 0,
    explanation: "«El queso» — сыр."
  },
  {
    id: "a0_134",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Что означает слово «El arroz»?",
    options: ["Рис", "Сахар", "Масло", "Мука"],
    correct: 0,
    explanation: "«El arroz» — рис (из него готовят знаменитую паэлью)."
  },
  {
    id: "a0_135",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Напитки",
    prompt: "Как по-испански будет «Чай»?",
    options: ["El té", "El café", "El zumo", "La leche"],
    correct: 0,
    explanation: "«El té» — чай (пишется со знаком ударения, чтобы отличать от местоимения «te»)."
  },
  {
    id: "a0_136",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Как по-испански сказать «Рыба»?",
    options: ["El pez", "El pájaro", "El caballo", "La vaca"],
    correct: 0,
    explanation: "«El pez» — живая рыба (а рыба как блюдо на тарелке — «el pescado»)."
  },
  {
    id: "a0_137",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Что означает слово «La vaca»?",
    options: ["Корова", "Овца", "Свинья", "Курица"],
    correct: 0,
    explanation: "«La vaca» — корова."
  },
  {
    id: "a0_138",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цвета",
    prompt: "Как по-испански будет «Серый»?",
    options: ["Gris", "Negro", "Blanco", "Azul"],
    correct: 0,
    explanation: "«Gris» — серый цвет."
  },
  {
    id: "a0_139",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цвета",
    prompt: "Что означает цвет «Morado»?",
    options: ["Фиолетовый", "Оранжевый", "Жёлтый", "Зелёный"],
    correct: 0,
    explanation: "«Morado» (или «violeta») — фиолетовый цвет."
  },
  {
    id: "a0_140",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Предметы",
    prompt: "Как по-испански называется «Стул»?",
    options: ["La silla", "La mesa", "La puerta", "La ventana"],
    correct: 0,
    explanation: "«La silla» — стул, «la mesa» — стол."
  },
  {
    id: "a0_141",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Дом",
    prompt: "Что означает слово «La ventana»?",
    options: ["Окно", "Дверь", "Стена", "Пол"],
    correct: 0,
    explanation: "«La ventana» — окно, «la puerta» — дверь."
  },
  {
    id: "a0_142",
    tier: 0,
    typeLabel: "База A0 • Природа",
    prompt: "Как по-испански сказать «Дерево»?",
    options: ["El árbol", "La flor", "La montaña", "El bosque"],
    correct: 0,
    explanation: "«El árbol» — дерево, «la flor» — цветок."
  },
  {
    id: "a0_143",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Время суток",
    prompt: "Что означает слово «La noche»?",
    options: ["Ночь", "Утро", "День", "Вечер"],
    correct: 0,
    explanation: "«La noche» — ночь."
  },
  {
    id: "a0_144",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Прилагательные",
    prompt: "Как по-испански будет «Быстрый»?",
    options: ["Rápido", "Lento", "Fácil", "Difícil"],
    correct: 0,
    explanation: "«Rápido» — быстрый, «lento» — медленный."
  },
  {
    id: "a0_145",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Прилагательные",
    prompt: "Что означает слово «Bonito»?",
    options: ["Красивый", "Умный", "Сильный", "Высокий"],
    correct: 0,
    explanation: "«Bonito / bonita» — красивый, милый."
  },

  /* ========================================================================
     TIER 1: A1 — ЕЩЁ 15 ВОПРОСОВ (a1_109 .. a1_123)
     ======================================================================== */
  {
    id: "a1_109",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Poder",
    prompt: "Выбери правильную форму глагола «poder» (мочь):",
    subprompt: "¿_____ ayudarme, por favor?",
    options: ["Puedes", "Podes", "Puedo", "Podemos"],
    correct: 0,
    explanation: "В глаголе «poder» корневая «o» меняется на «ue»: «¿Puedes ayudarme?» — Ты можешь мне помочь?"
  },
  {
    id: "a1_110",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Conocer",
    prompt: "Выбери правильную форму глагола «conocer» (знать / быть знакомым):",
    subprompt: "Yo no _____ Madrid todavía.",
    options: ["conozco", "conoces", "conoce", "conocemos"],
    correct: 0,
    explanation: "Для «yo» глагол «conocer» имеет окончание «-zco»: «yo conozco»."
  },
  {
    id: "a1_111",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Saber",
    prompt: "Выбери правильную форму глагола «saber» (знать информацию / уметь):",
    subprompt: "Yo no _____ dónde está la estación.",
    options: ["sé", "sabo", "sabes", "sabe"],
    correct: 0,
    explanation: "У глагола «saber» особая краткая форма для «yo»: «yo sé» (я знаю)."
  },
  {
    id: "a1_112",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Возвратные",
    prompt: "Вставь правильное возвратное местоимение:",
    subprompt: "Yo _____ levanto a las siete de la mañana.",
    options: ["me", "te", "se", "nos"],
    correct: 0,
    explanation: "С местоимением «yo» используется частица «me»: «yo me levanto» (я встаю)."
  },
  {
    id: "a1_113",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Указательные",
    prompt: "Как сказать «эта книга» (libro — мужской род)?",
    subprompt: "_____ libro es muy interesante.",
    options: ["Este", "Esta", "Estos", "Estas"],
    correct: 0,
    explanation: "Для существительных мужского рода единственного числа используется «este»."
  },
  {
    id: "a1_114",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Магазин",
    prompt: "Что означает слово «Barato»?",
    options: ["Дешёвый", "Дорогой", "Закрытый", "Бесплатный"],
    correct: 0,
    explanation: "«Barato» — дешёвый, «caro» — дорогой."
  },
  {
    id: "a1_115",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Магазин",
    prompt: "Как сказать «Я плачу картой»?",
    options: ["Pago con tarjeta", "Pago en efectivo", "Compro un regalo", "Busco la caja"],
    correct: 0,
    explanation: "«Con tarjeta» — картой, «en efectivo» — наличными."
  },
  {
    id: "a1_116",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Здоровье",
    prompt: "Как сказать «У меня болит голова»?",
    options: ["Me duele la cabeza", "Me duele el estómago", "Tengo fiebre", "Estoy cansado"],
    correct: 0,
    explanation: "«Me duele...» — у меня болит..., «la cabeza» — голова."
  },
  {
    id: "a1_117",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Эмоции",
    prompt: "Что означает фраза «Estoy cansado»?",
    options: ["Я устал", "Я голоден", "Я рад", "Я занят"],
    correct: 0,
    explanation: "«Cansado / cansada» — уставший."
  },
  {
    id: "a1_118",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Город",
    prompt: "Где можно отправить письмо или посылку?",
    options: ["En correos", "En el banco", "En el museo", "En el gimnasio"],
    correct: 0,
    explanation: "«Correos» (или «la oficina de correos») — почта."
  },
  {
    id: "a1_119",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Месяцы",
    prompt: "Какой месяц называется «Enero»?",
    options: ["Январь", "Февраль", "Июнь", "Август"],
    correct: 0,
    explanation: "«Enero» — январь, первый месяц года."
  },
  {
    id: "a1_120",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Месяцы",
    prompt: "Как по-испански будет «Август»?",
    options: ["Agosto", "Abril", "Octubre", "Julio"],
    correct: 0,
    explanation: "«Agosto» — август."
  },
  {
    id: "a1_121",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Направления",
    prompt: "Что означает слово «Derecho» в фразе «Sigue todo derecho»?",
    options: ["Прямо", "Налево", "Направо", "Назад"],
    correct: 0,
    explanation: "«Todo derecho» (или «todo recto») — прямо вперёд, а «a la derecha» — направо."
  },
  {
    id: "a1_122",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Погода",
    prompt: "Как сказать «Сегодня солнечно»?",
    options: ["Hoy hace sol", "Hoy hace frío", "Hoy nieva", "Hoy está nublado"],
    correct: 0,
    explanation: "«Hace sol» — светит солнце / солнечно."
  },
  {
    id: "a1_123",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Хобби",
    prompt: "Что означает фраза «Leer un libro»?",
    options: ["Читать книгу", "Писать письмо", "Смотреть фильм", "Слушать музыку"],
    correct: 0,
    explanation: "«Leer» — читать."
  },
  /* ========================================================================
     АУДИО-ВОПРОСЫ: УРОВЕНЬ A0 (tier: 0)
     ======================================================================== */
  {
    id: "a0_audio_1",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Приветствие",
    prompt: "Послушай фразу и выбери правильный перевод:",
    audioText: "Hola, ¿cómo estás?",
    options: ["Привет, как дела?", "Сколько тебе лет?", "Где ты живёшь?", "Который час?"],
    correct: 0,
    explanation: "«Hola, ¿cómo estás?» — Привет, как дела?"
  },
  {
    id: "a0_audio_2",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Знакомство",
    prompt: "Что говорит диктор?",
    audioText: "Me llamo Carlos y soy de España.",
    options: ["Меня зовут Карлос, и я из Испании.", "Мой брат Карлос живёт в Мадриде.", "Я изучаю испанский язык.", "Карлос — мой лучший друг."],
    correct: 0,
    explanation: "«Me llamo Carlos y soy de España» — Меня зовут Карлос, и я из Испании."
  },
  {
    id: "a0_audio_3",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Цифры",
    prompt: "Какое число назвал диктор?",
    audioText: "Tengo siete gatos en casa.",
    options: ["7", "6", "8", "10"],
    correct: 0,
    explanation: "«Tengo siete gatos en casa» — У меня дома семь кошек («siete» = 7)."
  },
  {
    id: "a0_audio_4",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Еда",
    prompt: "Что просит человек?",
    audioText: "Un café con leche, por favor.",
    options: ["Кофе с молоком, пожалуйста.", "Стакан воды, пожалуйста.", "Чай с лимоном, пожалуйста.", "Счёт, пожалуйста."],
    correct: 0,
    explanation: "«Un café con leche, por favor» — Кофе с молоком, пожалуйста."
  },
  {
    id: "a0_audio_5",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Семья",
    prompt: "О ком идёт речь?",
    audioText: "Mi hermana tiene diez años.",
    options: ["Моей сестре 10 лет.", "Моему брату 10 лет.", "Моей дочери 12 лет.", "Моей маме 40 лет."],
    correct: 0,
    explanation: "«Mi hermana tiene diez años» — Моей сестре десять лет."
  },
  {
    id: "a0_audio_6",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Цвета",
    prompt: "Какого цвета машина?",
    audioText: "El coche es rojo y muy rápido.",
    options: ["Красная", "Синяя", "Чёрная", "Белая"],
    correct: 0,
    explanation: "«El coche es rojo» — Машина красная."
  },
  {
    id: "a0_audio_7",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Вежливость",
    prompt: "Переведи услышанную фразу:",
    audioText: "Muchas gracias, hasta mañana.",
    options: ["Большое спасибо, до завтра.", "Извините, до свидания.", "Пожалуйста, добрый вечер.", "Доброе утро, как дела?"],
    correct: 0,
    explanation: "«Muchas gracias, hasta mañana» — Большое спасибо, до завтра."
  },
  {
    id: "a0_audio_8",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Животные",
    prompt: "Какое животное упоминается?",
    audioText: "El perro grande bebe agua.",
    options: ["Большая собака пьёт воду.", "Маленький кот ест рыбу.", "Чёрная лошадь бежит.", "Белая птица летит."],
    correct: 0,
    explanation: "«El perro grande bebe agua» — Большая собака пьёт воду."
  },
  {
    id: "a0_audio_9",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Дом",
    prompt: "Где находится книга?",
    audioText: "El libro está encima de la mesa.",
    options: ["Книга на столе.", "Книга под стулом.", "Книга в сумке.", "Книга на кровати."],
    correct: 0,
    explanation: "«El libro está encima de la mesa» — Книга лежит на столе."
  },
  {
    id: "a0_audio_10",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Понимание",
    prompt: "Что говорит собеседник?",
    audioText: "Lo siento, no hablo español.",
    options: ["Извините, я не говорю по-испански.", "Повторите, пожалуйста, медленнее.", "Я очень хорошо понимаю по-испански.", "Где находится центр города?"],
    correct: 0,
    explanation: "«Lo siento, no hablo español» — Извините, я не говорю по-испански."
  },

  /* ========================================================================
     АУДИО-ВОПРОСЫ: УРОВЕНЬ A1 (tier: 1)
     ======================================================================== */
  {
    id: "a1_audio_1",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Город",
    prompt: "Что ищет человек?",
    audioText: "Perdone, ¿dónde está la estación de tren?",
    options: ["Железнодорожный вокзал", "Ближайшую аптеку", "Станцию метро", "Центральный музей"],
    correct: 0,
    explanation: "«La estación de tren» — железнодорожный вокзал."
  },
  {
    id: "a1_audio_2",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Магазин",
    prompt: "Сколько стоит покупка?",
    audioText: "Esta camiseta cuesta veinte euros.",
    options: ["20 евро", "12 евро", "30 евро", "25 евро"],
    correct: 0,
    explanation: "«Esta camiseta cuesta veinte euros» — Эта футболка стоит двадцать евро."
  },
  {
    id: "a1_audio_3",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Погода",
    prompt: "Какая сегодня погода?",
    audioText: "Hoy hace mucho frío y llueve.",
    options: ["Очень холодно и идёт дождь.", "Жарко и светит солнце.", "Тепло и дует лёгкий ветер.", "Идёт сильный снег."],
    correct: 0,
    explanation: "«Hoy hace mucho frío y llueve» — Сегодня очень холодно и идёт дождь."
  },
  {
    id: "a1_audio_4",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Время",
    prompt: "Во сколько начинается встреча?",
    audioText: "La clase empieza a las nueve y media.",
    options: ["В 9:30", "В 9:00", "В 10:30", "В 8:30"],
    correct: 0,
    explanation: "«A las nueve y media» — в половине десятого (9:30)."
  },
  {
    id: "a1_audio_5",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Ресторан",
    prompt: "Что заказывает гость?",
    audioText: "Para comer quiero pollo con arroz.",
    options: ["Курицу с рисом", "Рыбу с картофелем", "Салат и суп", "Мясо с овощами"],
    correct: 0,
    explanation: "«Quiero pollo con arroz» — Я хочу курицу с рисом."
  },
  {
    id: "a1_audio_6",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Дни недели",
    prompt: "В какой день мы пойдём в кино?",
    audioText: "Vamos al cine el viernes por la tarde.",
    options: ["В пятницу вечером", "В субботу утром", "В четверг днём", "В воскресенье вечером"],
    correct: 0,
    explanation: "«El viernes por la tarde» — в пятницу вечером / после обеда."
  },
  {
    id: "a1_audio_7",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Транспорт",
    prompt: "На чём он ездит на работу?",
    audioText: "Normalmente voy al trabajo en autobús.",
    options: ["На автобусе", "На метро", "На машине", "Пешком"],
    correct: 0,
    explanation: "«Voy al trabajo en autobús» — Я езжу на работу на автобусе."
  },
  {
    id: "a1_audio_8",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Состояние",
    prompt: "Почему он хочет выпить воды?",
    audioText: "Tengo mucha sed y calor.",
    options: ["Ему хочется пить и жарко.", "Он очень устал и хочет спать.", "Он голоден и спешит.", "У него болит горло."],
    correct: 0,
    explanation: "«Tengo mucha sed y calor» — Я очень хочу пить и мне жарко."
  },
  {
    id: "a1_audio_9",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Распорядок",
    prompt: "Что она делает по утрам?",
    audioText: "Siempre desayuno tostadas con queso.",
    options: ["Всегда завтракает тостами с сыром.", "Обычно пьёт только кофе.", "Никогда не завтракает дома.", "Готовит яичницу и салат."],
    correct: 0,
    explanation: "«Siempre desayuno tostadas con queso» — Я всегда завтракаю тостами с сыром."
  },
  {
    id: "a1_audio_10",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Профессия",
    prompt: "Где работает его мама?",
    audioText: "Mi madre es médica y trabaja en un hospital.",
    options: ["В больнице", "В школе", "В банке", "В аптеке"],
    correct: 0,
    explanation: "«Es médica y trabaja en un hospital» — Она врач и работает в больнице."
  },
  /* ========================================================================
     ДОПОЛНИТЕЛЬНЫЕ АУДИО-ВОПРОСЫ: УРОВЕНЬ A0 (tier: 0)
     ======================================================================== */
  {
    id: "a0_audio_11",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Время суток",
    prompt: "Послушай и выбери правильный перевод:",
    audioText: "Buenos días, ¿qué tal?",
    options: ["Доброе утро, как дела?", "Добрый вечер, как тебя зовут?", "Спокойной ночи, до завтра.", "Привет, откуда ты?"],
    correct: 0,
    explanation: "«Buenos días, ¿qué tal?» — Доброе утро, как дела?"
  },
  {
    id: "a0_audio_12",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Семья",
    prompt: "О ком говорит диктор?",
    audioText: "Mi padre se llama Antonio.",
    options: ["Моего папу зовут Антонио.", "Моего брата зовут Антонио.", "Моего дедушку зовут Антонио.", "Моего сына зовут Антонио."],
    correct: 0,
    explanation: "«Mi padre se llama Antonio» — Моего отца зовут Антонио."
  },
  {
    id: "a0_audio_13",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Еда",
    prompt: "Что человек любит есть?",
    audioText: "Me gusta mucho el queso y el pan.",
    options: ["Сыр и хлеб", "Мясо и рис", "Яблоки и бананы", "Суп и рыбу"],
    correct: 0,
    explanation: "«Me gusta mucho el queso y el pan» — Мне очень нравятся сыр и хлеб."
  },
  {
    id: "a0_audio_14",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Цифры",
    prompt: "Сколько лет мальчику?",
    audioText: "El niño tiene cinco años.",
    options: ["5 лет", "4 года", "6 лет", "8 лет"],
    correct: 0,
    explanation: "«El niño tiene cinco años» — Мальчику пять лет («cinco» = 5)."
  },
  {
    id: "a0_audio_15",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Цвета",
    prompt: "Какого цвета этот предмет?",
    audioText: "La manzana es verde y dulce.",
    options: ["Зелёное", "Красное", "Жёлтое", "Синее"],
    correct: 0,
    explanation: "«La manzana es verde y dulce» — Яблоко зелёное и сладкое."
  },
  {
    id: "a0_audio_16",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Дом",
    prompt: "Где находится человек?",
    audioText: "Estoy en la cocina con mi madre.",
    options: ["На кухне с мамой", "В саду с собакой", "В комнате с братом", "На улице с другом"],
    correct: 0,
    explanation: "«Estoy en la cocina con mi madre» — Я на кухне со своей мамой."
  },
  {
    id: "a0_audio_17",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Животные",
    prompt: "Какое животное упоминается в фразе?",
    audioText: "El pájaro blanco canta en el árbol.",
    options: ["Белая птица поёт на дереве.", "Чёрный кот спит на кровати.", "Маленькая мышь бежит по полу.", "Большая рыба плавает в море."],
    correct: 0,
    explanation: "«El pájaro blanco canta en el árbol» — Белая птица поёт на дереве."
  },
  {
    id: "a0_audio_18",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Одежда",
    prompt: "Что покупает девушка?",
    audioText: "Quiero comprar un vestido azul.",
    options: ["Синее платье", "Красную шляпу", "Чёрные туфли", "Белую рубашку"],
    correct: 0,
    explanation: "«Quiero comprar un vestido azul» — Я хочу купить синее платье."
  },
  {
    id: "a0_audio_19",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Прилагательные",
    prompt: "Какой это дом?",
    audioText: "Mi casa es pequeña pero muy bonita.",
    options: ["Маленький, но очень красивый", "Большой и старый", "Новый и дорогой", "Высокий и светлый"],
    correct: 0,
    explanation: "«Mi casa es pequeña pero muy bonita» — Мой дом маленький, но очень красивый."
  },
  {
    id: "a0_audio_20",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Погода",
    prompt: "Что говорит диктор о погоде?",
    audioText: "Hoy hace mucho sol en Madrid.",
    options: ["Сегодня в Мадриде очень солнечно.", "Сегодня в Мадриде идёт дождь.", "Сегодня в Мадриде холодно.", "Сегодня в Мадриде сильный ветер."],
    correct: 0,
    explanation: "«Hoy hace mucho sol en Madrid» — Сегодня в Мадриде очень солнечно."
  },

  /* ========================================================================
     ДОПОЛНИТЕЛЬНЫЕ АУДИО-ВОПРОСЫ: УРОВЕНЬ A1 (tier: 1)
     ======================================================================== */
  {
    id: "a1_audio_11",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Кафе",
    prompt: "Что просит посетитель в кафе?",
    audioText: "Camarero, la cuenta por favor.",
    options: ["Официант, счёт, пожалуйста.", "Официант, меню, пожалуйста.", "Официант, ещё один кофе, пожалуйста.", "Официант, где здесь туалет?"],
    correct: 0,
    explanation: "«Camarero, la cuenta por favor» — Официант, счёт, пожалуйста."
  },
  {
    id: "a1_audio_12",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Город",
    prompt: "Где находится аптека?",
    audioText: "La farmacia está enfrente del banco.",
    options: ["Напротив банка", "Рядом с парком", "За станцией метро", "На углу улицы"],
    correct: 0,
    explanation: "«La farmacia está enfrente del banco» — Аптека находится напротив банка."
  },
  {
    id: "a1_audio_13",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Здоровье",
    prompt: "На что жалуется человек?",
    audioText: "Hoy no puedo trabajar porque me duele la cabeza.",
    options: ["У него болит голова", "У него болит живот", "Он сильно устал", "У него высокая температура"],
    correct: 0,
    explanation: "«Me duele la cabeza» — У меня болит голова."
  },
  {
    id: "a1_audio_14",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Магазин",
    prompt: "Как человек хочет оплатить покупку?",
    audioText: "Prefiero pagar con tarjeta, no tengo efectivo.",
    options: ["Картой, так как нет наличных", "Наличными, так как забыл карту", "Переводом через телефон", "Попросит скидку у кассира"],
    correct: 0,
    explanation: "«Prefiero pagar con tarjeta, no tengo efectivo» — Я предпочитаю платить картой, у меня нет наличных."
  },
  {
    id: "a1_audio_15",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Повседневность",
    prompt: "Во сколько он встаёт по утрам?",
    audioText: "Todos los días me levanto a las siete en punto.",
    options: ["Ровно в 7:00", "В 7:30", "В 6:00", "В 8:15"],
    correct: 0,
    explanation: "«A las siete en punto» — ровно в семь часов."
  },
  {
    id: "a1_audio_16",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Путешествия",
    prompt: "Когда он едет в Испанию?",
    audioText: "En agosto vamos de vacaciones a Barcelona.",
    options: ["В августе", "В июле", "В июне", "В сентябре"],
    correct: 0,
    explanation: "«En agosto vamos de vacaciones a Barcelona» — В августе мы едем в отпуск в Барселону."
  },
  {
    id: "a1_audio_17",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Навыки",
    prompt: "Что умеет делать собеседник?",
    audioText: "Sé cocinar paella, pero no sé bailar salsa.",
    options: ["Умеет готовить паэлью, но не умеет танцевать сальсу.", "Умеет танцевать сальсу, но не умеет готовить.", "Умеет говорить по-испански и по-английски.", "Любит есть паэлью в ресторане."],
    correct: 0,
    explanation: "«Sé cocinar paella, pero no sé bailar salsa» — Я умею готовить паэлью, но не умею танцевать сальсу."
  },
  {
    id: "a1_audio_18",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Направление",
    prompt: "Куда нужно повернуть по инструкции?",
    audioText: "Sigue todo derecho y gira a la izquierda.",
    options: ["Идти прямо и повернуть налево", "Идти прямо и повернуть направо", "Перейти дорогу и вернуться назад", "Остановиться у светофора"],
    correct: 0,
    explanation: "«Sigue todo derecho y gira a la izquierda» — Иди прямо и поверни налево."
  },
  {
    id: "a1_audio_19",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Хобби",
    prompt: "Чем она любит заниматься в свободное время?",
    audioText: "En mi tiempo libre me gusta leer libros y escuchar música.",
    options: ["Читать книги и слушать музыку", "Смотреть фильмы и гулять в парке", "Готовить ужин и заниматься спортом", "Играть в видеоигры с друзьями"],
    correct: 0,
    explanation: "«Me gusta leer libros y escuchar música» — Мне нравится читать книги и слушать музыку."
  },
  {
    id: "a1_audio_20",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Общение",
    prompt: "О чём просит собеседник?",
    audioText: "¿Puedes hablar más despacio, por favor? No entiendo.",
    options: ["Говорить помедленнее, потому что он не понимает.", "Говорить погромче, потому что плохо слышит.", "Повторить вопрос ещё два раза.", "Написать это слово на бумаге."],
    correct: 0,
    explanation: "«¿Puedes hablar más despacio, por favor? No entiendo» — Можешь говорить помедленнее, пожалуйста? Я не понимаю."
  },
  /* ========================================================================
     TIER 0: A0 — ЕЩЁ 10 РАЗНООБРАЗНЫХ ВОПРОСОВ (a0_146 .. a0_155)
     ======================================================================== */
  {
    id: "a0_146",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Антонимы",
    prompt: "Как по-испански сказать «Холодный» (антоним к «caliente»)?",
    options: ["Frío", "Dulce", "Alto", "Fuerte"],
    correct: 0,
    explanation: "«Frío» — холодный, «caliente» — горячий."
  },
  {
    id: "a0_147",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда и вкус",
    prompt: "Что означает слово «El azúcar»?",
    options: ["Сахар", "Соль", "Перец", "Мёд"],
    correct: 0,
    explanation: "«El azúcar» — сахар, «la sal» — соль."
  },
  {
    id: "a0_148",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Артикли",
    prompt: "Выбери правильный артикль для слова «problema» (исключение!):",
    subprompt: "No hay ningún problema — _____ problema.",
    options: ["el", "la", "las", "unas"],
    correct: 0,
    explanation: "Слово «problema» греческого происхождения и относится к мужскому роду: «el problema»."
  },
  {
    id: "a0_149",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Школа и офис",
    prompt: "Чем пишут на бумаге — что такое «El bolígrafo»?",
    options: ["Ручка", "Ластик", "Тетрадь", "Ножницы"],
    correct: 0,
    explanation: "«El bolígrafo» (сокращённо «el boli») — шариковая ручка."
  },
  {
    id: "a0_150",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Тело",
    prompt: "Как по-испански будет «Рука» (кисть)?",
    options: ["La mano", "El pie", "La pierna", "El brazo"],
    correct: 0,
    explanation: "«La mano» — кисть руки (исключение женского рода, оканчивающееся на -o)."
  },
  {
    id: "a0_151",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Природа",
    prompt: "Что означает слово «La playa»?",
    options: ["Пляж", "Гора", "Озеро", "Остров"],
    correct: 0,
    explanation: "«La playa» — пляж."
  },
  {
    id: "a0_152",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Времена суток",
    prompt: "Как сказать «Сегодня вечером / ночью»?",
    options: ["Esta noche", "Ayer por la tarde", "Mañana por la mañana", "Todos los días"],
    correct: 0,
    explanation: "«Esta noche» — сегодня вечером / этой ночью."
  },
  {
    id: "a0_153",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Множественное число",
    prompt: "Как будет «карандаши» во множественном числе от «el lápiz»?",
    options: ["Los lápices", "Los lápizes", "Las lápices", "Los lápiz"],
    correct: 0,
    explanation: "Буква «z» на конце перед «-es» всегда меняется на «c»: «lápiz» -> «lápices»."
  },
  {
    id: "a0_154",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Транспорт",
    prompt: "Что такое «El avión»?",
    options: ["Самолёт", "Корабль", "Велосипед", "Трамвай"],
    correct: 0,
    explanation: "«El avión» — самолёт."
  },
  {
    id: "a0_155",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Общение",
    prompt: "Что означает слово «¡Cuidado!» на табличке?",
    options: ["Осторожно!", "Вход запрещён!", "Скидка!", "Открыто!"],
    correct: 0,
    explanation: "«¡Cuidado!» — Осторожно! / Берегись!"
  },

  /* ========================================================================
     TIER 1: A1 — ЕЩЁ 10 РАЗНООБРАЗНЫХ ВОПРОСОВ (a1_124 .. a1_133)
     ======================================================================== */
  {
    id: "a1_124",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Ser vs Estar",
    prompt: "Выбери правильный глагол для описания местоположения:",
    subprompt: "Barcelona _____ en el noreste de España.",
    options: ["está", "es", "tiene", "hay"],
    correct: 0,
    explanation: "Для географического положения всегда используется глагол «estar»: «Barcelona está en...»."
  },
  {
    id: "a1_125",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Hay vs Está",
    prompt: "Вставь правильное слово («В этом районе есть супермаркет»):",
    subprompt: "En este barrio _____ un supermercado muy grande.",
    options: ["hay", "está", "es", "son"],
    correct: 0,
    explanation: "О наличии неизвестного ранее предмета с неопределённым артиклем «un» сообщает форма «hay»."
  },
  {
    id: "a1_126",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Gustar",
    prompt: "Выбери правильную форму «gustar» для множественного числа:",
    subprompt: "A mis amigos les _____ mucho las tapas españolas.",
    options: ["gustan", "gusta", "gustamos", "gustáis"],
    correct: 0,
    explanation: "«Las tapas» во множественном числе, поэтому глагол согласуется с ними: «les gustan»."
  },
  {
    id: "a1_127",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Ближайшее будущее",
    prompt: "Как сказать «Завтра я собираюсь позвонить маме» (Ir a + инфинитив)?",
    subprompt: "Mañana _____ a llamar a mi madre.",
    options: ["voy", "vas", "va", "vamos"],
    correct: 0,
    explanation: "Конструкция «ir a + инфинитив» для «yo»: «voy a llamar»."
  },
  {
    id: "a1_128",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Быт и жильё",
    prompt: "Что означает слово «El alquiler» при поиске квартиры?",
    options: ["Аренда", "Этаж", "Лифт", "Сосед"],
    correct: 0,
    explanation: "«El alquiler» — аренда (например, «piso en alquiler» — квартира в аренду)."
  },
  {
    id: "a1_129",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Наречия частоты",
    prompt: "Что означает слово «A veces»?",
    options: ["Иногда", "Всегда", "Никогда", "Обычно"],
    correct: 0,
    explanation: "«A veces» — иногда, «siempre» — всегда, «nunca» — никогда."
  },
  {
    id: "a1_130",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Предлоги времени",
    prompt: "Какой предлог нужен перед днями недели в значении «по понедельникам»?",
    subprompt: "_____ lunes tengo clase de guitarra.",
    options: ["Los", "En", "A", "De"],
    correct: 0,
    explanation: "В испанском предлог «в» перед днями недели не ставится — используется определённый артикль: «los lunes» (по понедельникам)."
  },
  {
    id: "a1_131",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Покупки",
    prompt: "Что спрашивает продавец фразой «¿Qué talla usa?»?",
    options: ["Какой размер одежды вы носите?", "Какой цвет вам нравится?", "Как вы будете платить?", "Вам нужен пакет?"],
    correct: 0,
    explanation: "«La talla» — размер одежды (для обуви используется «el número»)."
  },
  {
    id: "a1_132",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Неправильные глаголы",
    prompt: "Выбери правильную форму глагола «venir» (приходить / приезжать):",
    subprompt: "¿A qué hora _____ tú a la fiesta?",
    options: ["vienes", "venes", "viene", "vengo"],
    correct: 0,
    explanation: "В глаголе «venir» для «tú» корневая «e» переходит в «ie»: «tú vienes»."
  },
  {
    id: "a1_133",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Выражения",
    prompt: "Что означает фраза «Tengo prisa»?",
    options: ["Я спешу", "Я боюсь", "Мне скучно", "Я согласен"],
    correct: 0,
    explanation: "«Tener prisa» — торопиться / спешить."
  },
  /* ========================================================================
     TIER 2: A2–B1 — ДОПОЛНИТЕЛЬНЫЕ 20 ВОПРОСОВ (b1_11 .. b1_30)
     ======================================================================== */
  {
    id: "b1_11",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Indefinido vs Imperfecto",
    prompt: "Выбери правильную форму прошедшего времени (однократное завершённое действие):",
    subprompt: "Ayer nosotros _____ al cine y vimos una película española.",
    options: ["fuimos", "íbamos", "vamos", "hemos ido"],
    correct: 0,
    explanation: "С маркером «ayer» (вчера) для завершённого действия в прошлом используется Pretérito Indefinido: «fuimos»."
  },
  {
    id: "b1_12",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Imperfecto",
    prompt: "Выбери форму прошедшего времени для описания привычки в детстве:",
    subprompt: "Cuando era niño, siempre _____ en el parque con mis amigos.",
    options: ["jugaba", "jugué", "juego", "he jugado"],
    correct: 0,
    explanation: "Для повторяющихся действий и описаний в прошлом («когда я был ребёнком») используется Pretérito Imperfecto: «jugaba»."
  },
  {
    id: "b1_13",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Pretérito Perfecto",
    prompt: "Выбери правильную форму для действия, связанного с настоящим («сегодня утром»):",
    subprompt: "Esta mañana yo no _____ café todavía.",
    options: ["he tomado", "tomé", "tomaba", "tomaré"],
    correct: 0,
    explanation: "С маркерами незаконченного периода времени («esta mañana», «hoy», «todavía») используется Pretérito Perfecto: «he tomado»."
  },
  {
    id: "b1_14",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Por vs Para",
    prompt: "Вставь правильный предлог («Этот подарок для тебя»):",
    subprompt: "He comprado este regalo _____ ti.",
    options: ["para", "por", "de", "a"],
    correct: 0,
    explanation: "Для указания получателя или цели всегда используется предлог «para»: «para ti»."
  },
  {
    id: "b1_15",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Por vs Para",
    prompt: "Вставь правильный предлог («Мы гуляли по центру города»):",
    subprompt: "Ayer paseamos _____ el centro histórico de Madrid.",
    options: ["por", "para", "en", "hasta"],
    correct: 0,
    explanation: "Движение внутри пространства или вдоль маршрута («по центру») передаётся предлогом «por»."
  },
  {
    id: "b1_16",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Ser vs Estar",
    prompt: "Выбери правильный глагол («Яблоко зелёное — ещё не спелое»):",
    subprompt: "No comas ese plátano, todavía _____ muy verde.",
    options: ["está", "es", "tiene", "hay"],
    correct: 0,
    explanation: "«Ser verde» — быть зелёным по цвету, а «estar verde» — быть неспелым (временное состояние)."
  },
  {
    id: "b1_17",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Ser vs Estar",
    prompt: "Выбери правильный глагол («Этот фильм очень скучный»):",
    subprompt: "No me gusta nada esta serie, _____ muy aburrida.",
    options: ["es", "está", "tiene", "hace"],
    correct: 0,
    explanation: "«Ser aburrido» — быть скучным (свойство), а «estar aburrido» — скучать (чувство человека)."
  },
  {
    id: "b1_18",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Futuro Simple",
    prompt: "Выбери правильную форму будущего времени от неправильного глагола «tener»:",
    subprompt: "El año que viene nosotros _____ más tiempo libre.",
    options: ["tendremos", "teneremos", "teníamos", "tuvimos"],
    correct: 0,
    explanation: "У глагола «tener» в будущем времени основа меняется на «tendr-»: «tendremos»."
  },
  {
    id: "b1_19",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Condicional",
    prompt: "Как вежливо сказать «Я бы хотел заказать столик на двоих»?",
    subprompt: "_____ reservar una mesa para dos personas, por favor.",
    options: ["Querría", "Quería", "Quise", "Quiero"],
    correct: 0,
    explanation: "Для вежливой просьбы используется условное наклонение (Condicional Simple): «querría» (или «me gustaría»)."
  },
  {
    id: "b1_20",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Местоимения",
    prompt: "Замени дополнения местоимениями («Я покупаю книгу маме» -> «Я ей её покупаю»):",
    subprompt: "¿Le compras el libro a tu madre? — Sí, _____ compro hoy.",
    options: ["se lo", "le lo", "lo le", "la lo"],
    correct: 0,
    explanation: "Когда встречаются два местоимения 3-го лица, «le/les» всегда превращается в «se»: «se lo compro»."
  },
  {
    id: "b1_21",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Subjuntivo база",
    prompt: "Выбери правильную форму после выражения желания «Espero que...»:",
    subprompt: "Espero que tú _____ un buen viaje.",
    options: ["tengas", "tienes", "tendrás", "tenías"],
    correct: 0,
    explanation: "После глаголов пожелания («espero que...») при смене субъекта требуется Presente de Subjuntivo: «tengas»."
  },
  {
    id: "b1_22",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Перифразы",
    prompt: "Как сказать «Я только что приехал домой» (Acabar de + инфинитив)?",
    subprompt: "_____ llegar a casa, estoy muy cansado.",
    options: ["Acabo de", "Vuelvo a", "Empiezo a", "Dejo de"],
    correct: 0,
    explanation: "Конструкция «acabar de + инфинитив» означает действие, которое только что произошло."
  },
  {
    id: "b1_23",
    tier: 2,
    type: "translate",
    typeLabel: "Лексика A2–B1 • Идиомы",
    prompt: "Что означает разговорное выражение «No importa»?",
    options: ["Неважно / ничего страшного", "Невозможно", "Неправильно", "Неинтересно"],
    correct: 0,
    explanation: "«No importa» — не имеет значения / ничего страшного."
  },
  {
    id: "b1_24",
    tier: 2,
    type: "translate",
    typeLabel: "Лексика A2–B1 • Ложные друзья",
    prompt: "Что на самом деле означает испанское слово «Éxito»?",
    options: ["Успех", "Выход", "Экзамен", "Случай"],
    correct: 0,
    explanation: "«El éxito» — успех (ложный друг переводчика; а «выход» по-испански — «la salida»)."
  },
  {
    id: "b1_25",
    tier: 2,
    type: "translate",
    typeLabel: "Лексика A2–B1 • Глаголы",
    prompt: "Что означает возвратный глагол «Quedarse»?",
    options: ["Оставаться", "Жаловаться", "Смеяться", "Ошибаться"],
    correct: 0,
    explanation: "«Quedarse» — оставаться где-либо (например, «me quedo en casa» — я остаюсь дома)."
  },
  {
    id: "b1_26",
    tier: 2,
    type: "audio",
    typeLabel: "Аудирование A2–B1 • Прошлое",
    prompt: "Послушай фразу и выбери правильный перевод:",
    audioText: "El fin de semana pasado fuimos a la montaña.",
    options: ["В прошлые выходные мы ездили в горы.", "В следующие выходные мы поедем на пляж.", "Каждые выходные мы гуляем в парке.", "Вчера вечером мы вернулись из отпуска."],
    correct: 0,
    explanation: "«El fin de semana pasado fuimos a la montaña» — В прошлые выходные мы ездили в горы."
  },
  {
    id: "b1_27",
    tier: 2,
    type: "audio",
    typeLabel: "Аудирование A2–B1 • Планы",
    prompt: "Что собирается сделать говорящий?",
    audioText: "Si hace buen tiempo mañana, iremos a caminar por la playa.",
    options: ["Если завтра будет хорошая погода, они пойдут гулять по пляжу.", "Так как завтра пойдёт дождь, они останутся дома.", "Вчера была отличная погода, и они купались в море.", "Он надеется, что в отпуске будет солнечно."],
    correct: 0,
    explanation: "«Si hace buen tiempo mañana, iremos a caminar por la playa» — Если завтра будет хорошая погода, мы пойдём гулять по пляжу."
  },
  {
    id: "b1_28",
    tier: 2,
    type: "audio",
    typeLabel: "Аудирование A2–B1 • Совет",
    prompt: "Какой совет даёт собеседник?",
    audioText: "Te recomiendo probar la tortilla de patatas de este bar.",
    options: ["Советует попробовать картофельную тортилью в этом баре.", "Предупреждает, что в этом баре слишком высокие цены.", "Спрашивает, умеешь ли ты готовить испанскую тортилью.", "Говорит, что этот ресторан сегодня закрыт."],
    correct: 0,
    explanation: "«Te recomiendo probar la tortilla de patatas de este bar» — Рекомендую тебе попробовать картофельную тортилью в этом баре."
  },
  {
    id: "b1_29",
    tier: 2,
    type: "audio",
    typeLabel: "Аудирование A2–B1 • Опыт",
    prompt: "Что говорит диктор о своём опыте?",
    audioText: "Nunca he estado en México, pero me encantaría viajar allí.",
    options: ["Никогда не был в Мексике, но очень хотел бы туда съездить.", "Жил в Мексике два года и часто туда летает.", "Недавно вернулся из поездки по Мексике.", "Не любит путешествовать на самолёте."],
    correct: 0,
    explanation: "«Nunca he estado en México, pero me encantaría viajar allí» — Я никогда не был в Мексике, но мне бы очень хотелось туда съездить."
  },
  {
    id: "b1_30",
    tier: 2,
    type: "audio",
    typeLabel: "Аудирование A2–B1 • Ситуация",
    prompt: "Почему человек опоздал на встречу?",
    audioText: "Perdona el retraso, había mucho tráfico en el centro.",
    options: ["Из-за сильных пробок в центре города", "Потому что проспал и не услышал будильник", "Потому что перепутал время встречи", "Потому что автобус сломался по дороге"],
    correct: 0,
    explanation: "«Perdona el retraso, había mucho tráfico en el centro» — Извини за опоздание, в центре было очень плотное движение (пробки)."
  },  /* ========================================================================
     ЕЩЁ 10 АУДИО-ВОПРОСОВ: УРОВЕНЬ A0 (tier: 0)
     ======================================================================== */
  {
    id: "a0_audio_21",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Семья",
    prompt: "Послушай и выбери правильный перевод:",
    audioText: "Mi abuelo tiene ochenta años.",
    options: ["Моему дедушке 80 лет.", "Моей бабушке 80 лет.", "Моему папе 40 лет.", "Моему дяде 60 лет."],
    correct: 0,
    explanation: "«Mi abuelo tiene ochenta años» — Моему дедушке восемьдесят лет."
  },
  {
    id: "a0_audio_22",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Еда и напитки",
    prompt: "Что человек хочет на завтрак?",
    audioText: "Quiero un zumo de naranja y pan.",
    options: ["Апельсиновый сок и хлеб", "Яблочный сок и сыр", "Чай с сахаром и яйцо", "Молоко и клубнику"],
    correct: 0,
    explanation: "«Quiero un zumo de naranja y pan» — Я хочу апельсиновый сок и хлеб."
  },
  {
    id: "a0_audio_23",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Животные",
    prompt: "Где находится кот?",
    audioText: "El gato negro duerme en la cama.",
    options: ["Чёрный кот спит на кровати.", "Белый пёс сидит под столом.", "Маленькая мышь бежит по кухне.", "Большая птица сидит на окне."],
    correct: 0,
    explanation: "«El gato negro duerme en la cama» — Чёрный кот спит на кровати."
  },
  {
    id: "a0_audio_24",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Цвета и вещи",
    prompt: "Какого цвета его сумка?",
    audioText: "Mi mochila es amarilla y grande.",
    options: ["Жёлтая", "Зелёная", "Красная", "Серая"],
    correct: 0,
    explanation: "«Mi mochila es amarilla y grande» — Мой рюкзак жёлтый и большой."
  },
  {
    id: "a0_audio_25",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Приветствие",
    prompt: "Что говорит собеседник?",
    audioText: "Mucho gusto, encantado de conocerte.",
    options: ["Очень приятно, рад познакомиться.", "Извините, я очень спешу.", "Доброй ночи, до понедельника.", "Большое спасибо за помощь."],
    correct: 0,
    explanation: "«Mucho gusto, encantado de conocerte» — Очень приятно, рад с тобой познакомиться."
  },
  {
    id: "a0_audio_26",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Транспорт",
    prompt: "На чём он едет?",
    audioText: "Voy a la escuela en bicicleta.",
    options: ["На велосипеде", "На поезде", "На самолёте", "На машине"],
    correct: 0,
    explanation: "«Voy a la escuela en bicicleta» — Я еду в школу на велосипеде."
  },
  {
    id: "a0_audio_27",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Цифры",
    prompt: "Сколько книг на столе?",
    audioText: "Hay cuatro libros encima de la mesa.",
    options: ["4", "3", "5", "9"],
    correct: 0,
    explanation: "«Hay cuatro libros encima de la mesa» — На столе лежат четыре книги («cuatro» = 4)."
  },
  {
    id: "a0_audio_28",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Дом",
    prompt: "Что открыто в комнате?",
    audioText: "La ventana está abierta porque hace calor.",
    options: ["Окно открыто, потому что жарко.", "Дверь закрыта, потому что холодно.", "Свет выключен, потому что ночь.", "Кровать стоит рядом со шкафом."],
    correct: 0,
    explanation: "«La ventana está abierta porque hace calor» — Окно открыто, потому что жарко."
  },
  {
    id: "a0_audio_29",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Время суток",
    prompt: "Когда они идут на пляж?",
    audioText: "Esta tarde vamos a la playa.",
    options: ["Сегодня днём / вечером", "Завтра утром", "Вчера ночью", "В воскресенье утром"],
    correct: 0,
    explanation: "«Esta tarde vamos a la playa» — Сегодня днём (после обеда) мы идём на пляж."
  },
  {
    id: "a0_audio_30",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Эмоции",
    prompt: "Как чувствует себя девушка?",
    audioText: "Hoy estoy muy feliz porque es mi cumpleaños.",
    options: ["Она очень счастлива, потому что у неё день рождения.", "Она очень устала, потому что много работала.", "Она голодна и хочет пообедать.", "Ей грустно, потому что идёт дождь."],
    correct: 0,
    explanation: "«Hoy estoy muy feliz porque es mi cumpleaños» — Сегодня я очень счастлива, потому что у меня день рождения."
  },

  /* ========================================================================
     ЕЩЁ 10 АУДИО-ВОПРОСОВ: УРОВЕНЬ A1 (tier: 1)
     ======================================================================== */
  {
    id: "a1_audio_21",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Покупки",
    prompt: "Что говорит покупатель?",
    audioText: "Esta chaqueta es muy cara, busco algo más barato.",
    options: ["Эта куртка слишком дорогая, я ищу что-то подешевле.", "Эта рубашка мне велика, нужен размер поменьше.", "Эти туфли очень удобные, я плачу наличными.", "Этот магазин закрывается через десять минут."],
    correct: 0,
    explanation: "«Esta chaqueta es muy cara, busco algo más barato» — Эта куртка очень дорогая, я ищу что-то подешевле."
  },
  {
    id: "a1_audio_22",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Город",
    prompt: "Где находится почта?",
    audioText: "La oficina de correos está al lado del supermercado.",
    options: ["Рядом с супермаркетом", "Напротив вокзала", "За городской библиотекой", "Внутри торгового центра"],
    correct: 0,
    explanation: "«La oficina de correos está al lado del supermercado» — Почта находится рядом с супермаркетом."
  },
  {
    id: "a1_audio_23",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Время",
    prompt: "Во сколько закрывается музей?",
    audioText: "El museo cierra a las seis y cuarto de la tarde.",
    options: ["В 18:15", "В 18:45", "В 16:15", "В 17:30"],
    correct: 0,
    explanation: "«A las seis y cuarto de la tarde» — в четверть седьмого вечера (18:15)."
  },
  {
    id: "a1_audio_24",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Планы",
    prompt: "Что он собирается делать завтра?",
    audioText: "Mañana voy a visitar a mis abuelos en el pueblo.",
    options: ["Навестить бабушку и дедушку в деревне", "Поехать на поезде в аэропорт", "Купить билеты в театр с друзьями", "Готовить ужин для всей семьи"],
    correct: 0,
    explanation: "«Mañana voy a visitar a mis abuelos en el pueblo» — Завтра я собираюсь навестить бабушку с дедушкой в деревне."
  },
  {
    id: "a1_audio_25",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Погода",
    prompt: "Какая погода зимой в этом городе?",
    audioText: "En invierno hace mucho viento y a veces nieva.",
    options: ["Дует сильный ветер и иногда идёт снег.", "Каждый день идёт сильный дождь.", "Стоит солнечная и тёплая погода.", "По утрам всегда густой туман."],
    correct: 0,
    explanation: "«En invierno hace mucho viento y a veces nieva» — Зимой дует сильный ветер и иногда идёт снег."
  },
  {
    id: "a1_audio_26",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Еда",
    prompt: "Почему он не ест сейчас?",
    audioText: "No tengo hambre, pero tengo mucha sed.",
    options: ["Он не голоден, но очень хочет пить.", "У него нет времени на обед.", "Ему не нравится эта еда.", "Он уже поужинал час назад."],
    correct: 0,
    explanation: "«No tengo hambre, pero tengo mucha sed» — Я не хочу есть, но очень хочу пить."
  },
  {
    id: "a1_audio_27",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Работа",
    prompt: "Кем работает её брат?",
    audioText: "Mi hermano es camarero en un restaurante italiano.",
    options: ["Официантом в итальянском ресторане", "Поваром в маленьком кафе", "Врачом в центральной больнице", "Учителем испанского языка"],
    correct: 0,
    explanation: "«Mi hermano es camarero en un restaurante italiano» — Мой брат работает официантом в итальянском ресторане."
  },
  {
    id: "a1_audio_28",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Расписание",
    prompt: "Когда у него занятия по испанскому?",
    audioText: "Tengo clase de español los lunes y los miércoles.",
    options: ["По понедельникам и средам", "По вторникам и четвергам", "По средам и пятницам", "Каждые выходные"],
    correct: 0,
    explanation: "«Los lunes y los miércoles» — по понедельникам и средам."
  },
  {
    id: "a1_audio_29",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Жильё",
    prompt: "Что говорится о квартире?",
    audioText: "Busco un piso pequeño con balcón cerca del metro.",
    options: ["Ищет небольшую квартиру с балконом рядом с метро.", "Сдаёт большую квартиру в центре без мебели.", "Живёт на пятом этаже в доме без лифта.", "Покупает новый дом с садом у моря."],
    correct: 0,
    explanation: "«Busco un piso pequeño con balcón cerca del metro» — Я ищу небольшую квартиру с балконом рядом с метро."
  },
  {
    id: "a1_audio_30",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Досуг",
    prompt: "Что друзья любят делать по выходным?",
    audioText: "Los sábados por la noche salimos a cenar tapas.",
    options: ["По субботам вечером ходят ужинать тапас.", "По воскресеньям утром бегают в парке.", "По пятницам смотрят кино дома.", "В субботу днём ходят в музей."],
    correct: 0,
    explanation: "«Los sábados por la noche salimos a cenar tapas» — По субботам вечером мы выходим поужинать тапас."
  },
  /* ========================================================================
     TIER 0: A0 — 5 АУДИРОВАНИЯ + 10 ГРАММАТИКИ (a0_audio_31..35, a0_156..165)
     ======================================================================== */
  {
    id: "a0_audio_31",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Семья",
    prompt: "Послушай фразу и выбери правильный перевод:",
    audioText: "Tengo dos hermanos y una hermana.",
    options: ["У меня два брата и одна сестра.", "У меня две сестры и один брат.", "У меня нет братьев и сестёр.", "Моим братьям десять лет."],
    correct: 0,
    explanation: "«Tengo dos hermanos y una hermana» — У меня два брата и одна сестра."
  },
  {
    id: "a0_audio_32",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Предметы",
    prompt: "Что просит человек?",
    audioText: "Necesito un bolígrafo azul y papel.",
    options: ["Синюю ручку и бумагу", "Чёрный карандаш и книгу", "Красный стул и стол", "Новую сумку и ключи"],
    correct: 0,
    explanation: "«Necesito un bolígrafo azul y papel» — Мне нужна синяя ручка и бумага."
  },
  {
    id: "a0_audio_33",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Природа",
    prompt: "Что видит говорящий?",
    audioText: "La luna y las estrellas brillan en la noche.",
    options: ["Луна и звёзды светят ночью.", "Солнце светит над синим морем.", "Белые облака плывут по небу.", "Высокие деревья растут в лесу."],
    correct: 0,
    explanation: "«La luna y las estrellas brillan en la noche» — Луна и звёзды сияют ночью."
  },
  {
    id: "a0_audio_34",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Еда",
    prompt: "Какой вкус у напитка?",
    audioText: "Este té está muy caliente y dulce.",
    options: ["Чай очень горячий и сладкий.", "Кофе холодный и без сахара.", "Вода очень холодная и чистая.", "Сок кислый, но вкусный."],
    correct: 0,
    explanation: "«Este té está muy caliente y dulce» — Этот чай очень горячий и сладкий."
  },
  {
    id: "a0_audio_35",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Транспорт",
    prompt: "Куда он едет?",
    audioText: "El avión sale para España por la mañana.",
    options: ["Самолёт вылетает в Испанию утром.", "Поезд прибывает в Мадрид вечером.", "Автобус едет в центр города.", "Корабль плывёт к острову."],
    correct: 0,
    explanation: "«El avión sale para España por la mañana» — Самолёт вылетает в Испанию утром."
  },
  {
    id: "a0_156",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Артикли",
    prompt: "Выбери правильный определённый артикль для слова «mesa» (стол):",
    subprompt: "_____ mesa es grande.",
    options: ["La", "El", "Los", "Un"],
    correct: 0,
    explanation: "Существительные на «-a» обычно женского рода, поэтому нужен артикль «La»."
  },
  {
    id: "a0_157",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Артикли",
    prompt: "Выбери правильный неопределённый артикль для слова «libro» (книга):",
    subprompt: "Yo leo _____ libro nuevo.",
    options: ["un", "una", "unas", "la"],
    correct: 0,
    explanation: "«Libro» — слово мужского рода единственного числа, поэтому используется «un»."
  },
  {
    id: "a0_158",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Ser",
    prompt: "Вставь правильную форму глагола «ser» («Мы студенты»):",
    subprompt: "Nosotros _____ estudiantes.",
    options: ["somos", "soy", "eres", "son"],
    correct: 0,
    explanation: "Для местоимения «nosotros» (мы) форма глагола «ser» — «somos»."
  },
  {
    id: "a0_159",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Ser",
    prompt: "Вставь правильную форму глагола «ser» («Ты из Испании?»):",
    subprompt: "¿Tú _____ de España?",
    options: ["eres", "es", "soy", "sois"],
    correct: 0,
    explanation: "Для местоимения «tú» (ты) используется форма «eres»."
  },
  {
    id: "a0_160",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Род прилагательных",
    prompt: "Выбери правильную форму прилагательного для женского рода («красивый дом»):",
    subprompt: "Una casa muy _____.",
    options: ["bonita", "bonito", "bonitos", "bonitas"],
    correct: 0,
    explanation: "Слово «casa» женского рода, поэтому прилагательное «bonito» меняет окончание на «-a»: «bonita»."
  },
  {
    id: "a0_161",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Множественное число",
    prompt: "Как будет «собаки» во множественном числе от «el perro»?",
    options: ["Los perros", "Las perros", "El perros", "Los perro"],
    correct: 0,
    explanation: "Во множественном числе артикль «el» меняется на «los», а к слову на гласную добавляется «-s»."
  },
  {
    id: "a0_162",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Притяжательные",
    prompt: "Как сказать «моя мама» по-испански?",
    subprompt: "_____ madre se llama Ana.",
    options: ["Mi", "Mis", "Tu", "Su"],
    correct: 0,
    explanation: "«Mi» — мой / моя (в единственном числе не меняется по родам)."
  },
  {
    id: "a0_163",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Estar",
    prompt: "Вставь правильную форму глагола «estar» («Где ты находишься?»):",
    subprompt: "¿Dónde _____ tú?",
    options: ["estás", "está", "estoy", "están"],
    correct: 0,
    explanation: "Для «tú» форма глагола «estar» — «estás» (обязательно со знаком ударения)."
  },
  {
    id: "a0_164",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Отрицание",
    prompt: "Куда ставится частица «no» в отрицательном предложении («Я не говорю по-французски»)?",
    subprompt: "Yo _____ hablo francés.",
    options: ["no", "nunca", "nada", "ni"],
    correct: 0,
    explanation: "Отрицательная частица «no» всегда ставится прямо перед глаголом: «Yo no hablo...»."
  },
  {
    id: "a0_165",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Исключения рода",
    prompt: "Выбери правильный артикль для слова «día» (день):",
    subprompt: "¡Buenos días! — _____ día.",
    options: ["El", "La", "Las", "Unas"],
    correct: 0,
    explanation: "«El día» — слово мужского рода, несмотря на окончание «-a»."
  },

  /* ========================================================================
     TIER 1: A1 — 5 АУДИРОВАНИЯ + 10 ГРАММАТИКИ (a1_audio_31..35, a1_134..143)
     ======================================================================== */
  {
    id: "a1_audio_31",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Магазин",
    prompt: "Что спрашивает покупатель?",
    audioText: "¿Puedo probarme estos pantalones, por favor?",
    options: ["Можно мне примерить эти брюки, пожалуйста?", "Сколько стоят эти чёрные туфли?", "У вас есть эта рубашка синего цвета?", "Где здесь находится касса?"],
    correct: 0,
    explanation: "«¿Puedo probarme estos pantalones, por favor?» — Могу ли я примерить эти брюки, пожалуйста?"
  },
  {
    id: "a1_audio_32",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Встреча",
    prompt: "Где и когда встречаются друзья?",
    audioText: "Quedamos delante del cine a las ocho menos cuarto.",
    options: ["Перед кинотеатром в 19:45", "Внутри кафе в 20:15", "Рядом с метро в 19:15", "На площади в 20:45"],
    correct: 0,
    explanation: "«Delante del cine a las ocho menos cuarto» — перед кинотеатром без четверти восемь (7:45 / 19:45)."
  },
  {
    id: "a1_audio_33",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Здоровье",
    prompt: "Почему он не пошёл на работу?",
    audioText: "Tiene fiebre y le duele mucho la garganta.",
    options: ["У него температура и сильно болит горло.", "У него болит спина после спорта.", "Он сломал ногу и лежит в больнице.", "У него сильно болит зуб с утра."],
    correct: 0,
    explanation: "«Tiene fiebre y le duele mucho la garganta» — У него температура и очень болит горло."
  },
  {
    id: "a1_audio_34",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Транспорт",
    prompt: "На какой остановке нужно выйти?",
    audioText: "Tienes que bajar en la tercera parada después del puente.",
    options: ["На третьей остановке после моста", "На первой остановке перед парком", "На конечной станции метро", "На второй остановке около вокзала"],
    correct: 0,
    explanation: "«En la tercera parada después del puente» — на третьей остановке после моста."
  },
  {
    id: "a1_audio_35",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Быт",
    prompt: "Что делает девушка вечером?",
    audioText: "Después de cenar siempre veo una serie un rato.",
    options: ["После ужина немного смотрит сериал.", "Перед сном читает новости в телефоне.", "Вечером гуляет с собакой в парке.", "После работы готовит обед на завтра."],
    correct: 0,
    explanation: "«Después de cenar siempre veo una serie un rato» — После ужина я всегда немного смотрю сериал."
  },
  {
    id: "a1_134",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Слияние предлогов",
    prompt: "Выбери правильную форму («Я возвращаюсь из парка», de + el):",
    subprompt: "Ahora vuelvo _____ parque con mi perro.",
    options: ["del", "de el", "al", "en el"],
    correct: 0,
    explanation: "Предлог «de» и артикль «el» всегда сливаются в одно слово «del»."
  },
  {
    id: "a1_135",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Слияние предлогов",
    prompt: "Выбери правильную форму («Мы идём в ресторан», a + el):",
    subprompt: "Esta noche vamos _____ restaurante nuevo.",
    options: ["al", "a el", "del", "por el"],
    correct: 0,
    explanation: "Предлог «a» и артикль «el» всегда сливаются в «al»."
  },
  {
    id: "a1_136",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Герундий (Estar + -ndo)",
    prompt: "Как сказать «Сейчас я учу испанский» (действие прямо в момент речи)?",
subprompt: "Ahora mismo estoy _____ español.",
options: ["estudiando", "estudiar", "estudiado", "estudio"],
correct: 0,
explanation: "Для действия в момент речи используется конструкция «estar + герундий»: «estoy estudiando»."
},
{
id: "a1_137",
tier: 1,
type: "grammar",
typeLabel: "Грамматика A1 • Герундий (-er / -ir)",
prompt: "Выбери правильную форму герундия для глагола «comer» («Они сейчас едят»):",
subprompt: "Ellos están _____ en la cocina.",
options: ["comiendo", "comendo", "comido", "comen"],
correct: 0,
explanation: "Глаголы на «-er» и «-ir» образуют герундий с окончанием «-iendo»: «comiendo»."
},
{
id: "a1_138",
tier: 1,
type: "grammar",
typeLabel: "Грамматика A1 • Сравнение",
prompt: "Вставь нужное слово в сравнении («Мадрид больше, чем Валенсия»):",
subprompt: "Madrid es más grande _____ Valencia.",
options: ["que", "de", "como", "tan"],
correct: 0,
explanation: "В конструкциях «más ... que» (более ... чем) и «menos ... que» (менее ... чем) используется союз «que»."
},
{
id: "a1_139",
tier: 1,
type: "grammar",
typeLabel: "Грамматика A1 • Глагол Traer",
prompt: "Выбери правильную форму глагола «traer» (приносить) для «yo»:",
subprompt: "Yo _____ el postre para la cena.",
options: ["traigo", "trao", "traes", "traemos"],
correct: 0,
explanation: "У глагола «traer» в 1-м лице единственного числа появляется «-ig-»: «yo traigo»."
},
{
id: "a1_140",
tier: 1,
type: "grammar",
typeLabel: "Грамматика A1 • Глагол Decir",
prompt: "Выбери правильную форму глагола «decir» (говорить / сказать) для «yo»:",
subprompt: "Yo siempre _____ la verdad.",
options: ["digo", "deco", "dices", "decimos"],
correct: 0,
explanation: "Глагол «decir» в 1-м лице единственного числа имеет форму «yo digo»."
},
{
id: "a1_141",
tier: 1,
type: "grammar",
typeLabel: "Грамматика A1 • Muy vs Mucho",
prompt: "Выбери правильное слово перед существительным («У меня много работы»):",
subprompt: "Hoy tengo _____ trabajo en la oficina.",
options: ["mucho", "muy", "mucha", "muchos"],
correct: 0,
explanation: "Перед существительными используется «mucho/a/os/as» (а «muy» ставится только перед прилагательными и наречиями)."
},
{
id: "a1_142",
tier: 1,
type: "grammar",
typeLabel: "Грамматика A1 • También vs Tampoco",
prompt: "Как согласиться с отрицанием («Я тоже не ем мясо»)?",
subprompt: "No como carne. — Yo .",
options: ["tampoco", "también", "sí", "algo"],
correct: 0,
explanation: "«También» означает «тоже» в утверждении, а в отрицании всегда используется «tampoco»."
},
{
id: "a1_143",
tier: 1,
type: "grammar",
typeLabel: "Грамматика A1 • Указательные",
prompt: "Как сказать «эти туфли» (zapatos — мужской род, множественное число)?",
subprompt: " zapatos son muy cómodos.",
options: ["Estos", "Estas", "Este", "Esta"],
correct: 0,
explanation: "Для существительных мужского рода во множественном числе используется форма «estos»."
},
  /* ========================================================================
     TIER 2: A2–B1 — ДОПОЛНИТЕЛЬНЫЕ 20 ВОПРОСОВ (b1_31 .. b1_50)
     ======================================================================== */
  {
    id: "b1_31",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Imperativo (ты)",
    prompt: "Выбери правильную утвердительную форму повелительного наклонения для «tú» («Скажи мне правду!»):",
    subprompt: "Por favor, _____ la verdad ahora mismo.",
    options: ["dime", "decime", "digas", "dice"],
    correct: 0,
    explanation: "У глагола «decir» краткая неправильная форма повелительного наклонения на «tú» — «di» + местоимение «me» = «dime»."
  },
  {
    id: "b1_32",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Отрицательный Imperativo",
    prompt: "Как правильно запретить что-то на «tú» («Не говори этого!»)?",
    subprompt: "Por favor, no _____ eso delante de los niños.",
    options: ["digas", "di", "dices", "dirás"],
    correct: 0,
    explanation: "Отрицательный приказ всегда строится через Presente de Subjuntivo: «no digas»."
  },
  {
    id: "b1_33",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Pluscuamperfecto",
    prompt: "Выбери форму предпрошедшего времени (действие случилось раньше другого действия в прошлом):",
    subprompt: "Cuando llegué a la estación, el tren ya _____.",
    options: ["había salido", "ha salido", "salió", "salía"],
    correct: 0,
    explanation: "Для действия, завершившегося до другого момента в прошлом, используется Pretérito Pluscuamperfecto: «había salido»."
  },
  {
    id: "b1_34",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Subjuntivo (оценка)",
    prompt: "Выбери правильную форму после безличной оценки «Es importante que...»:",
    subprompt: "Es importante que vosotros _____ todos los días.",
    options: ["practiquéis", "practicáis", "practicaréis", "practicabais"],
    correct: 0,
    explanation: "После выражений оценки («es importante que», «es mejor que») используется Subjuntivo: «practiquéis»."
  },
  {
    id: "b1_35",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Subjuntivo (сомнение)",
    prompt: "Выбери правильную форму после глагола сомнения «No creo que...»:",
    subprompt: "No creo que él _____ razón en este caso.",
    options: ["tenga", "tiene", "tendrá", "tenía"],
    correct: 0,
    explanation: "Отрицание мнения («no creo que», «no pienso que») требует Subjuntivo: «tenga»."
  },
  {
    id: "b1_36",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Перифразы",
    prompt: "Как сказать «Он снова опоздал на работу» (Volver a + инфинитив)?",
    subprompt: "Hoy Carlos ha _____ llegar tarde a la oficina.",
    options: ["vuelto a", "acabado de", "dejado de", "puesto a"],
    correct: 0,
    explanation: "Конструкция «volver a + инфинитив» означает повторное действие («снова сделать что-то»)."
  },
  {
    id: "b1_37",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Перифразы",
    prompt: "Как сказать «Я бросил курить два года назад» (Dejar de + инфинитив)?",
    subprompt: "_____ fumar hace dos años y me siento mucho mejor.",
    options: ["Dejé de", "Acabé de", "Volví a", "Seguí"],
    correct: 0,
    explanation: "«Dejar de + инфинитив» означает прекратить какое-либо действие или привычку."
  },
  {
    id: "b1_38",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Llevar + герундий",
    prompt: "Как сказать «Я учу испанский уже три года»?",
    subprompt: "_____ tres años estudiando español.",
    options: ["Llevo", "Tengo", "Estoy", "Hago"],
    correct: 0,
    explanation: "Длительность действия, начатого в прошлом и продолжающегося сейчас, передаётся через «llevar + время + герундий»."
  },
  {
    id: "b1_39",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Союзы времени",
    prompt: "Выбери правильную форму после «Cuando» для будущего времени («Когда я приеду, я тебе позвоню»):",
    subprompt: "Cuando _____ a Madrid, te llamaré por teléfono.",
    options: ["llegue", "llegaré", "llego", "llegaba"],
    correct: 0,
    explanation: "После «cuando» при отсылке к будущему в испанском никогда не ставится Futuro — нужен Subjuntivo: «cuando llegue»."
  },
  {
    id: "b1_40",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Предлоги",
    prompt: "Какой предлог требует глагол «soñar» (мечтать о чём-либо)?",
    subprompt: "Siempre he soñado _____ viajar por América Latina.",
    options: ["con", "de", "en", "por"],
    correct: 0,
    explanation: "В испанском языке «мечтать о» всегда используется с предлогом «con»: «soñar con»."
  },
  {
    id: "b1_41",
    tier: 2,
    type: "translate",
    typeLabel: "Лексика A2–B1 • Разговорное",
    prompt: "Что означает испанское выражение «¡Qué va!»?",
    options: ["Да ну! / Ничего подобного!", "Какая удача!", "Вот это да, согласен!", "Поехали быстрее!"],
    correct: 0,
    explanation: "«¡Qué va!» — популярное разговорное выражение несогласия («Да ну!», «Вовсе нет!»)."
  },
  {
    id: "b1_42",
    tier: 2,
    type: "translate",
    typeLabel: "Лексика A2–B1 • Устойчивые фразы",
    prompt: "Что означает выражение «Darse cuenta de algo»?",
    options: ["Осознать / понять что-либо", "Ошибиться в расчётах", "Забыть о встрече", "Передумать в последний момент"],
    correct: 0,
    explanation: "«Darse cuenta de» — осознать, заметить, отдать себе отчёт в чём-либо."
  },
  {
    id: "b1_43",
    tier: 2,
    type: "translate",
    typeLabel: "Лексика A2–B1 • Идиомы",
    prompt: "Что значит фраза «Estar sin blanca»?",
    options: ["Быть совсем без денег (на мели)", "Не спать всю ночь", "Быть в белой одежде", "Не знать правильного ответа"],
    correct: 0,
    explanation: "«Estar sin blanca» — разговорная идиома, означающая «сидеть без гроша / быть на мели»."
  },
  {
    id: "b1_44",
    tier: 2,
    type: "translate",
    typeLabel: "Лексика A2–B1 • Ложные друзья",
    prompt: "Как переводится испанское слово «Embarazada»?",
    options: ["Беременная", "Смущённая", "Уставшая", "Занятая"],
    correct: 0,
    explanation: "«Embarazada» — беременная (а «смущённый» по-испански — «avergonzado»)."
  },
  {
    id: "b1_45",
    tier: 2,
    type: "translate",
    typeLabel: "Лексика A2–B1 • Работа и учёба",
    prompt: "Что означает слово «La entrevista»?",
    options: ["Собеседование / интервью", "Резюме", "Зарплата", "Отпуск"],
    correct: 0,
    explanation: "«La entrevista (de trabajo)» — собеседование при приёме на работу или интервью."
  },
  {
    id: "b1_46",
    tier: 2,
    type: "audio",
    typeLabel: "Аудирование A2–B1 • Пожелания",
    prompt: "Послушай фразу и выбери правильный перевод:",
    audioText: "Ojalá no llueva mañana porque queremos hacer una excursión.",
    options: ["Хоть бы завтра не пошёл дождь, потому что мы хотим поехать на экскурсию.", "Жаль, что вчера шёл дождь и мы отменили экскурсию.", "Говорят, завтра будет ливень, поэтому экскурсии не будет.", "Если завтра пойдёт дождь, мы возьмём с собой зонты."],
    correct: 0,
    explanation: "«Ojalá no llueva mañana porque queremos hacer una excursión» — Хоть бы завтра не пошёл дождь, ведь мы хотим отправиться на экскурсию."
  },
  {
    id: "b1_47",
    tier: 2,
    type: "audio",
    typeLabel: "Аудирование A2–B1 • Привычки",
    prompt: "Что говорит человек о своих привычках?",
    audioText: "Antes solía acostarme muy tarde, pero ahora madrugo todos los días.",
    options: ["Раньше он обычно ложился очень поздно, но теперь встаёт рано каждый день.", "Он всегда ложится спать рано, даже по выходным.", "Раньше он вставал в шесть утра, а теперь спит до обеда.", "Ему трудно просыпаться рано, когда на улице темно."],
    correct: 0,
    explanation: "«Antes solía acostarme muy tarde, pero ahora madrugo todos los días» — «soler» = иметь обыкновение, «madrugar» = рано вставать."
  },
  {
    id: "b1_48",
    tier: 2,
    type: "audio",
    typeLabel: "Аудирование A2–B1 • Условие",
    prompt: "Что бы сделал собеседник на твоём месте?",
    audioText: "Yo que tú, hablaría con el jefe antes de tomar una decisión.",
    options: ["На твоём месте он бы поговорил с начальником, прежде чем принимать решение.", "Он считает, что начальник уже принял окончательное решение.", "Он просит тебя не говорить начальнику об этой ошибке.", "Он собирается уволиться, не посоветовавшись с руководством."],
    correct: 0,
    explanation: "«Yo que tú, hablaría con el jefe...» — На твоём месте я бы поговорил с начальником..."
  },
  {
    id: "b1_49",
    tier: 2,
    type: "audio",
    typeLabel: "Аудирование A2–B1 • Прошлое",
    prompt: "Что произошло, когда они пришли в ресторан?",
    audioText: "Cuando llegamos al restaurante, ya habían cerrado la cocina.",
    options: ["Кухню уже закрыли до их прихода.", "Официант сразу принёс им меню и напитки.", "В ресторане не оказалось ни одного свободного столика.", "Они успели сделать заказ за пять минут до закрытия."],
    correct: 0,
    explanation: "«Cuando llegamos al restaurante, ya habían cerrado la cocina» — Когда мы пришли в ресторан, кухню уже закрыли."
  },
  {
    id: "b1_50",
    tier: 2,
    type: "audio",
    typeLabel: "Аудирование A2–B1 • Мнение",
    prompt: "Что человек думает об изучении языков?",
    audioText: "A pesar de que la gramática es difícil, me encanta aprender idiomas.",
    options: ["Несмотря на то что грамматика сложная, ему очень нравится учить языки.", "Он бросил учить испанский из-за слишком сложной грамматики.", "Он считает, что грамматику вообще не нужно учить.", "Для него произношение намного сложнее, чем грамматика."],
    correct: 0,
    explanation: "«A pesar de que» — несмотря на то что."
  },
  /* ========================================================================
     TIER 2: A2–B1 — ДОПОЛНИТЕЛЬНЫЕ 30 ВОПРОСОВ (b1_51 .. b1_80)
     ======================================================================== */
  {
    id: "b1_51",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Subjuntivo (цель)",
    prompt: "Выбери правильную форму глагола после союза цели «para que» («чтобы»):",
    subprompt: "Te explico la regla despacio para que la _____ bien.",
    options: ["entiendas", "entiendes", "entenderás", "entendías"],
    correct: 0,
    explanation: "После союза цели «para que» при смене субъекта всегда используется Subjuntivo: «entiendas»."
  },
  {
    id: "b1_52",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Subjuntivo (совет)",
    prompt: "Выбери правильную форму после глагола совета «Te aconsejo que...»:",
    subprompt: "Te aconsejo que _____ con un médico lo antes posible.",
    options: ["hables", "hablas", "hablarás", "hablabas"],
    correct: 0,
    explanation: "Глаголы совета («aconsejar que», «recomendar que») требуют после себя Subjuntivo: «hables»."
  },
  {
    id: "b1_53",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Сравнение",
    prompt: "Выбери правильное слово для сравнения количества («У неё столько же книг, сколько у меня»):",
    subprompt: "Ella tiene _____ libros como yo.",
    options: ["tantos", "tan", "tanto", "tantas"],
    correct: 0,
    explanation: "Перед существительным во множественном числе мужского рода («libros») используется согласованная форма «tantos ... como»."
  },
  {
    id: "b1_54",
    tier: 2,
    typeLabel: "Грамматика A2–B1 • Условные (1 тип)",
    prompt: "Выбери правильную форму глагола в реальном условии («Если у меня будут деньги, я куплю машину»):",
    subprompt: "Si _____ suficiente dinero, me compraré un coche nuevo.",
    options: ["tengo", "tenga", "tendré", "tenía"],
    correct: 0,
    explanation: "В реальном условии после «si» в испанском никогда не ставится ни Futuro, ни Presente de Subjuntivo — используется обычный Presente de Indicativo: «si tengo»."
  },
  {
    id: "b1_55",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Восклицания",
    prompt: "Какое слово нужно в восклицании перед прилагательным («Какой красивый город!»)?",
    subprompt: "¡_____ ciudad tan bonita!",
    options: ["Qué", "Cuál", "Cómo", "Cuánto"],
    correct: 0,
    explanation: "В восклицательных предложениях перед существительными и прилагательными всегда ставится «¡Qué...!»: «¡Qué ciudad tan bonita!»."
  },
  {
    id: "b1_56",
    tier: 2,
    typeLabel: "Грамматика A2–B1 • Относительные местоимения",
    prompt: "Вставь правильное относительное слово («Город, в котором я родился»):",
    subprompt: "La ciudad en _____ nací está cerca del mar.",
    options: ["la que", "quien", "lo que", "donde que"],
    correct: 0,
    explanation: "После предлога «en» с женским родом единственного числа («la ciudad») используется «la que» (или «la cual»)."
  },
  {
    id: "b1_57",
    tier: 2,
    typeLabel: "Грамматика A2–B1 • Предложные глаголы",
    prompt: "Какой предлог требует глагол «depender» («зависеть от»)?",
    subprompt: "Todo depende _____ tiempo que haga mañana.",
    options: ["del", "por el", "al", "con el"],
    correct: 0,
    explanation: "«Depender de» — зависеть от чего-либо; «de + el» сливается в «del»."
  },
  {
    id: "b1_58",
    tier: 2,
    typeLabel: "Грамматика A2–B1 • Предложные глаголы",
    prompt: "Какой предлог нужен с глаголом «acordarse» («помнить о»)?",
    subprompt: "¿Te acuerdas _____ nombre de nuestro primer profesor?",
    options: ["del", "al", "en el", "por el"],
    correct: 0,
    explanation: "Возвратный глагол «acordarse de» всегда требует предлог «de» («de + el» = «del»), в отличие от невозвратного «recordar algo»."
  },
  {
    id: "b1_59",
    tier: 2,
    typeLabel: "Грамматика A2–B1 • Косвенная речь",
    prompt: "Переведи фразу в косвенную речь («Он сказал, что придёт завтра»):",
    subprompt: "Ayer me dijo que _____ hoy a la reunión.",
    options: ["vendría", "vendrá", "viene", "venga"],
    correct: 0,
    explanation: "При согласовании времён в прошлом («dijo que») будущее время «vendrá» переходит в условное наклонение: «vendría»."
  },
  {
    id: "b1_60",
    tier: 2,
    typeLabel: "Грамматика A2–B1 • Неопределённые слова",
    prompt: "Выбери правильное слово («В комнате никого нет»):",
    subprompt: "He llamado a la puerta, pero no hay _____ en casa.",
    options: ["nadie", "alguien", "nada", "ningún"],
    correct: 0,
    explanation: "Для отрицания одушевлённого лица после «no» используется «nadie» (никто)."
  },
  {
    id: "b1_61",
    tier: 2,
    typeLabel: "Грамматика A2–B1 • Indefinido (неправильные)",
    prompt: "Выбери правильную форму прошедшего времени от глагола «poner» («Он накрыл на стол»):",
    subprompt: "Anoche mi hermano _____ la mesa para todos.",
    options: ["puso", "ponió", "ponía", "ha puesto"],
    correct: 0,
    explanation: "У глагола «poner» в Pretérito Indefinido особая основа «pus-»: «él puso»."
  },
  {
    id: "b1_62",
    tier: 2,
    typeLabel: "Грамматика A2–B1 • Indefinido (неправильные)",
    prompt: "Выбери правильную форму прошедшего времени от глагола «saber» («Вчера я узнал новость»):",
    subprompt: "Ayer _____ la noticia por la televisión.",
    options: ["supe", "sabí", "sabía", "he sabido"],
    correct: 0,
    explanation: "Глагол «saber» в Pretérito Indefinido имеет основу «sup-» («yo supe») и переводится как «узнал»."
  },
  {
    id: "b1_63",
    tier: 2,
    typeLabel: "Грамматика A2–B1 • Imperativo (вы — usted)",
    prompt: "Как вежливо попросить незнакомца на «usted» («Войдите, пожалуйста!»)?",
    subprompt: "_____ usted, por favor, le estábamos esperando.",
    options: ["Pase", "Pasa", "Pasas", "Pasad"],
    correct: 0,
    explanation: "Вежливый приказ на «usted» образуется от 3-го лица единственного числа Presente de Subjuntivo: «pase»."
  },
  {
    id: "b1_64",
    tier: 2,
    typeLabel: "Лексика A2–B1 • Разговорное",
    prompt: "Что означает разговорное выражение «Me da igual»?",
    options: ["Мне всё равно / без разницы", "Мне очень нравится", "Мне неловко", "Я с этим не согласен"],
    correct: 0,
    explanation: "«Me da igual» — устойчивый разговорный оборот со значением «мне без разницы / всё равно»."
  },
  {
    id: "b1_65",
    tier: 2,
    typeLabel: "Лексика A2–B1 • Устойчивые фразы",
    prompt: "Что означает выражение «Valer la pena»?",
    options: ["Стоить того (иметь смысл)", "Жалеть о прошлом", "Терять время зря", "Бояться перемен"],
    correct: 0,
    explanation: "«Vale la pena» — оно того стоит (например, «Este viaje vale la pena» — Эта поездка того стоит)."
  },
  {
    id: "b1_66",
    tier: 2,
    typeLabel: "Лексика A2–B1 • Устойчивые фразы",
    prompt: "Что значит фраза «Echar de menos a alguien»?",
    options: ["Скучать по кому-либо", "Выгнать кого-либо", "Недооценивать кого-либо", "Забыть о ком-либо"],
    correct: 0,
    explanation: "«Echar de menos» — скучать по человеку или месту (например, «Te echo de menos» — Я по тебе скучаю)."
  },
  {
    id: "b1_67",
    tier: 2,
    typeLabel: "Лексика A2–B1 • Ложные друзья",
    prompt: "Как правильно переводится слово «Constipado» в фразе «Estoy constipado»?",
    options: ["Я простужен (у меня насморк)", "Я в замешательстве", "Я очень устал", "Я голоден"],
    correct: 0,
    explanation: "«Estar constipado» в Испании означает «быть простуженным» (ложный друг английского слова)."
  },
  {
    id: "b1_68",
    tier: 2,
    typeLabel: "Лексика A2–B1 • Связки речи",
    prompt: "Какое слово-связка переводится как «Тем не менее / однако»?",
    options: ["Sin embargo", "Por lo tanto", "Es decir", "En cambio"],
    correct: 0,
    explanation: "«Sin embargo» — однако / тем не менее; «por lo tanto» — следовательно; «es decir» — то есть."
  },
  {
    id: "b1_69",
    tier: 2,
    typeLabel: "Лексика A2–B1 • Характер",
    prompt: "Как по-испански описать человека, который «надёжный / ответственный»?",
    options: ["Responsable", "Tacaño", "Presumido", "Torpe"],
    correct: 0,
    explanation: "«Responsable» — ответственный; «tacaño» — жадный; «torpe» — неуклюжий."
  },
  {
    id: "b1_70",
    tier: 2,
    typeLabel: "Лексика A2–B1 • Повседневность",
    prompt: "Что означает глагол «Aprovechar» в фразе «Hay que aprovechar el buen tiempo»?",
    options: ["Воспользоваться (хорошей погодой)", "Испортить", "Подождать", "Предсказать"],
    correct: 0,
    explanation: "«Aprovechar» — извлекать пользу, с толком использовать время или возможность."
  },
  {
    id: "b1_71",
    tier: 2,
    type: "audio",
    typeLabel: "Аудирование A2–B1 • Переезд",
    prompt: "Послушай фразу и выбери правильный перевод:",
    audioText: "Llevamos dos meses viviendo en este barrio y estamos encantados.",
    options: ["Мы живём в этом районе уже два месяца и в полном восторге.", "Мы собираемся переехать в этот район через два месяца.", "Два месяца назад мы уехали из этого района.", "Мы ищем квартиру в этом районе уже два месяца."],
    correct: 0,
    explanation: "«Llevamos dos meses viviendo en este barrio y estamos encantados» — «llevar + время + герундий» обозначает длительность до настоящего момента."
  },
  {
    id: "b1_72",
    tier: 2,
    type: "audio",
    typeLabel: "Аудирование A2–B1 • Напоминание",
    prompt: "О чём просит собеседник?",
    audioText: "Avísame en cuanto llegues al aeropuerto para ir a recogerte.",
    options: ["Сообщить, как только прилетит в аэропорт, чтобы заехать за ним.", "Купить билеты в аэропорт заранее через интернет.", "Позвонить из отеля после заселения.", "Заказать такси до центрального вокзала."],
    correct: 0,
    explanation: "«Avísame en cuanto llegues al aeropuerto para ir a recogerte» — «en cuanto» = как только; «recoger» = забрать / встретить."
  },
{
    id: "b1_73",
    tier: 2,
    type: "audio",
typeLabel: "Аудирование A2–B1 • Работа",
prompt: "Почему она отказалась от предложения?",
audioText: "Rechazó el puesto porque el horario no le permitía estudiar.",
options: ["График работы не позволял ей учиться.", "Зарплата оказалась ниже, чем она ожидала.", "Офис находился слишком далеко от дома.", "Она нашла более интересную стажировку за границей."],
correct: 0,
explanation: "«Rechazó el puesto porque el horario no le permitía estudiar» — Она отклонила должность, потому что график не позволял ей учиться."
},
{
id: "b1_74",
tier: 2,
type: "audio",
typeLabel: "Аудирование A2–B1 • Ошибка",
prompt: "Что случилось вчера вечером?",
audioText: "Me di cuenta de que había dejado las llaves dentro de casa.",
options: ["Он понял, что оставил ключи внутри дома.", "Он потерял ключи от машины по дороге домой.", "Он забыл закрыть входную дверь на ключ.", "Он нашёл запасные ключи в кармане куртки."],
correct: 0,
explanation: "«Me di cuenta de que había dejado las llaves dentro de casa» — Я осознал, что оставил ключи внутри дома."
},
{
id: "b1_75",
tier: 2,
type: "audio",
typeLabel: "Аудирование A2–B1 • Кино",
prompt: "Какое впечатление оставил фильм?",
audioText: "Aunque la película era un poco larga, mereció mucho la pena verla.",
options: ["Хотя фильм был немного длинным, посмотреть его определённо стоило.", "Фильм оказался слишком скучным и затянутым.", "Они ушли из кинотеатра, не досмотрев до конца.", "Книга была намного интереснее этого фильма."],
correct: 0,
explanation: "«Aunque la película era un poco larga, mereció mucho la pena verla» — «aunque» = хотя; «merecer la pena» = стоить того."
},
{
id: "b1_76",
tier: 2,
type: "audio",
typeLabel: "Аудирование A2–B1 • Встреча",
prompt: "Что произошло с планами на вечер?",
audioText: "Tuvimos que cancelar la cena porque varios amigos se pusieron enfermos.",
options: ["Пришлось отменить ужин, так как несколько друзей заболели.", "Они перенесли ужин на субботу из-за плохой погоды.", "В ресторане не оказалось свободных мест на большую компанию.", "Друзья опоздали на ужин почти на целый час."],
correct: 0,
explanation: "«Tuvimos que cancelar la cena porque varios amigos se pusieron enfermos» — «ponerse enfermo» = заболеть."
},
{
id: "b1_77",
tier: 2,
type: "audio",
typeLabel: "Аудирование A2–B1 • Совет",
prompt: "Что советует говорящий?",
audioText: "No te preocupes tanto por los errores, lo importante es comunicarte.",
options: ["Не переживать так сильно из-за ошибок, главное — общаться.", "Выучить все исключения грамматики перед поездкой.", "Говорить медленнее, чтобы не делать ошибок.", "Записывать каждое новое слово в тетрадь."],
correct: 0,
explanation: "«No te preocupes tanto por los errores, lo importante es comunicarte» — Не переживай так из-за ошибок, главное — общаться."
},
{
id: "b1_78",
tier: 2,
type: "audio",
typeLabel: "Аудирование A2–B1 • Покупки",
prompt: "Почему он решил не покупать эту куртку?",
audioText: "Me quedaba un poco estrecha de hombros y no tenían una talla más.",
options: ["Она была узковата в плечах, а размера побольше не было.", "Ему не понравился цвет и материал подкладки.", "На куртке не работала молния.", "Она не продавалась со скидкой."],
correct: 0,
explanation: "«Me quedaba un poco estrecha de hombros y no tenían una talla más» — «quedar estrecho» = быть узким (об одежде)."
},
{
id: "b1_79",
tier: 2,
type: "audio",
typeLabel: "Аудирование A2–B1 • Привычки",
prompt: "Что изменилось в жизни собеседника?",
audioText: "Desde que trabajo desde casa, ahorro mucho tiempo en transporte.",
options: ["С тех пор как он работает из дома, он экономит много времени на дорогу.", "Он устал работать из дома и хочет вернуться в офис.", "Ему приходится ездить в офис два раза в неделю.", "Теперь он тратит больше времени на дорогу до работы."],
correct: 0,
explanation: "«Desde que trabajo desde casa, ahorro mucho tiempo en transporte» — «desde que» = с тех пор как; «ahorrar» = экономить."
},
{
id: "b1_80",
tier: 2,
type: "audio",
typeLabel: "Аудирование A2–B1 • Итог",
prompt: "Как прошёл экзамен?",
audioText: "Al principio estaba muy nervioso, pero al final todo salió genial.",
options: ["Сначала он сильно нервничал, но в итоге всё прошло отлично.", "Экзамен оказался сложнее, чем он предполагал.", "Он не успел ответить на последние два вопроса.", "Результаты экзамена объявят только на следующей неделе."],
correct: 0,
explanation: "«Al principio estaba muy nervioso, pero al final todo salió genial» — Вначале я очень нервничал, но в конце концов всё вышло отлично."
},
  /* ========================================================================
     ЕЩЁ 10 АУДИО-ВОПРОСОВ: УРОВЕНЬ A0 (tier: 0)
     ======================================================================== */
  {
    id: "a0_audio_36",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Семья",
    prompt: "Послушай фразу и выбери правильный перевод:",
    audioText: "Mi tía vive en una casa grande.",
    options: ["Моя тётя живёт в большом доме.", "Моя сестра работает в новой школе.", "Моя мама гуляет в красивом парке.", "Моя бабушка готовит вкусный суп."],
    correct: 0,
    explanation: "«Mi tía vive en una casa grande» — Моя тётя живёт в большом доме."
  },
  {
    id: "a0_audio_37",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Еда",
    prompt: "Что человек ест на обед?",
    audioText: "Hoy como sopa de verduras y carne.",
    options: ["Овощной суп и мясо", "Рыбу с рисом и салат", "Хлеб с сыром и яйцо", "Яблоко и клубнику"],
    correct: 0,
    explanation: "«Hoy como sopa de verduras y carne» — Сегодня я ем овощной суп и мясо."
  },
  {
    id: "a0_audio_38",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Цвета и вещи",
    prompt: "Какого цвета его куртка?",
    audioText: "Tengo una chaqueta negra muy bonita.",
    options: ["Чёрная", "Синяя", "Серая", "Зелёная"],
    correct: 0,
    explanation: "«Tengo una chaqueta negra muy bonita» — У меня есть очень красивая чёрная куртка."
  },
  {
    id: "a0_audio_39",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Цифры",
    prompt: "Сколько стульев в комнате?",
    audioText: "En la habitación hay seis sillas.",
    options: ["6", "5", "7", "8"],
    correct: 0,
    explanation: "«En la habitación hay seis sillas» — В комнате шесть стульев («seis» = 6)."
  },
  {
    id: "a0_audio_40",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Животные",
    prompt: "Какое животное видит говорящий?",
    audioText: "Mira, un caballo marrón corre en el campo.",
    options: ["Коричневая лошадь бежит по полю.", "Белая корова стоит у реки.", "Маленькая собака играет с мячом.", "Чёрный медведь идёт по лесу."],
    correct: 0,
    explanation: "«Un caballo marrón corre en el campo» — Коричневая лошадь бежит по полю."
  },
  {
    id: "a0_audio_41",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Приветствие",
    prompt: "Что говорит собеседник при встрече?",
    audioText: "Buenas tardes, ¿cómo se llama usted?",
    options: ["Добрый день, как вас зовут?", "Доброе утро, откуда вы?", "Спокойной ночи, до завтра.", "Привет, где ты живёшь?"],
    correct: 0,
    explanation: "«Buenas tardes, ¿cómo se llama usted?» — Добрый день (вечер), как вас зовут?"
  },
  {
    id: "a0_audio_42",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Тело",
    prompt: "Что описывает диктор?",
    audioText: "La niña tiene los ojos azules y el pelo largo.",
    options: ["У девочки голубые глаза и длинные волосы.", "У мальчика карие глаза и короткие волосы.", "У женщины зелёные глаза и красная шляпа.", "У мужчины чёрные волосы и большие руки."],
    correct: 0,
    explanation: "«La niña tiene los ojos azules y el pelo largo» — У девочки голубые глаза и длинные волосы."
  },
  {
    id: "a0_audio_43",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Предметы",
    prompt: "Где находятся ключи?",
    audioText: "Las llaves están dentro de mi bolso.",
    options: ["Внутри моей сумки", "На кухонном столе", "Под стулом в комнате", "Рядом с входной дверью"],
    correct: 0,
    explanation: "«Las llaves están dentro de mi bolso» — Ключи находятся внутри моей сумки."
  },
  {
    id: "a0_audio_44",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Состояние",
    prompt: "Почему человек хочет спать?",
    audioText: "Tengo mucho sueño porque es muy tarde.",
    options: ["Потому что уже очень поздно.", "Потому что он много бегал в парке.", "Потому что на улице холодно.", "Потому что он рано встал утром."],
    correct: 0,
    explanation: "«Tengo mucho sueño porque es muy tarde» — Я очень хочу спать, потому что уже очень поздно."
  },
  {
    id: "a0_audio_45",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Природа",
    prompt: "Что делает человек летом?",
    audioText: "En verano me gusta nadar en el mar.",
    options: ["Плавать в море", "Гулять в горах", "Читать дома", "Ездить на поезде"],
    correct: 0,
    explanation: "«En verano me gusta nadar en el mar» — Летом мне нравится плавать в море."
  },

  /* ========================================================================
     ЕЩЁ 10 АУДИО-ВОПРОСОВ: УРОВЕНЬ A1 (tier: 1)
     ======================================================================== */
  {
    id: "a1_audio_36",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Покупки",
    prompt: "Что спрашивает покупатель в магазине?",
    audioText: "¿Tienen estos zapatos en el número cuarenta?",
    options: ["Есть ли у вас эти туфли сорокового размера?", "Сколько стоит эта пара чёрных туфель?", "Можно ли оплатить покупку картой?", "Во сколько закрывается этот магазин?"],
    correct: 0,
    explanation: "«¿Tienen estos zapatos en el número cuarenta?» — У вас есть эти туфли 40-го размера?"
  },
  {
    id: "a1_audio_37",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Город",
    prompt: "Как дойти до библиотеки?",
    audioText: "Cruza la plaza y gira a la derecha en la primera calle.",
    options: ["Перейти площадь и повернуть направо на первой улице", "Идти прямо до моста и повернуть налево", "Сесть на автобус рядом с вокзалом", "Пройти мимо банка и зайти в парк"],
    correct: 0,
    explanation: "«Cruza la plaza y gira a la derecha en la primera calle» — Перейди площадь и поверни направо на первой улице."
  },
  {
    id: "a1_audio_38",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Кафе",
    prompt: "Что отвечает официант посетителю?",
    audioText: "Lo siento, hoy no nos queda tortilla de patatas.",
    options: ["Извините, сегодня у нас не осталось картофельной тортильи.", "Сейчас принесу меню и стакан холодной воды.", "Свободный столик есть только на террасе.", "Кухня закрывается через пятнадцать минут."],
    correct: 0,
    explanation: "«Hoy no nos queda tortilla de patatas» — Сегодня у нас больше не осталось картофельной тортильи."
  },
  {
    id: "a1_audio_39",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Планы",
    prompt: "Что друзья собираются делать завтра?",
    audioText: "Mañana vamos a alquilar un coche para visitar la costa.",
    options: ["Арендовать машину, чтобы съездить на побережье", "Купить билеты на поезд в столицу", "Пойти пешком в горы с рюкзаками", "Встретиться в аэропорту рано утром"],
    correct: 0,
    explanation: "«Vamos a alquilar un coche para visitar la costa» — Мы собираемся арендовать машину, чтобы посетить побережье."
  },
  {
    id: "a1_audio_40",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Здоровье",
    prompt: "Что советует врач пациенту?",
    audioText: "Tienes que descansar en casa y beber mucha agua.",
    options: ["Отдыхать дома и пить много воды", "Принимать лекарство три раза в день после еды", "Прийти на повторный осмотр в пятницу", "Не выходить на улицу в холодную погоду"],
    correct: 0,
    explanation: "«Tienes que descansar en casa y beber mucha agua» — Тебе нужно отдыхать дома и пить много воды."
  },
  {
    id: "a1_audio_41",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Время",
    prompt: "Когда начинается фильм?",
    audioText: "La película empieza a las diez menos diez de la noche.",
    options: ["В 21:50", "В 22:10", "В 21:10", "В 20:50"],
    correct: 0,
    explanation: "«A las diez menos diez de la noche» — без десяти десять вечера (21:50)."
  },
  {
    id: "a1_audio_42",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Учёба",
    prompt: "Почему ей нравится изучать испанский?",
    audioText: "Estudio español porque quiero viajar por Sudamérica.",
    options: ["Хочет путешествовать по Южной Америке", "Планирует переехать работать в Мадрид", "У неё много друзей из Испании", "Любит смотреть испанские фильмы без перевода"],
    correct: 0,
    explanation: "«Estudio español porque quiero viajar por Sudamérica» — Я учу испанский, потому что хочу путешествовать по Южной Америке."
  },
  {
    id: "a1_audio_43",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Погода",
    prompt: "Какая погода ожидается на выходных?",
    audioText: "El sábado estará nublado, pero el domingo hará buen tiempo.",
    options: ["В субботу будет облачно, а в воскресенье — хорошая погода.", "Оба выходных дня будет идти сильный дождь.", "В субботу будет солнечно, а в воскресенье подует ветер.", "На выходных ожидается сильный мороз."],
    correct: 0,
    explanation: "«El sábado estará nublado, pero el domingo hará buen tiempo» — В субботу будет облачно, но в воскресенье будет хорошая погода."
  },
  {
    id: "a1_audio_44",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Дом",
    prompt: "Что нужно сделать перед выходом из квартиры?",
    audioText: "No olvides cerrar todas las ventanas antes de salir.",
    options: ["Закрыть все окна перед выходом", "Выключить свет на кухне и в коридоре", "Взять с собой зонт и ключи от машины", "Покормить собаку и налить ей воды"],
    correct: 0,
    explanation: "«No olvides cerrar todas las ventanas antes de salir» — Не забудь закрыть все окна перед тем, как выйти."
  },
  {
    id: "a1_audio_45",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Транспорт",
    prompt: "Сколько времени занимает дорога на метро?",
    audioText: "Desde mi casa hasta el centro tardo veinte minutos en metro.",
    options: ["20 минут", "15 минут", "30 минут", "40 минут"],
    correct: 0,
    explanation: "«Tardo veinte minutos en metro» — Дорога на метро занимает у меня двадцать минут."
  },
  /* ========================================================================
     TIER 0: A0 — ФИНАЛЬНЫЕ 22 ВОПРОСА ДО РОВНЫХ 500 (a0_166..183 + 4 аудио)
     ======================================================================== */
  {
    id: "a0_166",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Город",
    prompt: "Как по-испански называется «Улица»?",
    options: ["La calle", "La plaza", "El puente", "El barrio"],
    correct: 0,
    explanation: "«La calle» — улица, «la plaza» — площадь."
  },
  {
    id: "a0_167",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Город",
    prompt: "Что означает слово «El parque»?",
    options: ["Парк", "Магазин", "Школа", "Вокзал"],
    correct: 0,
    explanation: "«El parque» — парк."
  },
  {
    id: "a0_168",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Природа",
    prompt: "Как по-испански будет «Небо»?",
    options: ["El cielo", "La tierra", "El viento", "La nieve"],
    correct: 0,
    explanation: "«El cielo» — небо."
  },
  {
    id: "a0_169",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Природа",
    prompt: "Что означает слово «La lluvia»?",
    options: ["Дождь", "Снег", "Туман", "Мороз"],
    correct: 0,
    explanation: "«La lluvia» — дождь, «la nieve» — снег."
  },
  {
    id: "a0_170",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Как по-испански называется «Картофель»?",
    options: ["La patata", "El tomate", "La cebolla", "La zanahoria"],
    correct: 0,
    explanation: "«La patata» (в Латинской Америке — «la papa») — картофель."
  },
  {
    id: "a0_171",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Что означает слово «La naranja»?",
    options: ["Апельсин", "Лимон", "Виноград", "Персик"],
    correct: 0,
    explanation: "«La naranja» — апельсин (а также оранжевый цвет)."
  },
  {
    id: "a0_172",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Как по-испански сказать «Курица»?",
    options: ["El pollo", "El cerdo", "La oveja", "El pato"],
    correct: 0,
    explanation: "«El pollo» — курица / цыплёнок."
  },
  {
    id: "a0_173",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Одежда",
    prompt: "Что означает слово «La camiseta»?",
    options: ["Футболка", "Пальто", "Носки", "Перчатки"],
    correct: 0,
    explanation: "«La camiseta» — футболка, «la camisa» — рубашка."
  },
  {
    id: "a0_174",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Предметы",
    prompt: "Как по-испански называется «Часы» (наручные или настенные)?",
    options: ["El reloj", "El espejo", "La lámpara", "El cuadro"],
    correct: 0,
    explanation: "«El reloj» — часы."
  },
  {
    id: "a0_175",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Предметы",
    prompt: "Что означает слово «El teléfono»?",
    options: ["Телефон", "Телевизор", "Компьютер", "Фотоаппарат"],
    correct: 0,
    explanation: "«El teléfono» (или «el móvil» в Испании) — телефон."
  },
  {
    id: "a0_176",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Прилагательные",
    prompt: "Как по-испански будет «Лёгкий / простой»?",
    options: ["Fácil", "Difícil", "Largo", "Corto"],
    correct: 0,
    explanation: "«Fácil» — лёгкий / простой, «difícil» — трудный."
  },
  {
    id: "a0_177",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Прилагательные",
    prompt: "Что означает слово «Limpio»?",
    options: ["Чистый", "Грязный", "Пустой", "Полный"],
    correct: 0,
    explanation: "«Limpio» — чистый, «sucio» — грязный."
  },
  {
    id: "a0_178",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Глаголы",
    prompt: "Что означает глагол «Abrir»?",
    options: ["Открывать", "Закрывать", "Покупать", "Продавать"],
    correct: 0,
    explanation: "«Abrir» — открывать, «cerrar» — закрывать."
  },
  {
    id: "a0_179",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Глаголы",
    prompt: "Как по-испански будет «Писать»?",
    options: ["Escribir", "Leer", "Escuchar", "Mirar"],
    correct: 0,
    explanation: "«Escribir» — писать."
  },
  {
    id: "a0_180",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Tener",
    prompt: "Вставь правильную форму глагола «tener» («У нас есть машина»):",
    subprompt: "Nosotros _____ un coche rojo.",
    options: ["tenemos", "tengo", "tienes", "tienen"],
    correct: 0,
    explanation: "Для местоимения «nosotros» (мы) форма глагола «tener» — «tenemos»."
  },
  {
    id: "a0_181",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Vivir",
    prompt: "Вставь правильную форму глагола «vivir» («Они живут в Испании»):",
    subprompt: "Ellos _____ en España.",
    options: ["viven", "vivo", "vives", "vivimos"],
    correct: 0,
    explanation: "Для «ellos / ellas» (они) глаголы на «-ir» имеют окончание «-en»: «viven»."
  },
  {
    id: "a0_182",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Союзы",
    prompt: "Как по-испански будет союз «и» («хлеб и вода»)?",
    subprompt: "Pan _____ agua, por favor.",
    options: ["y", "o", "pero", "ni"],
    correct: 0,
    explanation: "Союз «y» означает «и», а «o» означает «или»."
  },
  {
    id: "a0_183",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Союзы",
    prompt: "Как по-испански сказать «или» («чай или кофе»)?",
    subprompt: "¿Quieres té _____ café?",
    options: ["o", "y", "pero", "con"],
    correct: 0,
    explanation: "Союз «o» переводится как «или»."
  },
  {
    id: "a0_audio_46",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Профессии",
    prompt: "Послушай фразу и выбери правильный перевод:",
    audioText: "Mi padre es profesor en una escuela.",
    options: ["Мой папа работает учителем в школе.", "Мой брат учится в университете.", "Мой дядя работает врачом в больнице.", "Мой друг работает официантом в кафе."],
    correct: 0,
    explanation: "«Mi padre es profesor en una escuela» — Мой отец работает учителем в школе."
  },
  {
    id: "a0_audio_47",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Время",
    prompt: "Который час называет диктор?",
    audioText: "Son las tres de la tarde.",
    options: ["Три часа дня (15:00)", "Два часа дня (14:00)", "Четыре часа дня (16:00)", "Десять часов утра (10:00)"],
    correct: 0,
    explanation: "«Son las tres de la tarde» — Три часа дня."
  },
  {
    id: "a0_audio_48",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Город",
    prompt: "Где гуляют друзья?",
    audioText: "Los amigos caminan por el parque.",
    options: ["Друзья гуляют по парку.", "Друзья сидят в ресторане.", "Друзья едут в автобусе.", "Друзья плавают в море."],
    correct: 0,
    explanation: "«Los amigos caminan por el parque» — Друзья гуляют по парку."
  },
  {
    id: "a0_audio_49",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Покупки",
    prompt: "Что покупает человек?",
    audioText: "Compro tomates y patatas en el mercado.",
    options: ["Помидоры и картофель на рынке", "Яблоки и бананы в магазине", "Хлеб и молоко в булочной", "Рыбу и сыр в супермаркете"],
    correct: 0,
    explanation: "«Compro tomates y patatas en el mercado» — Я покупаю помидоры и картофель на рынке."
  },
  /* ========================================================================
     КОНСТРУКТОР ПРЕДЛОЖЕНИЙ (BUILDER): УРОВЕНЬ A0 (10 шт.)
     ======================================================================== */
  {
    id: "a0_build_1",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • База",
    prompt: "Собери на испанском: «Я хочу пить воду»",
    words: ["agua", "Yo", "pan", "beber", "quiero", "tengo"],
    answer: ["Yo", "quiero", "beber", "agua"],
    explanation: "«Yo quiero beber agua» — Я хочу пить воду."
  },
  {
    id: "a0_build_2",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Семья",
    prompt: "Собери на испанском: «Мою маму зовут Ана»",
    words: ["llama", "Ana", "Mi", "hermana", "madre", "se", "es"],
    answer: ["Mi", "madre", "se", "llama", "Ana"],
    explanation: "«Mi madre se llama Ana» — Мою маму зовут Ана."
  },
  {
    id: "a0_build_3",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Дом",
    prompt: "Собери на испанском: «Большой кот спит в доме»",
    words: ["casa", "grande", "El", "en", "gato", "la", "duerme", "perro"],
    answer: ["El", "gato", "grande", "duerme", "en", "la", "casa"],
    explanation: "«El gato grande duerme en la casa» — Прилагательное «grande» ставится после существительного."
  },
  {
    id: "a0_build_4",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Кафе",
    prompt: "Собери на испанском: «Один кофе с молоком, пожалуйста»",
    words: ["favor", "con", "Un", "por", "leche", "café", "agua", "sin"],
    answer: ["Un", "café", "con", "leche", "por", "favor"],
    explanation: "«Un café con leche, por favor» — Один кофе с молоком, пожалуйста."
  },
  {
    id: "a0_build_5",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Происхождение",
    prompt: "Собери на испанском: «Мы из Испании»",
    words: ["España", "de", "Nosotros", "somos", "estamos", "en", "Ellos"],
    answer: ["Nosotros", "somos", "de", "España"],
    explanation: "Для указания происхождения используется глагол «ser» + предлог «de»: «Nosotros somos de España»."
  },
  {
    id: "a0_build_6",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Цвета",
    prompt: "Собери на испанском: «У меня есть красная машина»",
    words: ["coche", "rojo", "un", "Yo", "tengo", "azul", "soy"],
    answer: ["Yo", "tengo", "un", "coche", "rojo"],
    explanation: "«Yo tengo un coche rojo» — У меня есть красная машина."
  },
  {
    id: "a0_build_7",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Еда",
    prompt: "Собери на испанском: «Мне очень нравится испанский сыр»",
    words: ["queso", "Me", "el", "español", "gusta", "mucho", "pan", "muy"],
    answer: ["Me", "gusta", "mucho", "el", "queso", "español"],
    explanation: "«Me gusta mucho el queso español» — С глаголом «gustar» используется наречие «mucho»."
  },
  {
    id: "a0_build_8",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Предметы",
    prompt: "Собери на испанском: «Книга лежит на столе»",
    words: ["mesa", "está", "El", "de", "libro", "la", "encima", "es", "debajo"],
    answer: ["El", "libro", "está", "encima", "de", "la", "mesa"],
    explanation: "«El libro está encima de la mesa» — Для местоположения используется глагол «estar»."
  },
  {
    id: "a0_build_9",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Отрицание",
    prompt: "Собери на испанском: «Я не говорю по-французски»",
    words: ["francés", "Yo", "hablo", "no", "español", "nunca"],
    answer: ["Yo", "no", "hablo", "francés"],
    explanation: "«Yo no hablo francés» — Отрицательная частица «no» ставится перед глаголом."
  },
  {
    id: "a0_build_10",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Встреча",
    prompt: "Собери на испанском: «Большое спасибо, до завтра»",
    words: ["mañana", "gracias", "Muchas", "hasta", "hoy", "por", "favor"],
    answer: ["Muchas", "gracias", "hasta", "mañana"],
    explanation: "«Muchas gracias, hasta mañana» — Большое спасибо, до завтра."
  },

  /* ========================================================================
     КОНСТРУКТОР ПРЕДЛОЖЕНИЙ (BUILDER): УРОВЕНЬ A1 (20 шт.)
     ======================================================================== */
  {
    id: "a1_build_1",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Город",
    prompt: "Собери на испанском: «Извините, где находится вокзал?»",
    words: ["estación", "está", "Perdone", "la", "dónde", "tren", "de", "es"],
    answer: ["Perdone", "dónde", "está", "la", "estación", "de", "tren"],
    explanation: "«Perdone, ¿dónde está la estación de tren?» — Извините, где находится железнодорожный вокзал?"
  },
  {
    id: "a1_build_2",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Транспорт",
    prompt: "Собери на испанском: «Обычно я езжу на работу на метро»",
    words: ["metro", "trabajo", "voy", "Normalmente", "en", "al", "del", "autobús"],
    answer: ["Normalmente", "voy", "al", "trabajo", "en", "metro"],
    explanation: "«Normalmente voy al trabajo en metro» — «a + el» сливается в «al»."
  },
  {
    id: "a1_build_3",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Ближайшее будущее",
    prompt: "Собери на испанском: «Завтра мы собираемся пойти в кино»",
    words: ["cine", "vamos", "Mañana", "al", "ir", "a", "Hoy", "del"],
    answer: ["Mañana", "vamos", "a", "ir", "al", "cine"],
    explanation: "«Mañana vamos a ir al cine» — Конструкция «ir a + инфинитив» для планов на будущее."
  },
  {
    id: "a1_build_4",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Повседневность",
    prompt: "Собери на испанском: «Каждый день я встаю в семь утра»",
    words: ["siete", "levanto", "Todos", "me", "los", "a", "días", "las", "te"],
    answer: ["Todos", "los", "días", "me", "levanto", "a", "las", "siete"],
    explanation: "«Todos los días me levanto a las siete» — Возвратный глагол «levantarse» с местоимением «me»."
  },
  {
    id: "a1_build_5",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Магазин",
    prompt: "Собери на испанском: «Я предпочитаю платить картой»",
    words: ["tarjeta", "pagar", "Prefiero", "con", "en", "efectivo", "comprar"],
    answer: ["Prefiero", "pagar", "con", "tarjeta"],
    explanation: "«Prefiero pagar con tarjeta» — Платить картой передаётся через предлог «con»."
  },
  {
    id: "a1_build_6",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Здоровье",
    prompt: "Собери на испанском: «Сегодня у меня очень болит голова»",
    words: ["cabeza", "duele", "Hoy", "la", "me", "mucho", "muy", "espalda"],
    answer: ["Hoy", "me", "duele", "mucho", "la", "cabeza"],
    explanation: "«Hoy me duele mucho la cabeza» — Сегодня у меня сильно болит голова."
  },
  {
    id: "a1_build_7",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Направление",
    prompt: "Собери на испанском: «Аптека находится напротив банка»",
    words: ["banco", "está", "La", "del", "farmacia", "enfrente", "al", "es"],
    answer: ["La", "farmacia", "está", "enfrente", "del", "banco"],
    explanation: "«La farmacia está enfrente del banco» — «enfrente de + el» = «enfrente del»."
  },
  {
    id: "a1_build_8",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Погода",
    prompt: "Собери на испанском: «Сегодня очень холодно и идёт дождь»",
    words: ["llueve", "frío", "Hoy", "y", "hace", "mucho", "está", "calor"],
    answer: ["Hoy", "hace", "mucho", "frío", "y", "llueve"],
    explanation: "«Hoy hace mucho frío y llueve» — Сегодня очень холодно и идёт дождь."
  },
  {
    id: "a1_build_9",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Действие сейчас",
    prompt: "Собери на испанском: «Прямо сейчас я учу испанский»",
    words: ["español", "estoy", "Ahora", "estudiando", "mismo", "soy", "estudiar"],
    answer: ["Ahora", "mismo", "estoy", "estudiando", "español"],
    explanation: "«Ahora mismo estoy estudiando español» — Конструкция «estar + герундий» для действия в момент речи."
  },
  {
    id: "a1_build_10",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Ресторан",
    prompt: "Собери на испанском: «Официант, принесите счёт, пожалуйста»",
    words: ["favor", "cuenta", "Camarero", "por", "la", "carta", "el"],
    answer: ["Camarero", "la", "cuenta", "por", "favor"],
    explanation: "«Camarero, la cuenta por favor» — Официант, счёт, пожалуйста."
  },
  {
    id: "a1_build_11",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Расписание",
    prompt: "Собери на испанском: «По понедельникам у меня урок гитары»",
    words: ["guitarra", "tengo", "Los", "de", "lunes", "clase", "En", "El"],
    answer: ["Los", "lunes", "tengo", "clase", "de", "guitarra"],
    explanation: "«Los lunes tengo clase de guitarra» — «По понедельникам» передаётся артиклем «los» без предлога."
  },
  {
    id: "a1_build_12",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Сравнение",
    prompt: "Собери на испанском: «Мадрид больше, чем Валенсия»",
    words: ["Valencia", "grande", "Madrid", "que", "es", "más", "de", "está"],
    answer: ["Madrid", "es", "más", "grande", "que", "Valencia"],
    explanation: "«Madrid es más grande que Valencia» — В сравнении «более ... чем» используется союз «que»."
  },
  {
    id: "a1_build_13",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Просьба",
    prompt: "Собери на испанском: «Можешь говорить помедленнее, пожалуйста?»",
    words: ["despacio", "hablar", "Puedes", "favor", "más", "por", "Puedo", "muy"],
    answer: ["Puedes", "hablar", "más", "despacio", "por", "favor"],
    explanation: "«¿Puedes hablar más despacio, por favor?» — Можешь говорить помедленнее, пожалуйста?"
  },
  {
    id: "a1_build_14",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Умения",
prompt: "Собери на испанском: «Я умею готовить, но не умею танцевать»",
words: ["bailar", "cocinar", "Sé", "no", "pero", "sé", "conozco", "y"],
answer: ["Sé", "cocinar", "pero", "no", "sé", "bailar"],
explanation: "«Sé cocinar, pero no sé bailar» — Для навыков и умений используется глагол «saber»."
},
{
id: "a1_build_15",
tier: 1,
type: "builder",
typeLabel: "Конструктор A1 • Жильё",
prompt: "Собери на испанском: «Я ищу небольшую квартиру рядом с метро»",
words: ["metro", "pequeño", "Busco", "del", "un", "cerca", "piso", "lejos"],
answer: ["Busco", "un", "piso", "pequeño", "cerca", "del", "metro"],
explanation: "«Busco un piso pequeño cerca del metro» — Я ищу небольшую квартиру рядом с метро."
},
{
id: "a1_build_16",
tier: 1,
type: "builder",
typeLabel: "Конструктор A1 • Время",
prompt: "Собери на испанском: «Поезд отправляется в половине десятого»",
words: ["media", "sale", "El", "y", "tren", "las", "a", "nueve", "diez"],
answer: ["El", "tren", "sale", "a", "las", "nueve", "y", "media"],
explanation: "«El tren sale a las nueve y media» — Поезд отправляется в 9:30."
},
{
id: "a1_build_17",
tier: 1,
type: "builder",
typeLabel: "Конструктор A1 • Состояние",
prompt: "Собери на испанском: «Я не голоден, но хочу пить»",
words: ["sed", "hambre", "No", "tengo", "pero", "tengo", "soy", "calor"],
answer: ["No", "tengo", "hambre", "pero", "tengo", "sed"],
explanation: "«No tengo hambre, pero tengo sed» — Я не хочу есть, но хочу пить."
},
{
id: "a1_build_18",
tier: 1,
type: "builder",
typeLabel: "Конструктор A1 • Досуг",
prompt: "Собери на испанском: «Моим друзьям нравится слушать музыку»",
words: ["música", "gusta", "A", "les", "mis", "escuchar", "amigos", "gustan"],
answer: ["A", "mis", "amigos", "les", "gusta", "escuchar", "música"],
explanation: "«A mis amigos les gusta escuchar música» — С инфинитивом «escuchar» глагол «gustar» всегда стоит в единственном числе."
},
{
id: "a1_build_19",
tier: 1,
type: "builder",
typeLabel: "Конструктор A1 • Покупки",
prompt: "Собери на испанском: «Сколько стоят эти чёрные туфли?»",
words: ["negros", "cuestan", "Cuánto", "zapatos", "estos", "cuesta", "este"],
answer: ["Cuánto", "cuestan", "estos", "zapatos", "negros"],
explanation: "«¿Cuánto cuestan estos zapatos negros?» — «Zapatos» во множественном числе требуют «cuestan» и «estos»."
},
{
id: "a1_build_20",
tier: 1,
type: "builder",
typeLabel: "Конструктор A1 • Отпуск",
prompt: "Собери на испанском: «В августе мы едем в Барселону»",
words: ["Barcelona", "vamos", "En", "a", "agosto", "en", "enero", "estamos"],
answer: ["En", "agosto", "vamos", "a", "Barcelona"],
explanation: "«En agosto vamos a Barcelona» — С месяцами используется предлог «en», а с направлением движения — «a»."
},
 /* ========================================================================
     КОНСТРУКТОР ПРЕДЛОЖЕНИЙ (BUILDER): ЕЩЁ 15 НА УРОВЕНЬ A1 (a1_build_21..35)
     ======================================================================== */
  {
    id: "a1_build_21",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Привычки",
    prompt: "Собери на испанском: «Я всегда завтракаю тостами с сыром»",
    words: ["queso", "desayuno", "Siempre", "con", "tostadas", "ceno", "sin"],
    answer: ["Siempre", "desayuno", "tostadas", "con", "queso"],
    explanation: "«Siempre desayuno tostadas con queso» — Я всегда завтракаю тостами с сыром."
  },
  {
    id: "a1_build_22",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Профессии",
    prompt: "Собери на испанском: «Моя мама работает врачом в больнице»",
    words: ["hospital", "trabaja", "Mi", "un", "madre", "en", "es", "médica", "hermana"],
    answer: ["Mi", "madre", "es", "médica", "trabaja", "en", "un", "hospital"],
    explanation: "«Mi madre es médica, trabaja en un hospital» — Перед профессией после «ser» артикль не ставится."
  },
  {
    id: "a1_build_23",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Направление",
    prompt: "Собери на испанском: «Иди прямо и поверни налево»",
    words: ["izquierda", "derecho", "Sigue", "a", "todo", "la", "y", "gira", "derecha"],
    answer: ["Sigue", "todo", "derecho", "y", "gira", "a", "la", "izquierda"],
    explanation: "«Sigue todo derecho y gira a la izquierda» — Иди прямо и поверни налево."
  },
  {
    id: "a1_build_24",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Погода",
    prompt: "Собери на испанском: «Зимой здесь дует сильный ветер»",
    words: ["viento", "aquí", "En", "mucho", "invierno", "hace", "verano", "muy"],
    answer: ["En", "invierno", "aquí", "hace", "mucho", "viento"],
    explanation: "«En invierno aquí hace mucho viento» — Зимой здесь очень ветрено."
  },
  {
    id: "a1_build_25",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Магазин",
    prompt: "Собери на испанском: «Эта куртка слишком дорогая для меня»",
    words: ["mí", "cara", "Esta", "para", "chaqueta", "demasiado", "es", "barata"],
    answer: ["Esta", "chaqueta", "es", "demasiado", "cara", "para", "mí"],
    explanation: "«Esta chaqueta es demasiado cara para mí» — Эта куртка слишком дорогая для меня."
  },
  {
    id: "a1_build_26",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Знакомство",
    prompt: "Собери на испанском: «Я ещё не знаю центр Мадрида»",
    words: ["Madrid", "conozco", "Todavía", "de", "no", "el", "centro", "sé"],
    answer: ["Todavía", "no", "conozco", "el", "centro", "de", "Madrid"],
    explanation: "«Todavía no conozco el centro de Madrid» — Для знакомства с местом используется «conocer»."
  },
  {
    id: "a1_build_27",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Выход",
    prompt: "Собери на испанском: «Не забудь закрыть окна перед выходом»",
    words: ["salir", "cerrar", "No", "de", "olvides", "las", "antes", "ventanas", "puertas"],
    answer: ["No", "olvides", "cerrar", "las", "ventanas", "antes", "de", "salir"],
    explanation: "«No olvides cerrar las ventanas antes de salir» — Не забудь закрыть окна перед тем, как выйти."
  },
  {
    id: "a1_build_28",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Город",
    prompt: "Собери на испанском: «В этом районе есть большой супермаркет»",
    words: ["grande", "un", "En", "hay", "este", "supermercado", "barrio", "está"],
    answer: ["En", "este", "barrio", "hay", "un", "supermercado", "grande"],
    explanation: "«En este barrio hay un supermercado grande» — О наличии объекта впервые сообщает «hay»."
  },
  {
    id: "a1_build_29",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Время",
    prompt: "Собери на испанском: «Музей закрывается в шесть вечера»",
    words: ["tarde", "cierra", "El", "de", "museo", "las", "a", "la", "seis"],
    answer: ["El", "museo", "cierra", "a", "las", "seis", "de", "la", "tarde"],
    explanation: "«El museo cierra a las seis de la tarde» — Музей закрывается в шесть часов вечера."
  },
  {
    id: "a1_build_30",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Встреча",
    prompt: "Собери на испанском: «Во сколько ты приходишь на праздник?»",
    words: ["fiesta", "vienes", "A", "la", "qué", "a", "hora", "vengo"],
    answer: ["A", "qué", "hora", "vienes", "a", "la", "fiesta"],
    explanation: "«¿A qué hora vienes a la fiesta?» — Во сколько ты приходишь на вечеринку?"
  },
  {
    id: "a1_build_31",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Дорога",
    prompt: "Собери на испанском: «Дорога на метро занимает двадцать минут»",
    words: ["metro", "minutos", "Tardo", "en", "veinte", "horas", "Tarda"],
    answer: ["Tardo", "veinte", "minutos", "en", "metro"],
    explanation: "«Tardo veinte minutos en metro» — Глагол «tardar» обозначает затрату времени."
  },
  {
    id: "a1_build_32",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Еда",
    prompt: "Собери на испанском: «На обед я хочу курицу с рисом»",
    words: ["arroz", "quiero", "Para", "con", "comer", "pollo", "cenar", "carne"],
    answer: ["Para", "comer", "quiero", "pollo", "con", "arroz"],
    explanation: "«Para comer quiero pollo con arroz» — На обед я хочу курицу с рисом."
  },
  {
    id: "a1_build_33",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Возраст",
    prompt: "Собери на испанском: «Моему старшему брату двадцать пять лет»",
    words: ["años", "tiene", "Mi","hermano", "veinticinco", "mayor", "trienta", "es"],
    answer: ["Mi", "hermano", "mayor", "tiene", "veinticinco", "años"],
    explanation: "«Mi hermano mayor tiene veinte y cinco (veinticinco) años» — Для возраста используется «tener»."
  },
  {
    id: "a1_build_34",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Учёба",
    prompt: "Собери на испанском: «Я учу испанский, потому что хочу путешествовать»",
    words: ["viajar", "porque", "Estudio", "quiero", "español", "para", "puedo"],
    answer: ["Estudio", "español", "porque", "quiero", "viajar"],
    explanation: "«Estudio español porque quiero viajar» — Я изучаю испанский, потому что хочу путешествовать."
  },
  {
    id: "a1_build_35",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Отдых",
    prompt: "Собери на испанском: «После ужина я немного смотрю сериал»",
    words: ["serie", "veo", "Después", "una", "de", "un", "cenar", "rato", "miro"],
    answer: ["Después", "de", "cenar", "veo", "una", "serie", "un", "rato"],
    explanation: "«Después de cenar veo una serie un rato» — После ужина я немного смотрю сериал."
  },

  /* ========================================================================
     TIER 0: A0 — ЕЩЁ 20 ОБЫЧНЫХ ВОПРОСОВ (a0_184 .. a0_203)
     ======================================================================== */
  {
    id: "a0_184",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Семья",
    prompt: "Как по-испански будет «Двоюродный брат»?",
    options: ["El primo", "El sobrino", "El nieto", "El tío"],
    correct: 0,
    explanation: "«El primo» — двоюродный брат, «la prima» — двоюродная сестра."
  },
  {
    id: "a0_185",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Семья",
    prompt: "Что означает слово «La hija»?",
    options: ["Дочь", "Внучка", "Племянница", "Жена"],
    correct: 0,
    explanation: "«La hija» — дочь, «el hijo» — сын."
  },
  {
    id: "a0_186",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Как по-испански называется «Банан»?",
    options: ["El plátano", "La pera", "La uva", "La sandía"],
    correct: 0,
    explanation: "«El plátano» (в Латинской Америке также «la banana») — банан."
  },
  {
    id: "a0_187",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Что означает слово «La leche»?",
    options: ["Молоко", "Сметана", "Масло", "Йогурт"],
    correct: 0,
    explanation: "«La leche» — молоко."
  },
  {
    id: "a0_188",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Как по-испански сказать «Птица»?",
    options: ["El pájaro", "El pato", "El conejo", "El mono"],
    correct: 0,
    explanation: "«El pájaro» — птица."
  },
  {
    id: "a0_189",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Что означает слово «El caballo»?",
    options: ["Лошадь", "Осёл", "Олень", "Верблюд"],
    correct: 0,
    explanation: "«El caballo» — лошадь."
  },
  {
    id: "a0_190",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Тело",
    prompt: "Как по-испански будет «Нос»?",
    options: ["La nariz", "La oreja", "El ojo", "La frente"],
    correct: 0,
    explanation: "«La nariz» — нос."
  },
  {
    id: "a0_191",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Тело",
    prompt: "Что означает слово «El pie»?",
    options: ["Ступня / нога", "Колено", "Плечо", "Шея"],
    correct: 0,
    explanation: "«El pie» — ступня (во множественном числе — «los pies»)."
  },
  {
    id: "a0_192",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Дом",
    prompt: "Как по-испански называется «Дверь»?",
    options: ["La puerta", "El techo", "La pared", "El suelo"],
    correct: 0,
    explanation: "«La puerta» — дверь."
  },
  {
    id: "a0_193",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Дом",
    prompt: "Что означает слово «El jardín»?",
    options: ["Сад", "Гараж", "Подвал", "Коридор"],
    correct: 0,
    explanation: "«El jardín» — сад."
  },
  {
    id: "a0_194",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Одежда",
    prompt: "Как по-испански будет «Брюки / штаны»?",
options: ["Los pantalones", "Los calcetines", "Los guantes", "Los bolsillos"],
correct: 0,
explanation: "«Los pantalones» — брюки, штаны."
},
{
id: "a0_195",
tier: 0,
type: "translate",
typeLabel: "База A0 • Цвета",
prompt: "Что означает цвет «Amarillo»?",
options: ["Жёлтый", "Оранжевый", "Красный", "Белый"],
correct: 0,
explanation: "«Amarillo» — жёлтый."
},
{
id: "a0_196",
tier: 0,
type: "translate",
typeLabel: "База A0 • Прилагательные",
prompt: "Как по-испански сказать «Сильный»?",
options: ["Fuerte", "Débil", "Joven", "Pobre"],
correct: 0,
explanation: "«Fuerte» — сильный (а также «громкий» о звуке)."
},
{
id: "a0_197",
tier: 0,
type: "translate",
typeLabel: "База A0 • Прилагательные",
prompt: "Что означает слово «Rico» (о еде и о человеке)?",
options: ["Вкусный / богатый", "Горький / бедный", "Сладкий / добрый", "Солёный / злой"],
correct: 0,
explanation: "С глаголом «ser» («es rico») означает «богатый», а с «estar» («está rico») — «очень вкусный»."
},
{
id: "a0_198",
tier: 0,
type: "translate",
typeLabel: "База A0 • Глаголы",
prompt: "Что означает глагол «Comprar»?",
options: ["Покупать", "Готовить", "Искать", "Платить"],
correct: 0,
explanation: "«Comprar» — покупать."
},
{
id: "a0_199",
tier: 0,
type: "translate",
typeLabel: "База A0 • Глаголы",
prompt: "Как по-испански будет «Спать»?",
options: ["Dormir", "Correr", "Cantar", "Bailar"],
correct: 0,
explanation: "«Dormir» — спать."
},
{
id: "a0_200",
tier: 0,
type: "translate",
typeLabel: "База A0 • Время",
prompt: "Что означает слово «Ayer»?",
options: ["Вчера", "Сегодня", "Завтра", "Всегда"],
correct: 0,
explanation: "«Ayer» — вчера, «hoy» — сегодня, «mañana» — завтра."
},
{
id: "a0_201",
tier: 0,
type: "translate",
typeLabel: "База A0 • Время",
prompt: "Как по-испански сказать «Неделя»?",
options: ["La semana", "El mes", "El año", "La hora"],
correct: 0,
explanation: "«La semana» — неделя."
},
{
id: "a0_202",
tier: 0,
type: "grammar",
typeLabel: "Грамматика A0 • Глагол Hablar",
prompt: "Вставь правильную форму глагола «hablar» («Она говорит по-испански»):",
subprompt: "Ella _____ español muy bien.",
options: ["habla", "hablo", "hablas", "hablan"],
correct: 0,
explanation: "Для 3-го лица единственного числа («él / ella / usted») глаголы на «-ar» оканчиваются на «-a»: «habla»."
},
{
id: "a0_203",
tier: 0,
type: "grammar",
typeLabel: "Грамматика A0 • Глагол Comer",
prompt: "Вставь правильную форму глагола «comer» («Вы (друзья) едите фрукты»):",
subprompt: "Vosotros _____ mucha fruta.",
options: ["coméis", "comemos", "comen", "comes"],
correct: 0,
explanation: "Для местоимения «vosotros» (вы, мн. ч.) глаголы на «-er» имеют окончание «-éis»: «coméis»."
},
/* ========================================================================
     КОНСТРУКТОР ПРЕДЛОЖЕНИЙ (BUILDER): УРОВЕНЬ A2–B1 (30 шт.: b1_build_1 .. b1_build_30)
     ======================================================================== */
  {
    id: "b1_build_1",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Прошлое",
    prompt: "Собери на испанском: «Вчера мы ходили в кино с нашими друзьями»",
    words: ["cine", "fuimos", "Ayer", "con", "al", "amigos", "nuestros", "íbamos", "en"],
    answer: ["Ayer", "fuimos", "al", "cine", "con", "nuestros", "amigos"],
    explanation: "«Ayer fuimos al cine con nuestros amigos» — однократное действие в прошлом (Pretérito Indefinido: «fuimos»)."
  },
  {
    id: "b1_build_2",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Imperfecto",
    prompt: "Собери на испанском: «Когда я был ребёнком, я жил в деревне»",
    words: ["vivía", "niño", "Cuando", "pueblo", "era", "el", "en", "fui", "ciudad"],
    answer: ["Cuando", "era", "niño", "vivía", "en", "el", "pueblo"],
    explanation: "«Cuando era niño vivía en el pueblo» — длительное состояние и привычка в прошлом передаются через Imperfecto."
  },
  {
    id: "b1_build_3",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Pretérito Perfecto",
    prompt: "Собери на испанском: «Сегодня утром я уже выпил кофе»",
    words: ["tomado", "Esta", "café", "he", "mañana", "ya", "tomé", "has"],
    answer: ["Esta", "mañana", "ya", "he", "tomado", "café"],
    explanation: "«Esta mañana ya he tomado café» — с маркером «esta mañana» используется Pretérito Perfecto («he tomado»)."
  },
  {
    id: "b1_build_4",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Pluscuamperfecto",
    prompt: "Собери на испанском: «Когда мы пришли, поезд уже ушёл»",
    words: ["tren", "había", "Cuando", "salido", "llegamos", "ya", "el", "ha", "salió"],
    answer: ["Cuando", "llegamos", "el", "tren", "ya", "había", "salido"],
    explanation: "«Cuando llegamos el tren ya había salido» — действие до другого события в прошлом (Pluscuamperfecto: «había salido»)."
  },
  {
    id: "b1_build_5",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Por vs Para",
    prompt: "Собери на испанском: «Я учу испанский, чтобы путешествовать по миру»",
    words: ["viajar", "mundo", "Estudio", "por", "español", "el", "para", "a", "en"],
    answer: ["Estudio", "español", "para", "viajar", "por", "el", "mundo"],
    explanation: "«Estudio español para viajar por el mundo» — цель выражается через «para», а перемещение по пространству — через «por»."
  },
  {
    id: "b1_build_6",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Por vs Para",
    prompt: "Собери на испанском: «Я купил этот подарок для моей сестры»",
    words: ["regalo", "mi", "Compré", "para", "hermana", "este", "por", "esta"],
    answer: ["Compré", "este", "regalo", "para", "mi", "hermana"],
    explanation: "«Compré este regalo para mi hermana» — для указания получателя всегда используется предлог «para»."
  },
  {
    id: "b1_build_7",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Перифразы",
    prompt: "Собери на испанском: «Мы только что вернулись из Испании»",
    words: ["volver", "de", "España", "Acabamos", "de", "a", "Volvemos"],
    answer: ["Acabamos", "de", "volver", "de", "España"],
    explanation: "«Acabamos de volver de España» — конструкция «acabar de + инфинитив» означает «только что сделать что-то»."
  },
  {
    id: "b1_build_8",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Перифразы",
    prompt: "Собери на испанском: «Карлос снова опоздал на работу»",
    words: ["llegar", "tarde", "Carlos", "al", "volvió", "trabajo", "a", "de", "temprano"],
    answer: ["Carlos", "volvió", "a", "llegar", "tarde", "al", "trabajo"],
    explanation: "«Carlos volvió a llegar tarde al trabajo» — конструкция «volver a + инфинитив» передаёт повтор действия («снова»)."
  },
  {
    id: "b1_build_9",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Перифразы",
    prompt: "Собери на испанском: «Я бросил курить два года назад»",
    words: ["fumar", "dos", "Dejé", "años", "de", "hace", "desde", "a"],
    answer: ["Dejé", "de", "fumar", "hace", "dos", "años"],
    explanation: "«Dejé de fumar hace dos años» — «dejar de + инфинитив» означает прекратить действие, а «hace + время» переводится как «назад»."
  },
  {
    id: "b1_build_10",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Длительность",
    prompt: "Собери на испанском: «Она учит испанский уже три года»",
    words: ["años", "estudiando", "Lleva", "español", "tres", "estudia", "Tiene"],
    answer: ["Lleva", "tres", "años", "estudiando", "español"],
    explanation: "«Lleva tres años estudiando español» — для действия, начатого в прошлом и продолжающегося сейчас, используется «llevar + время + герундий»."
  },
  {
    id: "b1_build_11",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Subjuntivo",
    prompt: "Собери на испанском: «Надеюсь, что у тебя будет хорошее путешествие»",
    words: ["tengas", "viaje", "Espero", "un", "que", "buen", "tienes", "bueno"],
    answer: ["Espero", "que", "tengas", "un", "buen", "viaje"],
    explanation: "«Espero que tengas un buen viaje» — после «espero que» при смене субъекта нужен Subjuntivo («tengas»)."
  },
  {
    id: "b1_build_12",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Subjuntivo",
    prompt: "Собери на испанском: «Важно, чтобы вы практиковались каждый день»",
    words: ["practiquéis", "días", "Es", "todos", "importante", "los", "que", "practicáis", "cada"],
    answer: ["Es", "importante", "que", "practiquéis", "todos", "los", "días"],
    explanation: "«Es importante que practiquéis todos los días» — безличная оценка требует Subjuntivo («practiquéis»)."
  },
  {
    id: "b1_build_13",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Subjuntivo",
    prompt: "Собери на испанском: «Я не думаю, что завтра пойдёт дождь»",
    words: ["llueva", "No", "mañana", "creo", "que", "llueve", "ayer"],
    answer: ["No", "creo", "que", "llueva", "mañana"],
    explanation: "«No creo que llueva mañana» — после отрицания мнения («no creo que») ставится Subjuntivo («llueva»)."
  },
  {
    id: "b1_build_14",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Subjuntivo",
    prompt: "Собери на испанском: «Я говорю медленно, чтобы ты меня понял»",
    words: ["para", "entiendas", "Hablo", "me", "despacio", "que", "entiendes", "por"],
    answer: ["Hablo", "despacio", "para", "que", "me", "entiendas"],
    explanation: "«Hablo despacio para que me entiendas» — союз цели «para que» при смене лица требует Subjuntivo."
  },
  {
    id: "b1_build_15",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Subjuntivo",
    prompt: "Собери на испанском: «Когда я приеду в Мадрид, я тебе позвоню»",
    words: ["Madrid", "llamaré", "Cuando", "a", "llegue", "te", "llegaré", "en"],
    answer: ["Cuando", "llegue", "a", "Madrid", "te", "llamaré"],
    explanation: "«Cuando llegue a Madrid te llamaré» — после «cuando» о будущем действии ставится Subjuntivo («llegue»)."
  },
  {
    id: "b1_build_16",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Condicional",
    prompt: "Собери на испанском: «На твоём месте я бы поговорил с начальником»",
    words: ["hablaría", "tú", "Yo", "jefe", "que", "el", "con", "hablo", "a"],
    answer: ["Yo", "que", "tú", "hablaría", "con", "el", "jefe"],
    explanation: "«Yo que tú hablaría con el jefe» — совет в условном наклонении («hablaría»)."
  },
  {
    id: "b1_build_17",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Condicional",
    prompt: "Собери на испанском: «Я бы хотел забронировать столик на двоих»",
    words: ["mesa", "dos", "Querría", "para", "reservar", "una", "por", "un"],
    answer: ["Querría", "reservar", "una", "mesa", "para", "dos"],
    explanation: "«Querría reservar una mesa para dos» — вежливая просьба через Condicional Simple."
  },
  {
    id: "b1_build_18",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Futuro Simple",
    prompt: "Собери на испанском: «В следующем году у нас будет больше времени»",
    words: ["tendremos", "tiempo", "El", "más", "próximo", "año", "tuvimos", "menos"],
    answer: ["El", "próximo", "año", "tendremos", "más", "tiempo"],
    explanation: "«El próximo año tendremos más tiempo» — неправильная основа будущего времени «tendr-» от глагола «tener»."
  },
  {
    id: "b1_build_19",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Местоимения",
    prompt: "Собери на испанском: «Я подарю её (книгу) своему брату»",
    words: ["regalaré", "hermano", "Se", "mi", "la", "a", "Le", "lo"],
    answer: ["Se", "la", "regalaré", "a", "mi", "hermano"],
    explanation: "«Se la regalaré a mi hermano» — перед «lo/la» местоимение «le» всегда меняется на «se»."
  },
  {
    id: "b1_build_20",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Условие",
    prompt: "Собери на испанском: «Если будет хорошая погода, мы пойдём на пляж»",
    words: ["tiempo", "playa", "Si", "iremos", "hace", "la", "buen", "a", "haga", "en"],
    answer: ["Si", "hace", "buen", "tiempo", "iremos", "a", "la", "playa"],
    explanation: "«Si hace buen tiempo iremos a la playa» — в реальном условии после «si» используется Presente de Indicativo («hace»)."
  },
  {
    id: "b1_build_21",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Ser vs Estar",
    prompt: "Собери на испанском: «Этот банан всё ещё очень зелёный (неспелый)»",
    words: ["todavía", "verde", "Este", "muy", "plátano", "está", "es", "esta"],
    answer: ["Este", "plátano", "todavía", "está", "muy", "verde"],
    explanation: "«Este plátano todavía está muy verde» — значение «неспелый» (временное состояние) требует глагола «estar»."
  },
  {
    id: "b1_build_22",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Imperativo",
    prompt: "Собери на испанском: «Скажи мне всю правду прямо сейчас»",
    words: ["verdad", "mismo", "Dime", "la", "toda", "ahora", "Digas", "todo"],
    answer: ["Dime", "toda", "la", "verdad", "ahora", "mismo"],
    explanation: "«Dime toda la verdad ahora mismo» — в утвердительном приказе на «tú» местоимение присоединяется к глаголу («di + me»)."
  },
  {
    id: "b1_build_23",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Отрицательный Imperativo",
    prompt: "Собери на испанском: «Не выходи из дома без пальто»",
    words: ["casa", "abrigo", "No", "sin", "salgas", "de", "sal", "con"],
    answer: ["No", "salgas", "de", "casa", "sin", "abrigo"],
    explanation: "«No salgas de casa sin abrigo» — отрицательное повелительное наклонение строится через Subjuntivo («no salgas»)."
  },
  {
    id: "b1_build_24",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Устойчивые фразы",
    prompt: "Собери на испанском: «Я понял, что забыл ключи»",
    words: ["cuenta", "olvidé", "Me", "que", "di", "llaves", "de", "las", "daba", "los"],
    answer: ["Me", "di", "cuenta", "de", "que", "olvidé", "las", "llaves"],
    explanation: "«Me di cuenta de que olvidé las llaves» — оборот «darse cuenta de que» означает «осознать / понять, что»."
  },
  {
    id: "b1_build_25",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Уступка",
    prompt: "Собери на испанском: «Хотя фильм был длинным, мне он очень понравился»",
    words: ["película", "larga", "Aunque", "gustó", "la", "mucho", "era", "me", "estaba", "muy"],
    answer: ["Aunque", "la", "película", "era", "larga", "me", "gustó", "mucho"],
    explanation: "«Aunque la película era larga me gustó mucho» — реальный факт после «aunque» ставится в изъявительном наклонении."
  },
  {
    id: "b1_build_26",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Союзы времени",
    prompt: "Собери на испанском: «Позвони мне, как только приедешь в отель»",
    words: ["cuanto", "hotel", "Llámame", "al", "en", "llegues", "llegas", "del"],
    answer: ["Llámame", "en", "cuanto", "llegues", "al", "hotel"],
    explanation: "«Llámame en cuanto llegues al hotel» — после «en cuanto» при отсылке к будущему нужен Subjuntivo («llegues»)."
  },
  {
    id: "b1_build_27",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Пожелания",
    prompt: "Собери на испанском: «Хоть бы завтра не пошёл дождь на экскурсии»",
    words: ["llueva", "excursión", "Ojalá", "en", "no", "la", "mañana", "llueve", "ayer"],
    answer: ["Ojalá", "no", "llueva", "mañana", "en", "la", "excursión"],
    explanation: "«Ojalá no llueva mañana en la excursión» — после «ojalá» всегда используется Subjuntivo."
  },
  {
    id: "b1_build_28",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Предложные глаголы",
    prompt: "Собери на испанском: «Я всегда мечтал жить рядом с морем»",
    words: ["soñado", "vivir", "Siempre", "mar", "he", "cerca", "con", "del", "de", "lejos"],
    answer: ["Siempre", "he", "soñado", "con", "vivir", "cerca", "del", "mar"],
    explanation: "«Siempre he soñado con vivir cerca del mar» — глагол «soñar» в значении «мечтать о» требует предлога «con»."
  },
  {
    id: "b1_build_29",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Предложные глаголы",
    prompt: "Собери на испанском: «Ты помнишь имя нашего учителя?»",
    words: ["nombre", "profesor", "Te", "nuestro", "acuerdas", "de", "del", "al", "nuestra"],
    answer: ["Te", "acuerdas", "del", "nombre", "de", "nuestro", "profesor"],
    explanation: "«¿Te acuerdas del nombre de nuestro profesor?» — глагол «acordarse» требует предлог «de» («de + el» = «del»)."
  },
  {
    id: "b1_build_30",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Косвенная речь",
    prompt: "Собери на испанском: «Он сказал мне, что придёт на встречу завтра»",
    words: ["vendría", "reunión", "Me", "mañana", "dijo", "la", "que", "a", "dice", "en"],
    answer: ["Me", "dijo", "que", "vendría", "a", "la", "reunión", "mañana"],
    explanation: "«Me dijo que vendría a la reunión mañana» — при передаче будущих планов в косвенной речи в прошлом используется Condicional («vendría»)."
  },

  /* ========================================================================
     TIER 0: A0 — НОВЫЕ 25 ЗАДАНИЙ ОБЫЧНОГО ТИПА (a0_204 .. a0_228)
     ======================================================================== */
  {
    id: "a0_204",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цифры",
    prompt: "Как по-испански будет число «11»?",
    options: ["Once", "Doce", "Quince", "Veinte"],
    correct: 0,
    explanation: "«Once» — одиннадцать (11)."
  },
  {
    id: "a0_205",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цифры",
    prompt: "Какое число означает слово «Doce»?",
    options: ["12", "10", "14", "20"],
    correct: 0,
    explanation: "«Doce» — двенадцать (12)."
  },
  {
    id: "a0_206",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цифры",
    prompt: "Как по-испански сказать «20»?",
    options: ["Veinte", "Diez", "Quince", "Treinta"],
    correct: 0,
    explanation: "«Veinte» — двадцать (20)."
  },
  {
    id: "a0_207",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Времена года",
    prompt: "Какое время года по-испански называется «La primavera»?",
    options: ["Весна", "Осень", "Зима", "Лето"],
    correct: 0,
    explanation: "«La primavera» — весна."
  },
  {
    id: "a0_208",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Времена года",
    prompt: "Как по-испански будет «Осень»?",
    options: ["El otoño", "El verano", "El invierno", "La primavera"],
    correct: 0,
    explanation: "«El otoño» — осень."
  },
  {
    id: "a0_209",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Что означает слово «El tomate»?",
    options: ["Помидор", "Огурец", "Лук", "Морковь"],
    correct: 0,
    explanation: "«El tomate» — помидор / томат."
  },
  {
    id: "a0_210",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Как по-испански называется «Мороженое»?",
    options: ["El helado", "El pastel", "El chocolate", "La galleta"],
    correct: 0,
    explanation: "«El helado» — мороженое."
  },
  {
    id: "a0_211",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Что означает слово «La sal»?",
    options: ["Соль", "Сахар", "Перец", "Масло"],
    correct: 0,
    explanation: "«La sal» — соль (женского рода)."
  },
  {
    id: "a0_212",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Как по-испански будет «Кролик»?",
    options: ["El conejo", "El cerdo", "La oveja", "El león"],
    correct: 0,
    explanation: "«El conejo» — кролик."
  },
  {
    id: "a0_213",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Что означает слово «El león»?",
    options: ["Лев", "Тигр", "Слон", "Обезьяна"],
    correct: 0,
    explanation: "«El león» — лев."
  },
  {
    id: "a0_214",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Одежда",
    prompt: "Как по-испански называется «Юбка»?",
    options: ["La falda", "La camisa", "La gorra", "La corbata"],
    correct: 0,
    explanation: "«La falda» — юбка."
  },
  {
    id: "a0_215",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Одежда",
    prompt: "Что означает слово «Las gafas»?",
    options: ["Очки", "Перчатки", "Носки", "Сапоги"],
    correct: 0,
    explanation: "«Las gafas» (в Испании) — очки."
  },
  {
    id: "a0_216",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Тело",
    prompt: "Как по-испански сказать «Ухо»?",
    options: ["La oreja", "La boca", "La nariz", "La frente"],
    correct: 0,
    explanation: "«La oreja» — ухо."
  },
  {
    id: "a0_217",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Тело",
    prompt: "Что означает слово «El brazo»?",
    options: ["Рука (от плеча до кисти)", "Нога", "Спина", "Шея"],
    correct: 0,
    explanation: "«El brazo» — рука целиком, а «la mano» — кисть руки."
  },
  {
    id: "a0_218",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Дом",
    prompt: "Что означает слово «El espejo»?",
    options: ["Зеркало", "Шкаф", "Ковёр", "Подушка"],
    correct: 0,
    explanation: "«El espejo» — зеркало."
  },
  {
    id: "a0_219",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Природа",
    prompt: "Как по-испански будет «Гора»?",
    options: ["La montaña", "El río", "El bosque", "La isla"],
    correct: 0,
    explanation: "«La montaña» — гора."
  },
  {
    id: "a0_220",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Природа",
    prompt: "Что означает слово «El río»?",
    options: ["Река", "Озеро", "Море", "Водопад"],
    correct: 0,
    explanation: "«El río» — река."
  },
  {
    id: "a0_221",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Местоимения",
    prompt: "Как переводится местоимение «Ellas»?",
    options: ["Они (только женщины)", "Мы", "Она", "Вы"],
    correct: 0,
    explanation: "«Ellas» — они (женский род), «ellos» — они (мужской или смешанный род)."
  },
  {
    id: "a0_222",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Leer",
    prompt: "Вставь правильную форму глагола «leer» («Я читаю газету»):",
    subprompt: "Yo _____ el periódico por la mañana.",
    options: ["leo", "lees", "lee", "leemos"],
    correct: 0,
    explanation: "Для местоимения «yo» форма глагола «leer» — «leo»."
  },
  {
    id: "a0_223",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Beber",
    prompt: "Вставь правильную форму глагола «beber» («Ты пьёшь молоко?»):",
    subprompt: "¿Tú _____ leche todos los días?",
    options: ["bebes", "bebo", "bebe", "bebemos"],
    correct: 0,
    explanation: "Для «tú» глаголы на «-er» имеют окончание «-es»: «bebes»."
  },
  {
    id: "a0_224",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Род существительных",
    prompt: "Выбери правильный артикль для слова «agua» (вода в ед. числе):",
    subprompt: "_____ agua fría está en la mesa.",
    options: ["El", "La", "Los", "Unas"],
    correct: 0,
    explanation: "Хотя «agua» женского рода («agua fría»), перед ударным «a-» в единственном числе ставится артикль «el» («el agua»)."
  },
  {
    id: "a0_225",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Множественное число",
    prompt: "Как будет «города» во множественном числе от «la ciudad»?",
    options: ["Las ciudades", "Los ciudades", "Las ciudads", "Las ciudad"],
    correct: 0,
    explanation: "К существительным на согласную во множественном числе добавляется окончание «-es»: «las ciudades»."
  },
  {
    id: "a0_226",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Предметы",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <circle cx="42" cy="45" r="14" fill="none" stroke="#fbbf24" stroke-width="5"/>
            <line x1="56" y1="45" x2="104" y2="45" stroke="#fbbf24" stroke-width="5" stroke-linecap="round"/>
            <line x1="86" y1="45" x2="86" y2="57" stroke="#fbbf24" stroke-width="5" stroke-linecap="round"/>
            <line x1="98" y1="45" x2="98" y2="60" stroke="#fbbf24" stroke-width="5" stroke-linecap="round"/>
          </svg>`,
    prompt: "Что изображено на картинке?",
    options: ["La llave", "La puerta", "El reloj", "El teléfono"],
    correct: 0,
    explanation: "На картинке ключ — «la llave»."
  },
  {
    id: "a0_227",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Еда",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <polygon points="50,44 80,44 65,80" fill="#d97706"/>
            <circle cx="65" cy="34" r="15" fill="#fb7185"/>
            <circle cx="56" cy="40" r="10" fill="#fde047"/>
            <circle cx="74" cy="40" r="10" fill="#f8fafc"/>
          </svg>`,
    prompt: "Как по-испански называется этот десерт?",
    options: ["El helado", "El queso", "El pan", "La sopa"],
    correct: 0,
    explanation: "Рожок мороженого — «el helado»."
  },
  {
    id: "a0_228",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Часы",
    svg: `<svg width="110" height="100" viewBox="0 0 110 100">
            <circle cx="55" cy="50" r="40" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
            <text x="55" y="21" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">12</text>
            <text x="85" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">3</text>
            <text x="55" y="85" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">6</text>
            <text x="25" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">9</text>
            <line x1="55" y1="50" x2="55" y2="26" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/>
            <line x1="55" y1="50" x2="55" y2="20" stroke="#f1f5f9" stroke-width="2.5" stroke-linecap="round"/>
            <circle cx="55" cy="50" r="3.5" fill="#38bdf8"/>
          </svg>`,
    prompt: "Который час показывают часы?",
    options: ["Son las doce", "Son las seis", "Son las tres", "Son las nueve"],
    correct: 0,
    explanation: "Обе стрелки показывают на 12 — «Son las doce»."
  },

  /* ========================================================================
     TIER 1: A1 — НОВЫЕ 25 ЗАДАНИЙ ОБЫЧНОГО ТИПА (a1_144 .. a1_168)
     ======================================================================== */
  {
    id: "a1_144",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Месяцы",
    prompt: "Какой месяц по-испански называется «Febrero»?",
    options: ["Февраль", "Январь", "Март", "Апрель"],
    correct: 0,
    explanation: "«Febrero» — февраль."
  },
  {
    id: "a1_145",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Месяцы",
    prompt: "Как по-испански будет «Декабрь»?",
    options: ["Diciembre", "Noviembre", "Octubre", "Septiembre"],
    correct: 0,
    explanation: "«Diciembre» — декабрь."
  },
  {
    id: "a1_146",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Числительные",
    prompt: "Какое число означает слово «Cuarenta»?",
    options: ["40", "14", "50", "400"],
    correct: 0,
    explanation: "«Cuarenta» — сорок (40), а четырнадцать — «catorce»."
  },
  {
    id: "a1_147",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Числительные",
    prompt: "Как по-испански сказать «1000»?",
    options: ["Mil", "Cien", "Ciento", "Millón"],
    correct: 0,
    explanation: "«Mil» — тысяча (1000)."
  },
  {
    id: "a1_148",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Отель",
    prompt: "Что означает фраза «Quiero reservar una habitación doble»?",
    options: [
      "Я хочу забронировать двухместный номер",
      "Я хочу оплатить счёт за номер",
      "Где находится лифт в отеле?",
      "Мне нужен ключ от комнаты"
    ],
    correct: 0,
    explanation: "«Reservar una habitación doble» — забронировать двухместный номер."
  },
  {
    id: "a1_149",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Путешествия",
    prompt: "Что означает слово «La maleta»?",
    options: ["Чемодан", "Билет", "Паспорт", "Остановка"],
    correct: 0,
    explanation: "«La maleta» — чемодан (или «el equipaje» — багаж)."
  },
  {
    id: "a1_150",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Путешествия",
    prompt: "Как в кассе попросить «Билет туда и обратно»?",
    options: [
      "Un billete de ida y vuelta",
      "Un billete solo de ida",
      "Una mesa para dos personas",
      "Un mapa del centro"
    ],
    correct: 0,
    explanation: "«De ida y vuelta» — туда и обратно; «solo de ida» — только в одну сторону."
  },
  {
    id: "a1_151",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Ресторан",
    prompt: "Что такое «El postre» в меню ресторана?",
    options: ["Десерт", "Закуска", "Главное блюдо", "Напиток"],
    correct: 0,
    explanation: "«El postre» — десерт."
  },
  {
    id: "a1_152",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Погода",
    prompt: "Что означает выражение «Hay niebla»?",
    options: ["Туманно (стоит туман)", "Идёт град", "Очень душно", "Светит яркое солнце"],
    correct: 0,
    explanation: "«La niebla» — туман, «hay niebla» — на улице туман."
  },
  {
    id: "a1_153",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Погода",
    prompt: "Как перевести фразу «Hay tormenta»?",
    options: ["Гроза (идёт буря)", "Солнечно", "Морозно", "Безветренно"],
    correct: 0,
    explanation: "«La tormenta» — гроза / буря."
  },
  {
    id: "a1_154",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Распорядок",
    prompt: "Что означает глагол «Desayunar»?",
    options: ["Завтракать", "Обедать", "Ужинать", "Просыпаться"],
    correct: 0,
    explanation: "«Desayunar» — завтракать, «almorzar / comer» — обедать, «cenar» — ужинать."
  },
  {
    id: "a1_155",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Покупки",
    prompt: "Что означает табличка «Abierto» на двери магазина?",
    options: ["Открыто", "Закрыто", "Распродажа", "Вход"],
    correct: 0,
    explanation: "«Abierto» — открыто, «cerrado» — закрыто."
  },
  {
    id: "a1_156",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Глагол Ver",
    prompt: "Выбери правильную форму глагола «ver» (видеть) для «yo»:",
    subprompt: "Desde mi ventana _____ el parque.",
    options: ["veo", "vo", "ves", "vemos"],
    correct: 0,
    explanation: "У глагола «ver» для «yo» особая форма «veo»."
  },
  {
    id: "a1_157",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Глагол Dar",
    prompt: "Выбери правильную форму глагола «dar» (давать) для «yo»:",
    subprompt: "Siempre _____ un paseo por la tarde.",
    options: ["doy", "do", "das", "damos"],
    correct: 0,
    explanation: "Форма 1-го лица ед. числа от «dar» — «doy» («dar un paseo» — гулять)."
  },
  {
    id: "a1_158",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Глагол Jugar",
    prompt: "Выбери правильную форму глагола «jugar» (играть):",
    subprompt: "Los niños _____ al fútbol en el jardín.",
    options: ["juegan", "jugan", "juega", "jugamos"],
    correct: 0,
    explanation: "В глаголе «jugar» корневая «u» переходит в «ue»: «ellos juegan»."
  },
  {
    id: "a1_159",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Глагол Empezar",
    prompt: "Выбери правильную форму глагола «empezar» (начинаться):",
    subprompt: "La película _____ a las ocho.",
    options: ["empieza", "empeza", "empiezan", "empiezo"],
    correct: 0,
    explanation: "В глаголе «empezar» корневая «e» переходит в «ie»: «la película empieza»."
  },
  {
    id: "a1_160",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Глагол Pedir",
    prompt: "Выбери правильную форму глагола «pedir» (просить / заказывать):",
    subprompt: "Yo siempre _____ una ensalada.",
    options: ["pido", "pedo", "pides", "pedimos"],
    correct: 0,
    explanation: "В глаголе «pedir» корневая «e» меняется на «i»: «yo pido»."
  },
  {
    id: "a1_161",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Притяжательные",
    prompt: "Вставь правильное притяжательное слово («наша»):",
    subprompt: "_____ casa está cerca del centro.",
    options: ["Nuestra", "Nuestro", "Nuestros", "Mi"],
    correct: 0,
    explanation: "«Casa» — женский род ед. числа, поэтому нужна форма «Nuestra»."
  },
  {
    id: "a1_162",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Указательные",
    prompt: "Как сказать «тот дом (далеко)» (casa — женский род)?",
    subprompt: "_____ casa blanca es de mis abuelos.",
    options: ["Aquella", "Aquel", "Esta", "Ese"],
    correct: 0,
    explanation: "Для далёких объектов женского рода ед. числа используется «aquella»."
  },
  {
    id: "a1_163",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Сравнение",
    prompt: "Вставь правильное слово в сравнении равенства («Он такой же высокий, как брат»):",
    subprompt: "Carlos es _____ alto como su hermano.",
    options: ["tan", "tanto", "más", "muy"],
    correct: 0,
    explanation: "Перед прилагательным в сравнении «такой же ... как» используется неизменяемое «tan ... como»."
  },
  {
    id: "a1_164",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Неправильные сравнения",
    prompt: "Как сказать «лучше» в сравнении («Этот фильм лучше, чем тот»)?",
    subprompt: "Esta película es _____ que la otra.",
    options: ["mejor", "más bueno", "peor", "mayor"],
    correct: 0,
    explanation: "Вместо «más bueno» в испанском используется особая форма «mejor» (лучше)."
  },
  {
    id: "a1_165",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Возвратные глаголы",
    prompt: "Выбери правильную форму глагола «ducharse» (принимать душ):",
    subprompt: "Por las mañanas nosotros _____ antes de desayunar.",
    options: ["nos duchamos", "se duchan", "me ducho", "os ducháis"],
    correct: 0,
    explanation: "Для местоимения «nosotros» возвратная частица — «nos»: «nos duchamos»."
  },
  {
    id: "a1_166",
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
    options: ["Son las cuatro y media", "Son las seis y cuarto", "Son las tres en punto", "Son las cinco menos cuarto"],
    correct: 0,
    explanation: "Часовая стрелка между 4 и 5, минутная на 6 — «Son las cuatro y media» (4:30)."
  },
  {
    id: "a1_167",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Путешествия",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <path d="M50 25 V16 H80 V25" fill="none" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
            <rect x="30" y="25" width="70" height="48" rx="8" fill="#0284c7"/>
            <line x1="48" y1="25" x2="48" y2="73" stroke="#38bdf8" stroke-width="3"/>
            <line x1="82" y1="25" x2="82" y2="73" stroke="#38bdf8" stroke-width="3"/>
            <circle cx="42" cy="77" r="4" fill="#0f172a"/>
            <circle cx="88" cy="77" r="4" fill="#0f172a"/>
          </svg>`,
    prompt: "Что изображено на картинке?",
    options: ["La maleta", "El billete", "El pasaporte", "La tienda"],
    correct: 0,
    explanation: "«La maleta» — дорожный чемодан."
  },
  {
    id: "a1_168",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Знак",
    svg: `<svg width="120" height="96" viewBox="0 0 120 96">
            <rect x="12" y="26" width="96" height="44" rx="8" fill="#1e293b" stroke="#ef4444" stroke-width="3"/>
            <text x="60" y="54" fill="#ef4444" font-size="14" font-weight="bold" text-anchor="middle">CERRADO</text>
          </svg>`,
    prompt: "Что означает табличка «CERRADO» на двери?",
    options: ["Закрыто", "Открыто", "Вход", "Скидки"],
    correct: 0,
    explanation: "«Cerrado» — закрыто, «abierto» — открыто."
  },
/* ========================================================================
     TIER 0: A0 — ЕЩЁ 25 НОВЫХ ЗАДАНИЙ (a0_229 .. a0_253)
     ======================================================================== */
  {
    id: "a0_229",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цифры",
    prompt: "Как по-испански будет число «13»?",
    options: ["Trece", "Doce", "Catorce", "Treinta"],
    correct: 0,
    explanation: "«Trece» — тринадцать (13)."
  },
  {
    id: "a0_230",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цифры",
    prompt: "Какое число означает слово «Quince»?",
    options: ["15", "5", "14", "50"],
    correct: 0,
    explanation: "«Quince» — пятнадцать (15)."
  },
  {
    id: "a0_231",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Как по-испански называется «Салат»?",
    options: ["La ensalada", "La sopa", "La fruta", "La carne"],
    correct: 0,
    explanation: "«La ensalada» — салат."
  },
  {
    id: "a0_232",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Фрукты",
    prompt: "Что означает слово «La pera»?",
    options: ["Груша", "Вишня", "Слива", "Дыня"],
    correct: 0,
    explanation: "«La pera» — груша."
  },
  {
    id: "a0_233",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Как по-испански будет «Печенье»?",
    options: ["La galleta", "El pastel", "El pan", "El queso"],
    correct: 0,
    explanation: "«La galleta» — печенье."
  },
  {
    id: "a0_234",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Напитки",
    prompt: "Что означает слово «La cerveza»?",
    options: ["Пиво", "Вино", "Сок", "Лимонад"],
    correct: 0,
    explanation: "«La cerveza» — пиво."
  },
  {
    id: "a0_235",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Как по-испански будет «Свинья / поросёнок»?",
    options: ["El cerdo", "La cabra", "El zorro", "El lobo"],
    correct: 0,
    explanation: "«El cerdo» — свинья (а также свинина в меню)."
  },
  {
    id: "a0_236",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Что означает слово «El pato»?",
    options: ["Утка", "Гусь", "Лебедь", "Орёл"],
    correct: 0,
    explanation: "«El pato» — утка."
  },
  {
    id: "a0_237",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Как по-испански сказать «Овца»?",
    options: ["La oveja", "La vaca", "La rata", "La rana"],
    correct: 0,
    explanation: "«La oveja» — овца."
  },
  {
    id: "a0_238",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Одежда",
    prompt: "Что означает слово «El abrigo»?",
    options: ["Пальто", "Свитер", "Шарф", "Кепка"],
    correct: 0,
    explanation: "«El abrigo» — тёплое пальто."
  },
  {
    id: "a0_239",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Одежда",
    prompt: "Как по-испански будут «Носки»?",
    options: ["Los calcetines", "Los guantes", "Los zapatos", "Los pantalones"],
    correct: 0,
    explanation: "«Los calcetines» — носки."
  },
  {
    id: "a0_240",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Тело",
    prompt: "Как по-испански будет «Зуб»?",
    options: ["El diente", "El dedo", "El cuello", "El hombro"],
    correct: 0,
    explanation: "«El diente» — зуб (мн. ч. — «los dientes»)."
  },
  {
    id: "a0_241",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Тело",
    prompt: "Что означает слово «La pierna»?",
    options: ["Нога (от бедра до стопы)", "Спина", "Колено", "Ладонь"],
    correct: 0,
    explanation: "«La pierna» — нога целиком, «el pie» — ступня."
  },
  {
    id: "a0_242",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Дом",
    prompt: "Как по-испански называется «Диван»?",
    options: ["El sofá", "El sillón", "La cama", "La mesa"],
    correct: 0,
    explanation: "«El sofá» — диван."
  },
  {
    id: "a0_243",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Дом",
    prompt: "Что означает слово «La lámpara»?",
    options: ["Лампа / светильник", "Штора", "Полка", "Картина"],
    correct: 0,
    explanation: "«La lámpara» — лампа."
  },
  {
    id: "a0_244",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Природа",
    prompt: "Как по-испански сказать «Лес»?",
    options: ["El bosque", "El campo", "El desierto", "El valle"],
    correct: 0,
    explanation: "«El bosque» — лес."
  },
  {
    id: "a0_245",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Природа",
    prompt: "Что означает слово «La isla»?",
    options: ["Остров", "Берег", "Озеро", "Волна"],
    correct: 0,
    explanation: "«La isla» — остров (буква s читается)."
  },
  {
    id: "a0_246",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Транспорт",
    prompt: "Как по-испански будет «Корабль / лодка»?",
    options: ["El barco", "El tren", "El metro", "El camión"],
    correct: 0,
    explanation: "«El barco» — корабль или лодка."
  },
  {
    id: "a0_247",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Прилагательные",
    prompt: "Что означает слово «Alto» (о человеке или здании)?",
    options: ["Высокий", "Низкий", "Широкий", "Тонкий"],
    correct: 0,
    explanation: "«Alto» — высокий, «bajo» — низкий."
  },
  {
    id: "a0_248",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Глаголы",
    prompt: "Что означает глагол «Correr»?",
    options: ["Бегать", "Прыгать", "Плавать", "Гулять"],
    correct: 0,
    explanation: "«Correr» — бегать / бежать."
  },
  {
    id: "a0_249",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Местоимения",
    prompt: "Как по-испански будет местоимение «Она»?",
    options: ["Ella", "Él", "Usted", "Ellas"],
    correct: 0,
    explanation: "«Ella» (читается «эйя») — она."
  },
  {
    id: "a0_250",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Tener",
    prompt: "Вставь правильную форму глагола «tener» («У тебя есть велосипед?»):",
    subprompt: "¿Tú _____ una bicicleta?",
    options: ["tienes", "tengo", "tiene", "tenemos"],
    correct: 0,
    explanation: "Для «tú» глагол «tener» имеет форму «tienes»."
  },
  {
    id: "a0_251",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Vivir",
    prompt: "Вставь правильную форму глагола «vivir» («Я живу здесь»):",
    subprompt: "Yo _____ en esta calle.",
    options: ["vivo", "vives", "vive", "vivimos"],
    correct: 0,
    explanation: "Для местоимения «yo» в настоящем времени глаголы заканчиваются на «-o»: «yo vivo»."
  },
  {
    id: "a0_252",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Исключения рода",
    prompt: "Выбери правильный артикль для слова «mapa» (карта города — исключение!):",
    subprompt: "Necesito _____ mapa de Barcelona.",
    options: ["el", "la", "las", "unas"],
    correct: 0,
    explanation: "Слово «el mapa» мужского рода, несмотря на окончание «-a»."
  },
  {
    id: "a0_253",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Транспорт",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <rect x="20" y="30" width="90" height="32" rx="6" fill="#38bdf8"/>
            <rect x="28" y="38" width="16" height="12" rx="2" fill="#e0f2fe"/>
            <rect x="50" y="38" width="16" height="12" rx="2" fill="#e0f2fe"/>
            <rect x="72" y="38" width="16" height="12" rx="2" fill="#e0f2fe"/>
            <polygon points="94,30 110,44 110,62 94,62" fill="#0284c7"/>
            <circle cx="36" cy="66" r="6" fill="#0f172a"/>
            <circle cx="62" cy="66" r="6" fill="#0f172a"/>
            <circle cx="92" cy="66" r="6" fill="#0f172a"/>
            <line x1="12" y1="73" x2="118" y2="73" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>
          </svg>`,
    prompt: "Какой транспорт изображён на картинке?",
    options: ["El tren", "El barco", "El avión", "La bicicleta"],
    correct: 0,
    explanation: "На рельсах едет поезд — «el tren»."
  },

  /* ========================================================================
     TIER 1: A1 — ЕЩЁ 25 НОВЫХ ЗАДАНИЙ (a1_169 .. a1_193)
     ======================================================================== */
  {
    id: "a1_169",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Месяцы",
    prompt: "Какой месяц по-испански называется «Marzo»?",
    options: ["Март", "Май", "Июнь", "Ноябрь"],
    correct: 0,
    explanation: "«Marzo» — март."
  },
  {
    id: "a1_170",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Месяцы",
    prompt: "Как по-испански будет «Октябрь»?",
    options: ["Octubre", "Septiembre", "Abril", "Julio"],
    correct: 0,
    explanation: "«Octubre» — октябрь."
  },
  {
    id: "a1_171",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Числительные",
    prompt: "Какое число означает слово «Treinta»?",
    options: ["30", "13", "300", "23"],
    correct: 0,
    explanation: "«Treinta» — тридцать (30)."
  },
  {
    id: "a1_172",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Числительные",
    prompt: "Как по-испански сказать «80»?",
    options: ["Ochenta", "Setenta", "Noventa", "Dieciocho"],
    correct: 0,
    explanation: "«Ochenta» — восемьдесят (80)."
  },
  {
    id: "a1_173",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Порядковые",
    prompt: "Что означает слово «Primero»?",
    options: ["Первый", "Второй", "Третий", "Последний"],
    correct: 0,
    explanation: "«Primero» (перед существительным м. р. сокращается до «primer») — первый."
  },
  {
    id: "a1_174",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Дом и отель",
    prompt: "Что означает слово «El ascensor»?",
    options: ["Лифт", "Лестница", "Коридор", "Балкон"],
    correct: 0,
    explanation: "«El ascensor» — лифт."
  },
  {
    id: "a1_175",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Город",
    prompt: "Как перевести фразу «En la esquina»?",
    options: ["На углу (улицы)", "В центре площади", "На другой стороне", "Около светофора"],
    correct: 0,
    explanation: "«La esquina» — внешний угол улицы или здания."
  },
  {
    id: "a1_176",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Поездки",
    prompt: "Что такое «El pasaporte»?",
    options: ["Паспорт", "Билет", "Чемодан", "Водительские права"],
    correct: 0,
    explanation: "«El pasaporte» — паспорт."
  },
  {
    id: "a1_177",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Магазин",
    prompt: "Что означает слово «El descuento»?",
    options: ["Скидка", "Чек", "Сдача", "Налог"],
    correct: 0,
    explanation: "«El descuento» — скидка."
  },
  {
    id: "a1_178",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Досуг",
    prompt: "Как в кассе музея или кинотеатра называют «билет / вход»?",
    options: ["La entrada", "La salida", "La parada", "La cuenta"],
    correct: 0,
    explanation: "«La entrada» — вход и входной билет (в кино, театр, музей)."
  },
  {
    id: "a1_179",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Покупки",
    prompt: "Что означает слово «El regalo»?",
    options: ["Подарок", "Сюрприз", "Письмо", "Открытка"],
    correct: 0,
    explanation: "«El regalo» — подарок."
  },
  {
    id: "a1_180",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Распорядок",
    prompt: "Что означает выражение «Cepillarse los dientes»?",
    options: ["Чистить зубы", "Умываться", "Причёсываться", "Одеваться"],
    correct: 0,
    explanation: "«Cepillarse los dientes» — чистить зубы щёткой."
  },
  {
    id: "a1_181",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Вежливость",
    prompt: "Что означает фраза «Con mucho gusto»?",
    options: ["С большим удовольствием", "Большое спасибо", "Мне очень жаль", "Ничего страшного"],
    correct: 0,
    explanation: "«Con mucho gusto» — «С большим удовольствием!» (вежливое согласие или ответ на благодарность)."
  },
  {
    id: "a1_182",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Транспорт",
    prompt: "Как сказать «Я иду пешком»?",
    options: ["Voy a pie", "Voy en coche", "Voy en metro", "Voy en tren"],
    correct: 0,
    explanation: "«Ir a pie» — идти пешком."
  },
  {
    id: "a1_183",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Время",
    prompt: "Что означает выражение «La semana que viene»?",
    options: ["На следующей неделе", "На прошлой неделе", "На этих выходных", "Через два дня"],
    correct: 0,
    explanation: "«La semana que viene» (буквально «неделя, которая идёт») — на следующей неделе."
  },
  {
    id: "a1_184",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Глагол Pensar",
    prompt: "Выбери правильную форму глагола «pensar» (думать):",
    subprompt: "¿Qué _____ tú de esta película?",
    options: ["piensas", "pensas", "pienso", "pensamos"],
    correct: 0,
    explanation: "В глаголе «pensar» корневая «e» переходит в «ie»: «¿Qué piensas tú?»."
  },
  {
    id: "a1_185",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Глагол Volver",
    prompt: "Выбери правильную форму глагола «volver» (возвращаться):",
    subprompt: "Mi padre _____ a casa a las seis.",
    options: ["vuelve", "volve", "vuelven", "volvemos"],
    correct: 0,
    explanation: "В глаголе «volver» корневая «o» меняется на «ue»: «él vuelve»."
  },
  {
    id: "a1_186",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Глагол Entender",
    prompt: "Выбери правильную форму глагола «entender» (понимать):",
    subprompt: "Ella no _____ esta palabra.",
    options: ["entiende", "entende", "entiendo", "entendemos"],
    correct: 0,
    explanation: "В глаголе «entender» корневая «e» переходит в «ie»: «ella entiende»."
  },
  {
    id: "a1_187",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Глагол Oír",
    prompt: "Выбери правильную форму глагола «oír» (слышать) для «yo»:",
    subprompt: "Yo no _____ nada desde aquí.",
    options: ["oigo", "oyo", "oyes", "oímos"],
    correct: 0,
    explanation: "У глагола «oír» особая форма для 1-го лица ед. числа: «yo oigo»."
  },
  {
    id: "a1_188",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Hay vs Estar",
    prompt: "Выбери правильный глагол для поиска конкретного предмета («Где мои очки?»):",
    subprompt: "¿Dónde _____ mis gafas?",
    options: ["están", "hay", "son", "tienen"],
    correct: 0,
    explanation: "Для местоположения конкретных предметов с притяжательным словом («mis gafas») нужен глагол «estar» во мн. числе: «están»."
  },
  {
    id: "a1_189",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Вопросы",
    prompt: "Какое вопросительное слово нужно, когда спрашиваем номер телефона или адрес?",
    subprompt: "¿_____ es tu número de teléfono?",
    options: ["Cuál", "Qué", "Quién", "Cómo"],
    correct: 0,
    explanation: "Перед глаголом «ser», когда запрашивается конкретное имя, адрес или номер, используется «¿Cuál es...?»."
  },
  {
    id: "a1_190",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Неправильные сравнения",
    prompt: "Как сказать «хуже» в сравнении («Сегодня погода хуже, чем вчера»)?",
    subprompt: "El tiempo de hoy es _____ que el de ayer.",
    options: ["peor", "más malo", "mejor", "menor"],
    correct: 0,
    explanation: "Вместо «más malo» всегда используется особая форма «peor» (хуже)."
  },
  {
    id: "a1_191",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Возвратные глаголы",
    prompt: "Вставь правильное возвратное местоимение для «tú»:",
    subprompt: "Tú siempre _____ lavas las manos antes de comer.",
    options: ["te", "me", "se", "nos"],
    correct: 0,
    explanation: "С местоимением «tú» используется возвратная частица «te»: «te lavas»."
  },
  {
    id: "a1_192",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Время",
    svg: `<svg width="110" height="100" viewBox="0 0 110 100">
            <circle cx="55" cy="50" r="40" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
            <text x="55" y="21" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">12</text>
            <text x="85" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">3</text>
            <text x="55" y="85" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">6</text>
            <text x="25" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">9</text>
            <line x1="55" y1="50" x2="43" y2="30" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/>
            <line x1="55" y1="50" x2="29" y2="50" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
            <circle cx="55" cy="50" r="3.5" fill="#38bdf8"/>
          </svg>`,
    prompt: "Который час показывают часы?",
    options: ["Son las once menos cuarto", "Son las diez y cuarto", "Son las nueve y media", "Son las doce menos diez"],
    correct: 0,
    explanation: "Часовая стрелка почти на 11, минутная на 9 (без 15 минут 11) — «Son las once menos cuarto»."
  },
  {
    id: "a1_193",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Документы",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <rect x="40" y="14" width="50" height="64" rx="5" fill="#991b1b" stroke="#fbbf24" stroke-width="2"/>
            <circle cx="65" cy="40" r="11" fill="none" stroke="#fbbf24" stroke-width="2"/>
            <ellipse cx="65" cy="40" rx="5" ry="11" fill="none" stroke="#fbbf24" stroke-width="1.5"/>
            <line x1="54" y1="40" x2="76" y2="40" stroke="#fbbf24" stroke-width="1.5"/>
            <line x1="49" y1="62" x2="81" y2="62" stroke="#fbbf24" stroke-width="2.5" stroke-linecap="round"/>
          </svg>`,
    prompt: "Какой документ нужен для поездки за границу?",
    options: ["El pasaporte", "La entrada", "La receta", "El descuento"],
    correct: 0,
    explanation: "На рисунке заграничный паспорт — «el pasaporte»."
  },
/* ========================================================================
     TIER 0: A0 — ЕЩЁ 25 НОВЫХ ЗАДАНИЙ (a0_254 .. a0_278)
     ======================================================================== */
  {
    id: "a0_254",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цифры",
    prompt: "Как по-испански будет цифра «0»?",
    options: ["Cero", "Uno", "Diez", "Cien"],
    correct: 0,
    explanation: "«Cero» — ноль (0)."
  },
  {
    id: "a0_255",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цифры",
    prompt: "Какое число означает слово «Catorce»?",
    options: ["14", "4", "15", "40"],
    correct: 0,
    explanation: "«Catorce» — четырнадцать (14)."
  },
  {
    id: "a0_256",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Что означает слово «La cebolla»?",
    options: ["Лук", "Чеснок", "Капуста", "Перец"],
    correct: 0,
    explanation: "«La cebolla» — репчатый лук."
  },
  {
    id: "a0_257",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Как по-испански называется «Морковь»?",
    options: ["La zanahoria", "La patata", "La lechuga", "La manzana"],
    correct: 0,
    explanation: "«La zanahoria» — морковь."
  },
  {
    id: "a0_258",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Фрукты",
    prompt: "Что означает слово «Las uvas»?",
    options: ["Виноград", "Клубника", "Вишня", "Абрикос"],
    correct: 0,
    explanation: "«La uva / las uvas» — виноград (в Испании есть традиция есть 12 виноградин в новогоднюю ночь)."
  },
  {
    id: "a0_259",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Как по-испански будет «Торт / пирог»?",
    options: ["El pastel", "El pan", "El queso", "El arroz"],
    correct: 0,
    explanation: "«El pastel» (или «la tarta» в Испании) — торт / пирог."
  },
  {
    id: "a0_260",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Как по-испански сказать «Обезьяна»?",
    options: ["El mono", "El oso", "El león", "El ratón"],
    correct: 0,
    explanation: "«El mono» — обезьяна."
  },
  {
    id: "a0_261",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Что означает слово «El elefante»?",
    options: ["Слон", "Жираф", "Медведь", "Волк"],
    correct: 0,
    explanation: "«El elefante» — слон."
  },
  {
    id: "a0_262",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Как по-испански будет «Тигр»?",
    options: ["El tigre", "El gato", "El perro", "El lobo"],
    correct: 0,
    explanation: "«El tigre» — тигр."
  },
  {
    id: "a0_263",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Одежда",
    prompt: "Как по-испански называется «Шарф»?",
    options: ["La bufanda", "La camisa", "La falda", "La gorra"],
    correct: 0,
    explanation: "«La bufanda» — шарф."
  },
  {
    id: "a0_264",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Одежда",
    prompt: "Что означает слово «Los guantes»?",
    options: ["Перчатки", "Носки", "Туфли", "Очки"],
    correct: 0,
    explanation: "«Los guantes» — перчатки."
  },
  {
    id: "a0_265",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Тело",
    prompt: "Как по-испански будет «Палец»?",
    options: ["El dedo", "La mano", "El brazo", "El ojo"],
    correct: 0,
    explanation: "«El dedo» — палец (как на руке, так и на ноге)."
  },
  {
    id: "a0_266",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Тело",
    prompt: "Что означает слово «La espalda»?",
    options: ["Спина", "Голова", "Нога", "Шея"],
    correct: 0,
    explanation: "«La espalda» — спина."
  },
  {
    id: "a0_267",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Дом",
    prompt: "Как по-испански называется «Подушка»?",
    options: ["La almohada", "La cama", "La silla", "La mesa"],
    correct: 0,
    explanation: "«La almohada» — подушка."
  },
  {
    id: "a0_268",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Посуда",
    prompt: "Что означает слово «El plato»?",
    options: ["Тарелка / блюдо", "Чашка", "Ложка", "Вилка"],
    correct: 0,
    explanation: "«El plato» — тарелка (а также блюдо в меню)."
  },
  {
    id: "a0_269",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Прилагательные",
    prompt: "Как по-испански сказать «Медленный»?",
    options: ["Lento", "Rápido", "Alto", "Fuerte"],
    correct: 0,
    explanation: "«Lento» — медленный (антоним к «rápido»)."
  },
  {
    id: "a0_270",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Прилагательные",
    prompt: "Что означает слово «Viejo»?",
    options: ["Старый", "Новый", "Молодой", "Чистый"],
    correct: 0,
    explanation: "«Viejo» — старый."
  },
  {
    id: "a0_271",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Глаголы",
    prompt: "Как по-испански будет «Петь»?",
    options: ["Cantar", "Bailar", "Leer", "Correr"],
    correct: 0,
    explanation: "«Cantar» — петь."
  },
  {
    id: "a0_272",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Глаголы",
    prompt: "Что означает глагол «Nadar»?",
    options: ["Плавать", "Летать", "Спать", "Готовить"],
    correct: 0,
    explanation: "«Nadar» — плавать."
  },
  {
    id: "a0_273",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Ser",
    prompt: "Вставь правильную форму глагола «ser» («Вы очень милые»):",
    subprompt: "Vosotros _____ muy simpáticos.",
    options: ["sois", "somos", "son", "eres"],
    correct: 0,
    explanation: "Для местоимения «vosotros» (вы, мн. ч.) форма глагола «ser» — «sois»."
  },
  {
    id: "a0_274",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Фрукты",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <path d="M25 36 A40 40 0 0 0 105 36 Z" fill="#16a34a"/>
            <path d="M31 36 A34 34 0 0 0 99 36 Z" fill="#ef4444"/>
            <circle cx="52" cy="48" r="2.5" fill="#0f172a"/>
            <circle cx="65" cy="54" r="2.5" fill="#0f172a"/>
            <circle cx="78" cy="48" r="2.5" fill="#0f172a"/>
          </svg>`,
    prompt: "Какая ягода нарисована на картинке?",
    options: ["La sandía", "La manzana", "La naranja", "El plátano"],
    correct: 0,
    explanation: "Ломтик арбуза — «la sandía»."
  },
  {
    id: "a0_275",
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
    prompt: "Что изображено на картинке?",
    options: ["Las gafas", "Los zapatos", "Los libros", "Las llaves"],
    correct: 0,
    explanation: "«Las gafas» — очки."
  },
  {
    id: "a0_276",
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
    options: ["La montaña", "La playa", "El mar", "El jardín"],
    correct: 0,
    explanation: "«La montaña» — гора."
  },
  {
    id: "a0_277",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Вещи",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <path d="M52 22 A13 13 0 0 1 78 22" fill="none" stroke="#94a3b8" stroke-width="4"/>
            <rect x="40" y="22" width="50" height="54" rx="14" fill="#0284c7"/>
            <rect x="48" y="48" width="34" height="20" rx="6" fill="#38bdf8"/>
            <line x1="56" y1="48" x2="74" y2="48" stroke="#0f172a" stroke-width="2.5"/>
          </svg>`,
    prompt: "Как по-испански называется этот предмет?",
    options: ["La mochila", "La camisa", "La puerta", "La silla"],
    correct: 0,
    explanation: "«La mochila» — рюкзак / ранец."
  },
  {
    id: "a0_278",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Посуда",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <polygon points="44,22 86,22 80,74 50,74" fill="#38bdf8" fill-opacity="0.25" stroke="#e2e8f0" stroke-width="3" stroke-linejoin="round"/>
            <polygon points="48,44 82,44 78,72 52,72" fill="#38bdf8" fill-opacity="0.75"/>
          </svg>`,
    prompt: "Что изображено на картинке?",
    options: ["El vaso", "El plato", "El pan", "El reloj"],
    correct: 0,
    explanation: "«El vaso» — стакан."
  },

  /* ========================================================================
     TIER 1: A1 — ЕЩЁ 25 НОВЫХ ЗАДАНИЙ (a1_194 .. a1_218)
     ======================================================================== */
  {
    id: "a1_194",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Месяцы",
    prompt: "Какой месяц по-испански называется «Abril»?",
    options: ["Апрель", "Август", "Март", "Июль"],
    correct: 0,
    explanation: "«Abril» — апрель."
  },
  {
    id: "a1_195",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Месяцы",
    prompt: "Как по-испански будет «Ноябрь»?",
    options: ["Noviembre", "Diciembre", "Septiembre", "Octubre"],
    correct: 0,
    explanation: "«Noviembre» — ноябрь."
  },
  {
    id: "a1_196",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Числительные",
    prompt: "Какое число означает слово «Sesenta»?",
    options: ["60", "70", "16", "600"],
    correct: 0,
    explanation: "«Sesenta» — шестьдесят (60), а семьдесят — «setenta»."
  },
  {
    id: "a1_197",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Числительные",
    prompt: "Как по-испански сказать «90»?",
    options: ["Noventa", "Ochenta", "Setenta", "Diecinueve"],
    correct: 0,
    explanation: "«Noventa» — девяносто (90)."
  },
  {
    id: "a1_198",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Порядковые",
    prompt: "Что означает слово «Segundo»?",
    options: ["Второй", "Первый", "Третий", "Четвёртый"],
    correct: 0,
    explanation: "«Segundo / segunda» — второй / вторая."
  },
  {
    id: "a1_199",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Транспорт",
    prompt: "Что такое «La parada de autobús»?",
    options: ["Автобусная остановка", "Билетная касса", "Железнодорожный мост", "Парковка для машин"],
    correct: 0,
    explanation: "«La parada» — остановка общественного транспорта."
  },
  {
    id: "a1_200",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Люди",
    prompt: "Кто такой «El vecino»?",
    options: ["Сосед", "Коллега", "Продавец", "Гость"],
    correct: 0,
    explanation: "«El vecino / la vecina» — сосед / соседка."
  },
  {
    id: "a1_201",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Город",
    prompt: "Что означает слово «La biblioteca»?",
    options: ["Библиотека", "Книжный магазин", "Музей", "Университет"],
    correct: 0,
    explanation: "«La biblioteca» — библиотека (а книжный магазин — «la librería»)."
  },
  {
    id: "a1_202",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Выражения с Tener",
    prompt: "Как сказать «Я боюсь / мне страшно»?",
    options: ["Tengo miedo", "Tengo suerte", "Tengo sueño", "Tengo prisa"],
    correct: 0,
    explanation: "«Tener miedo» — бояться / испытывать страх."
  },
  {
    id: "a1_203",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Выражения с Tener",
    prompt: "Что означает фраза «Tienes razón»?",
    options: ["Ты прав", "Ты устал", "Ты спешишь", "Ты голоден"],
    correct: 0,
    explanation: "«Tener razón» — быть правым."
  },
  {
    id: "a1_204",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Путешествия",
    prompt: "Что означает слово «El equipaje»?",
    options: ["Багаж", "Паспорт", "Таможня", "Посадочный талон"],
    correct: 0,
    explanation: "«El equipaje» — багаж (мужского рода, единственного числа)."
  },
  {
    id: "a1_205",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Быт",
    prompt: "Что означает слово «La ducha»?",
    options: ["Душ", "Полотенце", "Мыло", "Зеркало"],
    correct: 0,
    explanation: "«La ducha» — душ («ducharse» — принимать душ)."
  },
  {
    id: "a1_206",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Глагол Cerrar",
    prompt: "Выбери правильную форму глагола «cerrar» (закрываться):",
    subprompt: "La tienda _____ a las nueve de la noche.",
    options: ["cierra", "cerra", "cierras", "cerramos"],
    correct: 0,
    explanation: "В глаголе «cerrar» корневая «e» переходит в «ie»: «la tienda cierra»."
  },
  {
    id: "a1_207",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Глагол Encontrar",
    prompt: "Выбери правильную форму глагола «encontrar» (находить):",
    subprompt: "Yo no _____ mis llaves.",
    options: ["encuentro", "encontro", "encuentras", "encontramos"],
    correct: 0,
    explanation: "В глаголе «encontrar» корневая «o» переходит в «ue»: «yo encuentro»."
  },
  {
    id: "a1_208",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Долженствование",
    prompt: "Как сказать «Сегодня мы должны заниматься» (tener que + инфинитив)?",
    subprompt: "Hoy nosotros _____ estudiar para el examen.",
    options: ["tenemos que", "tengo que", "tienen que", "hay que"],
    correct: 0,
    explanation: "Для личного долженствования с подлежащим «nosotros» используется «tenemos que + инфинитив»."
  },
  {
    id: "a1_209",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Otro",
    prompt: "Как правильно попросить «ещё один стакан воды» (без артикля «un»!)?",
    subprompt: "¿Me trae _____ vaso de agua, por favor?",
    options: ["otro", "un otro", "otros", "otra"],
    correct: 0,
    explanation: "В испанском перед «otro / otra» никогда не ставится неопределённый артикль «un / una»."
  },
  {
    id: "a1_210",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Безличное Hay que",
    prompt: "Вставь безличную конструкцию «нужно / необходимо»:",
    subprompt: "Para aprender español, _____ practicar todos los días.",
    options: ["hay que", "tiene que", "es que", "está que"],
    correct: 0,
    explanation: "Безличное «нужно / следует» без конкретного исполнителя передаётся через «hay que + инфинитив»."
  },
  {
    id: "a1_211",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Глагол Ir (мн. ч.)",
    prompt: "Выбери правильную форму глагола «ir» для «ellos»:",
    subprompt: "Ellos _____ al museo este sábado.",
    options: ["van", "vamos", "va", "voy"],
    correct: 0,
    explanation: "Для «ellos / ellas / ustedes» глагол «ir» имеет форму «van»."
  },
  {
    id: "a1_212",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Глагол Estar (мн. ч.)",
    prompt: "Выбери правильную форму глагола «estar» для «они»:",
    subprompt: "Mis padres _____ de vacaciones en Valencia.",
    options: ["están", "estamos", "está", "son"],
    correct: 0,
    explanation: "Для 3-го лица множественного числа («mis padres») форма глагола «estar» — «están»."
  },
  {
    id: "a1_213",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Muy vs Mucho",
    prompt: "Вставь правильное слово в фразе о погоде («Очень жарко»):",
    subprompt: "En julio hace _____ calor en Sevilla.",
    options: ["mucho", "muy", "mucha", "muchos"],
    correct: 0,
    explanation: "«Calor» — существительное мужского рода, поэтому используется «mucho calor» (а не «muy»)."
  },
  {
    id: "a1_214",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Время",
    svg: `<svg width="110" height="100" viewBox="0 0 110 100">
            <circle cx="55" cy="50" r="40" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
            <text x="55" y="21" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">12</text>
            <text x="85" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">3</text>
            <text x="55" y="85" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">6</text>
            <text x="25" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">9</text>
            <line x1="55" y1="50" x2="77" y2="44" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/>
            <line x1="55" y1="50" x2="55" y2="75" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
            <circle cx="55" cy="50" r="3.5" fill="#38bdf8"/>
          </svg>`,
    prompt: "Который час показывают часы?",
    options: ["Son las dos y media", "Son las tres en punto", "Son las seis y cuarto", "Es la una y media"],
    correct: 0,
    explanation: "Часовая стрелка между 2 и 3, минутная на 6 — «Son las dos y media» (2:30)."
  },
  {
    id: "a1_215",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Город",
    svg: `<svg width="110" height="100" viewBox="0 0 110 100">
            <rect x="40" y="10" width="30" height="72" rx="8" fill="#1e293b" stroke="#64748b" stroke-width="2.5"/>
            <circle cx="55" cy="25" r="8" fill="#ef4444"/>
            <circle cx="55" cy="46" r="8" fill="#fbbf24"/>
            <circle cx="55" cy="67" r="8" fill="#22c55e"/>
            <rect x="52" y="82" width="6" height="12" fill="#64748b"/>
          </svg>`,
    prompt: "Как по-испански называется это устройство на улице?",
    options: ["El semáforo", "La esquina", "La estación", "El puente"],
    correct: 0,
    explanation: "«El semáforo» — светофор."
  },
  {
    id: "a1_216",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Погода",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <path d="M25 46 A40 34 0 0 1 105 46 Z" fill="#38bdf8"/>
            <line x1="65" y1="46" x2="65" y2="74" stroke="#e2e8f0" stroke-width="3.5" stroke-linecap="round"/>
            <path d="M65 74 A7 7 0 0 0 79 74" fill="none" stroke="#e2e8f0" stroke-width="3.5" stroke-linecap="round"/>
          </svg>`,
    prompt: "Что нужно взять с собой в дождливый день?",
    options: ["El paraguas", "Las gafas de sol", "El sombrero", "La maleta"],
    correct: 0,
    explanation: "«El paraguas» — зонт (слово оканчивается на -s даже в единственном числе)."
  },
  {
    id: "a1_217",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Кафе",
    svg: `<svg width="210" height="96" viewBox="0 0 210 96">
            <rect x="8" y="6" width="194" height="84" rx="8" fill="#1e293b" stroke="#fbbf24" stroke-width="2"/>
            <text x="105" y="25" fill="#fbbf24" font-size="11" font-weight="bold" text-anchor="middle">MENÚ DEL DÍA • 12 €</text>
            <text x="20" y="45" fill="#f1f5f9" font-size="10">1. Ensalada o sopa</text>
            <text x="20" y="61" fill="#f1f5f9" font-size="10">2. Pollo con patatas</text>
            <text x="20" y="77" fill="#6ee7b7" font-size="10">Postre y agua incluidos</text>
          </svg>`,
    prompt: "Что написано в нижней строке этого комплексного обеда?",
    options: [
      "Десерт и вода уже включены в цену",
      "Напитки оплачиваются отдельно",
      "Обед подаётся только на вынос",
      "Скидка действует только в пятницу"
    ],
    correct: 0,
    explanation: "«Postre y agua incluidos» — десерт и вода включены в стоимость меню дня."
  },
  {
    id: "a1_218",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Направление",
    svg: `<svg width="110" height="90" viewBox="0 0 110 90">
            <rect x="15" y="15" width="80" height="60" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
            <path d="M55 64 V28 M42 40 L55 26 L68 40" fill="none" stroke="#22c55e" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>`,
    prompt: "Какое направление показывает знак?",
    options: ["Todo recto", "A la derecha", "A la izquierda", "Hacia atrás"],
    correct: 0,
    explanation: "Стрелка указывает прямо вперёд — «todo recto» (или «todo derecho»)."
  },

  /* ========================================================================
     TIER 2: A2–B1 — 25 НОВЫХ ЗАДАНИЙ (b1_81 .. b1_97 + b1_build_31 .. b1_build_38)
     ======================================================================== */
  {
    id: "b1_81",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Subjuntivo (эмоции)",
    prompt: "Выбери правильную форму после выражения радости «Me alegro de que...»:",
    subprompt: "Me alegro mucho de que tú _____ aquí hoy.",
    options: ["estés", "estás", "estarás", "estabas"],
    correct: 0,
    explanation: "После глаголов эмоций («me alegro de que...», «qué pena que...») при смене субъекта требуется Subjuntivo: «estés»."
  },
  {
    id: "b1_82",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Indefinido (неправильные)",
    prompt: "Выбери правильную форму прошедшего времени от глагола «tener»:",
    subprompt: "La semana pasada _____ una reunión muy importante.",
    options: ["tuve", "tení", "tenía", "tendré"],
    correct: 0,
    explanation: "В Pretérito Indefinido глагол «tener» меняет основу на «tuv-»: «yo tuve»."
  },
  {
    id: "b1_83",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Indefinido (неправильные)",
    prompt: "Выбери правильную форму прошедшего времени от глагола «hacer»:",
    subprompt: "¿Qué _____ tú ayer por la tarde?",
    options: ["hiciste", "haciste", "hacías", "harás"],
    correct: 0,
    explanation: "Глагол «hacer» в Pretérito Indefinido для «tú» имеет форму «hiciste»."
  },
  {
    id: "b1_84",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Por vs Para",
    prompt: "Вставь правильный предлог для указания срока (дедлайна):",
    subprompt: "Necesito este informe _____ el viernes sin falta.",
    options: ["para", "por", "en", "con"],
    correct: 0,
    explanation: "Для обозначения срока к определённому моменту («к пятнице») используется «para»."
  },
  {
    id: "b1_85",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Por vs Para",
    prompt: "Вставь правильный предлог для указания причины («из-за дождя»):",
    subprompt: "No pudimos salir de excursión _____ la lluvia.",
    options: ["por", "para", "sin", "hacia"],
    correct: 0,
    explanation: "Для выражения причины («из-за», «по причине») всегда ставится «por»."
  },
  {
    id: "b1_86",
    tier: 2,
    type: "translate",
    typeLabel: "Лексика A2–B1 • Ложные друзья",
    prompt: "Что означает испанское слово «La carpeta»?",
    options: ["Папка (для бумаг или на компьютере)", "Ковёр", "Картина", "Корзина"],
    correct: 0,
    explanation: "«La carpeta» — папка для документов (а «ковёр» по-испански — «la alfombra»)."
  },
  {
    id: "b1_87",
    tier: 2,
    type: "translate",
    typeLabel: "Лексика A2–B1 • Идиомы",
    prompt: "Что означает разговорная идиома «Tomar el pelo a alguien»?",
    options: [
      "Подшучивать / разыгрывать кого-либо",
      "Стричься в парикмахерской",
      "Помогать кому-то в трудную минуту",
      "Сильно разозлиться на кого-то"
    ],
    correct: 0,
    explanation: "«Tomar el pelo» (буквально «брать за волосы») означает «морочить голову / подшучивать»."
  },
  {
    id: "b1_88",
    tier: 2,
    type: "visual",
    typeLabel: "Картинка A2–B1 • Объявление",
    svg: `<svg width="230" height="96" viewBox="0 0 230 96">
            <rect x="8" y="6" width="214" height="84" rx="8" fill="#1e293b" stroke="#fbbf24" stroke-width="2"/>
            <text x="115" y="27" fill="#fbbf24" font-size="12" font-weight="bold" text-anchor="middle">SE ALQUILA PISO</text>
            <text x="115" y="48" fill="#f1f5f9" font-size="11" text-anchor="middle">2 habitaciones • Ascensor</text>
            <text x="115" y="68" fill="#fda4af" font-size="11" font-weight="bold" text-anchor="middle">SIN MUEBLES • 950 €/mes</text>
          </svg>`,
    prompt: "Что означает условие «SIN MUEBLES» в объявлении об аренде?",
    options: [
      "Квартира сдаётся без мебели",
      "В доме запрещено держать животных",
      "Коммунальные услуги не включены",
      "Квартира без балкона и отопления"
    ],
    correct: 0,
    explanation: "«Los muebles» — мебель, «sin muebles» — без мебели (пустая квартира)."
  },
  {
    id: "b1_89",
    tier: 2,
    type: "visual",
    typeLabel: "Картинка A2–B1 • Аэропорт",
    svg: `<svg width="235" height="94" viewBox="0 0 235 94">
            <rect x="8" y="6" width="219" height="82" rx="8" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
            <text x="20" y="27" fill="#38bdf8" font-size="10" font-weight="bold">SALIDAS / DEPARTURES</text>
            <text x="20" y="48" fill="#f1f5f9" font-size="12" font-weight="bold">IB 340 → MADRID</text>
            <text x="20" y="69" fill="#fbbf24" font-size="11" font-weight="bold">ESTADO: RETRASADO (45 MIN)</text>
          </svg>`,
    prompt: "Что сообщает табло о рейсе IB 340 в Мадрид?",
    options: [
      "Рейс задерживается на 45 минут",
      "Посадка на рейс уже завершена",
      "Рейс отменён из-за погоды",
      "Самолёт вылетает через 45 минут с выхода 340"
    ],
    correct: 0,
    explanation: "«Retrasado» — задержан / опаздывает."
  },
  {
    id: "b1_90",
    tier: 2,
    type: "audio",
    typeLabel: "Аудирование A2–B1 • Прошлое",
    prompt: "Послушай фразу и выбери правильный перевод:",
    audioText: "Mientras yo cocinaba, sonó el teléfono dos veces.",
    options: [
      "Пока я готовил, дважды зазвонил телефон.",
      "Когда я поужинал, я позвонил два раза.",
      "Телефон звонил всё время, пока я убирал кухню.",
      "Я забыл выключить плиту, когда говорил по телефону."
    ],
    correct: 0,
    explanation: "«Mientras yo cocinaba» (фон — Imperfecto) + «sonó el teléfono» (событие — Indefinido)."
  },
  {
    id: "b1_91",
    tier: 2,
    type: "audio",
    typeLabel: "Аудирование A2–B1 • Вежливая просьба",
    prompt: "О чём вежливо просит собеседник?",
    audioText: "¿Te importaría cerrar la puerta, por favor?",
    options: [
      "Не мог бы ты закрыть дверь, пожалуйста?",
      "Не подскажешь, открыт ли уже этот магазин?",
      "Можешь ли ты передать мне ключи от двери?",
      "Почему ты оставил входную дверь открытой?"
    ],
    correct: 0,
    explanation: "«¿Te importaría + инфинитив?» — вежливая просьба («Не возражал бы ты...?»)."
  },
  {
    id: "b1_92",
    tier: 2,
    type: "audio",
    typeLabel: "Аудирование A2–B1 • Сомнение",
    prompt: "Что думает говорящий о сроках проекта?",
    audioText: "Dudo mucho que podamos terminar el proyecto hoy.",
    options: [
      "Он сильно сомневается, что они смогут закончить проект сегодня.",
      "Он уверен, что команда сдаст проект до вечера.",
      "Они уже завершили большую часть проекта вчера.",
      "Он предлагает перенести проект на следующую неделю."
    ],
    correct: 0,
    explanation: "«Dudo mucho que podamos...» — «dudar que» (сомневаться, что) требует Subjuntivo («podamos»)."
  },
  {
    id: "b1_93",
    tier: 2,
    type: "audio",
    typeLabel: "Аудирование A2–B1 • Предположение",
    prompt: "Почему никто не отвечает на звонок?",
    audioText: "No contesta nadie; supongo que estarán de viaje.",
    options: [
      "Наверное, они сейчас в поездке / путешествии.",
      "Они ушли на работу и забыли телефон дома.",
      "Они уже вернулись из поездки, но спят.",
      "На телефоне разрядилась батарея."
    ],
    correct: 0,
    explanation: "«Supongo que estarán de viaje» — Futuro Simple часто выражает предположение о настоящем."
  },
  {
    id: "b1_94",
    tier: 2,
    type: "audio",
    typeLabel: "Аудирование A2–B1 • Магазин",
    prompt: "Зачем покупатель вернулся в магазин?",
    audioText: "Quisiera devolver esta camisa porque tiene un defecto.",
    options: [
      "Хочет вернуть рубашку, потому что у неё есть брак / дефект.",
      "Хочет обменять рубашку на размер побольше.",
      "Забыл забрать чек после оплаты покупки.",
      "Спрашивает, есть ли такая же рубашка другого цвета."
    ],
    correct: 0,
    explanation: "«Devolver» — вернуть товар, «tener un defecto» — иметь брак / дефект."
  },
  {
    id: "b1_95",
    tier: 2,
    type: "audio",
    typeLabel: "Аудирование A2–B1 • Совет",
    prompt: "Какой совет даёт собеседник?",
    audioText: "Deberías dormir más y evitar el café por la noche.",
    options: [
      "Тебе следовало бы больше спать и избегать кофе по вечерам.",
      "Тебе нужно пить больше кофе, чтобы не засыпать на работе.",
      "Тебе стоит ложиться спать в одно и то же время.",
      "Лучше вообще отказаться от чая и кофе на месяц."
    ],
    correct: 0,
    explanation: "«Deberías + инфинитив» — совет («тебе следовало бы...»), «evitar» — избегать."
  },
  {
    id: "b1_96",
    tier: 2,
    type: "audio",
    typeLabel: "Аудирование A2–B1 • Новости",
    prompt: "Что только что произошло?",
    audioText: "Acabo de recibir un correo importante de mi jefe.",
    options: [
      "Он только что получил важное письмо от своего начальника.",
      "Он собирается отправить отчёт своему начальнику.",
      "Он забыл ответить на вчерашнее письмо коллеги.",
      "Начальник только что позвонил ему по телефону."
    ],
    correct: 0,
    explanation: "«Acabo de recibir un correo...» — Я только что получил письмо..."
  },
  {
    id: "b1_97",
    tier: 2,
    type: "audio",
    typeLabel: "Аудирование A2–B1 • Поездка",
    prompt: "Что случилось с рейсом?",
    audioText: "El vuelo se canceló por culpa de la tormenta.",
    options: [
      "Рейс отменили из-за грозы.",
      "Рейс задержали на два часа из-за тумана.",
      "Самолёт приземлился в другом городе из-за ветра.",
      "Пассажирам предложили пересесть на поезд."
    ],
    correct: 0,
    explanation: "«Se canceló por culpa de la tormenta» — отменился по вине (из-за) грозы."
  },
  {
    id: "b1_build_31",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Прошлое",
    prompt: "Собери на испанском: «Пока я читал, пошёл сильный дождь»",
    words: ["llover", "yo", "Mientras", "fuerte", "a", "leía", "empezó", "leí", "en"],
    answer: ["Mientras", "yo", "leía", "empezó", "a", "llover", "fuerte"],
    explanation: "«Mientras yo leía empezó a llover fuerte» — длительный фон в Imperfecto («leía») и начавшееся событие в Indefinido («empezó»)."
  },
  {
    id: "b1_build_32",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Subjuntivo",
    prompt: "Собери на испанском: «Я очень рад, что ты здесь»",
    words: ["aquí", "mucho", "Me", "de", "estés", "alegro", "que", "estás", "muy"],
    answer: ["Me", "alegro", "mucho", "de", "que", "estés", "aquí"],
    explanation: "«Me alegro mucho de que estés aquí» — после «alegrarse de que» ставится Subjuntivo («estés»)."
  },
  {
    id: "b1_build_33",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Por vs Para",
    prompt: "Собери на испанском: «Этот отчёт нужен к пятнице»",
    words: ["viernes", "es", "Este", "para", "el", "informe", "por", "está"],
    answer: ["Este", "informe", "es", "para", "el", "viernes"],
    explanation: "«Este informe es para el viernes» — для дедлайна (срока) используется предлог «para»."
  },
  {
    id: "b1_build_34",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Вежливость",
    prompt: "Собери на испанском: «Я бы хотел поменять этот билет на завтра»",
    words: ["billete", "para", "Quisiera", "mañana", "este", "cambiar", "por", "esta"],
    answer: ["Quisiera", "cambiar", "este", "billete", "para", "mañana"],
    explanation: "«Quisiera cambiar este billete para mañana» — вежливая форма «quisiera» («я бы хотел»)."
  },
  {
    id: "b1_build_35",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Совет",
    prompt: "Собери на испанском: «Тебе не стоит переживать из-за этого»",
    words: ["por", "No", "eso", "preocuparte", "deberías", "para", "debes"],
    answer: ["No", "deberías", "preocuparte", "por", "eso"],
    explanation: "«No deberías preocuparte por eso» — глагол «preocuparse» требует предлога «por»."
  },
  {
    id: "b1_build_36",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Subjuntivo",
    prompt: "Собери на испанском: «Сомневаюсь, что они придут вовремя»",
    words: ["tiempo", "ellos", "Dudo", "a", "lleguen", "que", "llegan", "en"],
    answer: ["Dudo", "que", "ellos", "lleguen", "a", "tiempo"],
    explanation: "«Dudo que ellos lleguen a tiempo» — после глагола сомнения «dudar que» нужен Subjuntivo («lleguen»)."
  },
  {
    id: "b1_build_37",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Imperfecto de Subjuntivo",
    prompt: "Собери на испанском: «Он попросил меня помочь ему с багажом»",
    words: ["equipaje", "que", "Me", "con", "ayudara", "el", "pidió", "lo", "ayudo", "por"],
    answer: ["Me", "pidió", "que", "lo", "ayudara", "con", "el", "equipaje"],
    explanation: "«Me pidió que lo ayudara con el equipaje» — просьба в прошлом («pidió que») требует Imperfecto de Subjuntivo («ayudara»)."
  },
  {
    id: "b1_build_38",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Причина",
    prompt: "Собери на испанском: «Из-за пробок мы опоздали на поезд»",
    words: ["tren", "tráfico", "Por", "el", "perdimos", "del", "culpa", "Para", "al"],
    answer: ["Por", "culpa", "del", "tráfico", "perdimos", "el", "tren"],
    explanation: "«Por culpa del tráfico perdimos el tren» — «por culpa de» («по вине / из-за») + «perder el tren» («опоздать на поезд»)."
  },
/* ========================================================================
     НОВЫЕ ВОПРОСЫ: УРОВЕНЬ A0 (25 шт.: a0_279..292, a0_audio_50..58, a0_build_11..12)
     ======================================================================== */
  {
    id: "a0_279",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цифры",
    prompt: "Как по-испански будет число «16»?",
    options: ["Dieciséis", "Diecisiete", "Seis", "Sesenta"],
    correct: 0,
    explanation: "«Dieciséis» (пишется слитно с ударением на é) — шестнадцать (16)."
  },
  {
    id: "a0_280",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цифры",
    prompt: "Какое число означает слово «Dieciocho»?",
    options: ["18", "8", "14", "80"],
    correct: 0,
    explanation: "«Dieciocho» — восемнадцать (18)."
  },
  {
    id: "a0_281",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Посуда",
    prompt: "Как по-испански называется «Вилка»?",
    options: ["El tenedor", "La cuchara", "El cuchillo", "El plato"],
    correct: 0,
    explanation: "«El tenedor» — вилка, «la cuchara» — ложка, «el cuchillo» — нож."
  },
  {
    id: "a0_282",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Посуда",
    prompt: "Что означает слово «La cuchara»?",
    options: ["Ложка", "Вилка", "Чашка", "Тарелка"],
    correct: 0,
    explanation: "«La cuchara» — ложка (например, для супа)."
  },
  {
    id: "a0_283",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Посуда",
    prompt: "Как по-испански будет «Нож»?",
    options: ["El cuchillo", "El tenedor", "El vaso", "El tenedorcito"],
    correct: 0,
    explanation: "«El cuchillo» — нож."
  },
  {
    id: "a0_284",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Фрукты",
    prompt: "Как по-испански называется «Лимон»?",
    options: ["El limón", "La naranja", "La pera", "La lima"],
    correct: 0,
    explanation: "«El limón» — лимон."
  },
  {
    id: "a0_285",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Как в ресторане называют «Рыбу» (как блюдо на тарелке)?",
    options: ["El pescado", "El pez", "El pollo", "La carne"],
    correct: 0,
    explanation: "Живая рыба в воде — «el pez», а приготовленная рыба как еда — «el pescado»."
  },
  {
    id: "a0_286",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Что означает слово «La tortuga»?",
    options: ["Черепаха", "Лягушка", "Змея", "Утка"],
    correct: 0,
    explanation: "«La tortuga» — черепаха."
  },
  {
    id: "a0_287",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Природа",
    prompt: "Как по-испански будет «Снег»?",
    options: ["La nieve", "La lluvia", "La nube", "El viento"],
    correct: 0,
    explanation: "«La nieve» — снег, «la lluvia» — дождь."
  },
  {
    id: "a0_288",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Прилагательные",
    prompt: "Как по-испански сказать «Молодой»?",
    options: ["Joven", "Viejo", "Corto", "Largo"],
    correct: 0,
    explanation: "«Joven» — молодой (форма не меняется по родам: «un hombre joven», «una mujer joven»)."
  },
  {
    id: "a0_289",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Эмоции",
    prompt: "Что означает слово «Triste»?",
    options: ["Грустный", "Счастливый", "Голодный", "Сильный"],
    correct: 0,
    explanation: "«Triste» — грустный (антоним к «feliz» / «contento»)."
  },
  {
    id: "a0_290",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Вежливое Вы",
    prompt: "Выбери правильную форму глагола при вежливом обращении на «usted» (Вы):",
    subprompt: "¿_____ usted español?",
    options: ["Habla", "Hablas", "Hablo", "Hablamos"],
    correct: 0,
    explanation: "Местоимение «usted» (вежливое «Вы» к одному человеку) всегда согласуется как 3-е лицо ед. числа: «¿Habla usted...?»."
  },
  {
    id: "a0_291",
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
    options: ["El limón", "La manzana", "El plátano", "La fresa"],
    correct: 0,
    explanation: "Жёлтый кислый фрукт — «el limón» (лимон)."
  },
  {
    id: "a0_292",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Часы",
    svg: `<svg width="110" height="100" viewBox="0 0 110 100">
            <circle cx="55" cy="50" r="40" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
            <text x="55" y="21" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">12</text>
            <text x="85" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">3</text>
            <text x="55" y="85" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">6</text>
            <text x="25" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">9</text>
            <line x1="55" y1="50" x2="34" y2="62" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/>
            <line x1="55" y1="50" x2="55" y2="23" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
            <circle cx="55" cy="50" r="3.5" fill="#38bdf8"/>
          </svg>`,
    prompt: "Который час показывают часы?",
    options: ["Son las ocho", "Son las cuatro", "Son las diez", "Son las dos"],
    correct: 0,
    explanation: "Часовая стрелка на 8, минутная на 12 — ровно восемь часов: «Son las ocho»."
  },
  {
    id: "a0_audio_50",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Еда",
    prompt: "Что просит покупатель?",
    audioText: "Quiero un helado de chocolate, por favor.",
    options: [
      "Шоколадное мороженое, пожалуйста.",
      "Яблочный пирог и чай, пожалуйста.",
      "Апельсиновый сок со льдом.",
      "Бутерброд с сыром, пожалуйста."
    ],
    correct: 0,
    explanation: "«Quiero un helado de chocolate, por favor» — Я хочу шоколадное мороженое, пожалуйста."
  },
  {
    id: "a0_audio_51",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Семья и работа",
    prompt: "Где работает его брат?",
    audioText: "Mi hermano trabaja en un hotel.",
    options: ["В отеле", "В школе", "В банке", "В магазине"],
    correct: 0,
    explanation: "«Mi hermano trabaja en un hotel» — Мой брат работает в отеле."
  },
  {
    id: "a0_audio_52",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Природа",
    prompt: "Послушай фразу и выбери правильный перевод:",
    audioText: "La nieve es blanca y muy fría.",
    options: [
      "Снег белый и очень холодный.",
      "Море синее и тёплое.",
      "Небо серое и облачное.",
      "Ночь тёмная и тихая."
    ],
    correct: 0,
    explanation: "«La nieve es blanca y muy fría» — Снег белый и очень холодный."
  },
  {
    id: "a0_audio_53",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Знакомство",
    prompt: "Сколько лет говорящему и где он живёт?",
    audioText: "Tengo dieciséis años y vivo en Valencia.",
    options: [
      "Ему 16 лет, и он живёт в Валенсии.",
      "Ему 6 лет, и он живёт в Мадриде.",
      "Ему 17 лет, и он учится в Барселоне.",
      "Ему 26 лет, и он работает в Севилье."
    ],
    correct: 0,
    explanation: "«Tengo dieciséis años y vivo en Valencia» — Мне 16 лет, и я живу в Валенсии."
  },
  {
    id: "a0_audio_54",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Посуда",
    prompt: "Что просит гость за столом?",
    audioText: "Por favor, necesito una cuchara para la sopa.",
    options: [
      "Ложку для супа",
      "Вилку для мяса",
      "Нож для хлеба",
      "Стакан для воды"
    ],
    correct: 0,
    explanation: "«Necesito una cuchara para la sopa» — Мне нужна ложка для супа."
  },
  {
    id: "a0_audio_55",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Животные",
    prompt: "Что происходит во дворе?",
    audioText: "El perro joven corre rápido por el jardín.",
    options: [
      "Молодая собака быстро бегает по саду.",
      "Старый кот медленно идёт по улице.",
      "Маленькая птица сидит на дереве.",
      "Белая лошадь спит в поле."
    ],
    correct: 0,
    explanation: "«El perro joven corre rápido por el jardín» — Молодая собака быстро бежит по саду."
  },
  {
    id: "a0_audio_56",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Эмоции",
    prompt: "Почему человеку грустно?",
    audioText: "Hoy estoy triste porque hace mal tiempo.",
    options: [
      "Потому что сегодня плохая погода.",
      "Потому что он потерял свои ключи.",
      "Потому что он не пошёл в кино.",
      "Потому что у него много работы."
    ],
    correct: 0,
    explanation: "«Hoy estoy triste porque hace mal tiempo» — Сегодня мне грустно, потому что плохая погода."
  },
  {
    id: "a0_audio_57",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Еда",
    prompt: "Где лежит зелёный виноград?",
    audioText: "Las uvas verdes están encima de la mesa.",
    options: [
      "На столе",
      "Под стулом",
      "В сумке",
      "На кухне в холодильнике"
    ],
    correct: 0,
    explanation: "«Las uvas verdes están encima de la mesa» — Зелёный виноград лежит на столе."
  },
  {
    id: "a0_audio_58",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Досуг",
    prompt: "Что делают друзья на празднике?",
    audioText: "Bailamos y escuchamos música en la fiesta.",
    options: [
      "Танцуют и слушают музыку на вечеринке.",
      "Поют песни и едят торт дома.",
      "Читают книги и пьют чай в саду.",
      "Смотрят фильм в кинотеатре."
    ],
    correct: 0,
    explanation: "«Bailamos y escuchamos música en la fiesta» — Мы танцуем и слушаем музыку на празднике."
  },
  {
    id: "a0_build_11",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Учёба и работа",
    prompt: "Собери на испанском: «Я работаю в маленькой школе»",
    words: ["escuela", "Yo", "pequeña", "trabajo", "una", "en", "casa", "pequeño"],
    answer: ["Yo", "trabajo", "en", "una", "escuela", "pequeña"],
    explanation: "«Yo trabajo en una escuela pequeña» — Прилагательное согласуется с женским родом слова «escuela» («pequeña»)."
  },
  {
    id: "a0_build_12",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Напитки",
    prompt: "Собери на испанском: «Мои друзья пьют холодный сок»",
    words: ["zumo", "Mis", "frío", "beben", "amigos", "Mi", "agua", "caliente"],
    answer: ["Mis", "amigos", "beben", "zumo", "frío"],
    explanation: "«Mis amigos beben zumo frío» — Перед множественным числом «amigos» ставится «mis»."
  },

  /* ========================================================================
     НОВЫЕ ВОПРОСЫ: УРОВЕНЬ A1 (25 шт.: a1_219..231, a1_audio_46..54, a1_build_36..38)
     ======================================================================== */
  {
    id: "a1_219",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Месяцы",
    prompt: "Какой месяц по-испански называется «Mayo»?",
    options: ["Май", "Март", "Июнь", "Июль"],
    correct: 0,
    explanation: "«Mayo» — май."
  },
  {
    id: "a1_220",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Месяцы",
    prompt: "Как по-испански будет «Июль»?",
    options: ["Julio", "Junio", "Enero", "Abril"],
    correct: 0,
    explanation: "«Julio» — июль, «junio» — июнь."
  },
  {
    id: "a1_221",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Числительные",
    prompt: "Какое число означает слово «Setenta»?",
    options: ["70", "60", "17", "700"],
    correct: 0,
    explanation: "«Setenta» — семьдесят (70), а шестьдесят — «sesenta»."
  },
  {
    id: "a1_222",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Числительные",
    prompt: "Как по-испански сказать «200»?",
    options: ["Doscientos", "Veinte", "Mil", "Doce"],
    correct: 0,
    explanation: "«Doscientos» — двести (200)."
  },
  {
    id: "a1_223",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Порядковые",
    prompt: "Что означает слово «Tercero»?",
    options: ["Третий", "Второй", "Четвёртый", "Последний"],
    correct: 0,
    explanation: "«Tercero» (перед существительным мужского рода — «tercer») — третий."
  },
  {
    id: "a1_224",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Город",
    prompt: "Где можно купить новые книги, а не просто взять их почитать?",
    options: ["En la librería", "En la biblioteca", "En la farmacia", "En la panadería"],
    correct: 0,
    explanation: "«La librería» — книжный магазин (где книги покупают), а «la biblioteca» — библиотека."
  },
  {
    id: "a1_225",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Выражения с Tener",
    prompt: "Что означает фраза «Tengo mucha suerte»?",
    options: ["Мне очень везёт", "Я очень спешу", "Я сильно устал", "Я боюсь темноты"],
    correct: 0,
    explanation: "«Tener suerte» — иметь удачу, везти."
  },
  {
    id: "a1_226",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Время",
    prompt: "Что означает выражение «Al mediodía»?",
    options: ["В полдень (около 12:00)", "В полночь", "Ранним утром", "Поздним вечером"],
    correct: 0,
    explanation: "«El mediodía» — полдень, «la medianoche» — полночь."
  },
  {
    id: "a1_227",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Глагол Preferir",
    prompt: "Выбери правильную форму глагола «preferir» (предпочитать):",
    subprompt: "Ella _____ tomar té verde por la mañana.",
    options: ["prefiere", "prefere", "prefiero", "preferimos"],
    correct: 0,
    explanation: "В глаголе «preferir» ударная «e» в корне меняется на «ie»: «ella prefiere»."
  },
  {
    id: "a1_228",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Глагол Costar",
    prompt: "Выбери правильную форму глагола «costar» (стоить) для множественного числа:",
    subprompt: "¿Cuánto _____ estas entradas para el cine?",
    options: ["cuestan", "cuesta", "costan", "costamos"],
    correct: 0,
    explanation: "«Estas entradas» во множественном числе требуют форму «cuestan» (с чередованием o → ue)."
  },
  {
    id: "a1_229",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Глагол Encantar",
    prompt: "Выбери правильную форму глагола «encantar» (очень нравиться):",
    subprompt: "Me _____ los idiomas extranjeros.",
    options: ["encantan", "encanta", "encanto", "encantamos"],
    correct: 0,
    explanation: "«Los idiomas» (мужской род, мн. ч.) — подлежащее во множественном числе, поэтому «me encantan»."
  },
  {
    id: "a1_230",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Время",
    svg: `<svg width="110" height="100" viewBox="0 0 110 100">
            <circle cx="55" cy="50" r="40" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
            <text x="55" y="21" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">12</text>
            <text x="85" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">3</text>
            <text x="55" y="85" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">6</text>
            <text x="25" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">9</text>
            <line x1="55" y1="50" x2="67" y2="70" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/>
            <line x1="55" y1="50" x2="80" y2="50" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
            <circle cx="55" cy="50" r="3.5" fill="#38bdf8"/>
          </svg>`,
    prompt: "Который час показывают часы?",
    options: [
      "Son las cinco y cuarto",
      "Son las cinco y media",
      "Son las tres y veinticinco",
      "Son las cinco menos cuarto"
    ],
    correct: 0,
    explanation: "Часовая стрелка чуть за 5, минутная на 3 (15 минут = cuarto) — «Son las cinco y cuarto»."
  },
  {
    id: "a1_231",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Кафе",
    svg: `<svg width="220" height="92" viewBox="0 0 220 92">
            <rect x="8" y="6" width="204" height="80" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
            <text x="110" y="28" fill="#38bdf8" font-size="12" font-weight="bold" text-anchor="middle">WI-FI GRATIS</text>
            <text x="110" y="49" fill="#f1f5f9" font-size="11" text-anchor="middle">RED: CafeSol</text>
            <text x="110" y="69" fill="#fbbf24" font-size="11" font-weight="bold" text-anchor="middle">CONTRASEÑA: sol2025</text>
          </svg>`,
    prompt: "Что означает слово «CONTRASEÑA» на табличке в кафе?",
    options: ["Пароль", "Счёт", "Скидка", "Адрес"],
    correct: 0,
    explanation: "«La contraseña» — пароль (например, от Wi-Fi)."
  },
  {
    id: "a1_audio_46",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Кафе",
    prompt: "Что просит посетитель в кафе?",
    audioText: "¿Me puede dar la contraseña del wifi, por favor?",
    options: [
      "Не могли бы вы дать пароль от Wi-Fi, пожалуйста?",
      "Не могли бы вы принести меню, пожалуйста?",
      "Где здесь можно зарядить телефон?",
      "Можно ли сесть за столик у окна?"
    ],
    correct: 0,
    explanation: "«¿Me puede dar la contraseña del wifi, por favor?» — Можете дать мне пароль от Wi-Fi, пожалуйста?"
  },
  {
    id: "a1_audio_47",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Ресторан",
    prompt: "На сколько человек гость хочет забронировать столик?",
    audioText: "Quiero reservar una mesa para cuatro personas.",
    options: ["На 4 человека", "На 2 человека", "На 6 человек", "На 5 человек"],
    correct: 0,
    explanation: "«Para cuatro personas» — на четырёх человек."
  },
  {
    id: "a1_audio_48",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Магазин",
    prompt: "Как работает супермаркет?",
    audioText: "El supermercado abre a las nueve y cierra a las diez.",
    options: [
      "Открывается в 9:00 и закрывается в 22:00.",
      "Открывается в 8:00 и закрывается в 21:00.",
      "Открывается в 10:00 и закрывается в 20:00.",
      "Работает круглосуточно без перерыва."
    ],
    correct: 0,
    explanation: "«Abre a las nueve y cierra a las diez» — открывается в девять и закрывается в десять."
  },
  {
    id: "a1_audio_49",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Погода",
    prompt: "Какая погода летом на юге?",
    audioText: "En julio siempre hace mucho calor en el sur.",
    options: [
      "В июле на юге всегда очень жарко.",
      "В июне на севере часто идёт дождь.",
      "В августе у моря дует прохладный ветер.",
      "Весной в горах ещё лежит снег."
    ],
    correct: 0,
    explanation: "«En julio siempre hace mucho calor en el sur» — В июле на юге всегда очень жарко."
  },
  {
    id: "a1_audio_50",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Транспорт",
    prompt: "Почему он предпочитает поехать на такси?",
    audioText: "Prefiero ir al aeropuerto en taxi porque llevo dos maletas.",
    options: [
      "Потому что везёт два чемодана.",
      "Потому что метро уже закрыто ночью.",
      "Потому что опаздывает на утренний рейс.",
      "Потому что не знает дорогу к остановке."
    ],
    correct: 0,
    explanation: "«Porque llevo dos maletas» — потому что у меня с собой два чемодана."
  },
  {
    id: "a1_audio_51",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Ситуация",
    prompt: "Почему собеседник рад?",
    audioText: "Hoy tengo mucha suerte porque encontré mis llaves.",
    options: [
      "Ему повезло — он нашёл свои ключи.",
      "Он получил скидку в любимом магазине.",
      "Он выиграл билеты в театр на субботу.",
      "Он сдал экзамен по испанскому языку."
    ],
    correct: 0,
    explanation: "«Hoy tengo mucha suerte porque encontré mis llaves» — Сегодня мне очень повезло, потому что я нашёл свои ключи."
  },
  {
    id: "a1_audio_52",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Еда",
    prompt: "Что они едят в полдень?",
    audioText: "Al mediodía comemos ensalada y pescado fresco.",
    options: [
      "Салат и свежую рыбу",
      "Овощной суп и жареную курицу",
      "Рис с мясом и помидорами",
      "Тосты с сыром и апельсиновый сок"
    ],
    correct: 0,
    explanation: "«Al mediodía comemos ensalada y pescado fresco» — В полдень мы едим салат и свежую рыбу."
  },
  {
    id: "a1_audio_53",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Учёба",
    prompt: "Что говорит студент о преподавателе?",
    audioText: "Vuestro profesor de español habla muy claro.",
    options: [
      "Ваш учитель испанского говорит очень понятно (чётко).",
      "Наш учитель испанского задаёт много домашних заданий.",
      "Его учитель испанского родом из Аргентины.",
      "Мой учитель говорит слишком быстро на уроках."
    ],
    correct: 0,
    explanation: "«Vuestro profesor de español habla muy claro» — Ваш учитель испанского говорит очень чётко/понятно."
  },
  {
    id: "a1_audio_54",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Планы",
    prompt: "Почему он не может пойти в кино?",
    audioText: "No puedo ir al cine hoy porque tengo que estudiar.",
    options: [
      "Потому что ему нужно заниматься (учиться).",
      "Потому что он должен работать до вечера.",
      "Потому что у него болит голова.",
      "Потому что все билеты уже раскуплены."
    ],
    correct: 0,
    explanation: "«Porque tengo que estudiar» — потому что я должен учиться."
  },
  {
    id: "a1_build_36",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Планы",
    prompt: "Собери на испанском: «В субботу я собираюсь купить подарок»",
    words: ["regalo", "El", "comprar", "sábado", "a", "voy", "un", "En", "una"],
    answer: ["El", "sábado", "voy", "a", "comprar", "un", "regalo"],
    explanation: "«El sábado voy a comprar un regalo» — с днём недели используется артикль «El», а не предлог «en»."
  },
  {
    id: "a1_build_37",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Обязанности",
    prompt: "Собери на испанском: «Мы должны выйти рано завтра»",
    words: ["temprano", "Tenemos", "mañana", "salir", "que", "tarde", "de"],
    answer: ["Tenemos", "que", "salir", "temprano", "mañana"],
    explanation: "«Tenemos que salir temprano mañana» — конструкция долженствования «tener que + инфинитив»."
  },
  {
    id: "a1_build_38",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Сравнение",
    prompt: "Собери на испанском: «Этот отель лучше, чем тот»",
    words: ["mejor", "Este", "ese", "hotel", "que", "es", "más", "bueno"],
    answer: ["Este", "hotel", "es", "mejor", "que", "ese"],
    explanation: "«Este hotel es mejor que ese» — вместо «más bueno» всегда используется «mejor»."
  },

  /* ========================================================================
     НОВЫЕ ВОПРОСЫ: УРОВЕНЬ A2–B1 (20 шт.: b1_98..112, b1_build_39..43)
     ======================================================================== */
  {
    id: "b1_98",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Indefinido (неправильные)",
    prompt: "Выбери правильную форму прошедшего времени от глагола «decir» («Он сказал правду»):",
    subprompt: "Al final, Pablo nos _____ toda la verdad.",
    options: ["dijo", "deció", "decía", "ha dicho"],
    correct: 0,
    explanation: "В Pretérito Indefinido глагол «decir» имеет особую основу «dij-» и форму 3-го лица ед. ч. «dijo»."
  },
  {
    id: "b1_99",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Indefinido (неправильные)",
    prompt: "Выбери правильную форму прошедшего времени от глагола «estar» («Вчера она была дома»):",
    subprompt: "Ayer Elena _____ en casa todo el día.",
    options: ["estuvo", "estaba", "estó", "está"],
    correct: 0,
    explanation: "Для ограниченного во времени завершённого периода («весь вчерашний день») используется Pretérito Indefinido: основа «estuv-» → «estuvo»."
  },
  {
    id: "b1_100",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Причастия (неправильные)",
    prompt: "Выбери правильное причастие от глагола «escribir» (писать):",
    subprompt: "Todavía no he _____ el informe mensual.",
    options: ["escrito", "escribido", "escribiendo", "escribo"],
    correct: 0,
    explanation: "У глагола «escribir» неправильное причастие — «escrito» («he escrito»)."
  },
  {
    id: "b1_101",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Причастия (неправильные)",
    prompt: "Выбери правильное причастие от глагола «romper» (сломать / разбить):",
    subprompt: "¡Cuidado! Se ha _____ el vaso de cristal.",
    options: ["roto", "rompido", "rompe", "rompía"],
    correct: 0,
    explanation: "У глагола «romper» неправильное причастие — «roto» («se ha roto» — разбился)."
  },
  {
    id: "b1_102",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Subjuntivo (вероятность)",
    prompt: "Выбери форму глагола после «Quizás» (возможно), подчёркивающую сомнение:",
    subprompt: "Quizás Laura _____ más tarde a la reunión.",
    options: ["venga", "vino", "venía", "vendrás"],
    correct: 0,
    explanation: "После наречий сомнения («quizás», «tal vez»), стоящих перед глаголом, часто используется Subjuntivo: «venga»."
  },
  {
    id: "b1_103",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Imperativo (неправильные)",
    prompt: "Выбери правильную форму приказа на «tú» от глагола «hacer» («Застели кровать!»):",
    subprompt: "Por favor, _____ la cama antes de salir.",
    options: ["haz", "hace", "hagas", "hacemos"],
    correct: 0,
    explanation: "У глагола «hacer» краткая неправильная форма утвердительного приказа на «tú» — «haz»."
  },
  {
    id: "b1_104",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Por vs Para",
    prompt: "Вставь правильный предлог для указания способа связи («по электронной почте»):",
    subprompt: "Te envío los billetes _____ correo electrónico.",
    options: ["por", "para", "en", "con"],
    correct: 0,
    explanation: "Средства связи и способы передачи («по почте», «по телефону») в испанском вводятся предлогом «por»."
  },
  {
    id: "b1_105",
    tier: 2,
    type: "translate",
    typeLabel: "Лексика A2–B1 • Ложные друзья",
    prompt: "Что означает испанский глагол «Soportar» в фразе «No soporto el ruido»?",
    options: [
      "Терпеть / выносить (не выношу шум)",
      "Поддерживать кого-либо",
      "Спрашивать совета",
      "Спорить с кем-либо"
    ],
    correct: 0,
    explanation: "«Soportar» — терпеть, выносить (ложный друг слова «support»; а «поддерживать» по-испански — «apoyar»)."
  },
  {
    id: "b1_106",
    tier: 2,
    type: "translate",
    typeLabel: "Лексика A2–B1 • Ложные друзья",
    prompt: "Что означает испанское прилагательное «Sensible»?",
    options: ["Чувствительный / ранимый", "Разумный / здравомыслящий", "Упрямый", "Равнодушный"],
    correct: 0,
    explanation: "«Sensible» — чувствительный, восприимчивый (а «разумный / благоразумный» — «sensato»)."
  },
  {
    id: "b1_107",
    tier: 2,
    type: "translate",
    typeLabel: "Лексика A2–B1 • Глаголы изменений",
    prompt: "Что означает выражение «Quedarse dormido»?",
    options: [
      "Проспать / случайно заснуть",
      "Лечь спать вовремя",
      "Проснуться очень рано",
      "Не спать всю ночь"
    ],
    correct: 0,
    explanation: "«Quedarse dormido» — нечаянно заснуть или проспать будильник."
  },
  {
    id: "b1_108",
    tier: 2,
    type: "visual",
    typeLabel: "Картинка A2–B1 • Отель",
    svg: `<svg width="235" height="96" viewBox="0 0 235 96">
            <rect x="8" y="6" width="219" height="84" rx="8" fill="#1e293b" stroke="#fbbf24" stroke-width="2"/>
            <text x="117" y="27" fill="#fbbf24" font-size="11" font-weight="bold" text-anchor="middle">RECEPCIÓN • AVISO</text>
            <text x="117" y="48" fill="#f1f5f9" font-size="11" text-anchor="middle">Salida (Check-out): antes de las 12:00</text>
            <text x="117" y="68" fill="#6ee7b7" font-size="11" font-weight="bold" text-anchor="middle">Consigna de equipaje gratuita</text>
          </svg>`,
    prompt: "Что означает строка «Consigna de equipaje gratuita» на табличке отеля?",
    options: [
      "Бесплатная камера хранения багажа",
      "Бесплатный трансфер в аэропорт",
      "Поздний выезд оплачивается отдельно",
      "Уборка номера по запросу гостей"
    ],
    correct: 0,
    explanation: "«La consigna de equipaje» — камера хранения багажа, «gratuita» — бесплатная."
  },
  {
    id: "b1_109",
    tier: 2,
    type: "audio",
    typeLabel: "Аудирование A2–B1 • Опоздание",
    prompt: "Почему говорящий извиняется?",
    audioText: "Lo siento mucho, me quedé dormido y perdí el autobús.",
    options: [
      "Он проспал и опоздал на автобус.",
      "Он перепутал остановку и уехал не туда.",
      "Он забыл купить билет на утренний автобус.",
      "Автобус сломался по дороге в центр."
    ],
    correct: 0,
    explanation: "«Me quedé dormido y perdí el autobús» — я проспал и упустил автобус."
  },
  {
    id: "b1_110",
    tier: 2,
    type: "audio",
    typeLabel: "Аудирование A2–B1 • Планы",
    prompt: "Что планирует компания на длинные выходные?",
    audioText: "Quizás vayamos a Granada este puente si encontramos hotel.",
    options: [
      "Возможно, поедут в Гранаду на эти длинные выходные, если найдут отель.",
      "Точно полетят в Гранаду в следующем месяце.",
      "Отменили поездку в Гранаду из-за высоких цен на отели.",
      "Уже забронировали отель в центре Гранады на субботу."
    ],
    correct: 0,
    explanation: "«El puente» в Испании — длинные выходные (рабочий день-«мостик» между праздником и уикендом); после «quizás» стоит Subjuntivo «vayamos»."
  },
  {
    id: "b1_111",
    tier: 2,
    type: "audio",
    typeLabel: "Аудирование A2–B1 • Работа",
    prompt: "Что человек говорит о письме?",
    audioText: "Todavía no he escrito el correo, pero lo haré enseguida.",
    options: [
      "Он ещё не написал письмо, но сделает это прямо сейчас.",
      "Он уже отправил письмо полчаса назад.",
      "Он забыл прикрепить файл к электронному письму.",
      "Он напишет письмо только завтра утром."
    ],
    correct: 0,
    explanation: "«Todavía no he escrito el correo, pero lo haré enseguida» — «enseguida» = немедленно / прямо сейчас."
  },
  {
    id: "b1_112",
    tier: 2,
    type: "audio",
    typeLabel: "Аудирование A2–B1 • Прогулка",
    prompt: "Что они решили сделать, несмотря на погоду?",
    audioText: "Aunque hacía frío, decidimos dar una vuelta por el centro.",
    options: [
      "Несмотря на холод, решили прогуляться по центру.",
      "Из-за холода остались пить кофе в отеле.",
      "Решили вернуться домой, так как пошёл дождь.",
      "Поехали в торговый центр на такси."
    ],
    correct: 0,
    explanation: "«Dar una vuelta» — прогуляться, пройтись; «aunque hacía frío» — хотя было холодно."
  },
  {
    id: "b1_build_39",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Ser vs Estar",
    prompt: "Собери на испанском: «Мы уже готовы выйти из дома»",
    words: ["listos", "Ya", "salir", "estamos", "para", "de", "casa", "somos", "por"],
    answer: ["Ya", "estamos", "listos", "para", "salir", "de", "casa"],
    explanation: "«Ya estamos listos para salir de casa» — «estar listo» означает «быть готовым» (а «ser listo» — «быть умным/сообразительным»)."
  },
  {
    id: "b1_build_40",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Subjuntivo",
    prompt: "Собери на испанском: «Позвони мне до того, как уйдёшь»",
    words: ["vayas", "antes", "Llámame", "te", "que", "de", "vas", "después"],
    answer: ["Llámame", "antes", "de", "que", "te", "vayas"],
    explanation: "«Llámame antes de que te vayas» — после союза «antes de que» всегда требуется Subjuntivo («te vayas»)."
  },
  {
    id: "b1_build_41",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Отрицание",
    prompt: "Собери на испанском: «Вчера я никого не видел в офисе»",
    words: ["nadie", "Ayer", "vi", "oficina", "no", "en", "a", "la", "alguien", "veía"],
    answer: ["Ayer", "no", "vi", "a", "nadie", "en", "la", "oficina"],
    explanation: "«Ayer no vi a nadie en la oficina» — двойное отрицание с «no ... nadie» и обязательный предлог «a» перед лицом."
  },
  {
    id: "b1_build_42",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Прошлое и причина",
    prompt: "Собери на испанском: «Он не смог прийти на ужин из-за работы»",
    words: ["cena", "No", "trabajo", "pudo", "por", "venir", "la", "a", "para", "podía"],
    answer: ["No", "pudo", "venir", "a", "la", "cena", "por", "trabajo"],
    explanation: "«No pudo venir a la cena por trabajo» — однократная невозможность в прошлом («pudo») и причина через «por»."
  },
  {
    id: "b1_build_43",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Идиомы",
    prompt: "Собери на испанском: «Мне хочется прогуляться по парку»",
    words: ["vuelta", "Tengo", "parque", "de", "por", "ganas", "una", "dar", "el", "para", "en"],
    answer: ["Tengo", "ganas", "de", "dar", "una", "vuelta", "por", "el", "parque"],
    explanation: "«Tengo ganas de dar una vuelta por el parque» — «tener ganas de» (хотеться) + «dar una vuelta por» (прогуляться по)."
  },
/* ========================================================================
     НОВЫЕ 40 ВОПРОСОВ: УРОВЕНЬ A0 (tier: 0)
     22 тест/грамматика + 5 визуальных + 11 аудио + 2 конструктора
     ======================================================================== */
  {
    id: "a0_293",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цифры",
    prompt: "Как по-испански будет число «17»?",
    options: ["Diecisiete", "Dieciséis", "Diecinueve", "Setenta"],
    correct: 0,
    explanation: "«Diecisiete» — семнадцать (17)."
  },
  {
    id: "a0_294",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цифры",
    prompt: "Какое число означает слово «Diecinueve»?",
    options: ["19", "9", "18", "90"],
    correct: 0,
    explanation: "«Diecinueve» — девятнадцать (19)."
  },
  {
    id: "a0_295",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Как по-испански называется «Сливочное масло»?",
    options: ["La mantequilla", "La miel", "La pimienta", "La harina"],
    correct: 0,
    explanation: "«La mantequilla» — сливочное масло (а оливковое/растительное масло — «el aceite»)."
  },
  {
    id: "a0_296",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Что означает слово «La miel»?",
    options: ["Мёд", "Шоколад", "Сахар", "Варенье"],
    correct: 0,
    explanation: "«La miel» — мёд (женского рода)."
  },
  {
    id: "a0_297",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Посуда",
    prompt: "Как по-испански будет «Чашка»?",
    options: ["La taza", "El vaso", "La botella", "El plato"],
    correct: 0,
    explanation: "«La taza» — чашка (для кофе или чая), «el vaso» — стакан."
  },
  {
    id: "a0_298",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Посуда",
    prompt: "Что означает слово «La botella»?",
    options: ["Бутылка", "Тарелка", "Ложка", "Кастрюля"],
    correct: 0,
    explanation: "«La botella» — бутылка (например, «una botella de agua»)."
  },
  {
    id: "a0_299",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Как по-испански сказать «Волк»?",
    options: ["El lobo", "El zorro", "El oso", "El león"],
    correct: 0,
    explanation: "«El lobo» — волк."
  },
  {
    id: "a0_300",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Что означает слово «La mariposa»?",
    options: ["Бабочка", "Пчела", "Лягушка", "Черепаха"],
    correct: 0,
    explanation: "«La mariposa» — бабочка."
  },
  {
    id: "a0_301",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Как по-испански будет «Лягушка»?",
    options: ["La rana", "La abeja", "La rata", "La oveja"],
    correct: 0,
    explanation: "«La rana» — лягушка."
  },
  {
    id: "a0_302",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Одежда",
    prompt: "Что означает слово «La gorra»?",
    options: ["Кепка / бейсболка", "Шарф", "Куртка", "Ремень"],
    correct: 0,
    explanation: "«La gorra» — кепка, «el sombrero» — шляпа."
  },
  {
    id: "a0_303",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Одежда",
    prompt: "Как по-испански называется «Свитер»?",
    options: ["El jersey", "El abrigo", "El vestido", "El zapato"],
    correct: 0,
    explanation: "«El jersey» (в Испании) или «el suéter» — свитер / джемпер."
  },
  {
    id: "a0_304",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Природа",
    prompt: "Что означает слово «La nube»?",
    options: ["Облако / туча", "Волна", "Озеро", "Ветер"],
    correct: 0,
    explanation: "«La nube» — облако (женского рода)."
  },
  {
    id: "a0_305",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Природа",
    prompt: "Как по-испански будет «Озеро»?",
    options: ["El lago", "El mar", "El río", "El bosque"],
    correct: 0,
    explanation: "«El lago» — озеро."
  },
  {
    id: "a0_306",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Тело",
    prompt: "Что означает слово «El corazón»?",
    options: ["Сердце", "Плечо", "Шея", "Колено"],
    correct: 0,
    explanation: "«El corazón» — сердце."
  },
  {
    id: "a0_307",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Дом",
    prompt: "Как по-испански называется «Стена»?",
    options: ["La pared", "El suelo", "El techo", "La puerta"],
    correct: 0,
    explanation: "«La pared» — стена, «el suelo» — пол, «el techo» — потолок/крыша."
  },
  {
    id: "a0_308",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Прилагательные",
    prompt: "Что означает слово «Dulce» (о вкусе)?",
    options: ["Сладкий", "Солёный", "Кислый", "Горький"],
    correct: 0,
    explanation: "«Dulce» — сладкий (а также пресный, если речь о воде)."
  },
  {
    id: "a0_309",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Прилагательные",
    prompt: "Как по-испански сказать «Грязный»?",
    options: ["Sucio", "Limpio", "Lleno", "Vacío"],
    correct: 0,
    explanation: "«Sucio» — грязный, «limpio» — чистый."
  },
  {
    id: "a0_310",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Прилагательные",
    prompt: "Что означает слово «Corto»?",
    options: ["Короткий", "Длинный", "Трудный", "Широкий"],
    correct: 0,
    explanation: "«Corto» — короткий, «largo» — длинный."
  },
  {
    id: "a0_311",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Глаголы",
    prompt: "Что означает глагол «Mirar»?",
    options: ["Смотреть", "Слушать", "Прыгать", "Спрашивать"],
    correct: 0,
    explanation: "«Mirar» — смотреть на что-либо."
  },
  {
    id: "a0_312",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Исключения рода",
    prompt: "Выбери правильный артикль для слова «foto» (сокращение от «fotografía»):",
    subprompt: "Mira _____ foto de mi familia.",
    options: ["la", "el", "los", "un"],
    correct: 0,
    explanation: "Слово «la foto» — женского рода (так как это сокращение от «la fotografía»)."
  },
  {
    id: "a0_313",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Притяжательные",
    prompt: "Выбери правильное притяжательное слово перед множественным числом («мои»):",
    subprompt: "_____ libros están en la mochila.",
    options: ["Mis", "Mi", "Tu", "Su"],
    correct: 0,
    explanation: "Перед существительным во множественном числе («libros») притяжательное слово тоже получает «-s»: «Mis libros»."
  },
  {
    id: "a0_314",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Vivir",
    prompt: "Вставь правильную форму глагола «vivir» для «вы» (друзья):",
    subprompt: "¿Dónde _____ vosotros?",
    options: ["vivís", "vivimos", "viven", "vives"],
    correct: 0,
    explanation: "Для местоимения «vosotros» глаголы на «-ir» имеют окончание «-ís»: «vivís»."
  },
  {
    id: "a0_315",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Посуда",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <rect x="42" y="34" width="40" height="36" rx="6" fill="#38bdf8"/>
            <path d="M82 41 h10 a8 8 0 0 1 0 18 h-10" fill="none" stroke="#38bdf8" stroke-width="4.5"/>
            <ellipse cx="62" cy="36" rx="17" ry="4" fill="#e0f2fe"/>
          </svg>`,
    prompt: "Что изображено на картинке?",
    options: ["La taza", "El vaso", "El plato", "La botella"],
    correct: 0,
    explanation: "Чашка с ручкой — «la taza»."
  },
  {
    id: "a0_316",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Природа",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <path d="M65 18 C82 36 86 52 78 66 C74 73 65 76 65 76 C65 76 56 73 52 66 C44 52 48 36 65 18 Z" fill="#f97316"/>
            <path d="M65 36 C73 46 75 56 70 65 C68 69 65 71 65 71 C65 71 62 69 60 65 C55 56 57 46 65 36 Z" fill="#fde047"/>
          </svg>`,
    prompt: "Что изображено на картинке?",
    options: ["El fuego", "El agua", "La nieve", "La nube"],
    correct: 0,
    explanation: "«El fuego» — огонь / пламя."
  },
  {
    id: "a0_317",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Символы",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <path d="M65 74 C65 74 30 52 30 34 A17 17 0 0 1 65 30 A17 17 0 0 1 100 34 C100 52 65 74 65 74 Z" fill="#ef4444"/>
          </svg>`,
    prompt: "Как по-испански называется этот символ?",
    options: ["El corazón", "La estrella", "La luna", "La flor"],
    correct: 0,
    explanation: "«El corazón» — сердце."
  },
  {
    id: "a0_318",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Транспорт",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <circle cx="38" cy="60" r="16" fill="none" stroke="#38bdf8" stroke-width="4"/>
            <circle cx="92" cy="60" r="16" fill="none" stroke="#38bdf8" stroke-width="4"/>
            <path d="M38 60 L58 38 H82 L92 60 M58 38 L64 60 H38 M82 38 L80 28 H89" fill="none" stroke="#fbbf24" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>`,
    prompt: "Какой транспорт изображён на картинке?",
    options: ["La bicicleta", "El coche", "El tren", "El barco"],
    correct: 0,
    explanation: "«La bicicleta» (кратко «la bici») — велосипед."
  },
  {
    id: "a0_319",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Природа",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <path d="M36 60 a15 15 0 0 1 8 -28 a20 20 0 0 1 38 4 a14 14 0 0 1 6 24 z" fill="#e2e8f0"/>
          </svg>`,
    prompt: "Что изображено на небе?",
    options: ["La nube", "El sol", "La estrella", "La lluvia"],
    correct: 0,
    explanation: "«La nube» — облако."
  },
  {
    id: "a0_audio_59",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Цифры",
    prompt: "Какое число услышал?",
    audioText: "En la mesa hay dieciocho manzanas.",
    options: ["18", "8", "16", "14"],
    correct: 0,
    explanation: "«En la mesa hay dieciocho manzanas» — На столе восемнадцать яблок («dieciocho» = 18)."
  },
  {
    id: "a0_audio_60",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Еда",
    prompt: "Что человек ест на завтрак?",
    audioText: "Como pan con mantequilla y miel.",
    options: ["Хлеб со сливочным маслом и мёдом", "Хлеб с сыром и помидорами", "Тосты с яйцом и солью", "Печенье с молоком"],
    correct: 0,
    explanation: "«Como pan con mantequilla y miel» — Я ем хлеб со сливочным маслом и мёдом."
  },
  {
    id: "a0_audio_61",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Животные",
    prompt: "Какое животное упоминается в фразе?",
    audioText: "La tortuga camina muy lento en el jardín.",
    options: [
      "Черепаха очень медленно идёт по саду.",
      "Лягушка прыгает рядом с озером.",
      "Кролик быстро бежит по лесу.",
      "Утка плавает в маленькой реке."
    ],
    correct: 0,
    explanation: "«La tortuga camina muy lento en el jardín» — Черепаха идёт очень медленно по саду."
  },
  {
    id: "a0_audio_62",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Одежда",
    prompt: "Что надевает мальчик?",
    audioText: "El niño lleva una gorra roja y un jersey azul.",
    options: [
      "Красную кепку и синий свитер",
      "Чёрную шляпу и жёлтую рубашку",
      "Белую футболку и серые брюки",
      "Зелёное пальто и тёплый шарф"
    ],
    correct: 0,
    explanation: "«Una gorra roja y un jersey azul» — красная кепка и синий свитер."
  },
  {
    id: "a0_audio_63",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Посуда",
    prompt: "Что стоит на столе?",
    audioText: "Hay una botella de agua y dos vasos limpios.",
    options: [
      "Бутылка воды и два чистых стакана",
      "Две чашки чая и три тарелки",
      "Вилка, нож и одна ложка",
      "Большой торт и пять чашек"
    ],
    correct: 0,
    explanation: "«Una botella de agua y dos vasos limpios» — бутылка воды и два чистых стакана."
  },
  {
    id: "a0_audio_64",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Природа",
    prompt: "Где они гуляют?",
    audioText: "Caminamos por el bosque cerca del lago.",
    options: [
      "Гуляют по лесу рядом с озером.",
      "Отдыхают на пляже у синего моря.",
      "Поднимаются на высокую гору.",
      "Сидят в парке в центре города."
    ],
    correct: 0,
    explanation: "«Caminamos por el bosque cerca del lago» — Мы гуляем по лесу рядом с озером."
  },
  {
    id: "a0_audio_65",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Дом",
    prompt: "Какого цвета стена в комнате?",
    audioText: "La pared de mi habitación es blanca.",
    options: ["Белая", "Серая", "Жёлтая", "Зелёная"],
    correct: 0,
    explanation: "«La pared de mi habitación es blanca» — Стена моей комнаты белая."
  },
  {
    id: "a0_audio_66",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Вежливость",
    prompt: "Что спрашивает продавец?",
    audioText: "Perdón, ¿habla usted inglés o español?",
    options: [
      "Извините, вы говорите по-английски или по-испански?",
      "Извините, вы из Испании или из Мексики?",
      "Пожалуйста, вы хотите чай или кофе?",
      "Простите, как называется эта улица?"
    ],
    correct: 0,
    explanation: "«Perdón, ¿habla usted inglés o español?» — Извините, вы говорите по-английски или по-испански?"
  },
  {
    id: "a0_audio_67",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Фото",
    prompt: "Что показывает друг?",
    audioText: "Mira esta foto de mi perro pequeño.",
    options: [
      "Фотографию своей маленькой собаки",
      "Новую книгу про животных",
      "Рисунок своего большого дома",
      "Письмо от своего дедушки"
    ],
    correct: 0,
    explanation: "«Mira esta foto de mi perro pequeño» — Посмотри на это фото моей маленькой собаки."
  },
  {
    id: "a0_audio_68",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Вкус",
    prompt: "Какой это напиток?",
    audioText: "Este zumo de limón no es dulce.",
    options: [
      "Этот лимонный сок не сладкий.",
      "Этот апельсиновый сок очень холодный.",
      "Этот горячий чай с сахаром.",
      "Это молоко очень свежее."
    ],
    correct: 0,
    explanation: "«Este zumo de limón no es dulce» — Этот лимонный сок не сладкий."
  },
  {
    id: "a0_audio_69",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Семья",
    prompt: "Что делают дети вечером?",
    audioText: "Mis hijos leen un libro antes de dormir.",
    options: [
      "Дети читают книгу перед сном.",
      "Дети играют в саду с кошкой.",
      "Дети ужинают на кухне с папой.",
      "Дети смотрят телевизор в комнате."
    ],
    correct: 0,
    explanation: "«Mis hijos leen un libro antes de dormir» — Мои дети читают книгу перед сном."
  },
  {
    id: "a0_build_13",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Семья",
    prompt: "Собери на испанском: «Мой брат читает новую книгу»",
    words: ["nuevo", "Mi", "libro", "lee", "un", "hermano", "una", "escribe"],
    answer: ["Mi", "hermano", "lee", "un", "libro", "nuevo"],
    explanation: "«Mi hermano lee un libro nuevo» — прилагательное «nuevo» ставится после существительного «libro»."
  },
  {
    id: "a0_build_14",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Дом",
    prompt: "Собери на испанском: «Белая чашка находится на кухне»",
    words: ["cocina", "La", "blanca", "está", "taza", "en", "la", "blanco", "es"],
    answer: ["La", "taza", "blanca", "está", "en", "la", "cocina"],
    explanation: "«La taza blanca está en la cocina» — для местоположения используется глагол «estar»."
  },

  /* ========================================================================
     НОВЫЕ 40 ВОПРОСОВ: УРОВЕНЬ A1 (tier: 1)
     22 тест/грамматика + 5 визуальных + 10 аудио + 3 конструктора
     ======================================================================== */
  {
    id: "a1_232",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Месяцы",
    prompt: "Какой месяц по-испански называется «Junio»?",
    options: ["Июнь", "Июль", "Январь", "Май"],
    correct: 0,
    explanation: "«Junio» — июнь, «julio» — июль."
  },
  {
    id: "a1_233",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Месяцы",
    prompt: "Как по-испански будет «Сентябрь»?",
    options: ["Septiembre", "Octubre", "Noviembre", "Febrero"],
    correct: 0,
    explanation: "«Septiembre» — сентябрь."
  },
  {
    id: "a1_234",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Числительные",
    prompt: "Как по-испански сказать «500»?",
    options: ["Quinientos", "Cincuenta", "Quince", "Doscientos"],
    correct: 0,
    explanation: "«Quinientos» — пятьсот (500)."
  },
  {
    id: "a1_235",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Порядковые",
    prompt: "Что означает слово «Último»?",
    options: ["Последний", "Следующий", "Первый", "Четвёртый"],
    correct: 0,
    explanation: "«Último / última» — последний, крайний по порядку."
  },
  {
    id: "a1_236",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Город",
    prompt: "Что такое «El aeropuerto»?",
    options: ["Аэропорт", "Автовокзал", "Морской порт", "Станция метро"],
    correct: 0,
    explanation: "«El aeropuerto» — аэропорт."
  },
  {
    id: "a1_237",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Город",
    prompt: "Что означает слово «El puente»?",
    options: ["Мост", "Площадь", "Светофор", "Перекрёсток"],
    correct: 0,
    explanation: "«El puente» — мост (мужского рода)."
  },
  {
    id: "a1_238",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Магазин",
    prompt: "Где в магазине одежды можно примерить вещи — что такое «El probador»?",
    options: ["Примерочная", "Касса", "Витрина", "Отдел скидок"],
    correct: 0,
    explanation: "«El probador» — примерочная кабина (от глагола «probarse» — примерять)."
  },
  {
    id: "a1_239",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Покупки",
    prompt: "Что означает слово «El cambio» при оплате наличными?",
    options: ["Сдача", "Чек", "Ценник", "Кошелёк"],
    correct: 0,
    explanation: "«El cambio» (или «la vuelta») — сдача, а также обмен валюты."
  },
  {
    id: "a1_240",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Отель",
    prompt: "Как попросить в отеле «одноместный номер»?",
    options: [
      "Una habitación individual",
      "Una habitación doble",
      "Una mesa libre",
      "Una entrada infantil"
    ],
    correct: 0,
    explanation: "«Habitación individual» — одноместный номер, «habitación doble» — двухместный."
  },
  {
    id: "a1_241",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Профессии",
    prompt: "Кто такой «El cocinero»?",
    options: ["Повар", "Официант", "Пекарь", "Водитель"],
    correct: 0,
    explanation: "«El cocinero / la cocinera» — повар (от глагола «cocinar» — готовить)."
  },
  {
    id: "a1_242",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Профессии",
    prompt: "Что означает слово «El periodista»?",
    options: ["Журналист", "Переводчик", "Художник", "Программист"],
    correct: 0,
    explanation: "«El / la periodista» — журналист (окончание «-ista» одинаково для обоих родов)."
  },
  {
    id: "a1_243",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Выражения с Tener",
    prompt: "Как сказать «Мне жарко» (о человеке)?",
    options: ["Tengo calor", "Hace calor", "Estoy calor", "Soy calor"],
    correct: 0,
    explanation: "О погоде говорят «hace calor», а о своём ощущении — «tengo calor»."
  },
  {
    id: "a1_244",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Наречия",
    prompt: "Что означает слово «Temprano»?",
    options: ["Рано", "Поздно", "Медленно", "Редко"],
    correct: 0,
    explanation: "«Temprano» — рано, «tarde» — поздно."
  },
  {
    id: "a1_245",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Чередование гласных",
    prompt: "Выбери правильную форму глагола «dormir» для «мы» (внимание: без чередования!):",
    subprompt: "Los domingos nosotros _____ hasta las diez.",
    options: ["dormimos", "duermimos", "duermen", "dormen"],
    correct: 0,
    explanation: "В формах «nosotros» и «vosotros» корневая гласная не меняется: «dormimos» (без «ue»)."
  },
  {
    id: "a1_246",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Чередование гласных",
    prompt: "Выбери правильную форму глагола «querer» для «мы»:",
    subprompt: "Nosotros _____ aprender a bailar flamenco.",
    options: ["queremos", "quieremos", "quieren", "quiero"],
    correct: 0,
    explanation: "Для «nosotros» основа остаётся обычной: «nosotros queremos»."
  },
  {
    id: "a1_247",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Глагол Hacer",
    prompt: "Выбери правильную форму глагола «hacer» для «они»:",
    subprompt: "¿Qué _____ tus hermanos los sábados?",
    options: ["hacen", "hago", "hace", "hacemos"],
    correct: 0,
    explanation: "Для 3-го лица множественного числа («tus hermanos») форма глагола «hacer» — «hacen»."
  },
  {
    id: "a1_248",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Глагол Ir",
    prompt: "Выбери правильную форму глагола «ir» для «вы» (друзья):",
    subprompt: "¿Adónde _____ vosotros esta tarde?",
    options: ["vais", "vamos", "van", "vas"],
    correct: 0,
    explanation: "Форма глагола «ir» для «vosotros» — «vais»."
  },
  {
    id: "a1_249",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Профессии и Ser",
    prompt: "Выбери правильный вариант («Мой дядя — инженер»):",
    subprompt: "Mi tío _____ en una empresa grande.",
    options: ["es ingeniero", "es un ingeniero", "está ingeniero", "tiene ingeniero"],
    correct: 0,
    explanation: "В испанском перед названием профессии без уточняющего прилагательного артикль не ставится: «es ingeniero»."
  },
  {
    id: "a1_250",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Вопросы со временем",
    prompt: "Какой предлог нужен, чтобы спросить «Во сколько начинается урок?»?",
    subprompt: "¿_____ qué hora empieza la clase?",
    options: ["A", "En", "De", "Por"],
    correct: 0,
    explanation: "Для точного времени события («во сколько?») всегда используется предлог «a»: «¿A qué hora...?»."
  },
  {
    id: "a1_251",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Неопределённые слова",
    prompt: "Вставь правильное слово в вопросе («Ты хочешь чего-нибудь попить?»):",
    subprompt: "¿Quieres tomar _____ frío?",
    options: ["algo", "nada", "alguien", "alguno"],
    correct: 0,
    explanation: "Для неодушевлённого «что-нибудь» используется «algo»."
  },
  {
    id: "a1_252",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Отрицание",
    prompt: "Вставь правильное отрицательное слово («Я ничего не хочу»):",
    subprompt: "Gracias, ahora no quiero _____.",
    options: ["nada", "algo", "nadie", "nunca"],
    correct: 0,
    explanation: "После «no» для значения «ничего» используется слово «nada»."
  },
  {
    id: "a1_253",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Глагол Conocer vs Saber",
    prompt: "Какой глагол нужен для знакомства с человеком («Я знаю Хуана»)?",
    subprompt: "Sí, yo _____ muy bien a Juan.",
    options: ["conozco", "sé", "sabo", "conoce"],
    correct: 0,
    explanation: "Для знакомства с людьми и местами используется «conocer» («yo conozco a Juan»)."
  },
  {
    id: "a1_254",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Время",
    svg: `<svg width="110" height="100" viewBox="0 0 110 100">
            <circle cx="55" cy="50" r="40" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
            <text x="55" y="21" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">12</text>
            <text x="85" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">3</text>
            <text x="55" y="85" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">6</text>
            <text x="25" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">9</text>
            <line x1="55" y1="50" x2="67" y2="30" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/>
            <line x1="55" y1="50" x2="55" y2="75" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
            <circle cx="55" cy="50" r="3.5" fill="#38bdf8"/>
          </svg>`,
    prompt: "Который час показывают часы?",
    options: [
      "Es la una y media",
      "Son las seis y cinco",
      "Son las doce y media",
      "Es la una en punto"
    ],
    correct: 0,
    explanation: "Для 1:30 используется единственное число «Es la una y media»."
  },
  {
    id: "a1_255",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Знак",
    svg: `<svg width="110" height="100" viewBox="0 0 110 100">
            <circle cx="55" cy="50" r="36" fill="#1e3a8a" stroke="#ef4444" stroke-width="7"/>
            <text x="55" y="61" fill="#f8fafc" font-size="32" font-weight="900" text-anchor="middle">P</text>
            <line x1="30" y1="25" x2="80" y2="75" stroke="#ef4444" stroke-width="7" stroke-linecap="round"/>
          </svg>`,
    prompt: "Что запрещает этот дорожный знак?",
    options: [
      "Prohibido aparcar (Парковка запрещена)",
      "Prohibido girar a la derecha",
      "Paso obligatorio para peatones",
      "Parada de autobús"
    ],
    correct: 0,
    explanation: "Перечёркнутая буква P — «Prohibido aparcar» (стоянка/парковка запрещена)."
  },
  {
    id: "a1_256",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Магазин",
    svg: `<svg width="210" height="92" viewBox="0 0 210 92">
            <rect x="8" y="6" width="194" height="80" rx="8" fill="#991b1b" stroke="#fbbf24" stroke-width="2.5"/>
            <text x="105" y="34" fill="#fbbf24" font-size="16" font-weight="900" text-anchor="middle">REBAJAS</text>
            <text x="105" y="57" fill="#f8fafc" font-size="13" font-weight="bold" text-anchor="middle">HASTA EL 50%</text>
            <text x="105" y="75" fill="#fde68a" font-size="10" text-anchor="middle">Solo esta semana</text>
          </svg>`,
    prompt: "Что означает вывеска «REBAJAS» в витрине магазина?",
    options: ["Распродажа / скидки", "Только наличные", "Магазин закрыт на ремонт", "Новая коллекция без скидок"],
    correct: 0,
    explanation: "«Las rebajas» — сезонная распродажа, «hasta el 50%» — скидки до 50%."
  },
  {
    id: "a1_257",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Отель",
    svg: `<svg width="215" height="90" viewBox="0 0 215 90">
            <rect x="10" y="10" width="195" height="70" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="2.5"/>
            <text x="107" y="39" fill="#38bdf8" font-size="13" font-weight="bold" text-anchor="middle">NO MOLESTAR</text>
            <text x="107" y="60" fill="#94a3b8" font-size="11" text-anchor="middle">Habitación 204</text>
          </svg>`,
    prompt: "Зачем эту табличку вешают на дверь номера в отеле?",
    options: [
      "«Не беспокоить»",
      "«Уберите, пожалуйста, номер»",
      "«Свободный номер»",
      "«Ключ на ресепшене»"
    ],
    correct: 0,
    explanation: "«Molestar» — беспокоить / мешать; «No molestar» — «Не беспокоить»."
  },
  {
    id: "a1_258",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Направление",
    svg: `<svg width="110" height="90" viewBox="0 0 110 90">
            <rect x="15" y="15" width="80" height="60" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
            <path d="M38 45 H72 M60 33 L74 45 L60 57" fill="none" stroke="#fbbf24" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>`,
    prompt: "Куда указывает стрелка?",
    options: ["A la derecha", "A la izquierda", "Todo recto", "Al lado"],
    correct: 0,
    explanation: "Стрелка указывает направо — «a la derecha»."
  },
  {
    id: "a1_audio_55",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Транспорт",
    prompt: "Где нужно ждать автобус?",
    audioText: "La parada de autobús está al lado del puente.",
    options: [
      "Автобусная остановка находится рядом с мостом.",
      "Станция метро находится напротив площади.",
      "Такси ждёт у входа в аэропорт.",
      "Остановка трамвая на углу улицы."
    ],
    correct: 0,
    explanation: "«La parada de autobús está al lado del puente» — Автобусная остановка рядом с мостом."
  },
  {
    id: "a1_audio_56",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Магазин",
    prompt: "Что спрашивает покупатель?",
    audioText: "Perdone, ¿dónde están los probadores?",
    options: [
      "Извините, где находятся примерочные?",
      "Извините, где можно оплатить картой?",
      "Скажите, когда начинается распродажа?",
      "У вас есть эта куртка другого размера?"
    ],
    correct: 0,
    explanation: "«¿Dónde están los probadores?» — Где находятся примерочные?"
  },
  {
    id: "a1_audio_57",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Отель",
    prompt: "На каком этаже находится номер?",
    audioText: "Su habitación está en el tercer piso, puede usar el ascensor.",
    options: [
      "На третьем этаже, можно воспользоваться лифтом.",
      "На первом этаже рядом с ресепшеном.",
      "На четвёртом этаже, но лифт не работает.",
      "На втором этаже в конце коридора."
    ],
    correct: 0,
    explanation: "«En el tercer piso, puede usar el ascensor» — На третьем этаже, можете воспользоваться лифтом."
  },
  {
    id: "a1_audio_58",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Погода",
    prompt: "Что нужно взять с собой на прогулку?",
    audioText: "Coge el paraguas porque hay nubes negras.",
    options: [
      "Зонт, потому что на небе чёрные тучи.",
      "Солнцезащитные очки, потому что очень ярко.",
      "Тёплый шарф, потому что дует ветер.",
      "Бутылку воды, потому что очень жарко."
    ],
    correct: 0,
    explanation: "«Coge el paraguas porque hay nubes negras» — Возьми зонт, потому что там чёрные тучи."
  },
  {
    id: "a1_audio_59",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Профессии",
    prompt: "Кем работает её муж?",
    audioText: "Mi marido es cocinero y trabaja en un hotel grande.",
    options: [
      "Поваром в большом отеле",
      "Журналистом на телевидении",
      "Официантом в маленьком баре",
      "Инженером в международной фирме"
    ],
    correct: 0,
    explanation: "«Mi marido es cocinero y trabaja en un hotel grande» — Мой муж повар и работает в большом отеле."
  },
  {
    id: "a1_audio_60",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Выходные",
    prompt: "Что говорят друзья о своём расписании?",
    audioText: "Los domingos dormimos hasta las diez de la mañana.",
    options: [
      "По воскресеньям они спят до десяти утра.",
      "По субботам они встают в семь часов.",
      "Каждый день они ложатся спать в десять вечера.",
      "В воскресенье утром они бегают в парке."
    ],
    correct: 0,
    explanation: "«Los domingos dormimos hasta las diez de la mañana» — По воскресеньям мы спим до десяти утра."
  },
  {
    id: "a1_audio_61",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Покупки",
    prompt: "Сколько денег возвращает кассир?",
    audioText: "Aquí tiene su cambio, cinco euros y el recibo.",
    options: [
      "5 евро сдачи и чек",
      "15 евро сдачи без чека",
      "Скидку 5 евро по карте",
      "Новую сумку за 5 евро"
    ],
    correct: 0,
    explanation: "«Aquí tiene su cambio, cinco euros y el recibo» — Вот ваша сдача, пять евро и чек."
  },
  {
    id: "a1_audio_62",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Встреча",
    prompt: "Почему он не идёт на вечеринку?",
    audioText: "No puedo ir porque tengo que recoger a mi amigo en el aeropuerto.",
    options: [
      "Нужно встретить друга в аэропорту.",
      "Нужно сдать экзамен завтра утром.",
      "У него болит горло и высокая температура.",
      "Он уезжает на поезде в другой город."
    ],
    correct: 0,
    explanation: "«Tengo que recoger a mi amigo en el aeropuerto» — Я должен встретить (забрать) друга в аэропорту."
  },
  {
    id: "a1_audio_63",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Учёба",
    prompt: "Что говорит девушка о книгах?",
    audioText: "Compro las novelas en la librería de la esquina.",
    options: [
      "Она покупает романы в книжном магазине на углу.",
      "Она берёт учебники в городской библиотеке.",
      "Она читает новости в интернете по утрам.",
      "Она дарит книги своим друзьям на праздники."
    ],
    correct: 0,
    explanation: "«Compro las novelas en la librería de la esquina» — Я покупаю романы в книжном магазине на углу."
  },
  {
    id: "a1_audio_64",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Навыки",
    prompt: "Что она говорит о вождении?",
    audioText: "Tengo miedo de conducir cuando nieva.",
    options: [
      "Ей страшно водить машину, когда идёт снег.",
      "Ей нравится ездить быстро по пустой дороге.",
      "Она предпочитает ездить на велосипеде весной.",
      "Она ещё не умеет водить машину в городе."
    ],
    correct: 0,
    explanation: "«Tengo miedo de conducir cuando nieva» — Я боюсь водить машину, когда идёт снег."
  },
  {
    id: "a1_build_39",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Время",
    prompt: "Собери вопрос на испанском: «Во сколько открывается супермаркет?»",
    words: ["supermercado", "A", "abre", "hora", "qué", "el", "cierra", "la"],
    answer: ["A", "qué", "hora", "abre", "el", "supermercado"],
    explanation: "«¿A qué hora abre el supermercado?» — Во сколько открывается супермаркет?"
  },
  {
    id: "a1_build_40",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Привычки",
    prompt: "Собери на испанском: «Мы спим по восемь часов каждую ночь»",
    words: ["noches", "Dormimos", "las", "horas", "todas", "ocho", "Duermimos", "los"],
    answer: ["Dormimos", "ocho", "horas", "todas", "las", "noches"],
    explanation: "«Dormimos ocho horas todas las noches» — в форме «nosotros» глагол «dormir» не меняет «o» на «ue»."
  },
  {
    id: "a1_build_41",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Магазин",
    prompt: "Собери на испанском: «Я собираюсь примерить эту рубашку в примерочной»",
    words: ["probador", "Voy", "camisa", "probarme", "el", "a", "esta", "en", "este"],
    answer: ["Voy", "a", "probarme", "esta", "camisa", "en", "el", "probador"],
    explanation: "«Voy a probarme esta camisa en el probador» — возвратное местоимение «me» крепится к инфинитиву «probar»."
  },

  /* ========================================================================
     НОВЫЕ 20 ВОПРОСОВ: УРОВЕНЬ A2–B1 (tier: 2)
     8 грамматика/лексика + 2 визуальных + 5 аудио + 5 конструкторов
     ======================================================================== */
  {
    id: "b1_113",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Indefinido (неправильные)",
    prompt: "Выбери правильную форму прошедшего времени от глагола «venir» («Она пришла поздно»):",
    subprompt: "Anoche Marta _____ a la cena media hora tarde.",
    options: ["vino", "venió", "venía", "vendrá"],
    correct: 0,
    explanation: "У глагола «venir» в Pretérito Indefinido особая основа «vin-»: «ella vino»."
  },
  {
    id: "b1_114",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Imperfecto (неправильные)",
    prompt: "Выбери правильную форму Imperfecto от глагола «ir» («Мы часто ходили в горы»):",
    subprompt: "Cuando vivíamos en el norte, _____ a la montaña cada mes.",
    options: ["íbamos", "fuimos", "vamos", "iríamos"],
    correct: 0,
    explanation: "«Ir» — один из трёх неправильных глаголов в Pretérito Imperfecto: «iba, ibas, iba, íbamos, ibais, iban»."
  },
  {
    id: "b1_115",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Futuro Simple",
    prompt: "Выбери правильную форму будущего времени от «haber» (безличное «будет много людей»):",
    subprompt: "Mañana _____ mucha gente en el estadio.",
    options: ["habrá", "haberá", "habría", "hay"],
    correct: 0,
    explanation: "Безличная форма будущего времени от «haber» — «habrá» («будет / будут»)."
  },
  {
    id: "b1_116",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Безличное Se",
    prompt: "Как на вывеске правильно написать «Здесь говорят по-испански»?",
    subprompt: "_____ español en esta tienda.",
    options: ["Se habla", "Se hablan", "Habla se", "Está hablado"],
    correct: 0,
    explanation: "Безличная конструкция с «se» согласуется с единственным числом («español»): «Se habla español»."
  },
  {
    id: "b1_117",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Местоимение Lo que",
    prompt: "Вставь правильное союзное слово в значении «то, что»:",
    subprompt: "No entiendo _____ me estás diciendo.",
    options: ["lo que", "el que", "la que", "quien"],
    correct: 0,
    explanation: "«Lo que» переводится как «то, что» и относится ко всей ситуации или мысли в целом."
  },
  {
    id: "b1_118",
    tier: 2,
    type: "translate",
    typeLabel: "Лексика A2–B1 • Ложные друзья",
    prompt: "Что означает испанское наречие «Actualmente»?",
    options: ["В настоящее время / сейчас", "На самом деле", "Актуально / злободневно", "Внезапно"],
    correct: 0,
    explanation: "«Actualmente» = «сейчас, в наши дни» (а «на самом деле» по-испански — «en realidad»)."
  },
  {
    id: "b1_119",
    tier: 2,
    type: "translate",
    typeLabel: "Лексика A2–B1 • Ложные друзья",
    prompt: "Что означает глагол «Asistir a» в фразе «Asistir a un concierto»?",
    options: [
      "Присутствовать на концерте / посетить его",
      "Помогать музыкантам на сцене",
      "Опоздать на начало концерта",
      "Организовать концерт"
    ],
    correct: 0,
    explanation: "«Asistir a» означает «посетить мероприятие / присутствовать» (а «помогать» — «ayudar»)."
  },
  {
    id: "b1_120",
    tier: 2,
    type: "translate",
    typeLabel: "Лексика A2–B1 • Идиомы",
    prompt: "Что значит идиома «Costar un ojo de la cara»?",
    options: [
      "Стоить безумно дорого",
      "Быть совершенно бесплатным",
      "Вызывать сильную усталость",
      "Требовать много времени"
    ],
    correct: 0,
    explanation: "«Costar un ojo de la cara» (буквально «стоить глаза с лица») — стоить баснословно дорого."
  },
  {
    id: "b1_121",
    tier: 2,
    type: "visual",
    typeLabel: "Картинка A2–B1 • Ресторан",
    svg: `<svg width="235" height="96" viewBox="0 0 235 96">
            <rect x="8" y="6" width="219" height="84" rx="8" fill="#1e293b" stroke="#22c55e" stroke-width="2"/>
            <text x="117" y="28" fill="#6ee7b7" font-size="12" font-weight="bold" text-anchor="middle">CARTA DE ALÉRGENOS</text>
            <text x="117" y="49" fill="#f1f5f9" font-size="11" text-anchor="middle">Paella marinera • 16 €</text>
            <text x="117" y="69" fill="#fbbf24" font-size="11" font-weight="bold" text-anchor="middle">APTA PARA CELÍACOS (SIN GLUTEN)</text>
          </svg>`,
    prompt: "Кому подходит эта паэлья согласно надписи «APTA PARA CELÍACOS»?",
    options: [
      "Людям, которым нельзя глютен",
      "Только вегетарианцам",
      "Людям с аллергией на морепродукты",
      "Детям до двенадцати лет"
    ],
    correct: 0,
    explanation: "«Apto para celíacos (sin gluten)» — подходит для людей с непереносимостью глютена."
  },
  {
    id: "b1_122",
    tier: 2,
    type: "visual",
    typeLabel: "Картинка A2–B1 • Музей",
    svg: `<svg width="235" height="96" viewBox="0 0 235 96">
            <rect x="8" y="6" width="219" height="84" rx="8" fill="#1e293b" stroke="#ef4444" stroke-width="2"/>
            <text x="117" y="28" fill="#fda4af" font-size="11" font-weight="bold" text-anchor="middle">NORMAS DE LA SALA</text>
            <text x="117" y="49" fill="#f1f5f9" font-size="11" text-anchor="middle">Prohibido tocar las obras</text>
            <text x="117" y="69" fill="#fbbf24" font-size="10.5" font-weight="bold" text-anchor="middle">Permitido hacer fotos SIN flash</text>
          </svg>`,
    prompt: "Что разрешено делать в этом зале музея?",
    options: [
      "Фотографировать без вспышки",
      "Трогать экспонаты в перчатках",
      "Снимать видео со штативом и вспышкой",
      "Заходить с едой и напитками"
    ],
    correct: 0,
    explanation: "«Permitido hacer fotos sin flash» — разрешено фотографировать без вспышки (а трогать экспонаты запрещено)."
  },
  {
    id: "b1_123",
    tier: 2,
    type: "audio",
    typeLabel: "Аудирование A2–B1 • Согласие",
    prompt: "Что отвечает собеседник?",
    audioText: "Estoy totalmente de acuerdo contigo en ese punto.",
    options: [
      "Он полностью согласен с тобой в этом вопросе.",
      "Он категорически не согласен с твоим мнением.",
      "Ему нужно время, чтобы обдумать это предложение.",
      "Он не понял, о какой именно точке зрения идёт речь."
    ],
    correct: 0,
    explanation: "«Estar de acuerdo con alguien» — быть согласным с кем-либо."
  },
  {
    id: "b1_124",
    tier: 2,
    type: "audio",
    typeLabel: "Аудирование A2–B1 • Изменения",
    prompt: "Что произошло во время разговора?",
    audioText: "Se puso muy nervioso cuando empezó la entrevista.",
    options: [
      "Он сильно разволновался, когда началось собеседование.",
      "Он обрадовался, когда получил приглашение на собеседование.",
      "Он уверенно ответил на все вопросы интервьюера.",
      "Он перепутал время начала собеседования."
    ],
    correct: 0,
    explanation: "«Ponerse + прилагательное» означает резкое изменение эмоционального состояния («разволноваться»)."
  },
  {
    id: "b1_125",
    tier: 2,
    type: "audio",
    typeLabel: "Аудирование A2–B1 • Благодарность",
    prompt: "За что благодарит говорящий?",
    audioText: "Muchas gracias por haberme ayudado con la mudanza.",
    options: [
      "За то, что помог ему с переездом.",
      "За то, что одолжил ему машину на выходные.",
      "За то, что пригласил его на новоселье.",
      "За то, что нашёл для него новую квартиру."
    ],
    correct: 0,
    explanation: "«La mudanza» — переезд; «gracias por haberme ayudado» — спасибо за то, что помог мне."
  },
  {
    id: "b1_126",
    tier: 2,
    type: "audio",
    typeLabel: "Аудирование A2–B1 • Время",
    prompt: "Почему друзья решили пойти домой?",
    audioText: "Vámonos ya porque se está haciendo muy tarde.",
    options: [
      "Потому что уже становится очень поздно.",
      "Потому что скоро закроется метро.",
      "Потому что на улице начался сильный дождь.",
      "Потому что все очень устали после работы."
    ],
    correct: 0,
    explanation: "«Se está haciendo muy tarde» — становится очень поздно."
  },
  {
    id: "b1_127",
    tier: 2,
    type: "audio",
    typeLabel: "Аудирование A2–B1 • Покупки",
    prompt: "Почему он не купил те часы?",
    audioText: "Me encantaba ese reloj, pero costaba un ojo de la cara.",
    options: [
      "Они стоили баснословно дорого.",
      "У них был поцарапан экран.",
      "Они не подходили к его костюму.",
      "В магазине их уже раскупили."
    ],
    correct: 0,
    explanation: "«Costaba un ojo de la cara» — стоили безумно дорого."
  },
  {
    id: "b1_build_44",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Subjuntivo",
    prompt: "Собери на испанском: «Не думаю, что они придут на встречу»",
    words: ["reunión", "No", "que", "la", "creo", "vengan", "a", "vienen", "en"],
    answer: ["No", "creo", "que", "vengan", "a", "la", "reunión"],
    explanation: "«No creo que vengan a la reunión» — после «no creo que» требуется Subjuntivo («vengan»)."
  },
  {
    id: "b1_build_45",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Futuro Simple",
    prompt: "Собери на испанском: «Завтра на концерте будет много людей»",
    words: ["mañana", "Habrá", "en", "gente", "concierto", "mucha", "el", "Habría", "muy"],
    answer: ["Habrá", "mucha", "gente", "en", "el", "concierto", "mañana"],
    explanation: "«Habrá mucha gente en el concierto mañana» — безличное «будет» передаётся формой «habrá»."
  },
  {
    id: "b1_build_46",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Por vs Para",
    prompt: "Собери на испанском: «Спасибо за помощь с этой проблемой»",
    words: ["problema", "Gracias", "con", "ayudarme", "este", "por", "para", "esta"],
    answer: ["Gracias", "por", "ayudarme", "con", "este", "problema"],
    explanation: "«Gracias por ayudarme con este problema» — после «gracias» используется «por», а «problema» — мужского рода («este problema»)."
  },
  {
    id: "b1_build_47",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Condicional",
    prompt: "Собери на испанском: «Я бы хотел посетить твою лекцию»",
    words: ["conferencia", "Me", "a", "asistir", "gustaría", "tu", "gusta", "en"],
    answer: ["Me", "gustaría", "asistir", "a", "tu", "conferencia"],
    explanation: "«Me gustaría asistir a tu conferencia» — глагол «asistir» (посетить мероприятие) требует предлога «a»."
  },
  {
    id: "b1_build_48",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Subjuntivo",
    prompt: "Собери на испанском: «До того как начнётся фильм, выключи телефон»",
    words: ["móvil", "Antes", "empiece", "el", "de", "película", "que", "apaga", "la", "empieza"],
    answer: ["Antes", "de", "que", "empiece", "la", "película", "apaga", "el", "móvil"],
    explanation: "«Antes de que empiece la película, apaga el móvil» — союз «antes de que» всегда требует Subjuntivo («empiece»)."
  },
/* ========================================================================
     ЕЩЁ 50 ВОПРОСОВ: УРОВЕНЬ A0 (tier: 0)
     28 тест/грамматика + 6 визуальных + 13 аудио + 3 конструктора
     ======================================================================== */
  {
    id: "a0_320",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Школа",
    prompt: "Как по-испански называется «Ластик / стёрка»?",
    options: ["La goma", "La regla", "La pizarra", "La tiza"],
    correct: 0,
    explanation: "«La goma» (или «la goma de borrar») — школьный ластик."
  },
  {
    id: "a0_321",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Школа",
    prompt: "Что означает слово «La pizarra»?",
    options: ["Школьная доска", "Парта", "Тетрадь", "Линейка"],
    correct: 0,
    explanation: "«La pizarra» — классная доска."
  },
  {
    id: "a0_322",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Школа",
    prompt: "Как по-испански сказать «Словарь»?",
    options: ["El diccionario", "El cuaderno", "El periódico", "El mapa"],
    correct: 0,
    explanation: "«El diccionario» — словарь."
  },
  {
    id: "a0_323",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Что означает слово «El pepino»?",
    options: ["Огурец", "Помидор", "Чеснок", "Кабачок"],
    correct: 0,
    explanation: "«El pepino» — огурец."
  },
  {
    id: "a0_324",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Как по-испански будет «Чеснок»?",
    options: ["El ajo", "La cebolla", "La sal", "El limón"],
    correct: 0,
    explanation: "«El ajo» — чеснок."
  },
  {
    id: "a0_325",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Фрукты",
    prompt: "Что означает слово «El melón»?",
    options: ["Дыня", "Арбуз", "Ананас", "Персик"],
    correct: 0,
    explanation: "«El melón» — дыня, «la sandía» — арбуз."
  },
  {
    id: "a0_326",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Как в Испании называют «Бутерброд / сэндвич из багета»?",
    options: ["El bocadillo", "El pastel", "El plato", "El huevo"],
    correct: 0,
    explanation: "«El bocadillo» (разговорное «bocata») — классический испанский бутерброд из багета."
  },
  {
    id: "a0_327",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Что означает слово «El caramelo»?",
    options: ["Конфета / леденец", "Печенье", "Мороженое", "Варенье"],
    correct: 0,
    explanation: "«El caramelo» — конфета, леденец."
  },
  {
    id: "a0_328",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Как по-испански будет «Лиса»?",
    options: ["El zorro", "El lobo", "El conejo", "El pato"],
    correct: 0,
    explanation: "«El zorro» — лис / лиса."
  },
  {
    id: "a0_329",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Что означает слово «La abeja»?",
    options: ["Пчела", "Бабочка", "Муравей", "Птица"],
    correct: 0,
    explanation: "«La abeja» — пчела (она делает «la miel» — мёд)."
  },
  {
    id: "a0_330",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Как по-испански называется «Жираф»?",
    options: ["La jirafa", "El elefante", "El tigre", "El mono"],
    correct: 0,
    explanation: "«La jirafa» — жираф (женского рода, пишется через j)."
  },
  {
    id: "a0_331",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Природа",
    prompt: "Что означает слово «La piedra»?",
    options: ["Камень", "Песок", "Трава", "Лист"],
    correct: 0,
    explanation: "«La piedra» — камень."
  },
  {
    id: "a0_332",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Природа",
    prompt: "Как по-испански сказать «Трава»?",
    options: ["La hierba", "La arena", "La nube", "La flor"],
    correct: 0,
    explanation: "«La hierba» — трава (начальная «h» не читается)."
  },
  {
    id: "a0_333",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Дом",
    prompt: "Что означает слово «El armario»?",
    options: ["Шкаф", "Диван", "Ковёр", "Стол"],
    correct: 0,
    explanation: "«El armario» — шкаф для одежды или посуды."
  },
  {
    id: "a0_334",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Дом",
    prompt: "Как по-испански будет «Мыло»?",
    options: ["El jabón", "La toalla", "El cepillo", "El espejo"],
    correct: 0,
    explanation: "«El jabón» — мыло, «la toalla» — полотенце."
  },
  {
    id: "a0_335",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Дом",
    prompt: "Что означает слово «La toalla»?",
    options: ["Полотенце", "Подушка", "Одеяло", "Штора"],
    correct: 0,
    explanation: "«La toalla» — полотенце."
  },
  {
    id: "a0_336",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Предметы",
    prompt: "Как по-испански называется «Коробка / ящик»?",
    options: ["La caja", "La bolsa", "La carta", "La llave"],
    correct: 0,
    explanation: "«La caja» — коробка (а также касса в магазине)."
  },
  {
    id: "a0_337",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Тело",
    prompt: "Что означает слово «La cara»?",
    options: ["Лицо", "Шея", "Спина", "Плечо"],
    correct: 0,
    explanation: "«La cara» — лицо."
  },
  {
    id: "a0_338",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Тело",
    prompt: "Как по-испански будет «Шея»?",
    options: ["El cuello", "El brazo", "El dedo", "La rodilla"],
    correct: 0,
    explanation: "«El cuello» — шея (а также воротник рубашки)."
  },
  {
    id: "a0_339",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Одежда",
    prompt: "Что означает слово «El cinturón»?",
    options: ["Ремень / пояс", "Галстук", "Карман", "Воротник"],
    correct: 0,
    explanation: "«El cinturón» — ремень."
  },
  {
    id: "a0_340",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Прилагательные",
    prompt: "Как по-испански сказать «Полный»?",
    options: ["Lleno", "Vacío", "Oscuro", "Duro"],
    correct: 0,
    explanation: "«Lleno» — полный, «vacío» — пустой."
  },
  {
    id: "a0_341",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Прилагательные",
    prompt: "Что означает слово «Vacío»?",
    options: ["Пустой", "Грязный", "Тёмный", "Мягкий"],
    correct: 0,
    explanation: "«Vacío» — пустой."
  },
  {
    id: "a0_342",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Глаголы",
    prompt: "Как по-испански будет «Прыгать»?",
    options: ["Saltar", "Caminar", "Nadar", "Cantar"],
    correct: 0,
    explanation: "«Saltar» — прыгать."
  },
  {
    id: "a0_343",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Глаголы",
    prompt: "Что означает глагол «Dibujar»?",
    options: ["Рисовать", "Читать", "Писать", "Считать"],
    correct: 0,
    explanation: "«Dibujar» — рисовать."
  },
  {
    id: "a0_344",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Escribir",
    prompt: "Вставь правильную форму глагола «escribir» («Я пишу письмо»):",
    subprompt: "Yo _____ una carta a mi abuela.",
    options: ["escribo", "escribes", "escribe", "escribimos"],
    correct: 0,
    explanation: "Для местоимения «yo» в настоящем времени глагол имеет окончание «-o»: «yo escribo»."
  },
  {
    id: "a0_345",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Abrir",
    prompt: "Вставь правильную форму глагола «abrir» («Мы открываем дверь»):",
    subprompt: "Nosotros _____ la puerta de la casa.",
    options: ["abrimos", "abro", "abres", "abren"],
    correct: 0,
    explanation: "Для «nosotros» глаголы на «-ir» имеют окончание «-imos»: «abrimos»."
  },
  {
    id: "a0_346",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Множественное число",
    prompt: "Как будет «цветы» во множественном числе от «la flor»?",
    options: ["Las flores", "Las flors", "Los flores", "La flores"],
    correct: 0,
    explanation: "К слову на согласную («flor») добавляется «-es» и артикль «las»: «las flores»."
  },
  {
    id: "a0_347",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Исключения рода",
    prompt: "Выбери правильный артикль для слова «idioma» (язык — слово греческого происхождения):",
    subprompt: "El español es _____ idioma muy bonito.",
    options: ["un", "una", "la", "unas"],
    correct: 0,
    explanation: "Слово «el idioma» — мужского рода, несмотря на окончание «-a» («un idioma»)."
  },
  {
    id: "a0_348",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Фрукты",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <polygon points="65,10 56,28 74,28" fill="#16a34a"/>
            <polygon points="50,15 58,29 66,24" fill="#22c55e"/>
            <polygon points="80,15 72,29 64,24" fill="#22c55e"/>
            <ellipse cx="65" cy="54" rx="20" ry="25" fill="#f59e0b"/>
            <line x1="50" y1="42" x2="80" y2="66" stroke="#b45309" stroke-width="2"/>
            <line x1="80" y1="42" x2="50" y2="66" stroke="#b45309" stroke-width="2"/>
          </svg>`,
    prompt: "Какой фрукт изображён на картинке?",
    options: ["La piña", "La manzana", "La pera", "El plátano"],
    correct: 0,
    explanation: "Ананас по-испански — «la piña»."
  },
  {
    id: "a0_349",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Ягоды",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <path d="M52 54 Q62 24 72 20 Q78 24 84 54" fill="none" stroke="#22c55e" stroke-width="3.5" stroke-linecap="round"/>
            <circle cx="50" cy="60" r="12" fill="#e11d48"/>
            <circle cx="84" cy="60" r="12" fill="#e11d48"/>
          </svg>`,
    prompt: "Как по-испански называется эта ягода?",
    options: ["La cereza", "La naranja", "El limón", "El tomate"],
    correct: 0,
    explanation: "«La cereza» — вишня / черешня."
  },
  {
    id: "a0_350",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Школа",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <rect x="26" y="40" width="64" height="14" fill="#fbbf24"/>
            <rect x="20" y="40" width="8" height="14" rx="2" fill="#fb7185"/>
            <polygon points="90,40 110,47 90,54" fill="#fde68a"/>
            <polygon points="103,44.5 110,47 103,49.5" fill="#0f172a"/>
          </svg>`,
    prompt: "Какой школьный предмет нарисован на картинке?",
    options: ["El lápiz", "El libro", "La goma", "La regla"],
    correct: 0,
    explanation: "Карандаш — «el lápiz»."
  },
  {
    id: "a0_351",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Предметы",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <rect x="34" y="28" width="62" height="44" rx="4" fill="#d97706" stroke="#92400e" stroke-width="2.5"/>
            <line x1="34" y1="42" x2="96" y2="42" stroke="#92400e" stroke-width="2.5"/>
            <rect x="57" y="34" width="16" height="8" fill="#fbbf24"/>
          </svg>`,
    prompt: "Что изображено на картинке?",
    options: ["La caja", "La mesa", "La cama", "La ventana"],
    correct: 0,
    explanation: "Картонная коробка — «la caja»."
  },
  {
    id: "a0_352",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Транспорт",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <polygon points="28,54 102,54 88,72 42,72" fill="#92400e"/>
            <line x1="65" y1="16" x2="65" y2="54" stroke="#e2e8f0" stroke-width="3"/>
            <polygon points="67,18 96,48 67,48" fill="#f8fafc"/>
            <polygon points="63,24 40,48 63,48" fill="#38bdf8"/>
          </svg>`,
    prompt: "Какой транспорт изображён на картинке?",
    options: ["El barco", "El avión", "El coche", "El tren"],
    correct: 0,
    explanation: "Корабль / парусная лодка — «el barco»."
  },
  {
    id: "a0_353",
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
    options: ["Son las dos", "Son las cuatro", "Son las diez", "Son las seis"],
    correct: 0,
    explanation: "Часовая стрелка на 2, минутная на 12 — ровно два часа: «Son las dos»."
  },
  {
    id: "a0_audio_70",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Школа",
    prompt: "Что лежит на парте у ученика?",
    audioText: "Tengo un lápiz, una goma y un diccionario.",
    options: [
      "Карандаш, ластик и словарь",
      "Ручка, тетрадь и книга",
      "Линейка, ножницы и бумага",
      "Рюкзак, карта и телефон"
    ],
    correct: 0,
    explanation: "«Tengo un lápiz, una goma y un diccionario» — У меня есть карандаш, ластик и словарь."
  },
  {
    id: "a0_audio_71",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Еда",
    prompt: "Что человек заказывает на десерт?",
    audioText: "Quiero un pastel de manzana y miel.",
    options: [
      "Яблочный пирог с мёдом",
      "Шоколадное мороженое с орехами",
      "Сладкое печенье с молоком",
      "Свежую клубнику с сахаром"
    ],
    correct: 0,
    explanation: "«Quiero un pastel de manzana y miel» — Я хочу яблочный пирог и мёд."
  },
  {
    id: "a0_audio_72",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Животные",
    prompt: "Кого видел ребёнок в зоопарке?",
    audioText: "En el parque hay una jirafa alta y un elefante gris.",
    options: [
      "Высокого жирафа и серого слона",
      "Большого медведя и рыжую лису",
      "Жёлтого льва и быстрого тигра",
      "Весёлую обезьяну и зелёную черепаху"
    ],
    correct: 0,
    explanation: "«Una jirafa alta y un elefante gris» — высокий жираф и серый слон."
  },
  {
    id: "a0_audio_73",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Дом",
    prompt: "Где лежат чистые полотенца?",
    audioText: "Las toallas limpias están dentro del armario.",
    options: [
      "Внутри шкафа",
      "На кровати в спальне",
      "На стуле в ванной",
      "В коробке на кухне"
    ],
    correct: 0,
    explanation: "«Las toallas limpias están dentro del armario» — Чистые полотенца лежат внутри шкафа."
  },
  {
    id: "a0_audio_74",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Стакан",
    prompt: "Что говорит человек о своём стакане?",
    audioText: "Mi vaso está vacío, quiero más agua.",
    options: [
      "Его стакан пуст, и он хочет ещё воды.",
      "Его чашка полна горячего чая.",
      "Его стакан грязный, нужен другой.",
      "Он уже выпил весь апельсиновый сок."
    ],
    correct: 0,
    explanation: "«Mi vaso está vacío, quiero más agua» — Мой стакан пустой, я хочу ещё воды."
  },
  {
    id: "a0_audio_75",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Одежда",
    prompt: "Что ищет мальчик?",
    audioText: "No encuentro mis calcetines ni mi cinturón negro.",
    options: [
      "Свои носки и чёрный ремень",
      "Свои перчатки и серый шарф",
      "Свои туфли и синие брюки",
      "Свою кепку и тёплое пальто"
    ],
    correct: 0,
    explanation: "«Mis calcetines ni mi cinturón negro» — мои носки и мой чёрный ремень."
  },
  {
    id: "a0_audio_76",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Цифры",
    prompt: "Сколько лет её сестре?",
    audioText: "Mi hermana tiene diecisiete años.",
    options: ["17 лет", "16 лет", "19 лет", "7 лет"],
    correct: 0,
    explanation: "«Mi hermana tiene diecisiete años» — Моей сестре семнадцать лет."
  },
  {
    id: "a0_audio_77",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Природа",
    prompt: "Что происходит в саду?",
    audioText: "Las abejas y las mariposas vuelan sobre las flores.",
    options: [
      "Пчёлы и бабочки летают над цветами.",
      "Птицы поют на высоких деревьях.",
      "Лягушки сидят на камнях у воды.",
      "Собака бегает по зелёной траве."
    ],
    correct: 0,
    explanation: "«Las abejas y las mariposas vuelan sobre las flores» — Пчёлы и бабочки летают над цветами."
  },
  {
    id: "a0_audio_78",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Семья",
    prompt: "Что делает бабушка утром?",
    audioText: "Mi abuela lava su cara con agua fría y jabón.",
    options: [
      "Умывает лицо холодной водой с мылом.",
      "Готовит завтрак на светлой кухне.",
      "Читает утреннюю газету в саду.",
      "Поливает красивые цветы у дома."
    ],
    correct: 0,
    explanation: "«Lava su cara con agua fría y jabón» — моет лицо холодной водой и мылом."
  },
  {
    id: "a0_audio_79",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Еда",
    prompt: "Какой салат они готовят?",
    audioText: "Preparamos una ensalada con tomate, pepino y sal.",
    options: [
      "Салат с помидором, огурцом и солью",
      "Суп с картофелем, луком и чесноком",
      "Рис с курицей и зелёным перцем",
      "Фруктовый салат с дыней и виноградом"
    ],
    correct: 0,
    explanation: "«Con tomate, pepino y sal» — с помидором, огурцом и солью."
  },
  {
    id: "a0_audio_80",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Языки",
    prompt: "Что говорит диктор об испанском языке?",
    audioText: "El español es un idioma muy bonito.",
    options: [
      "Испанский — очень красивый язык.",
      "Испанский — довольно лёгкий язык.",
      "Испанский очень популярен в мире.",
      "Я учу испанский каждый день."
    ],
    correct: 0,
    explanation: "«El español es un idioma muy bonito» — Испанский — очень красивый язык."
  },
  {
    id: "a0_audio_81",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Действия",
    prompt: "Что делают дети в классе?",
    audioText: "Los niños escriben palabras nuevas en la pizarra.",
    options: [
      "Дети пишут новые слова на доске.",
      "Дети рисуют животных в тетрадях.",
      "Дети читают сказку вслух учителю.",
      "Дети ищут слова в большом словаре."
    ],
    correct: 0,
    explanation: "«Los niños escriben palabras nuevas en la pizarra» — Дети пишут новые слова на школьной доске."
  },
  {
    id: "a0_audio_82",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Природа",
    prompt: "Что видно вечером на улице?",
    audioText: "La noche es muy oscura, pero la luna brilla.",
    options: [
      "Ночь очень тёмная, но светит луна.",
      "Вечер прохладный, но дует тёплый ветер.",
      "На небе много звёзд и белых облаков.",
      "Идёт тихий снег и очень холодно."
    ],
    correct: 0,
    explanation: "«La noche es muy oscura, pero la luna brilla» — Ночь очень тёмная, но луна светит."
  },
  {
    id: "a0_build_15",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Творчество",
    prompt: "Собери на испанском: «Мальчик рисует большой дом»",
    words: ["grande", "El", "dibuja", "casa", "niño", "una", "un", "escribe"],
    answer: ["El", "niño", "dibuja", "una", "casa", "grande"],
    explanation: "«El niño dibuja una casa grande» — женский род «una casa» и прилагательное «grande»."
  },
  {
    id: "a0_build_16",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Еда",
    prompt: "Собери на испанском: «Я хочу купить бутерброд с сыром»",
    words: ["queso", "Quiero", "bocadillo", "de", "comprar", "un", "con", "una"],
    answer: ["Quiero", "comprar", "un", "bocadillo", "de", "queso"],
    explanation: "«Quiero comprar un bocadillo de queso» — начинка бутерброда обычно вводится через «de»."
  },
  {
    id: "a0_build_17",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Дом",
    prompt: "Собери на испанском: «Чистое полотенце находится в ванной»",
    words: ["baño", "La", "está", "toalla", "el", "limpia", "en", "sucia", "es"],
    answer: ["La", "toalla", "limpia", "está", "en", "el", "baño"],
    explanation: "«La toalla limpia está en el baño» — прилагательное «limpia» согласуется с «la toalla»."
  },
/* ========================================================================
     ФИНАЛЬНЫЕ 10 ВОПРОСОВ: УРОВЕНЬ A0 (tier: 0) — ДО РОВНЫХ 1000!
     ======================================================================== */
  {
    id: "a0_354",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Город",
    prompt: "Как по-испански называется «Магазин»?",
    options: ["La tienda", "La escuela", "La casa", "La plaza"],
    correct: 0,
    explanation: "«La tienda» — магазин (любой небольшой магазин или лавка)."
  },
  {
    id: "a0_355",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Досуг",
    prompt: "Что означает слово «El cine»?",
    options: ["Кино / кинотеатр", "Театр", "Музей", "Парк"],
    correct: 0,
    explanation: "«El cine» — кино и кинотеатр."
  },
  {
    id: "a0_356",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Предметы",
    prompt: "Как по-испански будет «Письмо»?",
    options: ["La carta", "El libro", "El papel", "La foto"],
    correct: 0,
    explanation: "«La carta» — бумажное письмо (а также меню в ресторане)."
  },
  {
    id: "a0_357",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Покупки",
    prompt: "Что означает слово «El dinero»?",
    options: ["Деньги", "Цена", "Чек", "Подарок"],
    correct: 0,
    explanation: "«El dinero» — деньги (используется в единственном числе)."
  },
  {
    id: "a0_358",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Покупки",
    prompt: "Как по-испански называется «Пакет / сумка»?",
    options: ["La bolsa", "La caja", "La mesa", "La puerta"],
    correct: 0,
    explanation: "«La bolsa» — пакет или сумка для покупок."
  },
  {
    id: "a0_359",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Прилагательные",
    prompt: "Как по-испански сказать «Трудный / сложный»?",
    options: ["Difícil", "Fácil", "Nuevo", "Rápido"],
    correct: 0,
    explanation: "«Difícil» — трудный, сложный (антоним к «fácil»)."
  },
  {
    id: "a0_360",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Trabajar",
    prompt: "Вставь правильную форму глагола «trabajar» («Мои родители работают здесь»):",
    subprompt: "Mis padres _____ en esta ciudad.",
    options: ["trabajan", "trabaja", "trabajamos", "trabajo"],
    correct: 0,
    explanation: "«Mis padres» (они) требуют форму 3-го лица множественного числа на «-an»: «trabajan»."
  },
  {
    id: "a0_361",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Ягоды",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <path d="M48 30 C48 22 82 22 82 30 C82 52 70 74 65 74 C60 74 48 52 48 30 Z" fill="#ef4444"/>
            <polygon points="52,26 65,16 78,26 70,30 65,24 60,30" fill="#22c55e"/>
            <circle cx="58" cy="40" r="1.8" fill="#fde047"/>
            <circle cx="71" cy="42" r="1.8" fill="#fde047"/>
            <circle cx="64" cy="52" r="1.8" fill="#fde047"/>
            <circle cx="59" cy="58" r="1.8" fill="#fde047"/>
            <circle cx="69" cy="60" r="1.8" fill="#fde047"/>
          </svg>`,
    prompt: "Какая ягода изображена на картинке?",
    options: ["La fresa", "La cereza", "La manzana", "El tomate"],
    correct: 0,
    explanation: "Клубника по-испански — «la fresa»."
  },
  {
    id: "a0_audio_83",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Досуг",
    prompt: "Послушай фразу и выбери правильный перевод:",
    audioText: "Vamos al cine esta noche.",
    options: [
      "Мы идём в кино сегодня вечером.",
      "Мы идём в парк завтра утром.",
      "Мы идём в магазин после обеда.",
      "Мы идём домой прямо сейчас."
    ],
    correct: 0,
    explanation: "«Vamos al cine esta noche» — Мы идём в кино сегодня вечером."
  },
  {
    id: "a0_audio_84",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Магазин",
    prompt: "Во сколько открывается магазин?",
    audioText: "La tienda abre a las nueve.",
    options: ["В 9:00", "В 8:00", "В 10:00", "В 7:00"],
    correct: 0,
    explanation: "«La tienda abre a las nueve» — Магазин открывается в девять часов."
  },
/* ========================================================================
     НОВЫЕ 50 ВОПРОСОВ: УРОВЕНЬ A0 (tier: 0)
     a0_362..392 + a0_audio_85..98 + a0_build_18..22
     ======================================================================== */
  {
    id: "a0_362",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Что означает слово «La serpiente»?",
    options: ["Змея", "Черепаха", "Лягушка", "Ящерица"],
    correct: 0,
    explanation: "«La serpiente» — змея (женского рода)."
  },
  {
    id: "a0_363",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Как по-испански называется «Дельфин»?",
    options: ["El delfín", "El tiburón", "La ballena", "El pez"],
    correct: 0,
    explanation: "«El delfín» — дельфин."
  },
  {
    id: "a0_364",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Что означает слово «La hormiga»?",
    options: ["Муравей", "Пчела", "Бабочка", "Паук"],
    correct: 0,
    explanation: "«La hormiga» — муравей."
  },
  {
    id: "a0_365",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Как по-испански называется «Растительное / оливковое масло»?",
    options: ["El aceite", "La mantequilla", "El vinagre", "La salsa"],
    correct: 0,
    explanation: "«El aceite» — жидкое масло (оливковое — «aceite de oliva»)."
  },
  {
    id: "a0_366",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Что означает слово «La pimienta»?",
    options: ["Перец (специя)", "Соль", "Сахар", "Мука"],
    correct: 0,
    explanation: "«La pimienta» — молотый перец или перец горошком (а овощ — «el pimiento»)."
  },
  {
    id: "a0_367",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Как по-испански будет «Йогурт»?",
    options: ["El yogur", "El queso", "La crema", "El flan"],
    correct: 0,
    explanation: "«El yogur» — йогурт."
  },
  {
    id: "a0_368",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Фрукты",
    prompt: "Что означает слово «El melocotón»?",
    options: ["Персик", "Абрикос", "Слива", "Груша"],
    correct: 0,
    explanation: "«El melocotón» — персик."
  },
  {
    id: "a0_369",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Одежда",
    prompt: "Как по-испански называются «Сапоги / ботинки»?",
    options: ["Las botas", "Los calcetines", "Los zapatos", "Las sandalias"],
    correct: 0,
    explanation: "«Las botas» — сапоги или высокие ботинки."
  },
  {
    id: "a0_370",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Одежда",
    prompt: "Что означает слово «La corbata»?",
    options: ["Галстук", "Ремень", "Воротник", "Пиджак"],
    correct: 0,
    explanation: "«La corbata» — галстук."
  },
  {
    id: "a0_371",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Одежда",
    prompt: "Как по-испански будет «Пижама»?",
    options: ["El pijama", "El vestido", "La falda", "El abrigo"],
    correct: 0,
    explanation: "«El pijama» — пижама (в Испании обычно мужского рода)."
  },
  {
    id: "a0_372",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Тело",
    prompt: "Что означает слово «La rodilla»?",
    options: ["Колено", "Локоть", "Плечо", "Спина"],
    correct: 0,
    explanation: "«La rodilla» — колено."
  },
  {
    id: "a0_373",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Тело",
    prompt: "Как по-испански сказать «Плечо»?",
    options: ["El hombro", "El brazo", "El cuello", "El dedo"],
    correct: 0,
    explanation: "«El hombro» — плечо."
  },
  {
    id: "a0_374",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Дом",
    prompt: "Что означает слово «La alfombra»?",
    options: ["Ковёр", "Штора", "Подушка", "Одеяло"],
    correct: 0,
    explanation: "«La alfombra» — ковёр на полу."
  },
  {
    id: "a0_375",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Дом",
    prompt: "Как по-испански называется «Спальня»?",
    options: ["El dormitorio", "La cocina", "El jardín", "El pasillo"],
    correct: 0,
    explanation: "«El dormitorio» (также «la habitación») — спальня."
  },
  {
    id: "a0_376",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Дом",
    prompt: "Что означает слово «El techo»?",
    options: ["Крыша / потолок", "Стена", "Пол", "Балкон"],
    correct: 0,
    explanation: "«El techo» — потолок внутри комнаты или крыша здания."
  },
  {
    id: "a0_377",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Школа",
    prompt: "Как по-испански будут «Ножницы»?",
    options: ["Las tijeras", "Las gafas", "Las llaves", "Las reglas"],
    correct: 0,
    explanation: "«Las tijeras» — ножницы (как и в русском, обычно во множественном числе)."
  },
  {
    id: "a0_378",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Школа",
    prompt: "Что означает слово «La regla» в школьном пенале?",
    options: ["Линейка", "Ластик", "Точилка", "Тетрадь"],
    correct: 0,
    explanation: "«La regla» — линейка (а также «правило»)."
  },
  {
    id: "a0_379",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Природа",
    prompt: "Как по-испански сказать «Песок»?",
    options: ["La arena", "La piedra", "La hierba", "La tierra"],
    correct: 0,
    explanation: "«La arena» — песок (например, на пляже)."
  },
  {
    id: "a0_380",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Природа",
    prompt: "Что означает слово «La hoja» (на дереве или в книге)?",
    options: ["Лист", "Ветка", "Корень", "Цветок"],
    correct: 0,
    explanation: "«La hoja» — лист дерева или лист бумаги."
  },
  {
    id: "a0_381",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Прилагательные",
    prompt: "Как по-испански сказать «Низкий» (антоним к «alto»)?",
    options: ["Bajo", "Corto", "Débil", "Lento"],
    correct: 0,
    explanation: "«Bajo» — низкий (о росте, здании или уровне)."
  },
  {
    id: "a0_382",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Прилагательные",
    prompt: "Что означает слово «Amargo» (о вкусе)?",
    options: ["Горький", "Сладкий", "Солёный", "Кислый"],
    correct: 0,
    explanation: "«Amargo» — горький (например, «chocolate amargo» — горький шоколад)."
  },
  {
    id: "a0_383",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Глаголы",
    prompt: "Как по-испански будет «Танцевать»?",
    options: ["Bailar", "Cantar", "Saltar", "Dibujar"],
    correct: 0,
    explanation: "«Bailar» — танцевать."
  },
  {
    id: "a0_384",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Caminar",
    prompt: "Вставь правильную форму глагола «caminar» («Мы идём в парк»):",
    subprompt: "Nosotros _____ por el parque.",
    options: ["caminamos", "camino", "caminas", "caminan"],
    correct: 0,
    explanation: "Для «nosotros» глаголы на «-ar» имеют окончание «-amos»: «caminamos»."
  },
  {
    id: "a0_385",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Род и число",
    prompt: "Выбери правильную форму прилагательного («белые облака»):",
    subprompt: "En el cielo hay nubes _____.",
    options: ["blancas", "blanco", "blanca", "blancos"],
    correct: 0,
    explanation: "«Nubes» — женский род множественное число, поэтому нужно окончание «-as»: «blancas»."
  },
  {
    id: "a0_386",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Estar",
    prompt: "Вставь правильную форму глагола «estar» («Они находятся дома»):",
    subprompt: "Ellos _____ en casa ahora.",
    options: ["están", "estamos", "está", "son"],
    correct: 0,
    explanation: "Для местоимения «ellos» (они) форма глагола «estar» — «están»."
  },
  {
    id: "a0_387",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Школа",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <rect x="20" y="34" width="90" height="22" rx="3" fill="#fbbf24" stroke="#92400e" stroke-width="2"/>
            <g stroke="#0f172a" stroke-width="2">
              <line x1="34" y1="34" x2="34" y2="44"/>
              <line x1="48" y1="34" x2="48" y2="41"/>
              <line x1="62" y1="34" x2="62" y2="44"/>
              <line x1="76" y1="34" x2="76" y2="41"/>
              <line x1="90" y1="34" x2="90" y2="44"/>
              <line x1="104" y1="34" x2="104" y2="41"/>
            </g>
          </svg>`,
    prompt: "Какой школьный предмет изображён на картинке?",
    options: ["La regla", "La goma", "El lápiz", "El libro"],
    correct: 0,
    explanation: "Линейка с делениями — «la regla»."
  },
  {
    id: "a0_388",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Дом",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <rect x="22" y="44" width="86" height="18" rx="3" fill="#38bdf8"/>
            <rect x="22" y="28" width="8" height="44" rx="2" fill="#94a3b8"/>
            <rect x="100" y="38" width="8" height="34" rx="2" fill="#94a3b8"/>
            <rect x="33" y="36" width="22" height="10" rx="4" fill="#f8fafc"/>
          </svg>`,
    prompt: "Какой предмет мебели нарисован на картинке?",
    options: ["La cama", "La mesa", "La silla", "El armario"],
    correct: 0,
    explanation: "Кровать с подушкой — «la cama»."
  },
  {
    id: "a0_389",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Природа",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <path d="M35 66 Q45 22 96 24 Q92 68 35 66 Z" fill="#22c55e"/>
            <path d="M24 72 L90 28" stroke="#15803d" stroke-width="3" stroke-linecap="round"/>
            <line x1="54" y1="52" x2="50" y2="38" stroke="#15803d" stroke-width="2" stroke-linecap="round"/>
            <line x1="68" y1="43" x2="78" y2="48" stroke="#15803d" stroke-width="2" stroke-linecap="round"/>
          </svg>`,
    prompt: "Что изображено на картинке?",
    options: ["La hoja", "La flor", "La nube", "La piedra"],
    correct: 0,
    explanation: "Зелёный лист дерева — «la hoja»."
  },
  {
    id: "a0_390",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Еда",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <ellipse cx="65" cy="48" rx="34" ry="22" fill="#f8fafc"/>
            <circle cx="66" cy="46" r="12" fill="#fbbf24"/>
            <circle cx="62" cy="42" r="3" fill="#fde68a"/>
          </svg>`,
    prompt: "Какой продукт изображён на картинке?",
    options: ["El huevo", "El queso", "El pan", "La leche"],
    correct: 0,
    explanation: "Яйцо — «el huevo»."
  },
  {
    id: "a0_391",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Животные",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <ellipse cx="47" cy="36" rx="18" ry="14" fill="#f472b6"/>
            <ellipse cx="83" cy="36" rx="18" ry="14" fill="#f472b6"/>
            <ellipse cx="50" cy="57" rx="13" ry="11" fill="#fb7185"/>
            <ellipse cx="80" cy="57" rx="13" ry="11" fill="#fb7185"/>
            <rect x="62" y="26" width="6" height="44" rx="3" fill="#0f172a"/>
            <path d="M62 26 Q56 16 50 18 M68 26 Q74 16 80 18" fill="none" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/>
          </svg>`,
    prompt: "Кто изображён на картинке?",
    options: ["La mariposa", "El pájaro", "La rana", "La tortuga"],
    correct: 0,
    explanation: "Бабочка по-испански — «la mariposa»."
  },
  {
    id: "a0_392",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Часы",
    svg: `<svg width="110" height="100" viewBox="0 0 110 100">
            <circle cx="55" cy="50" r="40" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
            <text x="55" y="21" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">12</text>
            <text x="85" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">3</text>
            <text x="55" y="85" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">6</text>
            <text x="25" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">9</text>
            <line x1="55" y1="50" x2="34" y2="38" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/>
            <line x1="55" y1="50" x2="55" y2="23" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
            <circle cx="55" cy="50" r="3.5" fill="#38bdf8"/>
          </svg>`,
    prompt: "Который час показывают часы?",
    options: ["Son las diez", "Son las dos", "Son las ocho", "Son las cuatro"],
    correct: 0,
    explanation: "Часовая стрелка указывает на 10, минутная на 12 — ровно десять часов: «Son las diez»."
  },
  {
    id: "a0_audio_85",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Природа",
    prompt: "Послушай фразу и выбери правильный перевод:",
    audioText: "El delfín nada en el mar azul.",
    options: [
      "Дельфин плавает в синем море.",
      "Большая рыба плавает в реке.",
      "Лодка плывёт по глубокому озеру.",
      "Утка плавает рядом с берегом."
    ],
    correct: 0,
    explanation: "«El delfín nada en el mar azul» — Дельфин плавает в синем море."
  },
  {
    id: "a0_audio_86",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Еда",
    prompt: "Что человек хочет на завтрак?",
    audioText: "Quiero un yogur con miel para desayunar.",
    options: [
      "Йогурт с мёдом на завтрак",
      "Хлеб с маслом и сыром",
      "Сладкий пирог и чашку чая",
      "Стакан молока и банан"
    ],
    correct: 0,
    explanation: "«Quiero un yogur con miel para desayunar» — Я хочу йогурт с мёдом на завтрак."
  },
  {
    id: "a0_audio_87",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Одежда",
    prompt: "Во что одет его отец?",
    audioText: "Mi padre lleva una corbata azul y camisa blanca.",
    options: [
      "В синем галстуке и белой рубашке",
      "В чёрном пальто и сером свитере",
      "В коричневых брюках и жёлтой футболке",
      "В тёплом шарфе и синей куртке"
    ],
    correct: 0,
    explanation: "«Una corbata azul y camisa blanca» — синий галстук и белая рубашка."
  },
  {
    id: "a0_audio_88",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Отдых",
    prompt: "Что делают дети на пляже?",
    audioText: "Los niños juegan con la arena en la playa.",
    options: [
      "Дети играют с песком на пляже.",
      "Дети плавают в тёплой воде.",
      "Дети едят мороженое под зонтом.",
      "Дети ищут красивые камни у реки."
    ],
    correct: 0,
    explanation: "«Los niños juegan con la arena en la playa» — Дети играют с песком на пляже."
  },
  {
    id: "a0_audio_89",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Дом",
    prompt: "Где лежит новый ковёр?",
    audioText: "La alfombra nueva está en el dormitorio.",
    options: ["В спальне", "На кухне", "В саду", "На балконе"],
    correct: 0,
    explanation: "«La alfombra nueva está en el dormitorio» — Новый ковёр находится в спальне."
  },
  {
    id: "a0_audio_90",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Школа",
    prompt: "Что нужно ученику для школы?",
    audioText: "Necesito unas tijeras y papel para el colegio.",
    options: [
      "Ножницы и бумага для школы",
      "Линейка и ластик для урока",
      "Книга и словарь для дома",
      "Синяя ручка и новая тетрадь"
    ],
    correct: 0,
    explanation: "«Unas tijeras y papel para el colegio» — ножницы и бумага для школы."
  },
  {
    id: "a0_audio_91",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Вкус",
    prompt: "Какой вкус у кофе?",
    audioText: "Este café está muy amargo sin azúcar.",
    options: [
      "Кофе очень горький без сахара.",
      "Кофе слишком сладкий и холодный.",
      "Кофе горячий, но очень вкусный.",
      "Кофе с молоком уже остыл."
    ],
    correct: 0,
    explanation: "«Este café está muy amargo sin azúcar» — Этот кофе очень горький без сахара."
  },
  {
    id: "a0_audio_92",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Прогулка",
    prompt: "Как они идут по улице?",
    audioText: "Hoy caminamos despacio por la calle.",
    options: [
      "Сегодня они медленно идут по улице.",
      "Сегодня они быстро бегут в школу.",
      "Сегодня они едут на автобусе в центр.",
      "Сегодня они гуляют по лесу."
    ],
    correct: 0,
    explanation: "«Hoy caminamos despacio por la calle» — Сегодня мы медленно идём по улице."
  },
  {
    id: "a0_audio_93",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Дом",
    prompt: "Где стоят чёрные сапоги?",
    audioText: "Las botas negras están debajo de la cama.",
    options: ["Под кроватью", "Внутри шкафа", "Рядом с дверью", "На стуле"],
    correct: 0,
    explanation: "«Debajo de la cama» — под кроватью."
  },
  {
    id: "a0_audio_94",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Животные",
    prompt: "Где спит собака?",
    audioText: "El perro duerme encima de la alfombra.",
    options: [
      "Собака спит на ковре.",
      "Собака спит на диване.",
      "Собака сидит под столом.",
      "Собака гуляет в саду."
    ],
    correct: 0,
    explanation: "«El perro duerme encima de la alfombra» — Собака спит на ковре."
  },
  {
    id: "a0_audio_95",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Цифры",
    prompt: "Сколько книг в комнате у говорящего?",
    audioText: "Tengo veinte libros en mi habitación.",
    options: ["20", "12", "15", "18"],
    correct: 0,
    explanation: "«Tengo veinte libros en mi habitación» — У меня двадцать книг в комнате («veinte» = 20)."
  },
  {
    id: "a0_audio_96",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Кухня",
    prompt: "Чего не хватает в супе?",
    audioText: "La sopa necesita un poco de sal y pimienta.",
    options: [
      "Немного соли и перца",
      "Масла и свежего чеснока",
      "Помидоров и зелёного лука",
      "Воды и картофеля"
    ],
    correct: 0,
    explanation: "«Un poco de sal y pimienta» — немного соли и перца."
  },
  {
    id: "a0_audio_97",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Город",
    prompt: "Как описывается белое здание?",
    audioText: "El edificio blanco es muy alto y moderno.",
    options: [
      "Оно очень высокое и современное.",
      "Оно маленькое и старое.",
      "Оно низкое и красивое.",
      "Оно серое и тёмное."
    ],
    correct: 0,
    explanation: "«Muy alto y moderno» — очень высокое и современное."
  },
  {
    id: "a0_audio_98",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Досуг",
    prompt: "Что делает её двоюродная сестра?",
    audioText: "Mi prima baila muy bien todos los días.",
    options: [
      "Очень хорошо танцует каждый день.",
      "Красиво поёт по выходным.",
      "Быстро бегает каждое утро.",
      "Рисует картины в саду."
    ],
    correct: 0,
    explanation: "«Mi prima baila muy bien todos los días» — Моя двоюродная сестра очень хорошо танцует каждый день."
  },
  {
    id: "a0_build_18",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Одежда",
    prompt: "Собери на испанском: «У меня есть новая синяя рубашка»",
    words: ["nueva", "Tengo", "azul", "camisa", "una", "un", "nuevo"],
    answer: ["Tengo", "una", "camisa", "azul", "nueva"],
    explanation: "«Tengo una camisa azul nueva» — «camisa» женского рода («una», «nueva»)."
  },
  {
    id: "a0_build_19",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Жильё",
    prompt: "Собери на испанском: «Мы живём в маленькой квартире»",
    words: ["pequeño", "en", "Vivimos", "piso", "un", "una", "pequeña"],
    answer: ["Vivimos", "en", "un", "piso", "pequeño"],
    explanation: "«Vivimos en un piso pequeño» — слово «el piso» (квартира) мужского рода."
  },
  {
    id: "a0_build_20",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Животные",
    prompt: "Собери на испанском: «Коричневая собака спит под столом»",
    words: ["mesa", "duerme", "El", "debajo", "marrón", "la", "perro", "de", "encima"],
    answer: ["El", "perro", "marrón", "duerme", "debajo", "de", "la", "mesa"],
    explanation: "«El perro marrón duerme debajo de la mesa» — «debajo de» означает «под»."
  },
  {
    id: "a0_build_21",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Природа",
    prompt: "Собери на испанском: «Дети рисуют жёлтое солнце»",
    words: ["amarillo", "niños", "Los", "sol", "dibujan", "un", "Las", "amarilla"],
    answer: ["Los", "niños", "dibujan", "un", "sol", "amarillo"],
    explanation: "«Los niños dibujan un sol amarillo» — «el sol» мужского рода («un sol amarillo»)."
  },
  {
    id: "a0_build_22",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Семья",
    prompt: "Собери на испанском: «Моя бабушка готовит вкусный суп»",
    words: ["rica", "Mi", "sopa", "prepara", "abuela", "una", "un", "rico"],
    answer: ["Mi", "abuela", "prepara", "una", "sopa", "rica"],
    explanation: "«Mi abuela prepara una sopa rica» — «la sopa» женского рода («una sopa rica»)."
  },

  /* ========================================================================
     НОВЫЕ 25 ВОПРОСОВ: УРОВЕНЬ A1 (tier: 1)
     a1_259..274 + a1_audio_65..70 + a1_build_42..44
     ======================================================================== */
  {
    id: "a1_259",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Числительные",
    prompt: "Какое число означает словосочетание «Ciento cincuenta»?",
    options: ["150", "50", "510", "115"],
    correct: 0,
    explanation: "После ста (101–199) вместо «cien» используется «ciento»: «ciento cincuenta» = 150."
  },
  {
    id: "a1_260",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Порядковые",
    prompt: "Как по-испански сказать «Четвёртый» (например, четвёртый этаж)?",
    options: ["Cuarto", "Cuatro", "Tercero", "Quinto"],
    correct: 0,
    explanation: "«Cuarto» — четвёртый (а «cuatro» — четыре)."
  },
  {
    id: "a1_261",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Время",
    prompt: "Что означает выражение «Pasado mañana»?",
    options: ["Послезавтра", "Позавчера", "На прошлой неделе", "Вчера вечером"],
    correct: 0,
    explanation: "«Pasado mañana» — послезавтра, «anteayer» — позавчера."
  },
  {
    id: "a1_262",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Время",
    prompt: "Как по-испански сказать «Позавчера»?",
    options: ["Anteayer", "Pasado mañana", "Anoche", "Todavía"],
    correct: 0,
    explanation: "«Anteayer» — позавчера (день перед «ayer»)."
  },
  {
    id: "a1_263",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Профессии",
    prompt: "Кто такой «El abogado»?",
    options: ["Адвокат / юрист", "Архитектор", "Стоматолог", "Музыкант"],
    correct: 0,
    explanation: "«El abogado / la abogada» — адвокат, юрист."
  },
  {
    id: "a1_264",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Профессии",
    prompt: "Как по-испански называется «Пожарный»?",
    options: ["El bombero", "El fotógrafo", "El vendedor", "El conductor"],
    correct: 0,
    explanation: "«El bombero» — пожарный."
  },
  {
    id: "a1_265",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Путешествия",
    prompt: "Что означает слово «La taquilla» на вокзале или в театре?",
    options: ["Билетная касса", "Зал ожидания", "Платформа", "Камера хранения"],
    correct: 0,
    explanation: "«La taquilla» — билетная касса (а также индивидуальный шкафчик в раздевалке)."
  },
  {
    id: "a1_266",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Транспорт",
    prompt: "Что означает слово «El asiento» в поезде или самолёте?",
    options: ["Место / сиденье", "Окно", "Проход", "Полка для багажа"],
    correct: 0,
    explanation: "«El asiento» — пассажирское место, сиденье."
  },
  {
    id: "a1_267",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Глагол Seguir",
    prompt: "Выбери правильную форму глагола «seguir» (продолжать / следовать) для «yo»:",
    subprompt: "Yo _____ todo recto hasta la plaza.",
    options: ["sigo", "seguo", "sigues", "seguimos"],
    correct: 0,
    explanation: "Глагол «seguir» меняет «e → i» и теряет немую «u» перед «o»: «yo sigo»."
  },
  {
    id: "a1_268",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Неопределённые",
    prompt: "Вставь правильное слово в вопросе («В офисе кто-нибудь есть?»):",
    subprompt: "¿Hay _____ en la oficina ahora?",
    options: ["alguien", "nadie", "algo", "algún"],
    correct: 0,
    explanation: "Для одушевлённого «кто-нибудь» используется «alguien»."
  },
  {
    id: "a1_269",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Неправильный герундий",
    prompt: "Выбери правильную форму герундия от глагола «dormir» («Кот сейчас спит»):",
    subprompt: "No hagas ruido, el gato está _____ en el sofá.",
    options: ["durmiendo", "dormiendo", "dormido", "duerme"],
    correct: 0,
    explanation: "У глагола «dormir» в герундии корневая «o» переходит в «u»: «durmiendo»."
  },
  {
    id: "a1_270",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Предлоги места",
    prompt: "Выбери правильный предлог («Банк находится между аптекой и музеем»):",
    subprompt: "El banco está _____ la farmacia y el museo.",
    options: ["entre", "sobre", "detrás", "lejos"],
    correct: 0,
    explanation: "Предлог «entre» означает «между»."
  },
  {
    id: "a1_271",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Время работы",
    prompt: "Вставь парный предлог к «desde» («с девяти до восьми»):",
    subprompt: "La tienda abre desde las nueve _____ las ocho de la noche.",
    options: ["hasta", "a", "por", "para"],
    correct: 0,
    explanation: "В испанском пара предлогов «desde ... hasta ...» означает «от / с ... до ...»."
  },
  {
    id: "a1_272",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Время",
    svg: `<svg width="110" height="100" viewBox="0 0 110 100">
            <circle cx="55" cy="50" r="40" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
            <text x="55" y="21" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">12</text>
            <text x="85" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">3</text>
            <text x="55" y="85" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">6</text>
            <text x="25" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">9</text>
            <line x1="55" y1="50" x2="36" y2="65" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/>
            <line x1="55" y1="50" x2="29" y2="50" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
            <circle cx="55" cy="50" r="3.5" fill="#38bdf8"/>
          </svg>`,
    prompt: "Который час показывают часы?",
    options: [
      "Son las ocho menos cuarto",
      "Son las siete y cuarto",
      "Son las nueve menos cuarto",
      "Son las ocho y media"
    ],
    correct: 0,
    explanation: "Часовая стрелка почти на 8, минутная на 9 (без пятнадцати восемь) — «Son las ocho menos cuarto»."
  },
  {
    id: "a1_273",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Аэропорт",
    svg: `<svg width="215" height="90" viewBox="0 0 215 90">
            <rect x="8" y="8" width="199" height="74" rx="10" fill="#0f172a" stroke="#22c55e" stroke-width="2.5"/>
            <text x="107" y="38" fill="#6ee7b7" font-size="15" font-weight="bold" text-anchor="middle">LLEGADAS</text>
            <text x="107" y="60" fill="#94a3b8" font-size="11" text-anchor="middle">Terminal 1 • Puerta B</text>
          </svg>`,
    prompt: "Какая зона аэропорта или вокзала обозначена табличкой «LLEGADAS»?",
    options: [
      "Зона прилёта / прибытия",
      "Зона вылета / отправления",
      "Паспортный контроль",
      "Выдача багажа"
    ],
    correct: 0,
    explanation: "От глагола «llegar» (прибывать): «llegadas» — прилёты / прибытие (а «salidas» — вылеты / отправление)."
  },
  {
    id: "a1_274",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Знак",
    svg: `<svg width="215" height="92" viewBox="0 0 215 92">
            <rect x="8" y="8" width="199" height="76" rx="10" fill="#1e293b" stroke="#ef4444" stroke-width="2.5"/>
            <circle cx="44" cy="46" r="22" fill="none" stroke="#ef4444" stroke-width="4"/>
            <rect x="31" y="43" width="22" height="5" fill="#f8fafc"/>
            <rect x="53" y="43" width="5" height="5" fill="#f97316"/>
            <line x1="29" y1="31" x2="59" y2="61" stroke="#ef4444" stroke-width="4"/>
            <text x="135" y="42" fill="#fda4af" font-size="12" font-weight="bold" text-anchor="middle">PROHIBIDO</text>
            <text x="135" y="60" fill="#f8fafc" font-size="12" font-weight="bold" text-anchor="middle">FUMAR</text>
          </svg>`,
    prompt: "Что запрещает табличка «PROHIBIDO FUMAR»?",
    options: [
      "Курить запрещено",
      "Фотографировать запрещено",
      "Вход с собаками запрещён",
      "Шуметь запрещено"
    ],
    correct: 0,
    explanation: "«Fumar» — курить; «Prohibido fumar» — «Курить запрещено»."
  },
  {
    id: "a1_audio_65",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Здоровье",
    prompt: "Когда и к кому идёт говорящий?",
    audioText: "Pasado mañana tengo una cita con el dentista.",
    options: [
      "Послезавтра у него запись к стоматологу.",
      "Завтра утром он идёт к терапевту.",
      "Позавчера он был у глазного врача.",
      "В пятницу он встречается с адвокатом."
    ],
    correct: 0,
    explanation: "«Pasado mañana tengo una cita con el dentista» — Послезавтра у меня приём у стоматолога."
  },
  {
    id: "a1_audio_66",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Город",
    prompt: "Где находится театр?",
    audioText: "El teatro está entre el museo y la plaza mayor.",
    options: [
      "Между музеем и главной площадью",
      "Напротив музея за парком",
      "Рядом с вокзалом на углу улицы",
      "Внутри культурного центра"
    ],
    correct: 0,
    explanation: "«Entre el museo y la plaza mayor» — между музеем и главной площадью."
  },
  {
    id: "a1_audio_67",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Досуг",
    prompt: "Что они делают перед входом?",
    audioText: "Compramos las entradas en la taquilla antes de entrar.",
    options: [
      "Покупают билеты в кассе перед тем, как зайти.",
      "Показывают электронные билеты на входе.",
      "Оставляют верхнюю одежду в гардеробе.",
      "Ждут своих друзей рядом со входом."
    ],
    correct: 0,
    explanation: "«Compramos las entradas en la taquilla antes de entrar» — Мы покупаем билеты в кассе перед входом."
  },
  {
    id: "a1_audio_68",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Встреча",
    prompt: "О чём спрашивает друг?",
    audioText: "¿A qué hora quedamos delante de la biblioteca?",
    options: [
      "Во сколько встречаемся перед библиотекой?",
      "Когда открывается городская библиотека?",
      "Где находится вход в библиотеку?",
      "Сколько часов работает библиотека сегодня?"
    ],
    correct: 0,
    explanation: "«¿A qué hora quedamos delante de la biblioteca?» — Во сколько мы встречаемся перед библиотекой?"
  },
  {
    id: "a1_audio_69",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Транспорт",
    prompt: "Где находится его место?",
    audioText: "Mi asiento está al lado de la ventana.",
    options: [
      "Рядом с окном",
      "Около прохода",
      "В первом вагоне",
      "Напротив входа"
    ],
    correct: 0,
    explanation: "«Mi asiento está al lado de la ventana» — Моё место рядом с окном."
  },
  {
    id: "a1_audio_70",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Работа",
    prompt: "Какой график работы у офиса?",
    audioText: "La oficina atiende desde las nueve hasta las cinco.",
    options: [
      "С 9:00 до 17:00",
      "С 8:00 до 16:00",
      "С 10:00 до 18:00",
      "С 9:00 до 14:00"
    ],
    correct: 0,
    explanation: "«Desde las nueve hasta las cinco» — с девяти утра до пяти вечера."
  },
  {
    id: "a1_build_42",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Отрицание",
    prompt: "Собери на испанском: «В офисе никого нет сейчас»",
    words: ["oficina", "nadie", "No", "ahora", "en", "hay", "la", "alguien", "está"],
    answer: ["No", "hay", "nadie", "en", "la", "oficina", "ahora"],
    explanation: "«No hay nadie en la oficina ahora» — двойное отрицание с «hay» и «nadie»."
  },
  {
    id: "a1_build_43",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Город",
    prompt: "Собери на испанском: «Аптека находится между банком и парком»",
    words: ["parque", "La", "y", "está", "farmacia", "banco", "entre", "el", "el", "es"],
    answer: ["La", "farmacia", "está", "entre", "el", "banco", "y", "el", "parque"],
    explanation: "«La farmacia está entre el banco y el parque» — «entre A y B» переводится как «между А и Б»."
  },
  {
    id: "a1_build_44",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Встреча",
    prompt: "Собери вопрос на испанском: «Во сколько мы встречаемся завтра?»",
    words: ["quedamos", "hora", "A", "mañana", "qué", "En", "ayer"],
    answer: ["A", "qué", "hora", "quedamos", "mañana"],
    explanation: "«¿A qué hora quedamos mañana?» — глагол «quedar» используется в значении «договариваться о встрече»."
  },
/* ========================================================================
     TIER 0: A0 — ЕЩЁ 50 УНИКАЛЬНЫХ ВОПРОСОВ (a0_283 .. a0_332)
     ======================================================================== */
  {
    id: "a0_393",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Посуда",
    prompt: "Что означает слово «La cuchara»?",
    options: ["Ложка", "Вилка", "Нож", "Чашка"],
    correct: 0,
    explanation: "«La cuchara» — ложка."
  },
  {
    id: "a0_394",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Посуда",
    prompt: "Как по-испански называется «Нож»?",
    options: ["El cuchillo", "El tenedor", "El plato", "El vaso"],
    correct: 0,
    explanation: "«El cuchillo» — нож."
  },
  {
    id: "a0_395",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цифры",
    prompt: "Какое число означает слово «Diecisiete»?",
    options: ["17", "7", "16", "70"],
    correct: 0,
    explanation: "«Diecisiete» — семнадцать (17)."
  },
  {
    id: "a0_396",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цифры",
    prompt: "Как по-испански будет число «19»?",
    options: ["Diecinueve", "Dieciocho", "Nueve", "Noventa"],
    correct: 0,
    explanation: "«Diecinueve» — девятнадцать (19)."
  },
  {
    id: "a0_397",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Школа",
    prompt: "Что означает слово «La pizarra»?",
    options: ["Доска (школьная)", "Тетрадь", "Рюкзак", "Учебник"],
    correct: 0,
    explanation: "«La pizarra» — доска в классе."
  },
  {
    id: "a0_398",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Школа",
    prompt: "Как по-испански называется «Карандаш»?",
    options: ["El lápiz", "El bolígrafo", "La regla", "La goma"],
    correct: 0,
    explanation: "«El lápiz» — карандаш (мн. ч. — «los lápices»)."
  },
  {
    id: "a0_399",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Город",
    prompt: "Что означает слово «La plaza»?",
    options: ["Площадь", "Улица", "Мост", "Угол"],
    correct: 0,
    explanation: "«La plaza» — городская площадь."
  },
  {
    id: "a0_400",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Город",
    prompt: "Как по-испански будет «Мост»?",
    options: ["El puente", "El túnel", "La torre", "El edificio"],
    correct: 0,
    explanation: "«El puente» — мост."
  },
  {
    id: "a0_401",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Что означает слово «El aceite»?",
    options: ["Масло (растительное / оливковое)", "Уксус", "Вода", "Молоко"],
    correct: 0,
    explanation: "«El aceite» — масло (в Испании чаще всего «aceite de oliva» — оливковое масло)."
  },
  {
    id: "a0_402",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Как по-испански называется «Чеснок»?",
    options: ["El ajo", "La cebolla", "El tomate", "La patata"],
    correct: 0,
    explanation: "«El ajo» — чеснок."
  },
  {
    id: "a0_403",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Фрукты",
    prompt: "Что означает слово «La cereza»?",
    options: ["Вишня / черешня", "Груша", "Слива", "Персик"],
    correct: 0,
    explanation: "«La cereza» — вишня или черешня."
  },
  {
    id: "a0_404",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Как по-испански будет «Лягушка»?",
    options: ["La rana", "La tortuga", "La serpiente", "El pato"],
    correct: 0,
    explanation: "«La rana» — лягушка."
  },
  {
    id: "a0_405",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Что означает слово «La tortuga»?",
    options: ["Черепаха", "Белка", "Ёж", "Лиса"],
    correct: 0,
    explanation: "«La tortuga» — черепаха."
  },
  {
    id: "a0_406",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Одежда",
    prompt: "Как по-испански называется «Кепка / шапка»?",
    options: ["La gorra", "El cinturón", "La camisa", "La falda"],
    correct: 0,
    explanation: "«La gorra» — кепка."
  },
  {
    id: "a0_407",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Тело",
    prompt: "Что означает слово «El corazón»?",
    options: ["Сердце", "Голова", "Желудок", "Глаз"],
    correct: 0,
    explanation: "«El corazón» — сердце."
  },
  {
    id: "a0_408",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Прилагательные",
    prompt: "Как по-испански сказать «Трудный / сложный»?",
    options: ["Difícil", "Fácil", "Barato", "Limpio"],
    correct: 0,
    explanation: "«Difícil» — трудный / сложный, «fácil» — лёгкий."
  },
  {
    id: "a0_409",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Прилагательные",
    prompt: "Что означает слово «Joven»?",
    options: ["Молодой", "Старый", "Высокий", "Тихий"],
    correct: 0,
    explanation: "«Joven» — молодой (не меняется по родам в единственном числе)."
  },
  {
    id: "a0_410",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Глаголы",
    prompt: "Как по-испански будет «Танцевать»?",
    options: ["Bailar", "Cantar", "Pintar", "Cocinar"],
    correct: 0,
    explanation: "«Bailar» — танцевать."
  },
  {
    id: "a0_411",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Глаголы",
    prompt: "Что означает глагол «Mirar»?",
    options: ["Смотреть", "Слушать", "Говорить", "Ждать"],
    correct: 0,
    explanation: "«Mirar» — смотреть (например, «mirar la televisión» — смотреть телевизор)."
  },
  {
    id: "a0_412",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Наречия места",
    prompt: "Что означает слово «Aquí»?",
    options: ["Здесь", "Там", "Везде", "Нигде"],
    correct: 0,
    explanation: "«Aquí» — здесь, «allí» — там."
  },
  {
    id: "a0_413",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Tener",
    prompt: "Вставь правильную форму глагола «tener» («У них есть собака»):",
    subprompt: "Ellos _____ un perro pequeño.",
    options: ["tienen", "tenemos", "tiene", "tengo"],
    correct: 0,
    explanation: "Для «ellos / ellas / ustedes» форма глагола «tener» — «tienen»."
  },
  {
    id: "a0_414",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Vivir",
    prompt: "Вставь правильную форму глагола «vivir» («Ты живёшь в городе?»):",
    subprompt: "¿Tú _____ en la ciudad?",
    options: ["vives", "vivo", "vive", "vivimos"],
    correct: 0,
    explanation: "Для «tú» глаголы на «-ir» имеют окончание «-es»: «vives»."
  },
  {
    id: "a0_415",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Артикли мн. ч.",
    prompt: "Выбери правильный определённый артикль для «las casas» (дома):",
    subprompt: "_____ casas son blancas.",
    options: ["Las", "Los", "El", "Un"],
    correct: 0,
    explanation: "«Casas» — женский род множественного числа, поэтому артикль «Las»."
  },
  {
    id: "a0_416",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Род прилагательных",
    prompt: "Выбери правильную форму прилагательного («белая кошка»):",
    subprompt: "La gata es _____.",
    options: ["blanca", "blanco", "blancas", "blancos"],
    correct: 0,
    explanation: "«La gata» — женский род единственного числа, поэтому «blanca»."
  },
  {
    id: "a0_417",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Притяжательные",
    prompt: "Как сказать «мои книги» по-испански?",
    subprompt: "_____ libros están aquí.",
    options: ["Mis", "Mi", "Tus", "Sus"],
    correct: 0,
    explanation: "Во множественном числе «мой / моя» становится «mis»: «mis libros»."
  },
  {
    id: "a0_418",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Estar",
    prompt: "Вставь правильную форму глагола «estar» («Кофе горячий»):",
    subprompt: "El café _____ caliente.",
    options: ["está", "es", "están", "estoy"],
    correct: 0,
    explanation: "Температура напитка или еды («горячий / холодный») передаётся через «estar»: «está caliente»."
  },
  {
    id: "a0_419",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Союз «и» перед i-/hi-",
    prompt: "Какой союз ставится вместо «y» перед словом «hijos» («дети / сыновья»)?",
    subprompt: "Tengo hermanos _____ hijos.",
    options: ["e", "y", "u", "o"],
    correct: 0,
    explanation: "Перед словами, начинающимися на звук [и] (включая «hi-»), союз «y» меняется на «e»: «hermanos e hijos»."
  },
  {
    id: "a0_420",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Союз «или» перед o-/ho-",
    prompt: "Какой союз ставится вместо «o» перед словом «ocho» («восемь»)?",
    subprompt: "Siete _____ ocho.",
    options: ["u", "o", "y", "e"],
    correct: 0,
    explanation: "Перед словами, начинающимися на звук [о] (включая «ho-»), союз «o» меняется на «u»: «siete u ocho»."
  },
  {
    id: "a0_421",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Цвета",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <rect x="30" y="20" width="70" height="50" rx="8" fill="#22c55e"/>
          </svg>`,
    prompt: "Какого цвета прямоугольник на картинке?",
    options: ["Verde", "Azul", "Rojo", "Amarillo"],
    correct: 0,
    explanation: "Зелёный цвет по-испански — «verde»."
  },
  {
    id: "a0_422",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Цвета",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <circle cx="65" cy="45" r="26" fill="#3b82f6"/>
          </svg>`,
    prompt: "Какого цвета круг на картинке?",
    options: ["Azul", "Negro", "Blanco", "Gris"],
    correct: 0,
    explanation: "Синий цвет по-испански — «azul»."
  },
  {
    id: "a0_423",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Природа",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <polygon points="65,14 72,35 94,35 76,48 83,69 65,56 47,69 54,48 36,35 58,35" fill="#fbbf24"/>
          </svg>`,
    prompt: "Что изображено на картинке?",
    options: ["La estrella", "La luna", "El sol", "La nube"],
    correct: 0,
    explanation: "«La estrella» — звезда."
  },
  {
    id: "a0_424",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Дом",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <rect x="32" y="20" width="66" height="50" rx="4" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
            <line x1="65" y1="20" x2="65" y2="70" stroke="#38bdf8" stroke-width="3"/>
            <line x1="32" y1="45" x2="98" y2="45" stroke="#38bdf8" stroke-width="3"/>
          </svg>`,
    prompt: "Что нарисовано на картинке?",
    options: ["La ventana", "La puerta", "La mesa", "La cama"],
    correct: 0,
    explanation: "«La ventana» — окно."
  },
  {
    id: "a0_425",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Предметы",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <rect x="44" y="18" width="42" height="28" rx="4" fill="#e2e8f0"/>
            <line x1="44" y1="46" x2="44" y2="74" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
            <line x1="86" y1="46" x2="86" y2="74" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
            <line x1="44" y1="54" x2="86" y2="54" stroke="#94a3b8" stroke-width="4"/>
          </svg>`,
    prompt: "Какой предмет мебели изображён на картинке?",
    options: ["La silla", "La cama", "El sofá", "El espejo"],
    correct: 0,
    explanation: "«La silla» — стул."
  },
  {
    id: "a0_426",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Часы",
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
    options: ["Son las seis", "Son las doce", "Son las tres", "Son las nueve"],
    correct: 0,
    explanation: "Часовая стрелка на 6, минутная на 12 — «Son las seis»."
  },
  {
    id: "a0_427",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Еда",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <ellipse cx="65" cy="50" rx="22" ry="26" fill="#fef08a" stroke="#eab308" stroke-width="2.5"/>
            <ellipse cx="65" cy="52" rx="11" ry="13" fill="#fbbf24"/>
          </svg>`,
    prompt: "Какой продукт изображён на картинке?",
    options: ["El huevo", "La manzana", "El queso", "La naranja"],
    correct: 0,
    explanation: "«El huevo» — яйцо."
  },
  {
    id: "a0_428",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Тело",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <ellipse cx="65" cy="45" rx="28" ry="16" fill="#f8fafc"/>
            <circle cx="65" cy="45" r="10" fill="#0284c7"/>
            <circle cx="65" cy="45" r="4" fill="#0f172a"/>
          </svg>`,
    prompt: "Какой орган изображён на картинке?",
    options: ["El ojo", "La boca", "La nariz", "La oreja"],
    correct: 0,
    explanation: "«El ojo» — глаз."
  },
  {
    id: "a0_429",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Дом",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <rect x="22" y="46" width="86" height="22" rx="5" fill="#94a3b8"/>
            <rect x="22" y="34" width="20" height="34" rx="4" fill="#64748b"/>
            <rect x="42" y="38" width="58" height="14" rx="4" fill="#e2e8f0"/>
          </svg>`,
    prompt: "Что изображено на картинке?",
    options: ["La cama", "La mesa", "La puerta", "La ventana"],
    correct: 0,
    explanation: "«La cama» — кровать."
  },
  {
    id: "a0_430",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Природа",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <rect x="16" y="24" width="98" height="44" rx="8" fill="#0284c7"/>
            <path d="M22 46 Q42 36 62 46 T108 46" fill="none" stroke="#bae6fd" stroke-width="3" stroke-linecap="round"/>
            <path d="M22 56 Q42 46 62 56 T108 56" fill="none" stroke="#7dd3fc" stroke-width="2.5" stroke-linecap="round"/>
          </svg>`,
    prompt: "Что изображено на картинке?",
    options: ["El mar", "El sol", "La luna", "El árbol"],
    correct: 0,
    explanation: "«El mar» — море."
  },
  {
    id: "a0_431",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Приветствие",
    prompt: "Послушай и выбери правильный перевод:",
    audioText: "Buenas noches, hasta mañana.",
    options: ["Спокойной ночи, до завтра.", "Доброе утро, как дела?", "Привет, спасибо за помощь.", "Добрый день, до скорого."],
    correct: 0,
    explanation: "«Buenas noches, hasta mañana» — Спокойной ночи, до завтра."
  },
  {
    id: "a0_432",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Цифры",
    prompt: "Какое число называет диктор?",
    audioText: "Tengo tres hermanos y dos perros.",
    options: ["3 брата и 2 собаки", "2 брата и 3 собаки", "4 брата и 1 собака", "5 братьев и 2 собаки"],
    correct: 0,
    explanation: "«Tengo tres hermanos y dos perros» — «tres» = 3, «dos» = 2."
  },
  {
    id: "a0_433",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Еда",
    prompt: "Что просит человек?",
    audioText: "Agua y pan, por favor.",
    options: ["Воду и хлеб, пожалуйста.", "Молоко и сыр, пожалуйста.", "Чай и яблоко, пожалуйста.", "Кофе и молоко, пожалуйста."],
    correct: 0,
    explanation: "«Agua y pan, por favor» — Воду и хлеб, пожалуйста."
  },
  {
    id: "a0_434",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Семья",
    prompt: "О ком говорит человек?",
    audioText: "Mi amigo vive en una casa pequeña.",
    options: ["Мой друг живёт в маленьком доме.", "Моя сестра живёт в большом доме.", "Мой папа работает в школе.", "Мой брат любит читать книги."],
    correct: 0,
    explanation: "«Mi amigo vive en una casa pequeña» — Мой друг живёт в маленьком доме."
  },
  {
    id: "a0_435",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Цвета",
    prompt: "Какого цвета книга?",
    audioText: "El libro azul está en la mesa.",
    options: ["Синяя", "Красная", "Жёлтая", "Зелёная"],
    correct: 0,
    explanation: "«El libro azul está en la mesa» — Синяя книга лежит на столе."
  },
  {
    id: "a0_436",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Знакомство",
    prompt: "Что говорит собеседник?",
    audioText: "Sí, hablo un poco de español.",
    options: ["Да, я немного говорю по-испански.", "Нет, я совсем не понимаю по-испански.", "Да, я живу в Испании уже год.", "Извините, я не знаю этот город."],
    correct: 0,
    explanation: "«Sí, hablo un poco de español» — Да, я немного говорю по-испански."
  },
  {
    id: "a0_437",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Животные",
    prompt: "Кто находится в саду?",
    audioText: "El gato blanco está en el jardín.",
    options: ["Белый кот в саду", "Чёрный пёс на улице", "Маленькая птица на окне", "Большая лошадь в поле"],
    correct: 0,
    explanation: "«El gato blanco está en el jardín» — Белый кот находится в саду."
  },
  {
    id: "a0_438",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Время суток",
    prompt: "Когда светит солнце?",
    audioText: "El sol brilla por la mañana.",
    options: ["Утром", "Ночью", "Зимой", "Вчера"],
    correct: 0,
    explanation: "«El sol brilla por la mañana» — Солнце светит утром."
  },
  {
    id: "a0_build_23",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Еда",
    prompt: "Собери на испанском: «Я ем красное яблоко»",
    words: ["manzana", "roja", "una", "Yo", "como", "bebo", "verde"],
    answer: ["Yo", "como", "una", "manzana", "roja"],
    explanation: "«Yo como una manzana roja» — Я ем красное яблоко."
  },
  {
    id: "a0_build_24",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Вежливость",
    prompt: "Собери на испанском: «Извините, где здесь дом?»",
    words: ["casa", "está", "Perdón", "la", "dónde", "es", "aquí"],
    answer: ["Perdón", "dónde", "está", "la", "casa"],
    explanation: "«Perdón, ¿dónde está la casa?» — Извините, где находится дом?"
  },
  {
    id: "a0_build_25",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Семья",
    prompt: "Собери на испанском: «Мой брат живёт в Мадриде»",
    words: ["Madrid", "vive", "Mi", "en", "hermano", "madre", "vivo"],
    answer: ["Mi", "hermano", "vive", "en", "Madrid"],
    explanation: "«Mi hermano vive en Madrid» — Мой брат живёт в Мадриде."
  },
  {
    id: "a0_build_26",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Цвета",
    prompt: "Собери на испанском: «Белый хлеб на столе»",
    words: ["mesa", "está", "El", "en", "pan", "la", "blanco", "negro"],
    answer: ["El", "pan", "blanco", "está", "en", "la", "mesa"],
    explanation: "«El pan blanco está en la mesa» — Белый хлеб лежит на столе."
  },
  {
    id: "a0_build_27",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Приветствие",
    prompt: "Собери на испанском: «Добрый день, очень приятно»",
    words: ["gusto", "tardes", "Buenas", "mucho", "días", "poco"],
    answer: ["Buenas", "tardes", "mucho", "gusto"],
    explanation: "«Buenas tardes, mucho gusto» — Добрый день, очень приятно."
  },
{
    id: "a0_439",
    tier: 0,
    type: "mcq",
    typeLabel: "А0 • Приветствия",
    prompt: "Как вежливо поздороваться вечером?",
    options: ["Buenas noches", "Buenos días", "Hasta luego", "Por favor"],
    correct: 0,
    explanation: "«Buenas noches» используется вечером и на прощание перед сном."
  },
  {
    id: "a0_440",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование А0 • Знакомство",
    prompt: "Послушай и выбери правильный перевод фразы:",
    audioText: "Me llamo Sofía.",
    options: ["Меня зовут София.", "Я из Софии.", "София — моя сестра.", "До свидания, София."],
    correct: 0,
    explanation: "«Me llamo...» — стандартная фраза «Меня зовут...»."
  },
  {
    id: "a0_441",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор А0 • Представление",
    prompt: "Собери фразу: «Я из Мадрида»",
    words: ["de", "Soy", "Madrid", "en", "eres"],
    answer: ["Soy", "de", "Madrid"],
    explanation: "«Soy de + город/страна» означает «Я родом из... / Я из...»."
  },
  {
    id: "a0_442",
    tier: 0,
    type: "visual",
    typeLabel: "Визуальный А0 • Цвета",
    prompt: "Какой цвет показан на карточке?",
    svg: `<svg width="140" height="60" viewBox="0 0 140 60" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="10" width="120" height="40" rx="8" fill="#2563eb"/></svg>`,
    options: ["azul", "rojo", "verde", "amarillo"],
    correct: 0,
    explanation: "Синий цвет по-испански — «azul»."
  },
  {
    id: "a0_443",
    tier: 0,
    type: "mcq",
    typeLabel: "А0 • Базовые фразы",
    prompt: "Как сказать «Спасибо»?",
    options: ["Gracias", "De nada", "Perdón", "Hola"],
    correct: 0,
    explanation: "«Gracias» — «спасибо»; «de nada» — «не за что»."
  },
  {
    id: "a0_444",
    tier: 0,
    type: "mcq",
    typeLabel: "А0 • Числа 1–10",
    prompt: "Какое число стоит после «siete»?",
    options: ["ocho", "seis", "nueve", "cinco"],
    correct: 0,
    explanation: "Счёт: seis (6), siete (7), ocho (8), nueve (9)."
  },
  {
    id: "a0_445",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование А0 • Самочувствие",
    prompt: "Что ты слышишь?",
    audioText: "Estoy muy bien, gracias.",
    options: ["Я в порядке, спасибо.", "Мне нужно идти.", "Я не понимаю.", "Как тебя зовут?"],
    correct: 0,
    explanation: "«Estoy muy bien» — «Я очень хорошо / в порядке»."
  },
  {
    id: "a0_446",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор А0 • Вежливость",
    prompt: "Собери фразу: «Пожалуйста, один кофе»",
    words: ["café", "un", "Por favor", "la", "dos"],
    answer: ["Por favor", "un", "café"],
    explanation: "«Por favor» — пожалуйста; «café» — мужского рода (un café)."
  },
  {
    id: "a0_447",
    tier: 0,
    type: "mcq",
    typeLabel: "А0 • Артикли и род",
    prompt: "Выбери правильный неопределённый артикль: ___ libro (книга).",
    options: ["un", "una", "unos", "unas"],
    correct: 0,
    explanation: "«Libro» — существительное мужского рода единственного числа, поэтому «un libro»."
  },
  {
    id: "a0_448",
    tier: 0,
    type: "visual",
    typeLabel: "Визуальный А0 • Цвета",
    prompt: "Выбери название этого цвета:",
    svg: `<svg width="140" height="60" viewBox="0 0 140 60" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="10" width="120" height="40" rx="8" fill="#dc2626"/></svg>`,
    options: ["rojo", "blanco", "negro", "verde"],
    correct: 0,
    explanation: "Красный цвет по-испански — «rojo»."
  },
  {
    id: "a0_449",
    tier: 0,
    type: "mcq",
    typeLabel: "А0 • Понимание речи",
    prompt: "Как сказать «Я не понимаю»?",
    options: ["No entiendo", "No sé", "No tengo", "No puedo"],
    correct: 0,
    explanation: "«Entender» — понимать; «no entiendo» — «я не понимаю»."
  },
  {
    id: "a0_450",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование А0 • Числа",
    prompt: "Какое число произнесено?",
    audioText: "quince",
    options: ["15", "5", "50", "13"],
    correct: 0,
    explanation: "«Quince» — 15 (cinco — 5, cincuenta — 50, trece — 13)."
  },
  {
    id: "a0_451",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор А0 • Знакомство",
    prompt: "Собери вопрос: «Как тебя зовут?»",
    words: ["llamas", "¿Cómo", "te", "qué", "eres"],
    answer: ["¿Cómo", "te", "llamas"],
    explanation: "«¿Cómo te llamas?» — стандартный вопрос «Как тебя зовут?»."
  },
  {
    id: "a0_452",
    tier: 0,
    type: "mcq",
    typeLabel: "А0 • Артикли и род",
    prompt: "Выбери правильный артикль: ___ casa (дом).",
    options: ["una", "un", "el", "los"],
    correct: 0,
    explanation: "«Casa» — женского рода единственного числа, поэтому «una casa» (или «la casa»)."
  },
  {
    id: "a0_453",
    tier: 0,
    type: "mcq",
    typeLabel: "А0 • Вопросительные слова",
    prompt: "Что означает вопросительное слово «¿Dónde?»?",
    options: ["Где? / Куда?", "Когда?", "Почему?", "Сколько?"],
    correct: 0,
    explanation: "«¿Dónde?» спрашивает о месте или направлении: «Где?» / «Куда?»."
  },
  {
    id: "a0_454",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование А0 • Прощание",
    prompt: "Выбери значение фразы:",
    audioText: "Hasta mañana.",
    options: ["До завтра.", "Доброе утро.", "Спокойной ночи.", "До скорого."],
    correct: 0,
    explanation: "«Hasta mañana» — «до завтра»."
  },
  {
    id: "a0_455",
    tier: 0,
    type: "visual",
    typeLabel: "Визуальный А0 • Цвета",
    prompt: "Какой это цвет?",
    svg: `<svg width="140" height="60" viewBox="0 0 140 60" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="10" width="120" height="40" rx="8" fill="#16a34a"/></svg>`,
    options: ["verde", "amarillo", "azul", "gris"],
    correct: 0,
    explanation: "Зелёный цвет по-испански — «verde»."
  },
  {
    id: "a0_456",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор А0 • Базовые фразы",
    prompt: "Собери фразу: «Я говорю немного по-испански»",
    words: ["poco", "Hablo", "español", "un", "mucho","de"],
    answer: ["Hablo", "un", "poco","de", "español"],
    explanation: "«Hablo un poco de español» — «Я говорю немного по-испански»."
  },
  {
    id: "a0_457",
    tier: 0,
    type: "mcq",
    typeLabel: "А0 • Дни недели",
    prompt: "Как по-испански «пятница»?",
    options: ["viernes", "jueves", "sábado", "martes"],
    correct: 0,
    explanation: "Четверг — jueves, пятница — viernes, суббота — sábado."
  },
  {
    id: "a0_458",
    tier: 0,
    type: "mcq",
    typeLabel: "А0 • Базовая лексика",
    prompt: "Переведи слово «agua»:",
    options: ["вода", "хлеб", "молоко", "чай"],
    correct: 0,
    explanation: "«Agua» — вода (в единственном числе используется с артиклем «el agua», но по роду слово женское)."
  },
  {
    id: "a0_459",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование А0 • Вежливость",
    prompt: "Какую фразу ты слышишь?",
    audioText: "Disculpe, ¿dónde está el baño?",
    options: ["Извините, где туалет?", "Извините, сколько это стоит?", "Спасибо за помощь.", "Я ищу отель."],
    correct: 0,
    explanation: "«Disculpe, ¿dónde está el baño?» — вежливый вопрос о том, где находится туалет."
  },
  {
    id: "a0_460",
    tier: 0,
    type: "visual",
    typeLabel: "Визуальный А0 • Цвета",
    prompt: "Выбери цвет на картинке:",
    svg: `<svg width="140" height="60" viewBox="0 0 140 60" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="10" width="120" height="40" rx="8" fill="#eab308"/></svg>`,
    options: ["amarillo", "naranja", "morado", "rosa"],
    correct: 0,
    explanation: "Жёлтый цвет по-испански — «amarillo»."
  },
  {
    id: "a0_461",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор А0 • Местоположение",
    prompt: "Собери вопрос: «Где вокзал?»",
    words: ["está", "¿Dónde", "la", "estación", "el"],
    answer: ["¿Dónde", "está", "la", "estación"],
    explanation: "«Estación» — женского рода (la estación), а для местоположения берём «está»."
  },
  {
    id: "a0_462",
    tier: 0,
    type: "mcq",
    typeLabel: "А0 • Да / Нет",
    prompt: "Как сказать «Нет, спасибо»?",
    options: ["No, gracias", "Sí, por favor", "Vale, claro", "Nada, gracias"],
    correct: 0,
    explanation: "«No, gracias» — короткий и вежливый отказ «Нет, спасибо»."
  },
  {
    id: "a0_463",
    tier: 0,
    type: "mcq",
    typeLabel: "А0 • Семья",
    prompt: "Кто такой «hermano»?",
    options: ["брат", "отец", "сын", "друг"],
    correct: 0,
    explanation: "«Hermano» — брат; «hermana» — сестра."
  },
{
    id: "a0_464",
    tier: 0,
    type: "mcq",
    typeLabel: "А0 • Приветствия",
    prompt: "Как поздороваться днём?",
    options: ["Buenas tardes", "Buenas noches", "Hasta pronto", "Hola qué tal"],
    correct: 0,
    explanation: "«Buenas tardes» обычно используется со второй половины дня до вечера."
  },
  {
    id: "a0_465",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование А0 • Числа",
    prompt: "Какое число ты слышишь?",
    audioText: "veinte",
    options: ["20", "12", "22", "30"],
    correct: 0,
    explanation: "«Veinte» — 20 (doce — 12, veintidós — 22, treinta — 30)."
  },
  {
    id: "a0_466",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор А0 • Знакомство",
    prompt: "Собери фразу: «Очень приятно»",
    words: ["gusto", "Mucho", "bien", "es", "hola"],
    answer: ["Mucho", "gusto"],
    explanation: "«Mucho gusto» — устойчивая фраза «Очень приятно» при знакомстве."
  },
  {
    id: "a0_467",
    tier: 0,
    type: "visual",
    typeLabel: "Визуальный А0 • Цвета",
    prompt: "Какой цвет на карточке?",
    svg: `<svg width="140" height="60" viewBox="0 0 140 60" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="10" width="120" height="40" rx="8" fill="#111827"/></svg>`,
    options: ["negro", "blanco", "gris", "marrón"],
    correct: 0,
    explanation: "Чёрный цвет по-испански — «negro»."
  },
  {
    id: "a0_468",
    tier: 0,
    type: "mcq",
    typeLabel: "А0 • Вопросительные слова",
    prompt: "Что означает «¿Cuándo?»?",
    options: ["Когда?", "Где?", "Кто?", "Как?"],
    correct: 0,
    explanation: "«¿Cuándo?» переводится как «Когда?»."
  },
  {
    id: "a0_469",
    tier: 0,
    type: "mcq",
    typeLabel: "А0 • Базовые фразы",
    prompt: "Что обычно отвечают на «Gracias»?",
    options: ["De nada", "Por favor", "Disculpe", "Hasta luego"],
    correct: 0,
    explanation: "«De nada» — «не за что / пожалуйста» в ответ на благодарность."
  },
  {
    id: "a0_470",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование А0 • Понимание речи",
    prompt: "Выбери перевод фразы:",
    audioText: "No hablo mucho español.",
    options: ["Я не очень хорошо говорю по-испански.", "Я понимаю весь испанский.", "Я не люблю кофе.", "Я живу в Барселоне."],
    correct: 0,
    explanation: "«No hablo mucho español» — «Я не много / не очень хорошо говорю по-испански»."
  },
  {
    id: "a0_471",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор А0 • Местоположение",
    prompt: "Собери фразу: «Я здесь»",
    words: ["aquí", "Estoy", "allí", "es", "está"],
    answer: ["Estoy", "aquí"],
    explanation: "«Aquí» — здесь; для положения в пространстве используется «estar» («Estoy aquí»)."
  },
  {
    id: "a0_472",
    tier: 0,
    type: "mcq",
    typeLabel: "А0 • Артикли и род",
    prompt: "Выбери артикль: ___ mesa (стол).",
    options: ["una", "un", "el", "los"],
    correct: 0,
    explanation: "«Mesa» — женского рода единственного числа, поэтому «una mesa» (или «la mesa»)."
  },
  {
    id: "a0_473",
    tier: 0,
    type: "visual",
    typeLabel: "Визуальный А0 • Цвета",
    prompt: "Выбери цвет на картинке:",
    svg: `<svg width="140" height="60" viewBox="0 0 140 60" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="10" width="120" height="40" rx="8" fill="#f97316"/></svg>`,
    options: ["naranja", "rosa", "morado", "rojo"],
    correct: 0,
    explanation: "Оранжевый цвет по-испански — «naranja»."
  },
  {
    id: "a0_474",
    tier: 0,
    type: "mcq",
    typeLabel: "А0 • Дни недели",
    prompt: "Какой день недели идёт после «lunes»?",
    options: ["martes", "miércoles", "domingo", "viernes"],
    correct: 0,
    explanation: "Понедельник — lunes, вторник — martes, среда — miércoles."
  },
  {
    id: "a0_475",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование А0 • Базовая лексика",
    prompt: "Какое слово ты слышишь?",
    audioText: "el libro",
    options: ["книга", "ручка", "окно", "дверь"],
    correct: 0,
    explanation: "«El libro» — книга."
  },
  {
    id: "a0_476",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор А0 • Вежливость",
    prompt: "Собери фразу: «Извините, пожалуйста»",
    words: ["por favor", "Disculpe", "gracias", "hola"],
    answer: ["Disculpe", "por favor"],
    explanation: "«Disculpe, por favor» — вежливое обращение или извинение."
  },
  {
    id: "a0_477",
    tier: 0,
    type: "mcq",
    typeLabel: "А0 • Семья",
    prompt: "Как переводится «madre»?",
    options: ["мать", "сестра", "тётя", "бабушка"],
    correct: 0,
    explanation: "«Madre» — мать (разговорное — «mamá»)."
  },
  {
    id: "a0_478",
    tier: 0,
    type: "mcq",
    typeLabel: "А0 • Еда и напитки",
    prompt: "Что означает «pan»?",
    options: ["хлеб", "сыр", "мясо", "суп"],
    correct: 0,
    explanation: "«Pan» — хлеб."
  },
  {
    id: "a1_275",
    tier: 1,
    type: "mcq",
    typeLabel: "А1 • Настоящее время",
    prompt: "Выбери правильную форму глагола: Nosotros ___ en el centro.",
    subprompt: "Nosotros ___ en el centro.",
    options: ["vivimos", "vivís", "viven", "vivo"],
    correct: 0,
    explanation: "Для «nosotros» правильный глагол «vivir» принимает окончание «-imos»: «vivimos»."
  },
  {
    id: "a1_276",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование А1 • Распорядок дня",
    prompt: "Послушай и выбери смысл фразы:",
    audioText: "Me levanto a las siete todos los días.",
    options: ["Я встаю в семь часов каждый день.", "Я ложусь спать в семь вечера.", "Мы встречаемся в семь утра.", "Поезд отправляется в семь."],
    correct: 0,
    explanation: "«Levantarse» — вставать; «a las siete» — в семь часов; «todos los días» — каждый день."
  },
  {
    id: "a1_277",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор А1 • Предпочтения",
    prompt: "Собери фразу: «Мне нравится читать по вечерам»",
    words: ["leer", "Me", "por las tardes", "gusta", "gustan"],
    answer: ["Me", "gusta", "leer", "por las tardes"],
    explanation: "Перед инфинитивом («leer») всегда ставится форма единственного числа «gusta»."
  },
  {
    id: "a1_278",
    tier: 1,
    type: "mcq",
    typeLabel: "А1 • Ser vs Estar",
    prompt: "Какой глагол подойдёт: El café ___ muy caliente.",
    subprompt: "El café ___ muy caliente.",
    options: ["está", "es", "son", "están"],
    correct: 0,
    explanation: "Температура и состояние предмета («горячий») передаются через «estar»: «está caliente»."
  },
  {
    id: "a1_279",
    tier: 1,
    type: "mcq",
    typeLabel: "А1 • Притяжательные местоимения",
    prompt: "Выбери правильную форму: ___ amigos viven en Valencia.",
    subprompt: "___ amigos viven en Valencia.",
    options: ["Mis", "Mi", "Mío", "Mías"],
    correct: 0,
    explanation: "Существительное «amigos» стоит во множественном числе, поэтому берём «mis»."
  },
  {
    id: "a1_280",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование А1 • В городе",
    prompt: "Что говорит собеседник?",
    audioText: "El supermercado está cerca de aquí.",
    options: ["Супермаркет находится недалеко отсюда.", "Супермаркет закрыт сегодня.", "Супермаркет на другой стороне города.", "Супермаркет открывается в восемь."],
    correct: 0,
    explanation: "«Cerca de aquí» — недалеко отсюда / рядом."
  },
  {
    id: "a1_281",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор А1 • Планы",
    prompt: "Собери фразу: «Завтра мы идём в кино»",
    words: ["al cine", "Mañana", "vamos", "voy", "en cine"],
    answer: ["Mañana", "vamos", "al cine"],
    explanation: "«Ir a + el cine» сливается в «ir al cine» («идти в кино»)."
  },
  {
    id: "a1_282",
    tier: 1,
    type: "mcq",
    typeLabel: "А1 • Частотность",
    prompt: "Что означает выражение «a veces»?",
    options: ["иногда", "никогда", "всегда", "часто"],
    correct: 0,
    explanation: "«A veces» — иногда (nunca — никогда, siempre — всегда, a menudo — часто)."
  },
  {
    id: "a1_283",
    tier: 1,
    type: "visual",
    typeLabel: "Визуальный А1 • Геометрия и формы",
    prompt: "Какая фигура изображена на схеме?",
    svg: `<svg width="140" height="70" viewBox="0 0 140 70" xmlns="http://www.w3.org/2000/svg"><polygon points="70,10 115,60 25,60" fill="#0ea5e9"/></svg>`,
    options: ["un triángulo", "un cuadrado", "un círculo", "un rectángulo"],
    correct: 0,
    explanation: "Треугольник по-испански — «triángulo»."
  },
  {
    id: "a1_284",
    tier: 1,
    type: "mcq",
    typeLabel: "А1 • Покупки и цены",
    prompt: "Как вежливо спросить цену одного предмета?",
    options: ["¿Cuánto cuesta esto?", "¿Cuántos cuestan estos?", "¿Dónde está esto?", "¿Qué hora es?"],
    correct: 0,
    explanation: "«¿Cuánto cuesta esto?» — «Сколько это стоит?» (в единственном числе)."
  },
{
    id: "a0_479",
    tier: 0,
    type: "mcq",
    typeLabel: "А0 • Чтение и звуки",
    prompt: "Как обычно читается буква «h» в начале испанских слов (например, «hola»)?",
    options: ["Не читается (немая)", "Как русское «х»", "Как английское «h» с придыханием", "Как «г»"],
    correct: 0,
    explanation: "Буква «h» в испанском почти всегда немая — «hola» читается как [о́ла]."
  },
  {
    id: "a0_480",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование А0 • Приветствия",
    prompt: "Какую фразу ты слышишь?",
    audioText: "Hola, ¿qué tal?",
    options: ["Привет, как дела?", "Пока, увидимся завтра.", "Извините, я опоздал.", "Спасибо за ужин."],
    correct: 0,
    explanation: "«¿Qué tal?» — разговорный вариант «Как дела? / Как оно?»."
  },
  {
    id: "a0_481",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор А0 • Знакомство",
    prompt: "Собери фразу: «Я студент»",
    words: ["estudiante", "Soy", "es", "un", "de"],
    answer: ["Soy", "estudiante"],
    explanation: "Перед профессией или статусом в испанском артикль обычно опускается: «Soy estudiante»."
  },
  {
    id: "a0_482",
    tier: 0,
    type: "mcq",
    typeLabel: "А0 • Местоимения",
    prompt: "Что означает местоимение «yo»?",
    options: ["я", "ты", "он", "мы"],
    correct: 0,
    explanation: "«Yo» — я (tú — ты, él — он, nosotros — мы)."
  },
  {
    id: "a0_483",
    tier: 0,
    type: "visual",
    typeLabel: "Визуальный А0 • Геометрия",
    prompt: "Какая фигура показана на карточке?",
    svg: `<svg width="140" height="70" viewBox="0 0 140 70" xmlns="http://www.w3.org/2000/svg"><circle cx="70" cy="35" r="24" fill="#10b981"/></svg>`,
    options: ["un círculo", "un cuadrado", "un triángulo", "una línea"],
    correct: 0,
    explanation: "Круг по-испански — «círculo»."
  },
  {
    id: "a0_484",
    tier: 0,
    type: "mcq",
    typeLabel: "А0 • Числа 1–10",
    prompt: "Какое число обозначает «tres»?",
    options: ["3", "13", "30", "2"],
    correct: 0,
    explanation: "«Tres» — 3 (trece — 13, treinta — 30, dos — 2)."
  },
  {
    id: "a0_485",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование А0 • Еда и напитки",
    prompt: "Что ты слышишь?",
    audioText: "un café con leche",
    options: ["кофе с молоком", "стакан воды", "горячий шоколад", "апельсиновый сок"],
    correct: 0,
    explanation: "«Café con leche» — классический заказ в Испании: «кофе с молоком»."
  },
  {
    id: "a0_486",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор А0 • Базовые фразы",
    prompt: "Собери фразу: «Я не знаю»",
    words: ["sé", "No", "tengo", "es", "sí"],
    answer: ["No", "sé"],
    explanation: "«No sé» — базовая фраза «Я не знаю» (от глагола «saber»)."
  },
  {
    id: "a0_487",
    tier: 0,
    type: "mcq",
    typeLabel: "А0 • Артикли и род",
    prompt: "Выбери правильный артикль: ___ silla (стул).",
    options: ["una", "un", "los", "unos"],
    correct: 0,
    explanation: "«Silla» — слово женского рода (оканчивается на -a), поэтому «una silla» / «la silla»."
  },
  {
    id: "a0_488",
    tier: 0,
    type: "mcq",
    typeLabel: "А0 • Прощание",
    prompt: "Как сказать «До скорого / Пока»?",
    options: ["Hasta luego", "Buenos días", "Muchas gracias", "Perdón"],
    correct: 0,
    explanation: "«Hasta luego» — распространённое прощание «До скорого / Пока»."
  },
  {
    id: "a0_489",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование А0 • Числа",
    prompt: "Какое число произнесено?",
    audioText: "diez",
    options: ["10", "2", "12", "20"],
    correct: 0,
    explanation: "«Diez» — 10."
  },
  {
    id: "a0_490",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор А0 • Приветствия",
    prompt: "Собери приветствие: «Доброе утро»",
    words: ["días", "Buenos", "tardes", "noches", "hola"],
    answer: ["Buenos", "días"],
    explanation: "«Buenos días» используется утром и до обеда."
  },
  {
    id: "a0_491",
    tier: 0,
    type: "visual",
    typeLabel: "Визуальный А0 • Цвета",
    prompt: "Какой это цвет?",
    svg: `<svg width="140" height="60" viewBox="0 0 140 60" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="10" width="120" height="40" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/></svg>`,
    options: ["blanco", "gris", "amarillo", "azul"],
    correct: 0,
    explanation: "Белый цвет по-испански — «blanco»."
  },
  {
    id: "a0_492",
    tier: 0,
    type: "mcq",
    typeLabel: "А0 • Базовая лексика",
    prompt: "Как переводится «casa»?",
    options: ["дом", "улица", "комната", "город"],
    correct: 0,
    explanation: "«Casa» — дом, жилище."
  },
  {
    id: "a0_493",
    tier: 0,
    type: "mcq",
    typeLabel: "А0 • Местоимения",
    prompt: "Как сказать «ты» по-испански?",
    options: ["tú", "yo", "ella", "ellos"],
    correct: 0,
    explanation: "«Tú» — неформальное «ты»."
  },
  {
    id: "a0_494",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование А0 • Вежливость",
    prompt: "Выбери значение фразы:",
    audioText: "Perdón, no entiendo.",
    options: ["Прости / извини, я не понимаю.", "Извини, я спешу.", "Спасибо, всё понятно.", "Привет, как ты?"],
    correct: 0,
    explanation: "«Perdón, no entiendo» — вежливая фраза «Извини, я не понимаю»."
  },
  {
    id: "a0_495",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор А0 • Знакомство",
    prompt: "Собери фразу: «Меня зовут Алекс»",
    words: ["llamo", "Me", "Álex", "soy", "tu"],
    answer: ["Me", "llamo", "Álex"],
    explanation: "«Me llamo Álex» — «Меня зовут Алекс»."
  },
  {
    id: "a0_496",
    tier: 0,
    type: "mcq",
    typeLabel: "А0 • Еда и напитки",
    prompt: "Что означает «leche»?",
    options: ["молоко", "вода", "сыр", "сахар"],
    correct: 0,
    explanation: "«Leche» — молоко (женского рода: la leche)."
  },
  {
    id: "a0_497",
    tier: 0,
    type: "mcq",
    typeLabel: "А0 • Вопросительные слова",
    prompt: "Что означает «¿Qué?»?",
    options: ["Что? / Какой?", "Где?", "Кто?", "Почему?"],
    correct: 0,
    explanation: "«¿Qué?» — одно из самых частых вопросительных слов: «Что?» или «Какой/какая?»."
  },
  {
    id: "a0_498",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование А0 • Дни недели",
    prompt: "Какой день недели произнесён?",
    audioText: "domingo",
    options: ["воскресенье", "суббота", "понедельник", "среда"],
    correct: 0,
    explanation: "«Domingo» — воскресенье."
  },
  {
    id: "a0_499",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор А0 • Покупки",
    prompt: "Собери вопрос: «Сколько это стоит?»",
    words: ["cuesta", "¿Cuánto", "esto?", "es", "dónde"],
    answer: ["¿Cuánto", "cuesta", "esto?"],
    explanation: "«¿Cuánto cuesta esto?» — «Сколько это стоит?»."
  },
  {
    id: "a0_500",
    tier: 0,
    type: "visual",
    typeLabel: "Визуальный А0 • Цвета",
    prompt: "Выбери цвет на карточке:",
    svg: `<svg width="140" height="60" viewBox="0 0 140 60" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="10" width="120" height="40" rx="8" fill="#8b5cf6"/></svg>`,
    options: ["morado", "verde", "naranja", "negro"],
    correct: 0,
    explanation: "Фиолетовый / сиреневый по-испански — «morado» (в Испании также часто говорят «lila» или «morado»)."
  },
  {
    id: "a0_501",
    tier: 0,
    type: "mcq",
    typeLabel: "А0 • Семья",
    prompt: "Кто такой «padre»?",
    options: ["отец", "брат", "дедушка", "дядя"],
    correct: 0,
    explanation: "«Padre» — отец (разговорное — «papá»)."
  },
  {
    id: "a0_502",
    tier: 0,
    type: "mcq",
    typeLabel: "А0 • Базовая лексика",
    prompt: "Что означает «sí»?",
    options: ["да", "нет", "может быть", "ещё"],
    correct: 0,
    explanation: "«Sí» (с ударением) — «да»."
  },
  {
    id: "a0_503",
    tier: 0,
    type: "mcq",
    typeLabel: "А0 • Базовая лексика",
    prompt: "Как переводится «amigo»?",
    options: ["друг", "сосед", "учитель", "гость"],
    correct: 0,
    explanation: "«Amigo» — друг; подруга — «amiga»."
  },
{
    id: "a0_504",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Посуда",
    prompt: "Что означает слово «La cuchara»?",
    options: ["Ложка", "Вилка", "Нож", "Чашка"],
    correct: 0,
    explanation: "«La cuchara» — ложка."
  },
  {
    id: "a0_505",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Посуда",
    prompt: "Как по-испански называется «Нож»?",
    options: ["El cuchillo", "El tenedor", "El vaso", "El plato"],
    correct: 0,
    explanation: "«El cuchillo» — нож."
  },
  {
    id: "a0_506",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цифры",
    prompt: "Какое число означает слово «Diecisiete»?",
    options: ["17", "7", "16", "70"],
    correct: 0,
    explanation: "«Diecisiete» — семнадцать (17)."
  },
  {
    id: "a0_507",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Цифры",
    prompt: "Как по-испански будет число «19»?",
    options: ["Diecinueve", "Dieciocho", "Nueve", "Noventa"],
    correct: 0,
    explanation: "«Diecinueve» — девятнадцать (19)."
  },
  {
    id: "a0_508",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Что означает слово «El aceite»?",
    options: ["Масло (растительное / оливковое)", "Уксус", "Сыр", "Хлеб"],
    correct: 0,
    explanation: "«El aceite» — масло (например, «aceite de oliva» — оливковое масло)."
  },
  {
    id: "a0_509",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Как по-испански называется «Чеснок»?",
    options: ["El ajo", "La cebolla", "El tomate", "La patata"],
    correct: 0,
    explanation: "«El ajo» — чеснок."
  },
  {
    id: "a0_510",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Как по-испански сказать «Собака»?",
    options: ["El perro", "El gato", "El ratón", "El pato"],
    correct: 0,
    explanation: "«El perro» — собака, «la perra» — собака женского пола."
  },
  {
    id: "a0_511",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Что означает слово «La rana»?",
    options: ["Лягушка", "Черепаха", "Змея", "Рыба"],
    correct: 0,
    explanation: "«La rana» — лягушка."
  },
  {
    id: "a0_512",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Дом",
    prompt: "Как по-испански называется «Шкаф»?",
    options: ["El armario", "La cama", "La silla", "La mesa"],
    correct: 0,
    explanation: "«El armario» — шкаф."
  },
  {
    id: "a0_513",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Дом",
    prompt: "Что означает слово «El techo»?",
    options: ["Потолок / крыша", "Пол", "Стена", "Дверь"],
    correct: 0,
    explanation: "«El techo» — потолок или крыша."
  },
  {
    id: "a0_514",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Город",
    prompt: "Как по-испански будет «Площадь» (городская)?",
    options: ["La plaza", "La calle", "El puente", "El parque"],
    correct: 0,
    explanation: "«La plaza» — площадь."
  },
  {
    id: "a0_515",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Город",
    prompt: "Что означает слово «El puente»?",
    options: ["Мост", "Башня", "Фонтан", "Улица"],
    correct: 0,
    explanation: "«El puente» — мост."
  },
  {
    id: "a0_516",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Прилагательные",
    prompt: "Как по-испански сказать «Короткий / невысокий»?",
    options: ["Corto", "Largo", "Ancho", "Fuerte"],
    correct: 0,
    explanation: "«Corto» — короткий, «largo» — длинный."
  },
  {
    id: "a0_517",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Прилагательные",
    prompt: "Что означает слово «Largo»?",
    options: ["Длинный", "Короткий", "Тяжёлый", "Лёгкий"],
    correct: 0,
    explanation: "«Largo» — длинный (ложный друг русского «ларго»)."
  },
  {
    id: "a0_518",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Глаголы",
    prompt: "Что означает глагол «Mirar»?",
    options: ["Смотреть", "Слушать", "Говорить", "Спрашивать"],
    correct: 0,
    explanation: "«Mirar» — смотреть."
  },
  {
    id: "a0_519",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Глаголы",
    prompt: "Как по-испански будет «Танцевать»?",
    options: ["Bailar", "Cantar", "Saltar", "Caminar"],
    correct: 0,
    explanation: "«Bailar» — танцевать."
  },
  {
    id: "a0_520",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Местоимения",
    prompt: "Как переводится местоимение «Ellos»?",
    options: ["Они", "Мы", "Вы", "Он"],
    correct: 0,
    explanation: "«Ellos» — они (мужской или смешанный род)."
  },
  {
    id: "a0_521",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Артикли",
    prompt: "Выбери правильный артикль для слова «flor» (цветок):",
    subprompt: "_____ flor roja es bonita.",
    options: ["La", "El", "Los", "Un"],
    correct: 0,
    explanation: "«La flor» — существительное женского рода единственного числа."
  },
  {
    id: "a0_522",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Tener",
    prompt: "Вставь правильную форму глагола «tener» («У меня есть книга»):",
    subprompt: "Yo _____ un libro azul.",
    options: ["tengo", "tienes", "tiene", "tenemos"],
    correct: 0,
    explanation: "Для «yo» форма глагола «tener» — «tengo»."
  },
  {
    id: "a0_523",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Estar",
    prompt: "Вставь правильную форму глагола «estar» («Кот на кровати»):",
    subprompt: "El gato _____ en la cama.",
    options: ["está", "es", "estoy", "están"],
    correct: 0,
    explanation: "Для местоположения единственного предмета («el gato») используется «está»."
  },
  {
    id: "a0_524",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Множественное число",
    prompt: "Как будет «дома» во множественном числе от «la casa»?",
    options: ["Las casas", "Los casas", "La casas", "Las casa"],
    correct: 0,
    explanation: "Артикль «la» меняется на «las», а к слову «casa» добавляется «-s»: «las casas»."
  },
  {
    id: "a0_525",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Природа",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <path d="M25 22 Q45 14 65 22 T105 22" fill="none" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
            <path d="M25 45 Q45 37 65 45 T105 45" fill="none" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
            <path d="M25 68 Q45 60 65 68 T105 68" fill="none" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
          </svg>`,
    prompt: "Что изображено на картинке?",
    options: ["El agua", "La casa", "El árbol", "El pan"],
    correct: 0,
    explanation: "Волнистые линии обозначают воду / волны — «el agua»."
  },
  {
    id: "a0_526",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Вещи",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <rect x="44" y="16" width="42" height="58" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
            <rect x="50" y="24" width="30" height="34" rx="3" fill="#0ea5e9"/>
            <circle cx="65" cy="66" r="3.5" fill="#f1f5f9"/>
          </svg>`,
    prompt: "Как по-испански называется этот предмет?",
    options: ["El teléfono", "El libro", "El reloj", "La mesa"],
    correct: 0,
    explanation: "На рисунке телефон — «el teléfono»."
  },
  {
    id: "a0_527",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Животные",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <ellipse cx="65" cy="54" rx="24" ry="15" fill="#94a3b8"/>
            <circle cx="44" cy="44" r="11" fill="#94a3b8"/>
            <ellipse cx="38" cy="36" rx="4" ry="8" fill="#64748b"/>
            <ellipse cx="48" cy="36" rx="4" ry="8" fill="#64748b"/>
            <circle cx="41" cy="43" r="2.2" fill="#0f172a"/>
            <path d="M89 52 Q100 44 96 36" fill="none" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>
          </svg>`,
    prompt: "Кто изображён на картинке?",
    options: ["El conejo", "El perro", "El pez", "La vaca"],
    correct: 0,
    explanation: "Длинноухий зверёк — кролик, «el conejo»."
  },
  {
    id: "a0_528",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Приветствие",
    prompt: "Послушай фразу и выбери правильный перевод:",
    audioText: "Hola, ¿cómo te llamas?",
    options: ["Привет, как тебя зовут?", "Привет, как дела?", "До свидания, до завтра.", "Извините, где выход?"],
    correct: 0,
    explanation: "«Hola, ¿cómo te llamas?» — Привет, как тебя зовут?"
  },
  {
    id: "a0_529",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Еда",
    prompt: "Что человек просит на столе?",
    audioText: "Pásame el pan y el agua, por favor.",
    options: ["Передай мне хлеб и воду, пожалуйста.", "Принеси кофе и молоко, пожалуйста.", "Дай яблоко и сыр, пожалуйста.", "Заплати за обед, пожалуйста."],
    correct: 0,
    explanation: "«Pásame el pan y el agua, por favor» — Передай мне хлеб и воду, пожалуйста."
  },
  {
    id: "a0_530",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Семья",
    prompt: "О ком говорит диктор?",
    audioText: "Mi hermano es alto y simpático.",
    options: ["Мой брат высокий и милый.", "Моя сестра маленькая и добрая.", "Мой дедушка старый и мудрый.", "Мой друг живёт в Мадриде."],
    correct: 0,
    explanation: "«Mi hermano es alto y simpático» — Мой брат высокий и милый."
  },
  {
    id: "a0_531",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Цвета",
    prompt: "Какого цвета цветок?",
    audioText: "La flor es amarilla y muy bonita.",
    options: ["Жёлтый", "Красный", "Синий", "Белый"],
    correct: 0,
    explanation: "«La flor es amarilla» — Цветок жёлтый."
  },
  {
    id: "a0_532",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Дом",
    prompt: "Где стоит стул?",
    audioText: "La silla está en la cocina.",
    options: ["Стул находится на кухне.", "Стул стоит в саду.", "Стол стоит в спальне.", "Окно открыто в комнате."],
    correct: 0,
    explanation: "«La silla está en la cocina» — Стул находится на кухне."
  },
  {
    id: "a0_533",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • База",
    prompt: "Собери на испанском: «Я читаю интересную книгу»",
    words: ["libro", "Yo", "un", "leo", "interesante", "una", "veo"],
    answer: ["Yo", "leo", "un", "libro", "interesante"],
    explanation: "«Yo leo un libro interesante» — Я читаю интересную книгу."
  },
/* ========================================================================
     TIER 0: A0 — ЕЩЁ 10 ВОПРОСОВ (a0_313 .. a0_322)
     ======================================================================== */
  {
    id: "a0_534",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Как по-испански называется «Мёд»?",
    options: ["La miel", "La mermelada", "La mantequilla", "La nata"],
    correct: 0,
    explanation: "«La miel» — мёд (женского рода)."
  },
  {
    id: "a0_535",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Что означает слово «La mantequilla»?",
    options: ["Сливочное масло", "Сыр", "Йогурт", "Мука"],
    correct: 0,
    explanation: "«La mantequilla» — сливочное масло."
  },
  {
    id: "a0_536",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Как по-испански сказать «Черепаха»?",
    options: ["La tortuga", "La serpiente", "La ballena", "El delfín"],
    correct: 0,
    explanation: "«La tortuga» — черепаха."
  },
  {
    id: "a0_537",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Что означает слово «El lobo»?",
    options: ["Волк", "Лиса", "Медведь", "Олень"],
    correct: 0,
    explanation: "«El lobo» — волк."
  },
  {
    id: "a0_538",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Предметы",
    prompt: "Как по-испански будет «Карандаш»?",
    options: ["El lápiz", "El papel", "La regla", "La goma"],
    correct: 0,
    explanation: "«El lápiz» — карандаш (мн. ч. — «los lápices»)."
  },
  {
    id: "a0_539",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Дом",
    prompt: "Что означает слово «El suelo»?",
    options: ["Пол / земля", "Потолок", "Балкон", "Лестница"],
    correct: 0,
    explanation: "«El suelo» — пол в помещении или земля под ногами."
  },
  {
    id: "a0_540",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Прилагательные",
    prompt: "Как по-испански сказать «Пустой»?",
    options: ["Vacío", "Lleno", "Sucio", "Seco"],
    correct: 0,
    explanation: "«Vacío» — пустой, «lleno» — полный."
  },
  {
    id: "a0_541",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Глаголы",
    prompt: "Что означает глагол «Ayudar»?",
    options: ["Помогать", "Ждать", "Отвечать", "Начинать"],
    correct: 0,
    explanation: "«Ayudar» — помогать."
  },
  {
    id: "a0_542",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Множественное число",
    prompt: "Как будет «цветы» во множественном числе от «la flor»?",
    subprompt: "En el jardín hay muchas _____.",
    options: ["flores", "flors", "floras", "flor"],
    correct: 0,
    explanation: "Слово «flor» заканчивается на согласную, поэтому во множественном числе добавляется «-es»: «flores»."
  },
  {
    id: "a0_543",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Прощание",
    prompt: "Послушай фразу и выбери правильный перевод:",
    audioText: "Hasta luego, que tengas buen día.",
    options: ["До скорого, хорошего дня.", "Извините, я не понял.", "Доброе утро, как дела?", "Большое спасибо за кофе."],
    correct: 0,
    explanation: "«Hasta luego, que tengas buen día» — До скорого, хорошего дня."
  },

  /* ========================================================================
     TIER 1: A1 — ЕЩЁ 10 ВОПРОСОВ (a1_219 .. a1_228)
     ======================================================================== */
  {
    id: "a1_285",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Месяцы",
    prompt: "Какой месяц по-испански называется «Mayo»?",
    options: ["Май", "Март", "Июль", "Сентябрь"],
    correct: 0,
    explanation: "«Mayo» — май."
  },
  {
    id: "a1_286",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Числительные",
    prompt: "Какое число означает слово «Setenta»?",
    options: ["70", "60", "17", "700"],
    correct: 0,
    explanation: "«Setenta» — семьдесят (70)."
  },
  {
    id: "a1_287",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Порядковые",
    prompt: "Что означает слово «Tercero»?",
    options: ["Третий", "Второй", "Четвёртый", "Пятый"],
    correct: 0,
    explanation: "«Tercero / tercera» — третий / третья."
  },
  {
    id: "a1_288",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Город",
    prompt: "Что такое «La librería»?",
    options: ["Книжный магазин", "Библиотека", "Типография", "Канцелярия"],
    correct: 0,
    explanation: "«La librería» — книжный магазин (ложный друг русского слова «библиотека» — «la biblioteca»)."
  },
  {
    id: "a1_289",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Выражения с Tener",
    prompt: "Что означает фраза «Tengo suerte»?",
    options: ["Мне везёт (я удачлив)", "Мне страшно", "Я спешу", "Я хочу спать"],
    correct: 0,
    explanation: "«Tener suerte» — иметь удачу / везти."
  },
  {
    id: "a1_290",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Глагол Dormir",
    prompt: "Выбери правильную форму глагола «dormir» для «nosotros»:",
    subprompt: "Los fines de semana nosotros _____ hasta tarde.",
    options: ["dormimos", "duermimos", "duermen", "duermo"],
    correct: 0,
    explanation: "В настоящем времени чередование корневой гласной в «dormir» не затрагивает форму «nosotros»: «dormimos»."
  },
  {
    id: "a1_291",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Глагол Pedir",
    prompt: "Выбери правильную форму глагола «pedir» для «ellos»:",
    subprompt: "¿Qué _____ ellos para comer?",
    options: ["piden", "peden", "pide", "pedimos"],
    correct: 0,
    explanation: "Для «ellos» корневая «e» в «pedir» меняется на «i»: «piden»."
  },
  {
    id: "a1_292",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Предлоги",
    prompt: "Вставь правильный предлог («Мы едем в Барселону на поезде»):",
    subprompt: "Vamos a Barcelona _____ tren.",
    options: ["en", "a", "por", "de"],
    correct: 0,
    explanation: "С видами транспорта («tren», «avión», «coche», «barco») используется предлог «en»."
  },
  {
    id: "a1_293",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Согласование",
    prompt: "Выбери правильную форму прилагательного («Трудные упражнения»):",
    subprompt: "Estos ejercicios son muy _____.",
    options: ["difíciles", "difícil", "difícilas", "difícils"],
    correct: 0,
    explanation: "Прилагательные на согласную («difícil») образуют множественное число с окончанием «-es»: «difíciles»."
  },
  {
    id: "a1_294",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Город",
    prompt: "Послушай фразу и выбери правильный ответ:",
    audioText: "¿Hay una panadería cerca de aquí?",
    options: ["Спрашивает, есть ли поблизости булочная.", "Просит принести свежий хлеб и масло.", "Говорит, что пекарня уже закрыта.", "Ищет автобусную остановку у рынка."],
    correct: 0,
    explanation: "«¿Hay una panadería cerca de aquí?» — Есть ли поблизости отсюда булочная?"
  },
{
    id: "a0_544",
    tier: 0,
    type: "choice",
    typeLabel: "База A0 • Живые фразы",
    prompt: "Как спросить: «Что это?»",
    subprompt: "Базовый вопрос, когда видишь незнакомый предмет",
    audioText: "¿Qué es esto?",
    options: ["¿Qué es esto?", "¿Quién es esto?", "¿Dónde es esto?", "¿Cuándo es esto?"],
    correct: 0,
    explanation: "«Что» по-испански — qué, а «это» (предмет рядом) — esto."
  },
  {
    id: "a0_545",
    tier: 0,
    type: "choice",
    typeLabel: "База A0 • Живые фразы",
    prompt: "Как сказать: «Я не знаю»",
    subprompt: "Честный и частый ответ в диалоге",
    audioText: "No sé",
    options: ["No sé", "No soy", "No estoy", "No tengo"],
    correct: 0,
    explanation: "Форма от глагола saber («знать») в 1-м лице — sé."
  },
  {
    id: "a0_546",
    tier: 0,
    type: "choice",
    typeLabel: "База A0 • Живые фразы",
    prompt: "Как сказать: «Я немного говорю по-испански»",
    subprompt: "Полезная фраза для начала общения",
    audioText: "Hablo un poco de español",
    options: ["Hablo un poco de español", "Hablo mucho español", "Entiendo todo español", "Hablo sin español"],
    correct: 0,
    explanation: "Un poco — «немного»."
  },
  {
    id: "a0_547",
    tier: 0,
    type: "choice",
    typeLabel: "База A0 • Живые фразы",
    prompt: "Как вежливо попросить: «Повторите, пожалуйста»",
    subprompt: "Когда собеседник говорит слишком быстро",
    audioText: "Repita, por favor",
    options: ["Repita, por favor", "Baja, por favor", "Cierra, por favor", "Abre, por favor"],
    correct: 0,
    explanation: "Repetir («повторять») в вежливой форме — repita."
  },
  {
    id: "a0_548",
    tier: 0,
    type: "choice",
    typeLabel: "База A0 • Живые фразы",
    prompt: "Как сказать: «Я не понимаю»",
    subprompt: "Когда смысл фразы ускользает",
    audioText: "No entiendo",
    options: ["No entiendo", "No escucho", "No miro", "No leo"],
    correct: 0,
    explanation: "Entender («понимать») -> yo entiendo."
  },
  {
    id: "a0_549",
    tier: 0,
    type: "choice",
    typeLabel: "База A0 • Живые фразы",
    prompt: "Как сказать: «Очень хорошо» / «Отлично»",
    subprompt: "Живой ответ на «¿Qué tal?»",
    audioText: "Muy bien",
    options: ["Muy bien", "Muy mal", "Muy tarde", "Muy lejos"],
    correct: 0,
    explanation: "Muy («очень») + bien («хорошо»)."
  },
  {
    id: "a0_550",
    tier: 0,
    type: "choice",
    typeLabel: "База A0 • Живые фразы",
    prompt: "Как спросить: «А ты?» (в ответ на «Как дела?»)",
    subprompt: "Короткий встречный вопрос",
    audioText: "¿Y tú?",
    options: ["¿Y tú?", "¿Y yo?", "¿Y él?", "¿Y aquí?"],
    correct: 0,
    explanation: "Tú — «ты», y — «и / а»."
  },
  {
    id: "a0_551",
    tier: 0,
    type: "choice",
    typeLabel: "База A0 • Живые фразы",
    prompt: "Как сказать: «Я тоже»",
    subprompt: "Когда соглашаешься с кем-то",
    audioText: "Yo también",
    options: ["Yo también", "Yo tampoco", "Yo ahora", "Yo aquí"],
    correct: 0,
    explanation: "También — «тоже / также»."
  },
  {
    id: "a0_552",
    tier: 0,
    type: "choice",
    typeLabel: "База A0 • Живые фразы",
    prompt: "Как сказать: «Я тоже нет» / «Я тоже не...»",
    subprompt: "Согласие при отрицании",
    audioText: "Yo tampoco",
    options: ["Yo tampoco", "Yo también", "Yo solo", "Yo pronto"],
    correct: 0,
    explanation: "Tampoco — «тоже нет / тоже не»."
  },
  {
    id: "a0_553",
    tier: 0,
    type: "choice",
    typeLabel: "База A0 • Живые фразы",
    prompt: "Как сказать: «Без проблем»",
    subprompt: "Спокойный ответ на просьбу или извинение",
    audioText: "Sin problema",
    options: ["Sin problema", "Con prisa", "Por aquí", "Hasta luego"],
    correct: 0,
    explanation: "Sin — «без»."
  },
  {
    id: "a0_554",
    tier: 0,
    type: "choice",
    typeLabel: "База A0 • Живые фразы",
    prompt: "Как сказать: «Сейчас»",
    subprompt: "Когда нужно обозначить время действия прямо сейчас",
    audioText: "Ahora",
    options: ["Ahora", "Ayer", "Mañana", "Nunca"],
    correct: 0,
    explanation: "Ahora («сейчас») — одно из самых частых слов в речи."
  },
  {
    id: "a0_555",
    tier: 0,
    type: "choice",
    typeLabel: "База A0 • Живые фразы",
    prompt: "Как спросить: «Кто это?»",
    subprompt: "Когда спрашиваешь о человеке",
    audioText: "¿Quién es?",
    options: ["¿Quién es?", "¿Qué es?", "¿Dónde es?", "¿Cuánto es?"],
    correct: 0,
    explanation: "Quién — «кто»."
  },
  {
    id: "a0_556",
    tier: 0,
    type: "choice",
    typeLabel: "База A0 • Живые фразы",
    prompt: "Как сказать: «Подожди минуту»",
    subprompt: "Живая фраза, когда нужно задержаться на секунду",
    audioText: "Espera un momento",
    options: ["Espera un momento", "Mira un momento", "Lee un momento", "Come un momento"],
    correct: 0,
    explanation: "Esperar («ждать») -> espera."
  },
  {
  id: "a0_557",
  tier: 0,
  type: "translate",
  typeLabel: "Перевод A0 • Части лица",
  prompt: "Как переводится на русский слово «la nariz»?",
  options: ["нос", "глаз", "ухо", "рот"],
  correct: 0,
  explanation: "«La nariz» — нос (женский род, артикль la)."
},
{
  id: "a0_558",
  tier: 0,
  type: "translate",
  typeLabel: "Перевод A0 • Канцелярия",
  prompt: "Как сказать по-испански «линейка»?",
  options: ["la regla", "el borrador", "la grapadora", "el cuaderno"],
  correct: 0,
  explanation: "«La regla» означает «линейка» (а также «правило»)."
},
{
  id: "a0_559",
  tier: 0,
  type: "translate",
  typeLabel: "Перевод A0 • Сладости и выпечка",
  prompt: "Что означает слово «la galleta»?",
  options: ["печенье", "конфета", "мороженое", "булочка"],
  correct: 0,
  explanation: "«La galleta» переводится как «печенье»."
},
{
  id: "a0_560",
  tier: 0,
  type: "translate",
  typeLabel: "Перевод A0 • Космос",
  prompt: "Как переводится «la estrella»?",
  options: ["звезда", "планета", "луна", "ракета"],
  correct: 0,
  explanation: "«La estrella» — звезда (обрати внимание на двойную l)."
},
{
  id: "a0_561",
  tier: 0,
  type: "translate",
  typeLabel: "Перевод A0 • Пляжные вещи",
  prompt: "Как по-испански «солнцезащитные очки»?",
  options: ["las gafas de sol", "la toalla de playa", "el sombrero", "la sombrilla"],
  correct: 0,
  explanation: "«Las gafas de sol» — буквально «очки от солнца»."
},
{
  id: "a0_562",
  tier: 0,
  type: "grammar",
  typeLabel: "Грамматика A0 • Части лица",
  prompt: "Выбери правильный артикль:",
  subprompt: "_____ ojos son marrones.",
  options: ["Los", "Las", "El", "La"],
  correct: 0,
  explanation: "«El ojo» — слово мужского рода, во множественном числе используется артикль «los»."
},
{
  id: "a0_563",
  tier: 0,
  type: "grammar",
  typeLabel: "Грамматика A0 • Канцелярия",
  prompt: "Выбери правильный артикль:",
  subprompt: "Tengo _____ lápiz amarillo.",
  options: ["un", "una", "unos", "unas"],
  correct: 0,
  explanation: "«Lápiz» — существительное мужского рода единственного числа, поэтому «un»."
},
{
  id: "a0_564",
  tier: 0,
  type: "grammar",
  typeLabel: "Грамматика A0 • Сладости и выпечка",
  prompt: "Выбери правильную форму множественного числа:",
  subprompt: "Dos _____ de chocolate.",
  options: ["pasteles", "pastels", "pastela", "pastelas"],
  correct: 0,
  explanation: "Слова на согласную (как «pastel») образуют множественное число с помощью окончания -es."
},
{
  id: "a0_565",
  tier: 0,
  type: "grammar",
  typeLabel: "Грамматика A0 • Космос",
  prompt: "Выбери правильный артикль:",
  subprompt: "_____ luna brilla en el cielo.",
  options: ["La", "El", "Los", "Las"],
  correct: 0,
  explanation: "«Luna» (луна) — существительное женского рода, используется артикль «la»."
},
{
  id: "a0_566",
  tier: 0,
  type: "grammar",
  typeLabel: "Грамматика A0 • Инструменты и ремонт",
  prompt: "Выбери правильный неопределённый артикль:",
  subprompt: "Necesito _____ martillo.",
  options: ["un", "una", "unas", "el"],
  correct: 0,
  explanation: "«Martillo» (молоток) — мужской род единственного числа, поэтому «un»."
},
{
  id: "a0_567",
  tier: 0,
  type: "grammar",
  typeLabel: "Грамматика A0 • Эмоции",
  prompt: "Выбери правильную форму:",
  subprompt: "María está _____ hoy.",
  options: ["contenta", "contento", "contentos", "contentas"],
  correct: 0,
  explanation: "María — женский род единственного числа, поэтому прилагательное «contenta» заканчивается на -a."
},
{
  id: "a0_audio_99",
  tier: 0,
  type: "audio",
  typeLabel: "Аудирование A0 • Насекомые",
  prompt: "Послушай слово и выбери перевод:",
  audioText: "La mariposa",
  options: ["бабочка", "муравей", "пчела", "паук"],
  correct: 0,
  explanation: "«La mariposa» переводится как «бабочка»."
},
{
  id: "a0_audio_100",
  tier: 0,
  type: "audio",
  typeLabel: "Аудирование A0 • Бытовая техника",
  prompt: "Послушай слово и выбери перевод:",
  audioText: "La nevera",
  options: ["холодильник", "микроволновка", "стиральная машина", "пылесос"],
  correct: 0,
  explanation: "«La nevera» — холодильник (также в ряде стран используют «el refrigerador»)."
},
{
  id: "a0_audio_101",
  tier: 0,
  type: "audio",
  typeLabel: "Аудирование A0 • Эмоции",
  prompt: "Послушай фразу и выбери перевод:",
  audioText: "Estoy cansado",
  options: ["Я устал", "Я голоден", "Я рад", "Я боюсь"],
  correct: 0,
  explanation: "«Estoy cansado» — «Я устал» (форма для говорящего мужского рода)."
},
{
  id: "a0_audio_102",
  tier: 0,
  type: "audio",
  typeLabel: "Аудирование A0 • Пляжные вещи",
  prompt: "Послушай словосочетание и выбери перевод:",
  audioText: "La toalla grande",
  options: ["большое полотенце", "маленький мяч", "холодная вода", "белый песок"],
  correct: 0,
  explanation: "«La toalla» — полотенце, «grande» — большой/большое."
},
{
  id: "a0_audio_103",
  tier: 0,
  type: "audio",
  typeLabel: "Аудирование A0 • Насекомые",
  prompt: "Послушай слово и выбери перевод:",
  audioText: "La abeja",
  options: ["пчела", "жук", "комар", "стрекоза"],
  correct: 0,
  explanation: "«La abeja» означает «пчела»."
},
{
  id: "a0_audio_104",
  tier: 0,
  type: "audio",
  typeLabel: "Аудирование A0 • Бытовая техника",
  prompt: "Послушай слово и выбери перевод:",
  audioText: "La lámpara",
  options: ["лампа", "розетка", "утюг", "чайник"],
  correct: 0,
  explanation: "«La lámpara» — лампа или светильник."
},
{
  id: "a0_build_28",
  tier: 0,
  type: "builder",
  typeLabel: "Конструктор A0 • Космос",
  prompt: "Собери на испанском: «Солнце большое»",
  words: ["grande", "El", "sol", "es", "La", "pequeño"],
  answer: ["El", "sol", "es", "grande"],
  explanation: "«El sol es grande» — «Солнце большое» (глагол ser для постоянного признака)."
},
{
  id: "a0_build_29",
  tier: 0,
  type: "builder",
  typeLabel: "Конструктор A0 • Канцелярия",
  prompt: "Собери на испанском: «У меня есть тетрадь»",
  words: ["tengo", "Yo", "un", "cuaderno", "una", "tienes"],
  answer: ["Yo", "tengo", "un", "cuaderno"],
  explanation: "«Yo tengo un cuaderno» — «У меня есть тетрадь» («cuaderno» — мужской род)."
},
{
  id: "a0_568",
  tier: 0,
  type: "visual",
  typeLabel: "Картинка A0 • Космос",
  svg: "<svg width=\"130\" height=\"90\" viewBox=\"0 0 130 90\"><circle cx=\"65\" cy=\"45\" r=\"22\" fill=\"#FDB813\"/><line x1=\"65\" y1=\"8\" x2=\"65\" y2=\"18\" stroke=\"#FDB813\" stroke-width=\"3\"/><line x1=\"65\" y1=\"72\" x2=\"65\" y2=\"82\" stroke=\"#FDB813\" stroke-width=\"3\"/><line x1=\"28\" y1=\"45\" x2=\"38\" y2=\"45\" stroke=\"#FDB813\" stroke-width=\"3\"/><line x1=\"92\" y1=\"45\" x2=\"102\" y2=\"45\" stroke=\"#FDB813\" stroke-width=\"3\"/></svg>",
  prompt: "Как называется этот объект по-испански?",
  options: ["el sol", "la luna", "la nube", "el rayo"],
  correct: 0,
  explanation: "На картинке изображено солнце — «el sol»."
},
{
  id: "a0_569",
  tier: 0,
  type: "visual",
  typeLabel: "Картинка A0 • Инструменты и ремонт",
  svg: "<svg width=\"130\" height=\"90\" viewBox=\"0 0 130 90\"><rect x=\"58\" y=\"38\" width=\"12\" height=\"38\" rx=\"3\" fill=\"#8D5524\"/><rect x=\"36\" y=\"20\" width=\"54\" height=\"18\" rx=\"3\" fill=\"#607D8B\"/></svg>",
  prompt: "Какой инструмент изображён на картинке?",
  options: ["el martillo", "el destornillador", "la sierra", "la llave"],
  correct: 0,
  explanation: "На рисунке молоток — «el martillo»."
},
{
  id: "a0_570",
  tier: 0,
  type: "visual",
  typeLabel: "Картинка A0 • Сладости и выпечка",
  svg: "<svg width=\"130\" height=\"90\" viewBox=\"0 0 130 90\"><circle cx=\"65\" cy=\"48\" r=\"24\" fill=\"#D28A4C\"/><circle cx=\"56\" cy=\"42\" r=\"3\" fill=\"#4E2A14\"/><circle cx=\"74\" cy=\"44\" r=\"3\" fill=\"#4E2A14\"/><circle cx=\"65\" cy=\"55\" r=\"3\" fill=\"#4E2A14\"/></svg>",
  prompt: "Что изображено на картинке?",
  options: ["la galleta", "la tarta", "el helado", "la miel"],
  correct: 0,
  explanation: "Это печенье с шоколадными кусочками — «la galleta»."
},
{
  id: "a0_571",
  tier: 0,
  type: "visual",
  typeLabel: "Картинка A0 • Части лица",
  svg: "<svg width=\"130\" height=\"90\" viewBox=\"0 0 130 90\"><ellipse cx=\"65\" cy=\"45\" rx=\"32\" ry=\"16\" fill=\"none\" stroke=\"#37474F\" stroke-width=\"3\"/><circle cx=\"65\" cy=\"45\" r=\"10\" fill=\"#4FC3F7\"/><circle cx=\"65\" cy=\"45\" r=\"4\" fill=\"#102027\"/></svg>",
  prompt: "Какая часть лица изображена?",
  options: ["el ojo", "la oreja", "la boca", "la ceja"],
  correct: 0,
  explanation: "На рисунке глаз — «el ojo»."
},
{
  id: "a0_572",
  tier: 0,
  type: "visual",
  typeLabel: "Картинка A0 • Пляжные вещи",
  svg: "<svg width=\"130\" height=\"90\" viewBox=\"0 0 130 90\"><path d=\"M25 45 Q65 12 105 45 Z\" fill=\"#FF5252\"/><line x1=\"65\" y1=\"45\" x2=\"65\" y2=\"78\" stroke=\"#795548\" stroke-width=\"4\"/></svg>",
  prompt: "Какой пляжный предмет нарисован?",
  options: ["la sombrilla", "la toalla", "el flotador", "la chancla"],
  correct: 0,
  explanation: "На картинке пляжный зонт — «la sombrilla»."
},
{
  id: "a0_573",
  tier: 0,
  type: "visual",
  typeLabel: "Картинка A0 • Бытовая техника",
  svg: "<svg width=\"130\" height=\"90\" viewBox=\"0 0 130 90\"><rect x=\"42\" y=\"14\" width=\"46\" height=\"62\" rx=\"4\" fill=\"#ECEFF1\" stroke=\"#546E7A\" stroke-width=\"3\"/><line x1=\"42\" y1=\"36\" x2=\"88\" y2=\"36\" stroke=\"#546E7A\" stroke-width=\"3\"/><line x1=\"80\" y1=\"22\" x2=\"80\" y2=\"30\" stroke=\"#546E7A\" stroke-width=\"3\"/><line x1=\"80\" y1=\"43\" x2=\"80\" y2=\"55\" stroke=\"#546E7A\" stroke-width=\"3\"/></svg>",
  prompt: "Какой прибор изображён на картинке?",
  options: ["la nevera", "el horno", "la lavadora", "el microondas"],
  correct: 0,
  explanation: "На рисунке двухкамерный холодильник — «la nevera»."
},
{
  id: "a0_574",
  tier: 0,
  type: "translate",
  typeLabel: "Перевод A0 • Погода и природа",
  prompt: "Как переводится на русский слово «la lluvia»?",
  options: ["дождь", "снег", "ветер", "туман"],
  correct: 0,
  explanation: "«La lluvia» — дождь (женский род, артикль la)."
},
{
  id: "a0_575",
  tier: 0,
  type: "translate",
  typeLabel: "Перевод A0 • Одежда",
  prompt: "Как сказать по-испански «куртка»?",
  options: ["la chaqueta", "el calcetín", "el cinturón", "la bufanda"],
  correct: 0,
  explanation: "«La chaqueta» означает «куртка» или «пиджак»."
},
{
  id: "a0_576",
  tier: 0,
  type: "translate",
  typeLabel: "Перевод A0 • Фрукты и ягоды",
  prompt: "Что означает слово «la fresa»?",
  options: ["клубника", "вишня", "персик", "груша"],
  correct: 0,
  explanation: "«La fresa» переводится как «клубника»."
},
{
  id: "a0_577",
  tier: 0,
  type: "translate",
  typeLabel: "Перевод A0 • Мебель",
  prompt: "Как переводится «la estantería»?",
  options: ["книжная полка", "кресло", "шкаф", "диван"],
  correct: 0,
  explanation: "«La estantería» — полка или стеллаж."
},
{
  id: "a0_578",
  tier: 0,
  type: "grammar",
  typeLabel: "Грамматика A0 • Погода и природа",
  prompt: "Выбери правильный артикль:",
  subprompt: "_____ viento es frío.",
  options: ["El", "La", "Los", "Las"],
  correct: 0,
  explanation: "«Viento» (ветер) — существительное мужского рода единственного числа, поэтому «el»."
},
{
  id: "a0_579",
  tier: 0,
  type: "grammar",
  typeLabel: "Грамматика A0 • Одежда",
  prompt: "Выбери правильную форму множественного числа:",
  subprompt: "Tengo dos _____ negros.",
  options: ["calcetines", "calcetins", "calcetina", "calcetinas"],
  correct: 0,
  explanation: "«Calcetín» заканчивается на согласную n, поэтому во множественном числе добавляется -es: «calcetines»."
},
{
  id: "a0_580",
  tier: 0,
  type: "grammar",
  typeLabel: "Грамматика A0 • Фрукты и ягоды",
  prompt: "Выбери правильный артикль:",
  subprompt: "Quiero _____ pera madura.",
  options: ["una", "un", "unas", "unos"],
  correct: 0,
  explanation: "«Pera» (груша) — женский род единственного числа, используется неопределённый артикль «una»."
  },
  {
  id:"a0_644",
  tier: 0,
  type: "translate",
  typeLabel: "Перевод A0 • Спорт и хобби",
  prompt: "Как переводится на русский слово «la pelota»?",
  options: ["мяч", "велосипед", "ракетка", "коньки"],
  correct: 0,
  explanation: "«La pelota» — мяч (слово женского рода, артикль la)."
},
{
  id: "a0_581",
  tier: 0,
  type: "translate",
  typeLabel: "Перевод A0 • Профессии",
  prompt: "Как сказать по-испански «пожарный»?",
  options: ["el bombero", "el cocinero", "el cartero", "el pintor"],
  correct: 0,
  explanation: "«El bombero» означает «пожарный»."
},
{
  id: "a0_582",
  tier: 0,
  type: "translate",
  typeLabel: "Перевод A0 • Музыкальные инструменты",
  prompt: "Что означает слово «el tambor»?",
  options: ["барабан", "гитара", "флейта", "скрипка"],
  correct: 0,
  explanation: "«El tambor» переводится как «барабан»."
},
{
  id: "a0_583",
  tier: 0,
  type: "grammar",
  typeLabel: "Грамматика A0 • Спорт и хобби",
  prompt: "Выбери правильный артикль:",
  subprompt: "Tengo _____ bicicleta nueva.",
  options: ["una", "un", "unos", "el"],
  correct: 0,
  explanation: "«Bicicleta» — существительное женского рода единственного числа, поэтому используется «una»."
},
{
  id: "a0_584",
  tier: 0,
  type: "grammar",
  typeLabel: "Грамматика A0 • Профессии",
  prompt: "Выбери правильную форму:",
  subprompt: "Ana es _____.",
  options: ["médica", "médico", "médicos", "médicas"],
  correct: 0,
  explanation: "Ana — женский род единственного числа, поэтому используется форма «médica» (врач)."
},
{
  id: "a0_585",
  tier: 0,
  type: "grammar",
  typeLabel: "Грамматика A0 • Музыкальные инструменты",
  prompt: "Выбери правильную форму множественного числа:",
  subprompt: "En la tienda hay dos _____.",
  options: ["guitarras", "guitarra", "guitarres", "guitarros"],
  correct: 0,
  explanation: "Слова на гласную (как «guitarra») образуют множественное число добавлением окончания -s."
},
{
  id: "a0_audio_105",
  tier: 0,
  type: "audio",
  typeLabel: "Аудирование A0 • Спорт и хобби",
  prompt: "Послушай слово и выбери перевод:",
  audioText: "La piscina",
  options: ["бассейн", "стадион", "каток", "спортзал"],
  correct: 0,
  explanation: "«La piscina» переводится как «бассейн»."
},
{
  id: "a0_audio_106",
  tier: 0,
  type: "audio",
  typeLabel: "Аудирование A0 • Профессии",
  prompt: "Послушай словосочетание и выбери перевод:",
  audioText: "El panadero",
  options: ["пекарь", "водитель", "учитель", "продавец"],
  correct: 0,
  explanation: "«El panadero» — пекарь (от слова «el pan» — хлеб)."
},
{
  id: "a0_audio_107",
  tier: 0,
  type: "audio",
  typeLabel: "Аудирование A0 • Музыкальные инструменты",
  prompt: "Послушай фразу и выбери перевод:",
  audioText: "Toco el piano",
  options: ["Я играю на пианино", "Я слушаю радио", "Я пою песню", "Я покупаю гитару"],
  correct: 0,
  explanation: "Глагол «tocar» с музыкальными инструментами означает «играть на чём-либо»."
},
{
  id: "a0_audio_108",
  tier: 0,
  type: "audio",
  typeLabel: "Аудирование A0 • Транспорт",
  prompt: "Послушай словосочетание и выбери перевод:",
  audioText: "El barco blanco",
  options: ["белый корабль", "чёрный поезд", "красный автобус", "синий самолёт"],
  correct: 0,
  explanation: "«El barco» — корабль/лодка, «blanco» — белый."
},
{
  id: "a0_build_30",
  tier: 0,
  type: "builder",
  typeLabel: "Конструктор A0 • Спорт и хобби",
  prompt: "Собери на испанском: «Мяч красный»",
  words: ["roja", "La", "pelota", "es", "El", "rojo"],
  answer: ["La", "pelota", "es", "roja"],
  explanation: "«La pelota es roja» — прилагательное «roja» согласуется в женском роде со словом «pelota»."
},
{
  id: "a0_586",
  tier: 0,
  type: "visual",
  typeLabel: "Картинка A0 • Спорт и хобби",
  svg: "<svg width=\"130\" height=\"90\" viewBox=\"0 0 130 90\"><circle cx=\"65\" cy=\"45\" r=\"26\" fill=\"#FF7043\" stroke=\"#3E2723\" stroke-width=\"2.5\"/><line x1=\"39\" y1=\"45\" x2=\"91\" y2=\"45\" stroke=\"#3E2723\" stroke-width=\"2.5\"/><line x1=\"65\" y1=\"19\" x2=\"65\" y2=\"71\" stroke=\"#3E2723\" stroke-width=\"2.5\"/><path d=\"M47 26 Q65 45 47 64\" fill=\"none\" stroke=\"#3E2723\" stroke-width=\"2.5\"/><path d=\"M83 26 Q65 45 83 64\" fill=\"none\" stroke=\"#3E2723\" stroke-width=\"2.5\"/></svg>",
  prompt: "Какой спортивный предмет изображён?",
  options: ["la pelota", "la raqueta", "el casco", "la red"],
  correct: 0,
  explanation: "На картинке баскетбольный мяч — «la pelota»."
},
{
  id: "a0_587",
  tier: 0,
  type: "visual",
  typeLabel: "Картинка A0 • Транспорт",
  svg: "<svg width=\"130\" height=\"90\" viewBox=\"0 0 130 90\"><polygon points=\"25,52 105,52 92,72 38,72\" fill=\"#1E88E5\"/><polygon points=\"65,16 65,48 92,48\" fill=\"#ECEFF1\" stroke=\"#90A4AE\" stroke-width=\"2\"/><line x1=\"65\" y1=\"16\" x2=\"65\" y2=\"52\" stroke=\"#5D4037\" stroke-width=\"3\"/></svg>",
  prompt: "Какой вид транспорта нарисован?",
  options: ["el barco", "el avión", "el tren", "el coche"],
  correct: 0,
  explanation: "На рисунке парусная лодка/корабль — «el barco»."
},
{
  id: "a0_588",
  tier: 0,
  type: "visual",
  typeLabel: "Картинка A0 • Музыкальные инструменты",
  svg: "<svg width=\"130\" height=\"90\" viewBox=\"0 0 130 90\"><ellipse cx=\"65\" cy=\"32\" rx=\"26\" ry=\"9\" fill=\"#FDD835\" stroke=\"#5D4037\" stroke-width=\"2\"/><rect x=\"39\" y=\"32\" width=\"52\" height=\"34\" fill=\"#E53935\"/><ellipse cx=\"65\" cy=\"66\" rx=\"26\" ry=\"9\" fill=\"#B71C1C\"/><line x1=\"48\" y1=\"36\" x2=\"58\" y2=\"64\" stroke=\"#FFF\" stroke-width=\"2\"/><line x1=\"65\" y1=\"38\" x2=\"58\" y2=\"64\" stroke=\"#FFF\" stroke-width=\"2\"/><line x1=\"65\" y1=\"38\" x2=\"76\" y2=\"64\" stroke=\"#FFF\" stroke-width=\"2\"/><line x1=\"82\" y1=\"36\" x2=\"76\" y2=\"64\" stroke=\"#FFF\" stroke-width=\"2\"/></svg>",
  prompt: "Какой музыкальный инструмент изображён?",
  options: ["el tambor", "el violín", "la flauta", "el piano"],
  correct: 0,
  explanation: "На картинке барабан — «el tambor»."
},
{
  id: "a0_589",
  tier: 0,
  type: "visual",
  typeLabel: "Картинка A0 • Дом и сад",
  svg: "<svg width=\"130\" height=\"90\" viewBox=\"0 0 130 90\"><polygon points=\"65,16 100,44 30,44\" fill=\"#D84315\"/><rect x=\"38\" y=\"44\" width=\"54\" height=\"34\" fill=\"#FFF8E1\" stroke=\"#8D6E63\" stroke-width=\"2\"/><rect x=\"58\" y=\"56\" width=\"14\" height=\"22\" fill=\"#6D4C41\"/></svg>",
  prompt: "Что изображено на картинке?",
  options: ["la casa", "el puente", "la torre", "el árbol"],
  correct: 0,
  explanation: "На рисунке дом с крышей и дверью — «la casa»."
},
/* ========================================================================
     НОВЫЕ 50 ВОПРОСОВ: УРОВЕНЬ A0 (tier: 0)
     15 translate + 10 grammar + 7 visual + 12 audio + 6 builder
     ======================================================================== */
  {
    id: "a0_590",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Дом и быт",
    prompt: "Как по-испански называется «Зубная щётка»?",
    options: ["El cepillo de dientes", "La pasta de dientes", "El jabón", "La toalla"],
    correct: 0,
    explanation: "«El cepillo de dientes» — зубная щётка (буквально «щётка для зубов»)."
  },
  {
    id: "a0_591",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Дом и быт",
    prompt: "Что означает слово «La almohada»?",
    options: ["Подушка", "Одеяло", "Простыня", "Матрас"],
    correct: 0,
    explanation: "«La almohada» — подушка."
  },
  {
    id: "a0_592",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Как по-испански будет «Мясо»?",
    options: ["La carne", "El pescado", "El pollo", "El jamón"],
    correct: 0,
    explanation: "«La carne» — мясо."
  },
  {
    id: "a0_593",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Что означает слово «El azúcar»?",
    options: ["Сахар", "Соль", "Перец", "Мёд"],
    correct: 0,
    explanation: "«El azúcar» — сахар."
  },
  {
    id: "a0_594",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Овощи",
    prompt: "Как по-испански называется «Морковь»?",
    options: ["La zanahoria", "La cebolla", "El pepino", "El tomate"],
    correct: 0,
    explanation: "«La zanahoria» — морковь."
  },
  {
    id: "a0_595",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Напитки",
    prompt: "Что означает слово «El té»?",
    options: ["Чай", "Кофе", "Сок", "Вино"],
    correct: 0,
    explanation: "«El té» — чай (пишется со знаком ударения, чтобы отличать от местоимения «te»)."
  },
  {
    id: "a0_596",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Как по-испански сказать «Птица»?",
    options: ["El pájaro", "El pato", "El conejo", "El caballo"],
    correct: 0,
    explanation: "«El pájaro» — птица."
  },
  {
    id: "a0_597",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Что означает слово «El oso»?",
    options: ["Медведь", "Волк", "Тигр", "Лев"],
    correct: 0,
    explanation: "«El oso» — медведь."
  },
  {
    id: "a0_598",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Одежда",
    prompt: "Как по-испански будет «Платье»?",
    options: ["El vestido", "La falda", "La camisa", "La chaqueta"],
    correct: 0,
    explanation: "«El vestido» — платье."
  },
  {
    id: "a0_599",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Одежда",
    prompt: "Что означает слово «El sombrero»?",
    options: ["Шляпа", "Кепка", "Шарф", "Перчатка"],
    correct: 0,
    explanation: "«El sombrero» — шляпа."
  },
  {
    id: "a0_600",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Природа",
    prompt: "Как по-испански называется «Река»?",
    options: ["El río", "El lago", "El mar", "El bosque"],
    correct: 0,
    explanation: "«El río» — река."
  },
  {
    id: "a0_601",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Природа",
    prompt: "Что означает слово «El árbol»?",
    options: ["Дерево", "Цветок", "Трава", "Лист"],
    correct: 0,
    explanation: "«El árbol» — дерево."
  },
  {
    id: "a0_602",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Прилагательные",
    prompt: "Как по-испански сказать «Быстрый»?",
    options: ["Rápido", "Lento", "Fuerte", "Nuevo"],
    correct: 0,
    explanation: "«Rápido» — быстрый, «lento» — медленный."
  },
  {
    id: "a0_603",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Прилагательные",
    prompt: "Что означает слово «Barato»?",
    options: ["Дешёвый", "Дорогой", "Старый", "Тяжёлый"],
    correct: 0,
    explanation: "«Barato» — дешёвый, «caro» — дорогой."
  },
  {
    id: "a0_604",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Глаголы",
    prompt: "Что означает глагол «Escuchar»?",
    options: ["Слушать", "Смотреть", "Читать", "Писать"],
    correct: 0,
    explanation: "«Escuchar» — слушать (например, «escuchar música» — слушать музыку)."
  },
  {
    id: "a0_605",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Ser",
    prompt: "Вставь правильную форму глагола «ser» («Она из Аргентины»):",
    subprompt: "Sofía _____ de Argentina.",
    options: ["es", "está", "soy", "son"],
    correct: 0,
    explanation: "Для 3-го лица ед. числа («él / ella / Sofía») форма глагола «ser» — «es»."
  },
  {
    id: "a0_606",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Estar",
    prompt: "Вставь правильную форму глагола «estar» («Мы в парке»):",
    subprompt: "Nosotros _____ en el parque.",
    options: ["estamos", "somos", "están", "estoy"],
    correct: 0,
    explanation: "Для местоимения «nosotros» и местоположения используется «estamos»."
  },
  {
    id: "a0_607",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Артикли",
    prompt: "Выбери правильный определённый артикль для слова «problema» (исключение):",
    subprompt: "_____ problema es muy fácil.",
    options: ["El", "La", "Las", "Unas"],
    correct: 0,
    explanation: "Слово «el problema» — мужского рода, несмотря на окончание «-a»."
  },
  {
    id: "a0_608",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Артикли",
    prompt: "Выбери правильный неопределённый артикль для множественного числа («несколько яблок»):",
    subprompt: "En la mesa hay _____ manzanas rojas.",
    options: ["unas", "unos", "una", "las"],
    correct: 0,
    explanation: "«Manzanas» — женский род множественного числа, неопределённый артикль — «unas»."
  },
  {
    id: "a0_609",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Род прилагательных",
    prompt: "Выбери правильную форму прилагательного («новая машина»):",
    subprompt: "Tengo un coche _____.",
    options: ["nuevo", "nueva", "nuevos", "nuevas"],
    correct: 0,
    explanation: "«El coche» — мужского рода ед. числа, поэтому прилагательное «nuevo»."
  },
  {
    id: "a0_610",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Множественное число",
    prompt: "Как будет «учителя» во множественном числе от «el profesor»?",
    options: ["Los profesores", "Los profesors", "Las profesores", "Los profesoras"],
    correct: 0,
    explanation: "К существительному на согласную добавляется «-es» и артикль «los»: «los profesores»."
  },
  {
    id: "a0_611",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Притяжательные",
    prompt: "Как сказать «твои ключи» по-испански?",
    subprompt: "Aquí están _____ llaves.",
    options: ["tus", "tu", "mis", "su"],
    correct: 0,
    explanation: "«Llaves» во множественном числе, поэтому притяжательное местоимение «твои» — «tus»."
  },
  {
    id: "a0_612",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Leer",
    prompt: "Вставь правильную форму глагола «leer» («Они читают книги»):",
    subprompt: "Ellos _____ muchos libros.",
    options: ["leen", "leemos", "lee", "leo"],
    correct: 0,
    explanation: "Для 3-го лица множественного числа («ellos») глаголы на «-er» имеют окончание «-en»: «leen»."
  },
  {
    id: "a0_613",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Tener",
    prompt: "Вставь правильную форму глагола «tener» («У Марии есть кошка»):",
    subprompt: "María _____ un gato blanco.",
    options: ["tiene", "tienes", "tengo", "tienen"],
    correct: 0,
    explanation: "Для 3-го лица ед. числа («María / ella») используется форма «tiene»."
  },
  {
    id: "a0_614",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Отрицание",
    prompt: "Выбери правильный порядок слов («Я не пью кофе»):",
    subprompt: "Yo _____ café por la noche.",
    options: ["no bebo", "bebo no", "no bebes", "nada bebo"],
    correct: 0,
    explanation: "Частица «no» всегда ставится непосредственно перед глаголом: «no bebo»."
  },
  {
    id: "a0_615",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Овощи",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <path d="M52 24 C56 14 74 14 78 24" fill="none" stroke="#22c55e" stroke-width="4" stroke-linecap="round"/>
            <line x1="65" y1="14" x2="65" y2="25" stroke="#22c55e" stroke-width="4" stroke-linecap="round"/>
            <polygon points="50,25 80,25 65,78" fill="#f97316"/>
          </svg>`,
    prompt: "Какой овощ изображён на картинке?",
    options: ["La zanahoria", "El tomate", "La patata", "El pepino"],
    correct: 0,
    explanation: "Оранжевая морковь — «la zanahoria»."
  },
  {
    id: "a0_616",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Погода",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <path d="M40 50 a14 14 0 0 1 8 -26 a18 18 0 0 1 34 4 a12 12 0 0 1 6 22 z" fill="#cbd5e1"/>
            <circle cx="48" cy="64" r="3" fill="#f8fafc"/>
            <circle cx="65" cy="70" r="3" fill="#f8fafc"/>
            <circle cx="82" cy="64" r="3" fill="#f8fafc"/>
            <circle cx="56" cy="76" r="2.5" fill="#bae6fd"/>
            <circle cx="74" cy="76" r="2.5" fill="#bae6fd"/>
          </svg>`,
    prompt: "Что падает из облака на картинке?",
    options: ["La nieve", "El sol", "El fuego", "La arena"],
    correct: 0,
    explanation: "Белые снежинки — «la nieve» (снег)."
  },
  {
    id: "a0_617",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Школа",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <rect x="20" y="16" width="90" height="54" rx="4" fill="#14532d" stroke="#92400e" stroke-width="4"/>
            <text x="65" y="48" fill="#f8fafc" font-size="16" font-weight="bold" text-anchor="middle">HOLA</text>
          </svg>`,
    prompt: "Что изображено на картинке?",
    options: ["La pizarra", "La ventana", "La cama", "La puerta"],
    correct: 0,
    explanation: "Зелёная школьная доска — «la pizarra»."
  },
  {
    id: "a0_618",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Посуда",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <ellipse cx="65" cy="30" rx="14" ry="18" fill="#cbd5e1"/>
            <rect x="62" y="48" width="6" height="30" rx="3" fill="#94a3b8"/>
          </svg>`,
    prompt: "Какой столовый прибор нарисован?",
    options: ["La cuchara", "El cuchillo", "El tenedor", "El vaso"],
    correct: 0,
    explanation: "На картинке ложка — «la cuchara»."
  },
  {
    id: "a0_619",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Одежда",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <polygon points="46,20 84,20 96,38 84,45 78,36 78,72 52,72 52,36 46,45 34,38" fill="#38bdf8"/>
          </svg>`,
    prompt: "Какой предмет одежды изображён?",
    options: ["La camiseta", "El zapato", "El sombrero", "La falda"],
    correct: 0,
    explanation: "Футболка с короткими рукавами — «la camiseta»."
  },
  {
    id: "a0_620",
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
    options: ["Son las cuatro", "Son las dos", "Son las ocho", "Son las diez"],
    correct: 0,
    explanation: "Часовая стрелка на 4, минутная на 12 — ровно четыре часа: «Son las cuatro»."
  },
  {
    id: "a0_621",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Животные",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <ellipse cx="65" cy="52" rx="22" ry="20" fill="#22c55e"/>
            <circle cx="54" cy="34" r="7" fill="#4ade80"/>
            <circle cx="76" cy="34" r="7" fill="#4ade80"/>
            <circle cx="54" cy="33" r="3" fill="#0f172a"/>
            <circle cx="76" cy="33" r="3" fill="#0f172a"/>
            <path d="M55 56 Q65 62 75 56" fill="none" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round"/>
          </svg>`,
    prompt: "Кто изображён на картинке?",
    options: ["La rana", "El perro", "El gato", "La vaca"],
    correct: 0,
    explanation: "Зелёная лягушка — «la rana»."
  },
  {
    id: "a0_audio_109",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Приветствие",
    prompt: "Послушай и выбери правильный перевод:",
    audioText: "Buenas tardes, ¿cómo está usted?",
    options: ["Добрый день, как вы поживаете?", "Доброе утро, как тебя зовут?", "Спокойной ночи, до завтра.", "Привет, откуда ты?"],
    correct: 0,
    explanation: "«Buenas tardes, ¿cómo está usted?» — вежливое приветствие днём."
  },
  {
    id: "a0_audio_110",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Цифры",
    prompt: "Сколько лет её брату?",
    audioText: "Mi hermano menor tiene nueve años.",
    options: ["9 лет", "6 лет", "10 лет", "8 лет"],
    correct: 0,
    explanation: "«Nueve años» — девять лет."
  },
  {
    id: "a0_audio_111",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Напитки",
    prompt: "Что просит гость?",
    audioText: "Quiero una taza de té con limón.",
    options: ["Чашку чая с лимоном", "Стакан холодного молока", "Кофе с молоком и сахаром", "Бутылку воды без газа"],
    correct: 0,
    explanation: "«Una taza de té con limón» — чашка чая с лимоном."
  },
  {
    id: "a0_audio_112",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Семья",
    prompt: "Где работает его мама?",
    audioText: "Mi madre trabaja en una tienda.",
    options: ["В магазине", "В школе", "В банке", "В парке"],
    correct: 0,
    explanation: "«En una tienda» — в магазине."
  },
  {
    id: "a0_audio_113",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Животные",
    prompt: "Что делает кот?",
    audioText: "El gato gris bebe leche en la cocina.",
    options: ["Серый кот пьёт молоко на кухне.", "Белая собака спит в спальне.", "Маленькая птица сидит на дереве.", "Чёрный кот играет в саду."],
    correct: 0,
    explanation: "«El gato gris bebe leche en la cocina» — Серый кот пьёт молоко на кухне."
  },
  {
    id: "a0_audio_114",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Цвета",
    prompt: "Какого цвета новое платье?",
    audioText: "Ella lleva un vestido verde muy bonito.",
    options: ["Зелёное", "Синее", "Жёлтое", "Розовое"],
    correct: 0,
    explanation: "«Un vestido verde» — зелёное платье."
  },
  {
    id: "a0_audio_115",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Предметы",
    prompt: "Что лежит в рюкзаке?",
    audioText: "En mi mochila hay dos libros y un lápiz.",
    options: ["Две книги и один карандаш", "Тетрадь и синяя ручка", "Телефон и ключи от дома", "Яблоко и бутылка воды"],
    correct: 0,
    explanation: "«Dos libros y un lápiz» — две книги и один карандаш."
  },
  {
    id: "a0_audio_116",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Погода",
    prompt: "Какая сегодня погода?",
    audioText: "Hoy hace sol y no hace frío.",
    options: ["Сегодня солнечно и не холодно.", "Сегодня идёт дождь и ветрено.", "Сегодня падает снег и морозно.", "Сегодня много облаков на небе."],
    correct: 0,
    explanation: "«Hoy hace sol y no hace frío» — Сегодня солнечно и не холодно."
  },
  {
    id: "a0_audio_117",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Дом",
    prompt: "Где находится стол?",
    audioText: "La mesa grande está al lado de la ventana.",
    options: ["Большой стол стоит рядом с окном.", "Маленький стул стоит около двери.", "Новая кровать стоит у стены.", "Старый шкаф стоит на кухне."],
    correct: 0,
    explanation: "«Al lado de la ventana» — рядом с окном."
  },
  {
    id: "a0_audio_118",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Вежливость",
    prompt: "Что говорит собеседник?",
    audioText: "De nada, hasta el lunes.",
    options: ["Не за что, до понедельника.", "Спасибо, до вторника.", "Извините, до завтра.", "Пожалуйста, до субботы."],
    correct: 0,
    explanation: "«De nada, hasta el lunes» — Не за что, до понедельника."
  },
  {
    id: "a0_audio_119",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Еда",
    prompt: "Что человек ест на ужин?",
    audioText: "Ceno pollo con arroz y ensalada.",
    options: ["Курицу с рисом и салатом", "Рыбу с картофелем и супом", "Хлеб с сыром и помидорами", "Мясо с морковью и луком"],
    correct: 0,
    explanation: "«Ceno pollo con arroz y ensalada» — Я ужинаю курицей с рисом и салатом."
  },
  {
    id: "a0_audio_120",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Транспорт",
    prompt: "Как девочка добирается до школы?",
    audioText: "La niña va a la escuela en autobús.",
    options: ["На автобусе", "На поезде", "На велосипеде", "Пешком"],
    correct: 0,
    explanation: "«En autobús» — на автобусе."
  },
  {
    id: "a0_build_31",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Напитки",
    prompt: "Собери на испанском: «Я пью холодное молоко»",
    words: ["fría", "Yo", "agua", "bebo", "leche", "frío"],
    answer: ["Yo", "bebo", "leche", "fría"],
    explanation: "«Yo bebo leche fría» — слово «la leche» женского рода, поэтому «fría»."
  },
  {
    id: "a0_build_32",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Семья",
    prompt: "Собери на испанском: «Моя сестра спит на диване»",
    words: ["sofá", "Mi", "en", "hermana", "el", "duerme", "la", "hermano"],
    answer: ["Mi", "hermana", "duerme", "en", "el", "sofá"],
    explanation: "«Mi hermana duerme en el sofá» — «el sofá» мужского рода."
  },
  {
    id: "a0_build_33",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Животные",
    prompt: "Собери на испанском: «Серый слон очень большой»",
    words: ["grande", "El", "es", "gris", "elefante", "muy", "mucho"],
    answer: ["El", "elefante", "gris", "es", "muy", "grande"],
    explanation: "«El elefante gris es muy grande» — перед прилагательным «grande» ставится «muy»."
  },
  {
    id: "a0_build_34",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Дом",
    prompt: "Собери на испанском: «В комнате есть два окна»",
    words: ["ventanas", "En", "hay", "habitación", "la", "dos", "el"],
    answer: ["En", "la", "habitación", "hay", "dos", "ventanas"],
    explanation: "«En la habitación hay dos ventanas» — наличие обозначается формой «hay»."
  },
  {
    id: "a0_build_35",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Прогулка",
    prompt: "Собери на испанском: «Мы идём в парк с собакой»",
    words: ["perro", "Vamos", "con", "al", "parque", "el", "del"],
    answer: ["Vamos", "al", "parque", "con", "el", "perro"],
    explanation: "«Vamos al parque con el perro» — «a + el» сливается в «al»."
  },
  {
    id: "a0_build_36",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Возраст",
    prompt: "Собери вопрос на испанском: «Сколько лет твоей маме?»",
    words: ["madre?", "años", "¿Cuántos", "tu", "tiene", "tienes"],
    answer: ["¿Cuántos", "años", "tiene", "tu", "madre?"],
    explanation: "«¿Cuántos años tiene tu madre?» — возраст выражается через глагол «tener»."
  },
  /* ========================================================================
     НОВЫЕ 10 ВОПРОСОВ: УРОВЕНЬ A0 (tier: 0)
     ======================================================================== */
  {
    id: "a0_667",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Как по-испански называется «Ветчина / хамон»?",
    options: ["El jamón", "El queso", "El pollo", "El pescado"],
    correct: 0,
    explanation: "«El jamón» — ветчина или знаменитый испанский хамон."
  },
  {
    id: "a0_668",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Как по-испански будет «Акула»?",
    options: ["La ballena", "El tiburón", "El delfín", "El pez"],
    correct: 1,
    explanation: "«El tiburón» — акула, «la ballena» — кит, «el delfín» — дельфин."
  },
  {
    id: "a0_669",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Дом",
    prompt: "Что означает слово «El cuadro» (на стене в комнате)?",
    options: ["Зеркало", "Окно", "Картина", "Шкаф"],
    correct: 2,
    explanation: "«El cuadro» — картина в рамке."
  },
  {
    id: "a0_670",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Дом",
    prompt: "Как по-испански называется «Лестница»?",
    options: ["La puerta", "La ventana", "La pared", "La escalera"],
    correct: 3,
    explanation: "«La escalera» — лестница."
  },
  {
    id: "a0_671",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Прилагательные",
    prompt: "Как по-испански сказать «Мокрый» (антоним к «seco»)?",
    options: ["Mojado", "Sucio", "Vacío", "Oscuro"],
    correct: 0,
    explanation: "«Mojado» — мокрый / влажный, «seco» — сухой."
  },
  {
    id: "a0_672",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Cantar",
    prompt: "Вставь правильную форму глагола «cantar» («Ты поёшь в душе?»):",
    subprompt: "¿Tú _____ en la ducha?",
    options: ["canto", "cantas", "canta", "cantan"],
    correct: 1,
    explanation: "Для местоимения «tú» глаголы на «-ar» получают окончание «-as»: «cantas»."
  },
  {
    id: "a0_673",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Посуда",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <rect x="62" y="42" width="6" height="34" rx="3" fill="#cbd5e1"/>
            <rect x="52" y="34" width="26" height="10" rx="3" fill="#cbd5e1"/>
            <line x1="55" y1="14" x2="55" y2="36" stroke="#e2e8f0" stroke-width="3.5" stroke-linecap="round"/>
            <line x1="65" y1="14" x2="65" y2="36" stroke="#e2e8f0" stroke-width="3.5" stroke-linecap="round"/>
            <line x1="75" y1="14" x2="75" y2="36" stroke="#e2e8f0" stroke-width="3.5" stroke-linecap="round"/>
          </svg>`,
    prompt: "Какой столовый прибор изображён на картинке?",
    options: ["La cuchara", "El cuchillo", "El tenedor", "El plato"],
    correct: 2,
    explanation: "На картинке вилка — «el tenedor»."
  },
  {
    id: "a0_audio_131",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Животные",
    prompt: "Послушай фразу и выбери правильный перевод:",
    audioText: "El tiburón nada muy rápido en el mar.",
    options: [
      "Маленькая рыба спит на дне реки.",
      "Большой кит плывёт очень медленно.",
      "Весёлый дельфин прыгает над водой.",
      "Акула очень быстро плавает в море."
    ],
    correct: 3,
    explanation: "«El tiburón nada muy rápido en el mar» — Акула очень быстро плавает в море."
  },
  {
    id: "a0_audio_132",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Еда",
    prompt: "Что покупает человек?",
    audioText: "Compro jamón y pan para la cena.",
    options: [
      "Ветчину и хлеб на ужин",
      "Сыр и молоко на завтрак",
      "Курицу и рис на обед",
      "Яблоки и воду в школу"
    ],
    correct: 0,
    explanation: "«Compro jamón y pan para la cena» — Я покупаю ветчину и хлеб на ужин."
  },
  {
    id: "a0_build_43",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Магазин",
    prompt: "Собери на испанском: «Мы продаём свежие цветы здесь»",
    words: ["aquí", "Vendemos", "flores", "frescas", "frescos", "flor"],
    answer: ["Vendemos", "flores", "frescas", "aquí"],
    explanation: "«Vendemos flores frescas aquí» — «las flores» женского рода во множественном числе («frescas»)."
  },

  /* ========================================================================
     НОВЫЕ 20 ВОПРОСОВ: УРОВЕНЬ A1 (tier: 1)
     ======================================================================== */
  {
    id: "a1_319",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Город и быт",
    prompt: "Что означает слово «La dirección» (когда заказываешь доставку или такси)?",
    options: ["Остановка", "Адрес", "Район", "Номер телефона"],
    correct: 1,
    explanation: "«La dirección» — адрес (а также «направление»)."
  },
  {
    id: "a1_320",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Профессии",
    prompt: "Кто такой «El dependiente» в магазине одежды?",
    options: ["Охранник", "Директор", "Продавец-консультант", "Покупатель"],
    correct: 2,
    explanation: "«El dependiente / la dependienta» — продавец в магазине."
  },
  {
    id: "a1_321",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Профессии",
    prompt: "Как по-испански называется «Медсестра»?",
    options: ["La médica", "La abogada", "La cocinera", "La enfermera"],
    correct: 3,
    explanation: "«La enfermera / el enfermero» — медсестра / медбрат."
  },
  {
    id: "a1_322",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Техника",
    prompt: "Что такое «El cargador» для телефона или ноутбука?",
    options: ["Зарядное устройство", "Наушники", "Экран", "Пароль"],
    correct: 0,
    explanation: "«El cargador» — зарядное устройство (от глагола «cargar» — заряжать)."
  },
  {
    id: "a1_323",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Город",
    prompt: "Где в Испании покупают свежие персики, апельсины и овощи?",
    options: ["En la librería", "En la frutería", "En la farmacia", "En la taquilla"],
    correct: 1,
    explanation: "«La frutería» — фруктово-овощная лавка."
  },
  {
    id: "a1_324",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Время",
    prompt: "Что означает выражение «A medianoche»?",
    options: ["В полдень", "На рассвете", "В полночь (в 00:00)", "Поздно утром"],
    correct: 2,
    explanation: "«A medianoche» — в полночь (пишется слитно и без артикля, в отличие от «al mediodía»)."
  },
  {
    id: "a1_325",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Время",
    prompt: "Как перевести фразу «Dentro de una hora»?",
    options: ["Один час назад", "Целый час", "Каждый час", "Через один час"],
    correct: 3,
    explanation: "Предлог «dentro de + время» для будущего означает «через...»."
  },
  {
    id: "a1_326",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Глагол Doler (мн. ч.)",
    prompt: "Выбери правильную форму глагола «doler» для множественного числа («Болят ноги»):",
    subprompt: "Después de caminar tanto, me _____ los pies.",
    options: ["duelen", "duele", "dolor", "duelo"],
    correct: 0,
    explanation: "«Los pies» — множественное число, поэтому глагол «doler» ставится в форму «duelen»."
  },
  {
    id: "a1_327",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Местоимение Esto",
    prompt: "Вставь правильное указательное местоимение, когда сам предмет ещё не назван («Что это?»):",
    subprompt: "¿Qué es _____ que tienes en la mano?",
    options: ["este", "esto", "esta", "estos"],
    correct: 1,
    explanation: "Когда спрашивают о неизвестном предмете или ситуации без существительного, используется форма среднего рода «esto»."
  },
  {
    id: "a1_328",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Глагол Faltar",
    prompt: "Выбери правильную форму глагола «faltar» («Нам не хватает десяти минут»):",
    subprompt: "Nos _____ diez minutos para llegar a la estación.",
    options: ["falta", "faltamos", "faltan", "falto"],
    correct: 2,
    explanation: "Глагол «faltar» работает как «gustar» и согласуется с «diez minutos» (мн. ч.): «faltan»."
  },
  {
    id: "a1_329",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Надевать одежду",
    prompt: "Выбери правильный глагол («Когда идёт дождь, я надеваю куртку»):",
    subprompt: "Cuando llueve, yo me _____ la chaqueta impermeable.",
    options: ["puedo", "salgo", "llevo", "pongo"],
    correct: 3,
    explanation: "«Ponerse + одежда» означает «надевать на себя»; для «yo» используется форма «me pongo»."
  },
  {
    id: "a1_330",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Предлоги времени",
    prompt: "Какой предлог нужен в значении «через» («Фильм начинается через 15 минут»)?",
    subprompt: "La película empieza _____ quince minutos.",
    options: ["dentro de", "hace", "desde", "durante"],
    correct: 0,
    explanation: "Для указания времени в будущем («через сколько-то») используется «dentro de» (а «hace» — это «тому назад»)."
  },
  {
    id: "a1_331",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Превосходная степень",
    prompt: "Как образовать усиление «очень-очень дорогой» от «caro» с суффиксом -ísimo?",
    subprompt: "¡Mira el precio! Este hotel es _____.",
    options: ["carísimo", "muy carísimo", "más caro", "carísimos"],
    correct: 0,
    explanation: "Суффикс «-ísimo» уже означает высшую степень («безумно дорогой»), поэтому слово «muy» перед «carísimo» не ставится."
  },
  {
    id: "a1_332",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Время",
    svg: `<svg width="110" height="100" viewBox="0 0 110 100">
            <circle cx="55" cy="50" r="40" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
            <text x="55" y="21" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">12</text>
            <text x="85" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">3</text>
            <text x="55" y="85" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">6</text>
            <text x="25" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">9</text>
            <line x1="55" y1="50" x2="66" y2="31" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/>
            <line x1="55" y1="50" x2="55" y2="23" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
            <circle cx="55" cy="50" r="3.5" fill="#38bdf8"/>
          </svg>`,
    prompt: "Который час показывают часы?",
    options: [
      "Son las una en punto",
      "Son las doce y cinco",
      "Es la una en punto",
      "Es las dos menos cinco"
    ],
    correct: 2,
    explanation: "Для 1:00 всегда используется единственное число женского рода: «Es la una en punto» (без «son las»)."
  },
  {
    id: "a1_333",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Техника",
    svg: `<svg width="210" height="92" viewBox="0 0 210 92">
            <rect x="8" y="6" width="194" height="80" rx="10" fill="#1e293b" stroke="#ef4444" stroke-width="2.5"/>
            <rect x="64" y="22" width="76" height="28" rx="4" fill="none" stroke="#f8fafc" stroke-width="2.5"/>
            <rect x="140" y="30" width="6" height="12" rx="1" fill="#f8fafc"/>
            <rect x="68" y="26" width="10" height="20" fill="#ef4444"/>
            <text x="105" y="72" fill="#fda4af" font-size="12" font-weight="bold" text-anchor="middle">BATERÍA BAJA • 5%</text>
          </svg>`,
    prompt: "Что нужно подключить к телефону при таком уведомлении?",
    options: ["El descuento", "El recibo", "El ascensor", "El cargador"],
    correct: 3,
    explanation: "«Batería baja» (низкий заряд батареи) — нужен «el cargador» (зарядное устройство)."
  },
  {
    id: "a1_audio_78",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Время",
    prompt: "Когда начинается фильм?",
    audioText: "La película empieza dentro de quince minutos.",
    options: [
      "Через пятнадцать минут",
      "Пятнадцать минут назад",
      "В пятнадцать часов ровно",
      "Через пятьдесят минут"
    ],
    correct: 0,
    explanation: "«Dentro de quince minutos» — через пятнадцать минут."
  },
  {
    id: "a1_audio_79",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Магазин",
    prompt: "О чём просит собеседник?",
    audioText: "Pregúntale al dependiente cuánto cuesta este abrigo.",
    options: [
      "Примерить это пальто в примерочной.",
      "Спросить у продавца, сколько стоит это пальто.",
      "Оплатить пальто на кассе картой.",
      "Найти такое же пальто другого размера."
    ],
    correct: 1,
    explanation: "«Pregúntale al dependiente cuánto cuesta este abrigo» — Спроси у продавца, сколько стоит это пальто."
  },
  {
    id: "a1_audio_80",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Здоровье",
    prompt: "На что жалуется человек?",
    audioText: "Me duelen mucho los pies después de caminar tanto.",
    options: [
      "У него сильно болит спина после работы.",
      "У него болит голова из-за жары.",
      "У него очень болят ноги (ступни) после долгой ходьбы.",
      "Он простудился и хочет спать."
    ],
    correct: 2,
    explanation: "«Me duelen mucho los pies después de caminar tanto» — У меня очень болят ступни после того, как я так много прошёл."
  },
  {
    id: "a1_build_49",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Транспорт",
    prompt: "Собери на испанском: «Автобус отправляется через десять минут»",
    words: ["minutos", "sale", "El", "de", "diez", "dentro", "autobús", "hace", "minuto"],
    answer: ["El", "autobús", "sale", "dentro", "de", "diez", "minutos"],
    explanation: "«El autobús sale dentro de diez minutos» — значение «через» для будущего времени передаётся через «dentro de»."
  },
  {
    id: "a1_build_50",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Покупки",
    prompt: "Собери на испанском: «Нам не хватает пяти евро, чтобы купить билет»",
    words: ["billete", "Nos", "comprar", "cinco", "para", "faltan", "euros", "el", "falta", "por"],
    answer: ["Nos", "faltan", "cinco", "euros", "para", "comprar", "el", "billete"],
    explanation: "«Nos faltan cinco euros para comprar el billete» — «cinco euros» во мн. ч. требует «faltan», а цель — «para»."
  },

  /* ========================================================================
     НОВЫЕ 25 ВОПРОСОВ: УРОВЕНЬ A1 (tier: 1)
     7 translate + 7 grammar + 3 visual + 5 audio + 3 builder
     ======================================================================== */
  {
    id: "a1_295",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Календарь",
    prompt: "Как по-испански будет месяц «Июнь»?",
    options: ["Junio", "Julio", "Enero", "Mayo"],
    correct: 0,
    explanation: "«Junio» — июнь, «julio» — июль."
  },
  {
    id: "a1_296",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Профессии",
    prompt: "Кто такой «El peluquero»?",
    options: ["Парикмахер", "Повар", "Водитель", "Продавец"],
    correct: 0,
    explanation: "«El peluquero / la peluquera» — парикмахер (от «el pelo» — волосы)."
  },
  {
    id: "a1_297",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Город",
    prompt: "Что означает слово «La comisaría»?",
    options: ["Полицейский участок", "Почтовое отделение", "Городская ратуша", "Автостанция"],
    correct: 0,
    explanation: "«La comisaría (de policía)» — отделение полиции."
  },
  {
    id: "a1_298",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Здоровье",
    prompt: "Как сказать «У меня болит спина»?",
    options: ["Me duele la espalda", "Me duele la garganta", "Tengo fiebre", "Estoy resfriado"],
    correct: 0,
    explanation: "«Me duele la espalda» — у меня болит спина."
  },
  {
    id: "a1_299",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Покупки",
    prompt: "Что означает вопрос продавца «¿Paga en efectivo o con tarjeta?»?",
    options: [
      "Вы платите наличными или картой?",
      "Вам нужен бумажный пакет?",
      "У вас есть скидочная карта?",
      "Какой размер вам подобрать?"
    ],
    correct: 0,
    explanation: "«En efectivo» — наличными, «con tarjeta» — банковской картой."
  },
  {
    id: "a1_300",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Наречия",
    prompt: "Что означает слово «Todavía» в фразе «Todavía estoy trabajando»?",
    options: ["Всё ещё / ещё", "Уже", "Никогда", "Всегда"],
    correct: 0,
    explanation: "«Todavía» — всё ещё / пока ещё (синоним «aún»)."
  },
  {
    id: "a1_301",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Время",
    prompt: "Что означает выражение «Hace dos días»?",
    options: ["Два дня назад", "Через два дня", "Два дня подряд", "Послезавтра"],
    correct: 0,
    explanation: "«Hace + отрезок времени» переводится как «... тому назад»."
  },
  {
    id: "a1_302",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Чередование e→ie",
    prompt: "Выбери правильную форму глагола «empezar» для «мы»:",
    subprompt: "Nosotros _____ la clase a las diez.",
    options: ["empezamos", "empiezamos", "empieza", "empiezan"],
    correct: 0,
    explanation: "У отклоняющихся глаголов в формах «nosotros» и «vosotros» чередования нет: «empezamos»."
  },
  {
    id: "a1_303",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Глагол Salir",
    prompt: "Выбери правильную форму глагола «salir» (выходить) для «они»:",
    subprompt: "Mis amigos _____ de casa a las ocho.",
    options: ["salen", "salgo", "sale", "salimos"],
    correct: 0,
    explanation: "Неправильная форма только в 1-м лице ед. числа («salgo»), а для «ellos» форма регулярная: «salen»."
  },
  {
    id: "a1_304",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Возвратные глаголы",
    prompt: "Выбери правильную форму глагола «despertarse» (просыпаться):",
    subprompt: "Yo siempre _____ a las siete.",
    options: ["me despierto", "te despiertas", "se despierta", "me desperto"],
    correct: 0,
    explanation: "Для «yo» нужна частица «me» и чередование «e → ie»: «me despierto»."
  },
  {
    id: "a1_305",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Герундий",
    prompt: "Выбери правильную форму герундия от глагола «leer» («Она сейчас читает»):",
    subprompt: "Ahora Elena está _____ el periódico.",
    options: ["leyendo", "leiendo", "leendo", "leído"],
    correct: 0,
    explanation: "Когда основа оканчивается на гласную («le-er»), «-iendo» меняется на «-yendo»: «leyendo»."
  },
  {
    id: "a1_306",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Предлоги",
    prompt: "Какой предлог нужен со словом «аэропорт» при движении («Я еду в аэропорт»)?",
    subprompt: "Voy _____ aeropuerto en taxi.",
    options: ["al", "del", "en el", "por el"],
    correct: 0,
    explanation: "Направление («куда?») передаётся предлогом «a», а «a + el» сливается в «al»."
  },
  {
    id: "a1_307",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Вопросы",
    prompt: "Какое вопросительное слово нужно для выбора из группы («Какая твоя любимая еда?»)?",
    subprompt: "¿_____ es tu comida favorita?",
    options: ["Cuál", "Qué", "Quién", "Cómo"],
    correct: 0,
    explanation: "Перед глаголом «ser» при запросе конкретного названия или предпочтения используется «¿Cuál es...?»."
  },
  {
    id: "a1_308",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Указательные",
    prompt: "Выбери указательное местоимение («те книги вдалеке»):",
    subprompt: "_____ libros de allí son muy antiguos.",
    options: ["Aquellos", "Aquellas", "Estos", "Esos"],
    correct: 0,
    explanation: "«Allí» указывает на дальнее расстояние; «libros» мужского рода мн. числа → «Aquellos»."
  },
  {
    id: "a1_309",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Время",
    svg: `<svg width="110" height="100" viewBox="0 0 110 100">
            <circle cx="55" cy="50" r="40" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
            <text x="55" y="21" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">12</text>
            <text x="85" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">3</text>
            <text x="55" y="85" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">6</text>
            <text x="25" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">9</text>
            <line x1="55" y1="50" x2="74" y2="50" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/>
            <line x1="55" y1="50" x2="55" y2="75" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
            <circle cx="55" cy="50" r="3.5" fill="#38bdf8"/>
          </svg>`,
    prompt: "Который час показывают часы?",
    options: [
      "Son las tres y media",
      "Son las seis y cuarto",
      "Son las cuatro menos cuarto",
      "Son las tres en punto"
    ],
    correct: 0,
    explanation: "Часовая стрелка у 3, минутная на 6 — половина четвёртого: «Son las tres y media»."
  },
  {
    id: "a1_310",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Расписание",
    svg: `<svg width="225" height="92" viewBox="0 0 225 92">
            <rect x="8" y="6" width="209" height="80" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
            <text x="112" y="27" fill="#38bdf8" font-size="11" font-weight="bold" text-anchor="middle">HORARIO DE VERANO</text>
            <text x="112" y="48" fill="#f1f5f9" font-size="11" text-anchor="middle">Lunes a Viernes: 09:00 - 20:00</text>
            <text x="112" y="68" fill="#fda4af" font-size="11" font-weight="bold" text-anchor="middle">Sábados y Domingos: CERRADO</text>
          </svg>`,
    prompt: "Когда это заведение открыто согласно расписанию?",
    options: [
      "С понедельника по пятницу с 9 до 20",
      "Только по субботам и воскресеньям",
      "Каждый день без выходных",
      "С понедельника по субботу до 20:00"
    ],
    correct: 0,
    explanation: "«Lunes a Viernes: 09:00 - 20:00», а по выходным («Sábados y Domingos») закрыто («CERRADO»)."
  },
  {
    id: "a1_311",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Знак",
    svg: `<svg width="215" height="92" viewBox="0 0 215 92">
            <rect x="8" y="8" width="199" height="76" rx="10" fill="#0f172a" stroke="#22c55e" stroke-width="2.5"/>
            <text x="107" y="41" fill="#6ee7b7" font-size="14" font-weight="bold" text-anchor="middle">ENTRADA LIBRE</text>
            <text x="107" y="62" fill="#f1f5f9" font-size="11" text-anchor="middle">Museo de Arte • Hoy</text>
          </svg>`,
    prompt: "Что означает табличка «ENTRADA LIBRE» у входа в музей?",
    options: [
      "Вход свободный (бесплатный)",
      "Вход только по билетам",
      "Выход в сторону парка",
      "Музей закрыт на обед"
    ],
    correct: 0,
    explanation: "«Entrada libre» означает «свободный (бесплатный) вход»."
  },
  {
    id: "a1_audio_71",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Магазин",
    prompt: "Какого размера свитер ищет покупатель?",
    audioText: "¿Tiene este jersey en una talla mediana?",
    options: [
      "Среднего размера (M)",
      "Маленького размера (S)",
      "Большого размера (L)",
      "Очень большого размера (XL)"
    ],
    correct: 0,
    explanation: "«Talla mediana» — средний размер одежды (M)."
  },
  {
    id: "a1_audio_72",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Транспорт",
    prompt: "На каком автобусе нужно ехать до центра?",
    audioText: "Para ir al centro tienes que coger el autobús número doce.",
    options: ["На автобусе № 12", "На автобусе № 20", "На автобусе № 2", "На автобусе № 10"],
    correct: 0,
    explanation: "«El autobús número doce» — автобус номер двенадцать."
  },
  {
    id: "a1_audio_73",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Здоровье",
    prompt: "Как чувствует себя собеседник?",
    audioText: "No puedo caminar mucho porque me duele el pie izquierdo.",
    options: [
      "У него болит левая ступня/нога.",
      "У него болит правая рука.",
      "У него кружится голова с утра.",
      "Он очень устал после тренировки."
    ],
    correct: 0,
    explanation: "«Me duele el pie izquierdo» — у меня болит левая ступня."
  },
  {
    id: "a1_audio_74",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Планы",
    prompt: "Когда они собираются убирать квартиру?",
    audioText: "El sábado por la mañana vamos a limpiar toda la casa.",
    options: [
      "В субботу утром",
      "В воскресенье вечером",
      "В пятницу днём",
      "Сегодня вечером"
    ],
    correct: 0,
    explanation: "«El sábado por la mañana» — в субботу утром."
  },
  {
    id: "a1_audio_75",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Город",
    prompt: "Где находится полицейский участок?",
    audioText: "La comisaría está detrás del banco principal.",
    options: [
      "За главным банком",
      "Напротив главного банка",
      "Рядом с вокзалом",
      "Между аптекой и музеем"
    ],
    correct: 0,
    explanation: "«Detrás del banco principal» — позади (за) главного банка."
  },
  {
    id: "a1_build_45",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Планы",
    prompt: "Собери на испанском: «Сегодня вечером я собираюсь приготовить паэлью»",
    words: ["paella", "Esta", "a", "voy", "cocinar", "noche", "vas", "comer"],
    answer: ["Esta", "noche", "voy", "a", "cocinar", "paella"],
    explanation: "«Esta noche voy a cocinar paella» — конструкция ближайшего будущего «ir a + инфинитив»."
  },
  {
    id: "a1_build_46",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Расписание",
    prompt: "Собери на испанском: «Библиотека открывается в девять»",
    words: ["nueve", "La", "a", "abre", "biblioteca", "las", "los", "cierra"],
    answer: ["La", "biblioteca", "abre", "a", "las", "nueve"],
    explanation: "«La biblioteca abre a las nueve» — для указания времени используется предлог «a»."
  },
  {
    id: "a1_build_47",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Вкусы",
    prompt: "Собери на испанском: «Моему другу очень нравятся испанские фильмы»",
    words: ["españolas", "A", "gustan", "mi", "las", "amigo", "películas", "le", "gusta"],
    answer: ["A", "mi", "amigo", "le", "gustan", "las", "películas", "españolas"],
    explanation: "«A mi amigo le gustan las películas españolas» — с существительным во мн. ч. («películas») используется «gustan»."
  },
  /* ========================================================================
     НОВЫЕ 10 ВОПРОСОВ: УРОВЕНЬ A0 (tier: 0)
     ======================================================================== */
  {
    id: "a0_674",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Что означает слово «La mermelada»?",
    options: ["Варенье / джем", "Сливочное масло", "Сметана", "Шоколад"],
    correct: 0,
    explanation: "«La mermelada» — джем или варенье (например, «mermelada de fresa» — клубничное варенье)."
  },
  {
    id: "a0_675",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Как по-испански называется «Мука»?",
    options: ["La sal", "La harina", "La miel", "La crema"],
    correct: 1,
    explanation: "«La harina» — мука (начальная «h» не читается)."
  },
  {
    id: "a0_676",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Что означает слово «El búho»?",
    options: ["Орёл", "Ворон", "Сова", "Попугай"],
    correct: 2,
    explanation: "«El búho» — сова / филин."
  },
  {
    id: "a0_677",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Предметы",
    prompt: "Как по-испански называется «Радио»?",
    options: ["El reloj", "El espejo", "La tele", "La radio"],
    correct: 3,
    explanation: "«La radio» — радио (в Испании обычно женского рода)."
  },
  {
    id: "a0_678",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Прилагательные",
    prompt: "Что означает слово «Suave»?",
    options: ["Мягкий / нежный", "Твёрдый", "Тяжёлый", "Громкий"],
    correct: 0,
    explanation: "«Suave» — мягкий, нежный (на ощупь, о шерсти или вкусе)."
  },
  {
    id: "a0_679",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Beber",
    prompt: "Вставь правильную форму глагола «beber» («Вы (друзья) пьёте сок»):",
    subprompt: "Vosotros _____ zumo de naranja.",
    options: ["bebemos", "bebéis", "beben", "bebes"],
    correct: 1,
    explanation: "Для местоимения «vosotros» (вы, мн. ч.) глаголы на «-er» имеют окончание «-éis»: «bebéis»."
  },
  {
    id: "a0_680",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Cantar",
    prompt: "Вставь правильную форму глагола «cantar» («Они (девушки) поют красивые песни»):",
    subprompt: "Ellas _____ canciones bonitas.",
    options: ["canta", "cantamos", "cantan", "cantáis"],
    correct: 2,
    explanation: "Для 3-го лица множественного числа («ellos / ellas») окончание «-an»: «cantan»."
  },
  {
    id: "a0_681",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Музыка",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <circle cx="52" cy="52" r="18" fill="#d97706"/>
            <circle cx="70" cy="46" r="13" fill="#d97706"/>
            <circle cx="54" cy="51" r="6" fill="#451a03"/>
            <rect x="80" y="42" width="32" height="7" rx="2" fill="#78350f"/>
            <rect x="108" y="39" width="8" height="13" rx="2" fill="#451a03"/>
          </svg>`,
    prompt: "Какой музыкальный инструмент изображён на картинке?",
    options: ["El piano", "El tambor", "El violín", "La guitarra"],
    correct: 3,
    explanation: "«La guitarra» — гитара."
  },
  {
    id: "a0_audio_133",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Завтрак",
    prompt: "Что просит человек на завтрак?",
    audioText: "Quiero tostadas con mermelada de fresa.",
    options: [
      "Тосты с клубничным вареньем",
      "Хлеб со сливочным маслом и мёдом",
      "Яйцо с сыром и помидором",
      "Шоколадный торт с молоком"
    ],
    correct: 0,
    explanation: "«Quiero tostadas con mermelada de fresa» — Я хочу тосты с клубничным вареньем."
  },
  {
    id: "a0_build_44",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Дом",
    prompt: "Собери на испанском: «Моё мягкое одеяло лежит на стуле»",
    words: ["silla", "Mi", "suave", "en", "manta", "está", "la", "es", "el"],
    answer: ["Mi", "manta", "suave", "está", "en", "la", "silla"],
    explanation: "«Mi manta suave está en la silla» — для местоположения всегда используется глагол «estar»."
  },

  /* ========================================================================
     НОВЫЕ 10 ВОПРОСОВ: УРОВЕНЬ A1 (tier: 1)
     ======================================================================== */
  {
    id: "a1_334",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Город",
    prompt: "Что такое «La pastelería»?",
    options: ["Кондитерская", "Мясная лавка", "Книжный магазин", "Больница"],
    correct: 0,
    explanation: "«La pastelería» — кондитерская (где продают торты и пирожные — «pasteles»)."
  },
  {
    id: "a1_335",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Профессии",
    prompt: "Кто ремонтирует машины — как по-испански «Автомеханик»?",
    options: ["El bombero", "El mecánico", "El abogado", "El camarero"],
    correct: 1,
    explanation: "«El mecánico / la mecánica» — механик."
  },
  {
    id: "a1_336",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Дом",
    prompt: "Что означает слово «La bañera» в ванной комнате?",
    options: ["Душ", "Раковина", "Ванна", "Полотенце"],
    correct: 2,
    explanation: "«La bañera» — ванна, «la ducha» — душ."
  },
  {
    id: "a1_337",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Возвратные глаголы",
    prompt: "Выбери правильный глагол («Когда прихожу домой, я снимаю обувь»):",
    subprompt: "Al llegar a casa, me _____ los zapatos.",
    options: ["pongo", "salgo", "dejo", "quito"],
    correct: 3,
    explanation: "«Quitarse» — снимать с себя одежду или обувь («me quito los zapatos»)."
  },
  {
    id: "a1_338",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Por qué vs Porque",
    prompt: "Выбери правильное написание вопросительного «Почему?»:",
    subprompt: "— ¿_____ llegas tarde? — Porque hay mucho tráfico.",
    options: ["Por qué", "Porque", "Porqué", "Para qué"],
    correct: 0,
    explanation: "В вопросе «почему?» пишется раздельно и с ударением — «Por qué», а в ответе «потому что» слитно — «Porque»."
  },
  {
    id: "a1_339",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Algún",
    prompt: "Вставь правильную форму слова «какой-нибудь» перед существительным м. р. ед. ч.:",
    subprompt: "¿Tienes _____ libro en español?",
    options: ["alguno", "algún", "alguna", "algunos"],
    correct: 1,
    explanation: "Перед существительным мужского рода единственного числа «alguno» усекается до «algún»."
  },
  {
    id: "a1_340",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Время",
    svg: `<svg width="110" height="100" viewBox="0 0 110 100">
            <circle cx="55" cy="50" r="40" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
            <text x="55" y="21" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">12</text>
            <text x="85" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">3</text>
            <text x="55" y="85" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">6</text>
            <text x="25" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">9</text>
            <line x1="55" y1="50" x2="49" y2="29" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/>
            <line x1="55" y1="50" x2="55" y2="75" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
            <circle cx="55" cy="50" r="3.5" fill="#38bdf8"/>
          </svg>`,
    prompt: "Который час показывают часы?",
    options: [
      "Son las doce y media",
      "Son las diez y media",
      "Son las once y media",
      "Es la una menos cuarto"
    ],
    correct: 2,
    explanation: "Часовая стрелка между 11 и 12, минутная на 6 — «Son las once y media» (11:30)."
  },
  {
    id: "a1_audio_81",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Магазин",
    prompt: "Что покупают друзья?",
    audioText: "Compramos pasteles frescos en la pastelería del barrio.",
    options: [
      "Свежий хлеб в булочной в центре",
      "Фрукты и овощи на уличном рынке",
      "Холодные напитки в супермаркете",
      "Свежие пирожные в кондитерской в районе"
    ],
    correct: 3,
    explanation: "«Compramos pasteles frescos en la pastelería del barrio» — Мы покупаем свежие пирожные в районной кондитерской."
  },
  {
    id: "a1_audio_82",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Город",
    prompt: "Зачем человек едет в мастерскую?",
    audioText: "Llevo el coche al taller porque necesito un mecánico.",
    options: [
      "Ему нужен автомеханик, поэтому он везёт машину в мастерскую.",
      "Он хочет продать старую машину и купить новую.",
      "Ему нужно помыть машину перед длинной поездкой.",
      "Он ищет бесплатную парковку рядом с работой."
    ],
    correct: 0,
    explanation: "«Llevo el coche al taller porque necesito un mecánico» — «el taller» = автомастерская."
  },
  {
    id: "a1_build_51",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Дом",
    prompt: "Собери на испанском: «Когда я прихожу домой, я снимаю пальто»",
    words: ["abrigo", "me", "Cuando", "casa", "el", "quito", "llego", "a", "te", "la"],
    answer: ["Cuando", "llego", "a", "casa", "me", "quito", "el", "abrigo"],
    explanation: "«Cuando llego a casa me quito el abrigo» — возвратное «quitarse» с «yo» даёт «me quito»."
  },

  /* ========================================================================
     НОВЫЕ 10 ВОПРОСОВ: УРОВЕНЬ A2–B1 (tier: 2)
     ======================================================================== */
  {
    id: "b1_154",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Subjuntivo (поиск)",
    prompt: "Выбери форму глагола при поиске неизвестного человека с нужным качеством:",
    subprompt: "Buscamos un guía que _____ hablar español y ruso.",
    options: ["sabe", "sepa", "sabrá", "sabía"],
    correct: 1,
    explanation: "Когда мы ищем кого-то или что-то желаемое, но пока не знаем конкретного человека, в придаточном нужен Subjuntivo: «que sepa»."
  },
  {
    id: "b1_155",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Indefinido (conducir)",
    prompt: "Выбери правильную форму прошедшего времени от глагола «conducir» (вести машину):",
    subprompt: "El verano pasado mi padre _____ durante cinco horas seguidas.",
    options: ["conducía", "condució", "condujo", "ha conducido"],
    correct: 2,
    explanation: "Глаголы на «-ducir» в Pretérito Indefinido меняют основу на «-duj-»: «él condujo»."
  },
  {
    id: "b1_156",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Futuro Simple (salir)",
    prompt: "Выбери правильную форму будущего времени от неправильного глагола «salir»:",
    subprompt: "El próximo vuelo _____ con diez minutos de retraso.",
    options: ["salirá", "salió", "salía", "saldrá"],
    correct: 3,
    explanation: "У глагола «salir» в будущем времени выпадает «i» и появляется «d»: основа «saldr-» → «saldrá»."
  },
  {
    id: "b1_157",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Cualquier",
    prompt: "Вставь правильную форму «любой» перед существительным («в любое время дня»):",
    subprompt: "Puedes llamarme a _____ hora del día si necesitas ayuda.",
    options: ["cualquier", "cualquiera", "cualesquiera", "cada"],
    correct: 0,
    explanation: "Перед существительным (как мужского, так и женского рода) «cualquiera» усекается до «cualquier»."
  },
  {
    id: "b1_158",
    tier: 2,
    type: "translate",
    typeLabel: "Лексика A2–B1 • Ложные друзья",
    prompt: "Что означает испанское слово «La lectura»?",
    options: ["Лекция", "Чтение", "Учебник", "Литература"],
    correct: 1,
    explanation: "«La lectura» — чтение (ложный друг английского «lecture»; а «лекция» по-испански — «la conferencia» или «la clase»)."
  },
  {
    id: "b1_159",
    tier: 2,
    type: "translate",
    typeLabel: "Лексика A2–B1 • Идиомы",
    prompt: "Что означает испанская идиома «Dar en el clavo»?",
    options: [
      "Попасть в неловкую ситуацию",
      "Устать от долгой работы",
      "Попасть точно в цель / угадать суть",
      "Передумать в последний момент"
    ],
    correct: 2,
    explanation: "«Dar en el clavo» (буквально «ударить по шляпке гвоздя») — попасть точно в точку, найти верное решение."
  },
  {
    id: "b1_160",
    tier: 2,
    type: "visual",
    typeLabel: "Картинка A2–B1 • Работа",
    svg: `<svg width="240" height="96" viewBox="0 0 240 96">
            <rect x="8" y="6" width="224" height="84" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
            <text x="120" y="27" fill="#38bdf8" font-size="11" font-weight="bold" text-anchor="middle">SE BUSCA CAMARERO/A</text>
            <text x="120" y="48" fill="#f1f5f9" font-size="10.5" text-anchor="middle">Imprescindible experiencia previa</text>
            <text x="120" y="69" fill="#fbbf24" font-size="11" font-weight="bold" text-anchor="middle">JORNADA COMPLETA • CONTRATO FIJO</text>
          </svg>`,
    prompt: "Что означает условие «JORNADA COMPLETA» в объявлении о вакансии?",
    options: [
      "Работа только по выходным",
      "Удалённая работа без офиса",
      "Неоплачиваемая стажировка",
      "Полный рабочий день"
    ],
    correct: 3,
    explanation: "«Jornada completa» — полная занятость / полный рабочий день (а неполный день — «media jornada»)."
  },
  {
    id: "b1_audio_154",
    tier: 2,
    type: "audio",
    typeLabel: "Аудирование A2–B1 • Техника",
    prompt: "Какой компьютер ищет говорящий?",
    audioText: "Necesito un ordenador que funcione rápido para editar vídeos.",
    options: [
      "Компьютер, который быстро работает, чтобы монтировать видео.",
      "Лёгкий ноутбук с большим экраном для чтения новостей.",
      "Дешёвый планшет для просмотра фильмов в дороге.",
      "Новый телефон с хорошей камерой для путешествий."
    ],
    correct: 0,
    explanation: "«Un ordenador que funcione rápido para editar vídeos» — после желаемого, но ещё не найденного объекта стоит Subjuntivo («funcione»)."
  },
  {
    id: "b1_audio_155",
    tier: 2,
    type: "audio",
    typeLabel: "Аудирование A2–B1 • Поездка",
    prompt: "Чем закончился маршрут?",
    audioText: "A pesar del cansancio, conseguimos terminar la ruta a tiempo.",
    options: [
      "Они сошли с маршрута раньше времени из-за сильной усталости.",
      "Несмотря на усталость, им удалось закончить маршрут вовремя.",
      "Маршрут оказался слишком коротким, и они почти не устали.",
      "Они заблудились и вернулись домой только ночью."
    ],
    correct: 1,
    explanation: "«A pesar del cansancio, conseguimos terminar la ruta a tiempo» — «a pesar de» = несмотря на, «conseguir» = суметь / добиться."
  },
  {
    id: "b1_build_53",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Subjuntivo",
    prompt: "Собери на испанском: «Я ищу квартиру, в которой есть большая терраса»",
    words: ["grande", "Busco", "tenga", "un", "terraza", "piso", "que", "una", "tiene"],
    answer: ["Busco", "un", "piso", "que", "tenga", "una", "terraza", "grande"],
    explanation: "«Busco un piso que tenga una terraza grande» — при поиске неизвестного варианта с нужным свойством используется Subjuntivo («tenga»)."
  },
  /* ========================================================================
     НОВЫЕ 25 ВОПРОСОВ: УРОВЕНЬ A0 (tier: 0)
     a0_682..699 + a0_audio_134..137 + a0_build_45..47
     ======================================================================== */
  {
    id: "a0_682",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Семья",
    prompt: "Как по-испански будет «Малыш / младенец»?",
    options: ["El abuelo", "El bebé", "El tío", "El primo"],
    correct: 1,
    explanation: "«El bebé» (или «la bebé» для девочки) означает «младенец / малыш»."
  },
  {
    id: "a0_683",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Семья",
    prompt: "Что означает слово «La esposa»?",
    options: ["Сестра", "Тётя", "Жена / супруга", "Бабушка"],
    correct: 2,
    explanation: "«La esposa» — жена, супруга; «el esposo» — муж, супруг."
  },
  {
    id: "a0_684",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Как по-испански называется «Шоколад»?",
    options: ["El chocolate", "El caramelo", "El azúcar", "La galleta"],
    correct: 0,
    explanation: "«El chocolate» — шоколад (мужского рода)."
  },
  {
    id: "a0_685",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Что означает слово «La aceituna»?",
    options: ["Виноград", "Морковь", "Клубника", "Оливка / маслина"],
    correct: 3,
    explanation: "«La aceituna» — оливка (от неё же происходит слово «el aceite» — масло)."
  },
  {
    id: "a0_686",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Как по-испански сказать «Попугай»?",
    options: ["El pato", "El loro", "El búho", "El tigre"],
    correct: 1,
    explanation: "«El loro» — попугай."
  },
  {
    id: "a0_687",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Дом",
    prompt: "Что означает слово «La cortina» (на окне в комнате)?",
    options: ["Подушка", "Скатерть", "Штора / занавеска", "Полка"],
    correct: 2,
    explanation: "«La cortina» — штора, занавеска."
  },
  {
    id: "a0_688",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Природа",
    prompt: "Как по-испански будет «Пустыня»?",
    options: ["El desierto", "El bosque", "El lago", "El jardín"],
    correct: 0,
    explanation: "«El desierto» — пустыня."
  },
  {
    id: "a0_689",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Глаголы",
    prompt: "Что означает глагол «Buscar»?",
    options: ["Покупать", "Открывать", "Рисовать", "Искать"],
    correct: 3,
    explanation: "«Buscar» — искать (например, «busco mis llaves» — я ищу свои ключи)."
  },
  {
    id: "a0_690",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Прилагательные",
    prompt: "Как по-испански сказать «Тяжёлый» (например, о сумке)?",
    options: ["Ligero", "Pesado", "Corto", "Vacío"],
    correct: 1,
    explanation: "«Pesado» — тяжёлый (по весу); антоним — «ligero» (лёгкий)."
  },
  {
    id: "a0_691",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Escuchar",
    prompt: "Вставь правильную форму глагола «escuchar» («Мы слушаем радио»):",
    subprompt: "Nosotros _____ la radio en el coche.",
    options: ["escucho", "escuchas", "escuchamos", "escuchan"],
    correct: 2,
    explanation: "Для местоимения «nosotros» глаголы на «-ar» получают окончание «-amos»: «escuchamos»."
  },
  {
    id: "a0_692",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Dibujar",
    prompt: "Вставь правильную форму глагола «dibujar» («Ты рисуешь дерево?»):",
    subprompt: "¿Tú _____ un árbol verde?",
    options: ["dibujas", "dibuja", "dibujo", "dibujamos"],
    correct: 0,
    explanation: "Для местоимения «tú» глаголы на «-ar» имеют окончание «-as»: «dibujas»."
  },
  {
    id: "a0_693",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Nadar",
    prompt: "Вставь правильную форму глагола «nadar» («Дети плавают в бассейне»):",
    subprompt: "Los niños _____ en la piscina.",
    options: ["nada", "nadamos", "nadas", "nadan"],
    correct: 3,
    explanation: "Для 3-го лица множественного числа («los niños / ellos») окончание «-an»: «nadan»."
  },
  {
    id: "a0_694",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Исключения рода",
    prompt: "Выбери правильный артикль для слова «planeta» (мужской род, несмотря на -a):",
    subprompt: "Marte es _____ planeta rojo.",
    options: ["una", "un", "la", "unas"],
    correct: 1,
    explanation: "Слово «el planeta» — мужского рода, поэтому используется артикль «un»."
  },
  {
    id: "a0_695",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Множественное число",
    prompt: "Как будет «рыбы» во множественном числе от «el pez»?",
    subprompt: "En el mar hay muchos _____.",
    options: ["pezes", "pez", "peces", "pezos"],
    correct: 2,
    explanation: "Буква «z» на конце перед окончанием «-es» всегда меняется на «c»: «pez» → «peces»."
  },
  {
    id: "a0_696",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Музыка",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <rect x="20" y="20" width="90" height="50" rx="4" fill="#f8fafc" stroke="#334155" stroke-width="3"/>
            <line x1="38" y1="20" x2="38" y2="70" stroke="#94a3b8" stroke-width="1.5"/>
            <line x1="56" y1="20" x2="56" y2="70" stroke="#94a3b8" stroke-width="1.5"/>
            <line x1="74" y1="20" x2="74" y2="70" stroke="#94a3b8" stroke-width="1.5"/>
            <line x1="92" y1="20" x2="92" y2="70" stroke="#94a3b8" stroke-width="1.5"/>
            <rect x="33" y="20" width="9" height="28" fill="#0f172a"/>
            <rect x="51" y="20" width="9" height="28" fill="#0f172a"/>
            <rect x="87" y="20" width="9" height="28" fill="#0f172a"/>
          </svg>`,
    prompt: "Какой музыкальный инструмент изображён на картинке?",
    options: ["La guitarra", "El piano", "El tambor", "La radio"],
    correct: 1,
    explanation: "Черно-белые клавиши принадлежат пианино — «el piano»."
  },
  {
    id: "a0_697",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Часы",
    svg: `<svg width="110" height="100" viewBox="0 0 110 100">
            <circle cx="55" cy="50" r="40" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
            <text x="55" y="21" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">12</text>
            <text x="85" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">3</text>
            <text x="55" y="85" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">6</text>
            <text x="25" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">9</text>
            <line x1="55" y1="50" x2="44" y2="30" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/>
            <line x1="55" y1="50" x2="55" y2="23" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
            <circle cx="55" cy="50" r="3.5" fill="#38bdf8"/>
          </svg>`,
    prompt: "Который час показывают часы?",
    options: ["Son las diez", "Son las nueve", "Son las once", "Son las doce"],
    correct: 2,
    explanation: "Часовая стрелка указывает на 11, минутная на 12 — ровно 11:00: «Son las once»."
  },
  {
    id: "a0_698",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Посуда",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <path d="M26 52 H74 C74 34 56 32 26 42 Z" fill="#cbd5e1"/>
            <rect x="74" y="43" width="32" height="9" rx="4" fill="#92400e"/>
          </svg>`,
    prompt: "Какой столовый прибор изображён на картинке?",
    options: ["El cuchillo", "La cuchara", "El tenedor", "El plato"],
    correct: 0,
    explanation: "На картинке нож — «el cuchillo»."
  },
  {
    id: "a0_699",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Овощи",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <circle cx="65" cy="52" r="24" fill="#ef4444"/>
            <polygon points="56,28 65,20 74,28 68,33 65,27 62,33" fill="#22c55e"/>
            <circle cx="56" cy="44" r="3" fill="#fca5a5"/>
          </svg>`,
    prompt: "Какой овощ изображён на картинке?",
    options: ["La patata", "La zanahoria", "El pepino", "El tomate"],
    correct: 3,
    explanation: "Спелый красный помидор — «el tomate»."
  },
  {
    id: "a0_audio_134",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Семья",
    prompt: "Послушай фразу и выбери правильный перевод:",
    audioText: "El bebé duerme tranquilo en su cama.",
    options: [
      "Малыш спокойно спит в своей кровати.",
      "Мальчик играет с собакой в саду.",
      "Девочка читает книгу перед сном.",
      "Кот спит на диване в гостиной."
    ],
    correct: 0,
    explanation: "«El bebé duerme tranquilo en su cama» — Малыш спокойно спит в своей кровати."
  },
  {
    id: "a0_audio_135",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Посуда",
    prompt: "Что просит человек за столом?",
    audioText: "Necesito una servilleta y un vaso limpio.",
    options: [
      "Ложку и тарелку супа",
      "Салфетку и чистый стакан",
      "Вилку, нож и немного соли",
      "Бутылку холодной воды"
    ],
    correct: 1,
    explanation: "«Necesito una servilleta y un vaso limpio» — Мне нужна салфетка и чистый стакан."
  },
  {
    id: "a0_audio_136",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Животные",
    prompt: "Кто живёт в лесу по словам диктора?",
    audioText: "En el bosque viven zorros y búhos.",
    options: [
      "Волки и медведи",
      "Кролики и олени",
      "Лисы и совы",
      "Львы и обезьяны"
    ],
    correct: 2,
    explanation: "«Zorros y búhos» — лисы и совы."
  },
  {
    id: "a0_audio_137",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Еда",
    prompt: "Что делает бабушка сегодня?",
    audioText: "Mi abuela cocina una sopa muy rica hoy.",
    options: [
      "Покупает свежие овощи на рынке.",
      "Пьёт горячий чай с мёдом в саду.",
      "Печёт большой шоколадный торт.",
      "Готовит сегодня очень вкусный суп."
    ],
    correct: 3,
    explanation: "«Mi abuela cocina una sopa muy rica hoy» — Моя бабушка сегодня готовит очень вкусный суп."
  },
  {
    id: "a0_build_45",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Животные",
    prompt: "Собери на испанском: «Коричневый медведь живёт в лесу»",
    words: ["bosque", "El", "marrón", "en", "oso", "vive", "el", "la", "blanco"],
    answer: ["El", "oso", "marrón", "vive", "en", "el", "bosque"],
    explanation: "«El oso marrón vive en el bosque» — прилагательное «marrón» ставится после существительного «oso»."
  },
  {
    id: "a0_build_46",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Дом",
    prompt: "Собери на испанском: «Мой дедушка слушает радио на кухне»",
    words: ["cocina", "Mi", "radio", "escucha", "abuelo", "la", "en", "la", "el", "mira"],
    answer: ["Mi", "abuelo", "escucha", "la", "radio", "en", "la", "cocina"],
    explanation: "«Mi abuelo escucha la radio en la cocina» — «la radio» и «la cocina» женского рода."
  },
  {
    id: "a0_build_47",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Посуда",
    prompt: "Собери на испанском: «У нас есть новые жёлтые тарелки»",
    words: ["nuevos", "Tenemos", "amarillos", "platos", "nueva", "vasos"],
    answer: ["Tenemos", "platos", "amarillos", "nuevos"],
    explanation: "«Tenemos platos amarillos nuevos» — все прилагательные согласуются с «platos» во множественном числе мужского рода."
  },

  /* ========================================================================
     НОВЫЕ 25 ВОПРОСОВ: УРОВЕНЬ A1 (tier: 1)
     a1_341..358 + a1_audio_83..86 + a1_build_52..54
     ======================================================================== */
  {
    id: "a1_341",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Город",
    prompt: "Что такое «La peluquería»?",
    options: ["Булочная", "Аптека", "Парикмахерская", "Прачечная"],
    correct: 2,
    explanation: "«La peluquería» — парикмахерская / салон красоты (от «el pelo» — волосы)."
  },
  {
    id: "a1_342",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Город и деньги",
    prompt: "Что означает словосочетание «El cajero automático»?",
    options: ["Банкомат", "Билетный автомат", "Почтовый ящик", "Лифт"],
    correct: 0,
    explanation: "«El cajero automático» — банкомат (часто кратко говорят просто «el cajero»)."
  },
  {
    id: "a1_343",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Порядковые",
    prompt: "Как по-испански будет «Пятый» (например, пятый этаж)?",
    options: ["Cinco", "Cincuenta", "Cuarto", "Quinto"],
    correct: 3,
    explanation: "«Quinto / quinta» — пятый / пятая (а «cinco» — пять)."
  },
  {
    id: "a1_344",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Выражения с Tener",
    prompt: "Что означает предупреждение «¡Ten cuidado!»?",
    options: ["Не торопись!", "Будь осторожен!", "Иди сюда!", "Повтори ещё раз!"],
    correct: 1,
    explanation: "«Tener cuidado» — быть осторожным; «¡Ten cuidado!» — «Осторожнее! / Будь осторожен!»."
  },
  {
    id: "a1_345",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Здания",
    prompt: "Что означает «La planta baja» в испанском доме или отеле?",
    options: [
      "Первый (нижний) этаж на уровне улицы",
      "Последний этаж под крышей",
      "Подземная парковка",
      "Главный вход во двор"
    ],
    correct: 0,
    explanation: "В Испании «la planta baja» — этаж на уровне земли (как наш 1-й), а «primer piso» — этаж над ним."
  },
  {
    id: "a1_346",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Профессии",
    prompt: "Кто такой «El fotógrafo»?",
    options: ["Художник", "Журналист", "Фотограф", "Дизайнер"],
    correct: 2,
    explanation: "«El fotógrafo / la fotógrafa» — фотограф."
  },
  {
    id: "a1_347",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Город",
    prompt: "Что продают в месте под названием «La carnicería»?",
    options: ["Свежую рыбу", "Хлеб и выпечку", "Лекарства", "Мясо"],
    correct: 3,
    explanation: "«La carnicería» — мясная лавка (от слова «la carne» — мясо)."
  },
  {
    id: "a1_348",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Частотность",
    prompt: "Что означает выражение «De vez en cuando»?",
    options: ["Постоянно", "Время от времени / изредка", "Никогда", "Сразу же"],
    correct: 1,
    explanation: "«De vez en cuando» — время от времени, иногда."
  },
  {
    id: "a1_349",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Глагол Vestirse",
    prompt: "Выбери правильную форму возвратного глагола «vestirse» (одеваться):",
    subprompt: "Por la mañana me _____ muy rápido.",
    options: ["vesto", "vistes", "visto", "vestimos"],
    correct: 2,
    explanation: "В глаголе «vestirse» ударная «e» в корне меняется на «i»: «yo me visto»."
  },
  {
    id: "a1_350",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Глагол Acostarse",
    prompt: "Выбери правильную форму глагола «acostarse» (ложиться спать) для «они»:",
    subprompt: "Mis hijos se _____ a las nueve y media.",
    options: ["acuestan", "acostan", "acuesta", "acostamos"],
    correct: 0,
    explanation: "В глаголе «acostarse» корневая «o» переходит в «ue»: «ellos se acuestan»."
  },
  {
    id: "a1_351",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Глагол Decir",
    prompt: "Выбери правильную форму глагола «decir» для 3-го лица ед. числа:",
    subprompt: "El profesor siempre _____ que hay que practicar cada día.",
    options: ["digo", "decimos", "dices", "dice"],
    correct: 3,
    explanation: "Для 3-го лица ед. числа («él / ella / el profesor») глагол «decir» имеет форму «dice»."
  },
  {
    id: "a1_352",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Усечение Ningún",
    prompt: "Выбери правильную форму перед существительным м. р. ед. ч. («ни одного места»):",
    subprompt: "Lo siento, no queda _____ asiento libre.",
    options: ["ninguno", "ningún", "ninguna", "ningunos"],
    correct: 1,
    explanation: "Перед существительным мужского рода единственного числа («asiento») «ninguno» усекается до «ningún»."
  },
  {
    id: "a1_353",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Gustar (мы)",
    prompt: "Вставь правильное местоимение для «нам» («Нам нравится путешествовать»):",
    subprompt: "A mi hermano y a mí _____ gusta mucho viajar en tren.",
    options: ["les", "os", "nos", "me"],
    correct: 2,
    explanation: "«A mi hermano y a mí» = мы («nosotros»), поэтому с «gustar» ставится «nos»."
  },
  {
    id: "a1_354",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Сравнение возраста",
    prompt: "Как сказать «старше» в сравнении («Она старше меня»)?",
    subprompt: "Mi hermana tiene veinte años y yo quince; ella es _____ que yo.",
    options: ["mayor", "más viejo", "menor", "mejor"],
    correct: 0,
    explanation: "При сравнении возраста вместо «más grande / más viejo» используется «mayor» (старше) и «menor» (младше)."
  },
  {
    id: "a1_355",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Герундий (-ir)",
    prompt: "Выбери правильную форму герундия от глагола «escribir» («Мы сейчас пишем»):",
    subprompt: "Ahora mismo estamos _____ un correo electrónico.",
    options: ["escribando", "escrito", "escribo", "escribiendo"],
    correct: 3,
    explanation: "Глаголы на «-ir» образуют регулярный герундий с окончанием «-iendo»: «escribiendo»."
  },
  {
    id: "a1_356",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Время",
    svg: `<svg width="110" height="100" viewBox="0 0 110 100">
            <circle cx="55" cy="50" r="40" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
            <text x="55" y="21" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">12</text>
            <text x="85" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">3</text>
            <text x="55" y="85" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">6</text>
            <text x="25" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">9</text>
            <line x1="55" y1="50" x2="37" y2="36" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/>
            <line x1="55" y1="50" x2="80" y2="50" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
            <circle cx="55" cy="50" r="3.5" fill="#38bdf8"/>
          </svg>`,
    prompt: "Который час показывают часы?",
    options: [
      "Son las diez y cuarto",
      "Son las diez menos cuarto",
      "Son las tres y diez",
      "Son las nueve y media"
    ],
    correct: 0,
    explanation: "Часовая стрелка чуть после 10, минутная на 3 (15 минут = cuarto) — «Son las diez y cuarto»."
  },
  {
    id: "a1_357",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Город",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <rect x="14" y="18" width="102" height="54" rx="6" fill="#334155"/>
            <rect x="26" y="24" width="78" height="8" rx="2" fill="#f8fafc"/>
            <rect x="26" y="41" width="78" height="8" rx="2" fill="#f8fafc"/>
            <rect x="26" y="58" width="78" height="8" rx="2" fill="#f8fafc"/>
          </svg>`,
    prompt: "Как по-испански называется это место на дороге?",
    options: [
      "El semáforo",
      "El paso de peatones",
      "La parada de metro",
      "El aparcamiento"
    ],
    correct: 1,
    explanation: "Белая зебра на дороге — пешеходный переход: «el paso de peatones» (или «paso de cebra»)."
  },
  {
    id: "a1_358",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Дверь",
    svg: `<svg width="210" height="90" viewBox="0 0 210 90">
            <rect x="10" y="10" width="190" height="70" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="2.5"/>
            <text x="105" y="42" fill="#fbbf24" font-size="16" font-weight="bold" text-anchor="middle">EMPUJE</text>
            <text x="105" y="63" fill="#94a3b8" font-size="11" text-anchor="middle">Puerta de entrada</text>
          </svg>`,
    prompt: "Что нужно сделать с дверью, на которой написано «EMPUJE»?",
    options: [
      "Потянуть на себя",
      "Подождать звонка",
      "Толкнуть от себя",
      "Нажать кнопку лифта"
    ],
    correct: 2,
    explanation: "«Empujar» — толкать («EMPUJE» = От себя), а «tirar» — тянуть («TIRE» = На себя)."
  },
  {
    id: "a1_audio_83",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Планы",
    prompt: "Куда и во сколько идёт собеседник?",
    audioText: "Voy a la peluquería a las cuatro de la tarde.",
    options: [
      "В парикмахерскую в 16:00",
      "В аптеку в 14:00",
      "В библиотеку в 16:30",
      "В супермаркет в 18:00"
    ],
    correct: 0,
    explanation: "«Voy a la peluquería a las cuatro de la tarde» — Я иду в парикмахерскую в четыре часа дня."
  },
  {
    id: "a1_audio_84",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Город",
    prompt: "Что нужно сделать человеку?",
    audioText: "Necesito sacar dinero del cajero automático.",
    options: [
      "Оплатить счёт за воду в банке.",
      "Снять наличные в банкомате.",
      "Обменять валюту на вокзале.",
      "Проверить баланс на телефоне."
    ],
    correct: 1,
    explanation: "«Sacar dinero del cajero automático» — снять деньги в банкомате."
  },
  {
    id: "a1_audio_85",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Привычки",
    prompt: "Как часто они ужинают в японском ресторане?",
    audioText: "De vez en cuando cenamos en un restaurante japonés.",
    options: [
      "Каждые выходные без исключения",
      "Один раз в год на праздник",
      "Время от времени / изредка",
      "Никогда туда не ходят"
    ],
    correct: 2,
    explanation: "«De vez en cuando» — время от времени."
  },
  {
    id: "a1_audio_86",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Покупки",
    prompt: "Где расположен магазин одежды?",
    audioText: "La tienda de ropa está en la planta baja del centro comercial.",
    options: [
      "На последнем этаже торгового центра",
      "На третьем этаже рядом с кинотеатром",
      "Снаружи напротив автобусной остановки",
      "На нижнем (первом) этаже торгового центра"
    ],
    correct: 3,
    explanation: "«En la planta baja del centro comercial» — на нижнем (первом) этаже торгового центра."
  },
  {
    id: "a1_build_52",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Вкусы",
    prompt: "Собери на испанском: «Моим родителям нравится гулять по утрам»",
    words: ["mañanas", "A", "pasear", "mis", "gusta", "padres", "les", "por", "las", "gustan"],
    answer: ["A", "mis", "padres", "les", "gusta", "pasear", "por", "las", "mañanas"],
    explanation: "«A mis padres les gusta pasear por las mañanas» — с инфинитивом («pasear») всегда ставится «gusta» в единственном числе."
  },
  {
    id: "a1_build_53",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Отрицание",
    prompt: "Собери на испанском: «У нас сегодня нет ни одной свободной минуты»",
    words: ["hoy", "No", "minuto", "tenemos", "libre", "ningún", "ninguno", "ayer"],
    answer: ["No", "tenemos", "ningún", "minuto", "libre", "hoy"],
    explanation: "«No tenemos ningún minuto libre hoy» — перед «minuto» (м. р., ед. ч.) форма «ninguno» усекается до «ningún»."
  },
  {
    id: "a1_build_54",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Распорядок",
    prompt: "Собери на испанском: «Мы одеваемся и выходим из дома в восемь»",
    words: ["ocho", "Nos", "salimos", "y", "vestimos", "de", "a", "casa", "las", "os"],
    answer: ["Nos", "vestimos", "y", "salimos", "de", "casa", "a", "las", "ocho"],
    explanation: "«Nos vestimos y salimos de casa a las ocho» — для «nosotros» глагол «vestirse» не меняет корневую гласную («vestimos»)."
  },
/* ==========================================================================
     НОВЫЙ ТИП: READING (ТЕКСТЫ ДЛЯ ЧТЕНИЯ И АУДИРОВАНИЯ С TTS)
     Вставь эти объекты внутрь массива QUESTIONS_DB (перед закрывающей "];")
     ========================================================================== */
  {
    id: "read_a0_1",
    tier: 0,
    type: "reading",
    typeLabel: "Чтение A0 • Знакомство",
    readingTitle: "Hola, soy Lucía",
    readingText: "Hola, me llamo Lucía. Vivo en Madrid y tengo veinte años. Me gusta mucho el café con leche por la mañana. Tengo un gato pequeño que se llama Sol.",
    readingTranslation: "Привет, меня зовут Лусия. Я живу в Мадриде, и мне двадцать лет. Мне очень нравится кофе с молоком по утрам. У меня есть маленький кот, которого зовут Соль.",
    prompt: "Где живёт Lucía и как зовут её кота?",
    options: [
      "В Мадриде, кота зовут Sol",
      "В Барселоне, кота зовут Luna",
      "В Мадриде, кота зовут Leo",
      "В Севилье, кота зовут Pan"
    ],
    correct: 0,
    explanation: "В тексте сказано: «Vivo en Madrid» (Я живу в Мадриде) и «un gato pequeño que se llama Sol» (маленький кот по имени Соль)."
  },
  {
    id: "read_a1_1",
    tier: 1,
    type: "reading",
    typeLabel: "Чтение A1 • В городе",
    readingTitle: "Un día en el centro",
    readingText: "Hoy hace buen tiempo y hay sol. Camino por el centro con mi amigo Pablo. Queremos comprar pan fresco y después ir a un café cerca de la estación. La cuenta no es cara.",
    readingTranslation: "Сегодня хорошая погода и светит солнце. Я гуляю по центру с моим другом Пабло. Мы хотим купить свежий хлеб, а потом зайти в кафе рядом со станцией. Счёт недорогой.",
    prompt: "Что хотят купить друзья сначала?",
    options: [
      "Свежий хлеб (pan fresco)",
      "Книгу и тетрадь",
      "Билет на поезд",
      "Холодное молоко"
    ],
    correct: 0,
    explanation: "«Queremos comprar pan fresco» означает «Мы хотим купить свежий хлеб»."
  },
  {
    id: "read_b1_1",
    tier: 2,
    type: "reading",
    typeLabel: "Чтение A2–B1 • Планы",
    readingTitle: "Cambios de planes",
    readingText: "Ayer teníamos pensado salir al campo, pero empezó a llover por la tarde. Por eso decidimos quedarnos en casa, preparar una cena sencilla y ver una película española. Al final fue un plan estupendo.",
    readingTranslation: "Вчера мы планировали поехать за город, но во второй половине дня пошёл дождь. Поэтому мы решили остаться дома, приготовить простой ужин и посмотреть испанский фильм. В итоге получился отличный план.",
    prompt: "Почему герои остались дома?",
    options: [
      "Днём пошёл дождь",
      "Сломалась машина",
      "Отменили фильм в кино",
      "Было слишком жарко"
    ],
    correct: 0,
    explanation: "«Empezó a llover por la tarde» — «Днём начал идти дождь», поэтому планы изменились («decidimos quedarnos en casa»)."
  },
  {
    id: "read_yucatan_a1",
    tier: 1,
    type: "reading",
    typeLabel: "Чтение A1 • Мексика, Юкатан",
    readingTitle: "Chichén Itzá y los cenotes de Yucatán",
    readingText: "En la península de Yucatán, en México, visitamos Chichén Itzá muy temprano para evitar el calor fuerte. La pirámide de Kukulcán es enorme e impresiona desde el primer momento. Después caminamos por senderos verdes y nos bañamos en un cenote de agua clara y fresca. Al final comimos tacos de cochinita pibil en un restaurante pequeño cerca de la carretera.",
    readingTranslation: "На полуострове Юкатан в Мексике мы посетили Чичен-Ицу очень рано, чтобы избежать сильной жары. Пирамида Кукулькана огромная и впечатляет с первой секунды. Затем мы прошлись по зелёным тропинкам и искупались в сеноте с чистой и прохладной водой. Под конец мы поели такос с кочинитой пибиль в небольшом ресторанчике у дороги.",
    prompt: "Что сделали путешественники после посещения Chichén Itzá?",
    options: [
      "Искупались в сеноте с прохладной водой и поели кочиниту пибиль",
      "Поехали на поезде в горы Анд",
      "Купили билеты на ночной концерт на площади",
      "Остались в отеле из-за сильного дождя"
    ],
    correct: 0,
    explanation: "В тексте говорится: «nos bañamos en un cenote de agua clara y fresca» и «comimos tacos de cochinita pibil»."
  },
  {
    id: "read_cdmx_a1",
    tier: 1,
    type: "reading",
    typeLabel: "Чтение A1 • Мексика",
    readingTitle: "Un paseo por el Bosque de Chapultepec",
    readingText: "El domingo por la mañana fuimos al Bosque de Chapultepec en Ciudad de México. Mucha gente corre por los caminos o descansa bajo los árboles grandes. Entramos al castillo que está en lo alto de la colina y vimos una vista increíble de la ciudad. Antes de volver a casa tomamos un jugo de naranja natural en un puesto del parque.",
    readingTranslation: "В воскресенье утром мы отправились в парк Чапультепек в Мехико. Многие люди бегают по дорожкам или отдыхают под большими деревьями. Мы зашли в замок на вершине холма и увидели потрясающий вид на город. Перед возвращением домой мы выпили натуральный апельсиновый сок в киоске в парке.",
    prompt: "Откуда открывался отличный вид на город?",
    options: [
      "С холма у замка в парке Чапультепек",
      "Из окна скоростного поезда",
      "С берега океана",
      "Из подземного метро"
    ],
    correct: 0,
    explanation: "«Entramos al castillo que está en lo alto de la colina y vimos una vista increíble de la ciudad»."
  },
  {
    id: "read_peru_a2",
    tier: 2,
    type: "reading",
    typeLabel: "Чтение A2–B1 • Перу",
    readingTitle: "Camino hacia Machu Picchu",
    readingText: "Salimos de Cusco antes del amanecer porque el viaje hasta Aguas Calientes toma varias horas entre montañas y valles. Cuando llegamos a Machu Picchu, la neblina todavía cubría las terrazas de piedra, pero poco a poco salió el sol. El guía nos explicó cómo construían los muros sin usar cemento y por qué este lugar es tan especial para la historia del Perú.",
    readingTranslation: "Мы выехали из Куско до рассвета, потому что дорога до Агуас-Кальентес занимает несколько часов среди гор и долин. Когда мы добрались до Мачу-Пикчу, туман всё ещё закрывал каменные террасы, но постепенно вышло солнце. Гид объяснил нам, как строили стены без использования цемента и почему это место так важно для истории Перу.",
    prompt: "Что произошло, когда путешественники пришли в Мачу-Пикчу?",
    options: [
      "Сначала был туман над террасами, а затем выглянуло солнце",
      "Начался сильный снегопад и закрыли вход",
      "Уже стемнело и все музеи закрылись",
      "Они сразу уехали обратно в Куско"
    ],
    correct: 0,
    explanation: "«La neblina todavía cubría las terrazas de piedra, pero poco a poco salió el sol»."
  },
  {
    id: "read_spain_a2",
    tier: 2,
    type: "reading",
    typeLabel: "Чтение A2–B1 • Испания",
    readingTitle: "La Alhambra de Granada al atardecer",
    readingText: "Pasamos dos días en Granada y reservamos la entrada a la Alhambra con antelación. Pasear por los patios con fuentes y ver los detalles de la arquitectura nos pareció inolvidable. Cuando empezó el atardecer, la luz dorada iluminó las torres y las montañas de Sierra Nevada al fondo. Bajamos caminando hacia el barrio del Albaicín para cenar tranquilos.",
    readingTranslation: "Мы провели два дня в Гранаде и заранее забронировали билеты в Альгамбру. Прогулка по дворикам с фонтанами и осмотр архитектурных деталей показались нам незабываемыми. Когда начался закат, золотистый свет озарил башни и горы Сьерра-Невада на заднем плане. Мы спустились пешком в район Альбайсин, чтобы спокойно поужинать.",
    prompt: "Куда герои отправились после заката у Альгамбры?",
    options: [
      "Пешком в район Альбайсин поужинать",
      "В аэропорт на утренний рейс",
      "На пляж купаться ночью",
      "В торговый центр за одеждой"
    ],
    correct: 0,
    explanation: "«Bajamos caminando hacia el barrio del Albaicín para cenar tranquilos»."
  },
  {
    id: "read_argentina_a2",
    tier: 2,
    type: "reading",
    typeLabel: "Чтение A2–B1 • Аргентина",
    readingTitle: "El ruido del agua en las cataratas del Iguazú",
    readingText: "En las cataratas del Iguazú, entre Argentina y Brasil, el sonido del agua se escucha desde lejos. Caminamos por las pasarelas sobre el río hasta llegar cerca de la Garganta del Diablo, donde cae una cantidad inmensa de agua. Llevábamos impermeables ligeros porque la bruma mojaba toda la ropa en segundos. Fue una de las excursiones más emocionantes de todo el viaje.",
    readingTranslation: "На водопадах Игуасу, между Аргентиной и Бразилией, шум воды слышен издалека. Мы шли по мосткам над рекой, пока не подошли к «Глотке Дьявола», где обрушивается огромное количество воды. Мы взяли с собой лёгкие дождевики, потому что водяная пыль за секунды намочила бы всю одежду. Это была одна из самых захватывающих экскурсий за всю поездку.",
    prompt: "Зачем путешественникам пригодились лёгкие дождевики?",
    options: [
      "Водяная пыль мгновенно намочила бы одежду",
      "Начался долгий тропический ливень",
      "В лесу было очень холодно",
      "Они хотели поплавать под водопадом"
    ],
    correct: 0,
    explanation: "«Llevábamos impermeables ligeros porque la bruma mojaba toda la ropa en segundos»."
  },
  {
    id: "read_chile_ladas_a2",
    tier: 2,
    type: "reading",
    typeLabel: "Чтение A2–B1 • Чили, факты",
    readingTitle: "Ladas y arquitectura con aire soviético en Chile",
    readingText: "En varias calles de Chile todavía se ven autos Lada antiguos circulando junto a coches modernos, y los mecánicos locales conocen bien cómo repararlos. Además, algunos barrios y edificios residenciales recuerdan a la arquitectura soviética por sus bloques de hormigón y plazas amplias. Para muchos viajeros, ver este cruce inesperado de culturas en el extremo sur del mundo resulta fascinante.",
    readingTranslation: "На некоторых улицах Чили до сих пор встречаются старые автомобили «Лада» рядом с современными машинами, и местные механики отлично знают, как их чинить. Кроме того, отдельные районы и жилые дома напоминают советскую архитектуру своими бетонными блоками и просторными площадями. Для многих путешественников увидеть это неожиданное пересечение культур на самом юге мира кажется увлекательным.",
    prompt: "Что удивляет путешественников в уличном облике некоторых районов Чили?",
    options: [
      "Старые «лады» и здания с бетонными блоками, напоминающие советскую архитектуру",
      "Отсутствие любых автомобилей и только конные повозки",
      "Сплошные небоскрёбы из стекла в каждом маленьком посёлке",
      "Тропические пальмы прямо на заснеженных вершинах"
    ],
    correct: 0,
    explanation: "В тексте упоминаются старые машины Lada («autos Lada antiguos») и здания из бетонных блоков («bloques de hormigón»), напоминающие советскую архитектуру."
  },
  {
    id: "read_chile_contrast_a2",
    tier: 2,
    type: "reading",
    typeLabel: "Чтение A2–B1 • Чили, природа",
    readingTitle: "Del desierto seco al sur verde y nevado",
    readingText: "Chile es un país largo y estrecho con contrastes enormes de norte a sur. En el norte se extiende el desierto de Atacama, donde el aire es muy seco y el cielo suele estar despejado. En cambio, al avanzar hacia el sur aparecen bosques verdes, lagos fríos y montañas con cumbres nevadas. Pasar de un paisaje casi lunar a un entorno húmedo y boscoso en un mismo viaje deja sin palabras.",
    readingTranslation: "Чили — это длинная и узкая страна с огромными контрастами с севера на юг. На севере раскинулась пустыня Атакама, где воздух очень сухой, а небо обычно ясное. Зато при движении на юг появляются зелёные леса, холодные озёра и горы со снежными вершинами. Переход от почти лунного пейзажа к влажной лесной природе в рамках одной поездки поражает.",
    prompt: "В чём главный природный контраст Чили, описанный в тексте?",
    options: [
      "Сухой север с пустыней Атакама и зелёный юг с лесами, озёрами и снежными вершинами",
      "Вечная зима на севере и жаркие джунгли на самом юге",
      "Вся страна состоит только из песчаных пляжей без гор",
      "На севере много дождей, а на юге нет ни одного дерева"
    ],
    correct: 0,
    explanation: "Текст противопоставляет сухой север с пустыней Атакама («desierto de Atacama», «aire es muy seco») и зелёный юг с лесами и снежными вершинами («bosques verdes», «cumbres nevadas»)."
  },
  {
    id: "read_colombia_cartagena_a1",
    tier: 1,
    type: "reading",
    typeLabel: "Чтение A1 • Колумбия",
    readingTitle: "Colores y balcones en Cartagena de Indias",
    readingText: "Cartagena de Indias está en la costa caribeña de Colombia y es famosa por su centro histórico amurallado. Las casas tienen fachadas amarillas, rojas y azules con balcones llenos de flores. Por la tarde sopla una brisa suave del mar y la música suena cerca de las plazas. Caminar sin prisa por sus calles empedradas es la mejor forma de conocer la ciudad.",
    readingTranslation: "Картахена-де-Индиас находится на карибском побережье Колумбии и славится своим историческим центром за крепостными стенами. У домов жёлтые, красные и синие фасады с балконами, полными цветов. Днём и к вечеру дует мягкий морской бриз, а рядом с площадями звучит музыка. Неспешная прогулка по мощёным улочкам — лучший способ узнать город.",
    prompt: "Чем знаменит исторический центр Картахены-де-Индиас?",
    options: [
      "Крепостными стенами, разноцветными фасадами и балконами в цветах",
      "Горнолыжными трассами и ледяными пещерами",
      "Подземным метро и пустынными дюнами",
      "Старинными замками посреди снежных степей"
    ],
    correct: 0,
    explanation: "«Centro histórico amurallado» и «fachadas amarillas, rojas y azules con balcones llenos de flores»."
  },
  {
    id: "read_bolivia_uyuni_a2",
    tier: 2,
    type: "reading",
    typeLabel: "Чтение A2–B1 • Боливия",
    readingTitle: "El espejo blanco del salar de Uyuni",
    readingText: "En el altiplano de Bolivia se encuentra el salar de Uyuni, el desierto de sal más grande del mundo. Durante la época seca el suelo forma figuras geométricas blancas bajo un sol brillante. Cuando cae un poco de lluvia, una capa fina de agua convierte la superficie en un espejo gigante. Allí el cielo y la tierra parecen unirse en el horizonte.",
    readingTranslation: "На высокогорном плато Боливии находится солончак Уюни — крупнейшая соляная пустыня в мире. В сухой сезон земля образует белые геометрические узоры под ярким солнцем. Когда выпадает немного дождя, тонкий слой воды превращает поверхность в гигантское зеркало. Там небо и земля словно сливаются на горизонте.",
    prompt: "Когда поверхность солончака Уюни превращается в гигантское зеркало?",
    options: [
      "Когда после небольшого дождя на соли остаётся тонкий слой воды",
      "Только глубокой ночью при полном отсутствии света",
      "Когда поверхность покрывают густые тропические леса",
      "Во время сильного ветра, который сдувает всю соль"
    ],
    correct: 0,
    explanation: "«Cuando cae un poco de lluvia, una capa fina de agua convierte la superficie en un espejo gigante»."
  },
  {
    id: "read_spain_basque_b1",
    tier: 2,
    type: "reading",
    typeLabel: "Чтение A2–B1 • Испания, язык и кухня",
    readingTitle: "El euskera y los pintxos en el norte de España",
    readingText: "En el País Vasco, al norte de España, se habla euskera, un idioma distinto del español cuyo origen intriga a muchos lingüistas. Además, la cultura gastronómica es muy importante en la vida diaria: en las barras se sirven pintxos, pequeñas porciones de comida sobre pan. Compartir un par de pintxos con amigos mientras se charla es una costumbre muy arraigada.",
    readingTranslation: "В Стране Басков, на севере Испании, говорят на эускера — языке, отличном от испанского, происхождение которого интригует многих лингвистов. Кроме того, гастрономическая культура играет важную роль в повседневной жизни: за барными стойками подают пинчос — небольшие порции еды на кусочке хлеба. Поделиться парой пинчос с друзьями за беседой — очень укоренившаяся традиция.",
    prompt: "Что говорится в тексте про язык euskera и традицию pintxos?",
    options: [
      "Euskera отличается от испанского, а pintxos — небольшие закуски в барах",
      "Euskera — это диалект французского, а pintxos — только сладкие напитки",
      "В Стране Басков не говорят по-испански и не ходят в бары",
      "Pintxos едят только на больших официальных банкетах"
    ],
    correct: 0,
    explanation: "В тексте сказано, что «euskera» — язык, отличный от испанского («un idioma distinto del español»), а «pintxos» — небольшие порции еды на хлебе в барах."
  },
  /* ==========================================================================
     ЕЩЁ 10 ТЕКСТОВ: 5 ПРОСТЫХ (A0–A1) И 5 ОСНОВНЫХ (A2–B1)
     Вставь внутрь массива QUESTIONS_DB (перед закрывающей "];")
     ========================================================================== */

  /* --- БЛОК 1: 5 ПРОСТЫХ ТЕКСТОВ (A0–A1) — ЖИВОТНЫЕ, ГЕОГРАФИЯ, ФАКТЫ --- */
  {
    id: "read_a0_llama_1",
    tier: 0,
    type: "reading",
    typeLabel: "Чтение A0–A1 • Животные Анд",
    readingTitle: "La llama en los Andes",
    readingText: "La llama vive en los Andes. Es un animal tranquilo y fuerte. Tiene cuello largo y lana suave. Camina bien por las montañas.",
    readingTranslation: "Лама живёт в Андах. Это спокойное и сильное животное. У неё длинная шея и мягкая шерсть. Она хорошо ходит по горам.",
    prompt: "Какая лама по тексту?",
    options: [
      "Спокойная и сильная, с длинной шеей",
      "Маленькая и живёт только в море",
      "Очень быстрая и живёт в пустыне без гор",
      "Спит весь день на деревьях"
    ],
    correct: 0,
    explanation: "В тексте сказано: «Es un animal tranquilo y fuerte. Tiene cuello largo»."
  },
  {
    id: "read_a0_pinguino_2",
    tier: 0,
    type: "reading",
    typeLabel: "Чтение A0–A1 • Животные и юг",
    readingTitle: "Pingüinos en el sur",
    readingText: "El pingüino tiene alas, pero no vuela. Nada muy rápido en el agua fría. En el sur de Chile y Argentina viven pingüinos.",
    readingTranslation: "У пингвина есть крылья, но он не летает. Он очень быстро плавает в холодной воде. На юге Чили и Аргентины живут пингвины.",
    prompt: "Что умеет делать пингвин по тексту?",
    options: [
      "Быстро плавать в холодной воде",
      "Высоко летать над облаками",
      "Жить в жаркой пустыне",
      "Лазать по высоким деревьям"
    ],
    correct: 0,
    explanation: "Фраза «Nada muy rápido en el agua fría» означает «Он очень быстро плавает в холодной воде»."
  },
  {
    id: "read_a0_ecuador_3",
    tier: 0,
    type: "reading",
    typeLabel: "Чтение A0–A1 • География",
    readingTitle: "La línea del ecuador",
    readingText: "Ecuador es un país pequeño en América del Sur. El nombre viene de la línea del ecuador. Allí el sol brilla casi todo el año.",
    readingTranslation: "Эквадор — небольшая страна в Южной Америке. Название происходит от экваториальной линии. Там солнце светит почти круглый год.",
    prompt: "Откуда происходит название страны Ecuador?",
    options: [
      "От линии экватора",
      "От названия большого озера",
      "От слова «снег»",
      "От имени короля"
    ],
    correct: 0,
    explanation: "В тексте написано: «El nombre viene de la línea del ecuador»."
  },
  /* ========================================================================
     ЕЩЁ 20 ЗАДАНИЙ READING В ФОРМАТЕ VERDADERO O FALSO (81 .. 100)
     ======================================================================== */
  {
    id: "read_vf_a0_81",
    tier: 0,
    type: "reading",
    typeLabel: "Чтение A0 • Verdadero o Falso",
    readingTitle: "El jardín de mi abuelo",
    readingText: "Mi abuelo tiene una casa pequeña con un jardín muy bonito. En el jardín hay dos árboles altos y muchas flores rojas y amarillas. Por la mañana mi abuelo bebe té verde debajo de un árbol y escucha a los pájaros. A veces yo voy a su casa y le ayudo a regar las plantas.",
    readingTranslation: "У моего дедушки есть небольшой дом с очень красивым садом. В саду растут два высоких дерева и много красных и жёлтых цветов. По утрам мой дедушка пьёт зелёный чай под деревом и слушает птиц. Иногда я прихожу к нему домой и помогаю ему поливать растения.",
    prompt: "Verdadero o Falso — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "У дедушки большой дом без сада.", isTrue: false },
      { text: "В саду растут два высоких дерева и разноцветные цветы.", isTrue: true },
      { text: "По утрам дедушка пьёт кофе на кухне.", isTrue: false },
      { text: "Иногда внук или внучка помогает ему поливать растения.", isTrue: true }
    ],
    explanation: "Дом небольшой с красивым садом, в нём два высоких дерева и красные с жёлтыми цветы; утром дедушка пьёт зелёный чай под деревом («bebe té verde»), а рассказчик помогает поливать растения."
  },
  {
    id: "read_vf_a0_82",
    tier: 0,
    type: "reading",
    typeLabel: "Чтение A0 • Verdadero o Falso",
    readingTitle: "Ropa para el frío",
    readingText: "Hoy es enero y hace mucho frío en la ciudad. Nieva un poco en la calle y el viento es fuerte. Antes de salir, Luis se pone un abrigo gris, una bufanda azul y unas botas negras. No lleva gafas de sol porque el cielo está lleno de nubes.",
    readingTranslation: "Сегодня январь, и в городе очень холодно. На улице немного идёт снег, и дует сильный ветер. Перед выходом Луис надевает серое пальто, синий шарф и чёрные ботинки. Солнцезащитные очки он не берёт, потому что небо затянуто облаками.",
    prompt: "Verdadero o Falso — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "На улице тёплая и солнечная погода.", isTrue: false },
      { text: "Луис надевает серое пальто и синий шарф.", isTrue: true },
      { text: "Обувь Луиса чёрного цвета.", isTrue: true },
      { text: "Луис берёт с собой солнцезащитные очки.", isTrue: false }
    ],
    explanation: "В январе холодно, идёт снег и ветрено; Луис надевает серое пальто, синий шарф и чёрные ботинки («botas negras»), а очки не берёт из-за облачного неба."
  },
  {
    id: "read_vf_a0_83",
    tier: 0,
    type: "reading",
    typeLabel: "Чтение A0 • Verdadero o Falso",
    readingTitle: "Mi amiga Carmen",
    readingText: "Carmen es mi mejor amiga y vive en Valencia. Tiene veintiséis años y trabaja como profesora de música en una escuela. Le gusta mucho tocar el piano y leer novelas por la noche. Los sábados vamos juntas al cine o tomamos un zumo de naranja.",
    readingTranslation: "Кармен — моя лучшая подруга, и она живёт в Валенсии. Ей двадцать шесть лет, и она работает учительницей музыки в школе. Она очень любит играть на пианино и читать романы по вечерам. По субботам мы вместе ходим в кино или пьём апельсиновый сок.",
    prompt: "Verdadero o Falso — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "Кармен живёт в Валенсии и работает учительницей музыки.", isTrue: true },
      { text: "Кармен тридцать шесть лет.", isTrue: false },
      { text: "Вечерами она любит читать романы.", isTrue: true },
      { text: "По субботам подруги обычно ходят в спортзал.", isTrue: false }
    ],
    explanation: "Кармен 26 лет («veintiséis años»), она живёт в Валенсии и преподаёт музыку, вечером читает романы, а по субботам они ходят в кино или пьют апельсиновый сок."
  },
  {
    id: "read_vf_a0_84",
    tier: 0,
    type: "reading",
    typeLabel: "Чтение A0 • Verdadero o Falso",
    readingTitle: "Una tarde en la playa",
    readingText: "En agosto pasamos el día en la playa con mis primos. El agua del mar está limpia y tibia. Nadamos durante una hora y jugamos con una pelota amarilla en la arena. Después compramos dos helados de limón y descansamos bajo la sombrilla.",
    readingTranslation: "В августе мы проводим день на пляже с моими двоюродными братьями. Морская вода чистая и тёплая. Мы плаваем целый час и играем с жёлтым мячом на песке. Потом мы покупаем два лимонных мороженых и отдыхаем под зонтом.",
    prompt: "Verdadero o Falso — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "Герой отдыхает на пляже в августе вместе с двоюродными братьями.", isTrue: true },
      { text: "Вода в море грязная и очень холодная.", isTrue: false },
      { text: "Они играют на песке с жёлтым мячом.", isTrue: true },
      { text: "После купания они покупают шоколадный торт.", isTrue: false }
    ],
    explanation: "Они отдыхают в августе с кузенами, вода чистая и тёплая («limpia y tibia»), играют с жёлтым мячом, а затем покупают лимонное мороженое («helados de limón»)."
  },
  {
    id: "read_vf_a0_85",
    tier: 0,
    type: "reading",
    typeLabel: "Чтение A0 • Verdadero o Falso",
    readingTitle: "La fiesta de cumpleaños",
    readingText: "Hoy es viernes y celebramos el cumpleaños de Lucas en nuestra casa. En la mesa del salón hay un pastel grande de fresas, fruta fresca y tres botellas de zumo. Vienen seis amigos del colegio y escuchamos música alegre. Lucas está muy feliz con su regalo nuevo: una bicicleta roja.",
    readingTranslation: "Сегодня пятница, и мы отмечаем день рождения Лукаса у нас дома. На столе в гостиной стоят большой клубничный торт, свежие фрукты и три бутылки сока. Приходят шесть друзей из школы, и мы слушаем весёлую музыку. Лукас очень счастлив из-за своего нового подарка — красного велосипеда.",
    prompt: "Verdadero o Falso — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "Праздник проходит в кафе в центре города.", isTrue: false },
      { text: "На столе есть клубничный торт и три бутылки сока.", isTrue: true },
      { text: "На день рождения приходят шестеро школьных друзей.", isTrue: true },
      { text: "Лукасу подарили новый синий рюкзак.", isTrue: false }
    ],
    explanation: "Праздник проходит дома («en nuestra casa»), на столе клубничный торт, фрукты и 3 бутылки сока, пришли 6 друзей, а подарком стал красный велосипед («una bicicleta roja»)."
  },
  {
    id: "read_vf_a0_86",
    tier: 0,
    type: "reading",
    typeLabel: "Чтение A0 • Verdadero o Falso",
    readingTitle: "Mi reloj nuevo",
    readingText: "Mi tío me regaló un reloj nuevo la semana pasada. Es un reloj pequeño, moderno y de color negro. Ahora lo llevo todos los días en la mano izquierda para llegar a tiempo a clase. Funciona muy bien y me gusta mucho.",
    readingTranslation: "На прошлой неделе мой дядя подарил мне новые часы. Это маленькие, современные часы чёрного цвета. Теперь я ношу их каждый день на левой руке, чтобы приходить на уроки вовремя. Они отлично работают и мне очень нравятся.",
    prompt: "Verdadero o Falso — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "Часы герою подарила его бабушка.", isTrue: false },
      { text: "Новые часы маленькие и чёрного цвета.", isTrue: true },
      { text: "Герой носит часы на левой руке каждый день.", isTrue: true },
      { text: "Часы сломаны и показывают неправильное время.", isTrue: false }
    ],
    explanation: "Часы подарил дядя («Mi tío»), они маленькие и чёрные, герой носит их на левой руке каждый день, и они отлично работают («Funciona muy bien»)."
  },
  {
    id: "read_vf_a0_87",
    tier: 0,
    type: "reading",
    typeLabel: "Чтение A0 • Verdadero o Falso",
    readingTitle: "La clase de dibujo",
    readingText: "Todos los sábados por la mañana voy a una clase de dibujo cerca de mi casa. Somos ocho alumnos en el grupo y nuestro profesor es muy paciente. Hoy dibujamos una montaña, un río azul y dos casas blancas en papel grande. No usamos lápices, solo pintamos con pinceles.",
    readingTranslation: "Каждую субботу утром я хожу на урок рисования недалеко от дома. В группе нас восемь учеников, и наш учитель очень терпеливый. Сегодня мы рисуем на большой бумаге гору, синюю реку и два белых дома. Мы не используем карандаши, а рисуем только кистями.",
    prompt: "Verdadero o Falso — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "Занятия по рисованию проходят по воскресеньям вечером.", isTrue: false },
      { text: "В группе восемь учеников.", isTrue: true },
      { text: "Сегодня они рисуют гору, синюю реку и два белых дома.", isTrue: true },
      { text: "Ученики используют карандаши и не берут кисти.", isTrue: false }
    ],
    explanation: "Урок проходит по субботам утром («sábados por la mañana»), в группе 8 учеников, на рисунке гора, река и два дома, и рисуют они только кистями («solo pintamos con pinceles»)."
  },
  {
    id: "read_vf_a1_88",
    tier: 1,
    type: "reading",
    typeLabel: "Чтение A1 • Verdadero o Falso",
    readingTitle: "Un concierto en el parque",
    readingText: "Este viernes hay un concierto gratuito de música acústica en el parque central. Empieza a las ocho de la tarde y dura aproximadamente dos horas. Voy a ir con mis compañeros de piso y vamos a llevar una manta para sentarnos en la hierba. Si llueve, el concierto se trasladará al centro cultural.",
    readingTranslation: "В эту пятницу в центральном парке пройдёт бесплатный концерт акустической музыки. Он начинается в восемь вечера и длится примерно два часа. Я пойду со своими соседями по квартире, и мы возьмём плед, чтобы сидеть на траве. Если пойдёт дождь, концерт перенесут в культурный центр.",
    prompt: "Verdadero o Falso — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "Билет на концерт в центральном парке стоит дорого.", isTrue: false },
      { text: "Концерт начинается в 20:00 и длится около двух часов.", isTrue: true },
      { text: "Герой пойдёт на концерт вместе с соседями по квартире.", isTrue: true },
      { text: "В случае дождя концерт полностью отменят.", isTrue: false }
    ],
    explanation: "Концерт бесплатный («gratuito»), начинается в 20:00, длится около 2 часов, идут соседи по квартире с пледом, а при дожде его перенесут в культурный центр («se trasladará»)."
  },
  {
    id: "read_vf_a1_89",
    tier: 1,
    type: "reading",
    typeLabel: "Чтение A1 • Verdadero o Falso",
    readingTitle: "Viaje en autobús a Sevilla",
    readingText: "Mañana viajo en autobús desde Córdoba hasta Sevilla para visitar a mi prima. Compré el billete en la taquilla de la estación y elegí un asiento al lado de la ventanilla. El autobús sale a las nueve menos cuarto de la mañana y tarda casi dos horas. Solo llevo una mochila pequeña, así que no necesito facturar equipaje.",
    readingTranslation: "Завтра я еду на автобусе из Кордовы в Севилью, чтобы навестить двоюродную сестру. Я купила билет в кассе вокзала и выбрала место у окна. Автобус отправляется без четверти девять утра и едет почти два часа. Я беру с собой только маленький рюкзак, поэтому мне не нужно сдавать багаж.",
    prompt: "Verdadero o Falso — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "Героиня едет в Севилью на поезде.", isTrue: false },
      { text: "Она выбрала место рядом с окном.", isTrue: true },
      { text: "Автобус отправляется в 8:45 утра.", isTrue: true },
      { text: "У неё с собой два больших чемодана.", isTrue: false }
    ],
    explanation: "Поездка на автобусе («en autobús»), место у окна («al lado de la ventanilla»), отправление в 8:45 («nueve menos cuarto»), а с собой только маленький рюкзак («una mochila pequeña»)."
  },
  {
    id: "read_vf_a1_90",
    tier: 1,
    type: "reading",
    typeLabel: "Чтение A1 • Verdadero o Falso",
    readingTitle: "Aprender a nadar de adulto",
    readingText: "Hace tres meses decidí apuntarme a clases de natación porque nunca aprendí a nadar bien de niño. Voy a la piscina cubierta dos veces por semana, los lunes y los miércoles por la tarde. Al principio tenía un poco de miedo al agua profunda, pero mi monitora es muy paciente. Ahora ya nado sin problemas y me siento con mucha más energía.",
    readingTranslation: "Три месяца назад я решил записаться на уроки плавания, потому что в детстве так и не научился хорошо плавать. Я хожу в крытый бассейн два раза в неделю — по понедельникам и средам вечером. Сначала я немного боялся глубокой воды, но мой инструктор очень терпеливая. Сейчас я уже спокойно плаваю и чувствую гораздо больше энергии.",
    prompt: "Verdadero o Falso — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "В детстве герой уже отлично умел плавать.", isTrue: false },
      { text: "Он ходит в крытый бассейн по понедельникам и средам.", isTrue: true },
      { text: "Сначала он немного боялся глубокой воды.", isTrue: true },
      { text: "Сейчас занятия дают ему больше энергии.", isTrue: true }
    ],
    explanation: "В детстве он не научился плавать («nunca aprendí»), занимается дважды в неделю по понедельникам и средам, сначала боялся глубины, а теперь чувствует больше энергии."
  },
  {
    id: "read_vf_a1_91",
    tier: 1,
    type: "reading",
    typeLabel: "Чтение A1 • Verdadero o Falso",
    readingTitle: "Una mañana en el museo",
    readingText: "El domingo fuimos al museo de arte moderno con toda la clase. Compramos las entradas por internet para no hacer cola en la puerta. Al entrar alquilamos una audioguía que explicaba la historia de cada cuadro famoso. Antes de salir, compré dos postales en la tienda del museo para enviarlas a mi familia.",
    readingTranslation: "В воскресенье мы пошли в музей современного искусства всем классом. Мы купили билеты через интернет, чтобы не стоять в очереди у входа. Войдя внутрь, мы взяли напрокат аудиогид, который рассказывал историю каждой известной картины. Перед уходом я купил в музейном магазине две открытки, чтобы отправить их своей семье.",
    prompt: "Verdadero o Falso — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "Класс купил билеты онлайн, чтобы избежать очереди.", isTrue: true },
      { text: "Аудиогид в музее не работал.", isTrue: false },
      { text: "На выходе герой купил две открытки для своей семьи.", isTrue: true },
      { text: "Они посетили музей в понедельник вечером.", isTrue: false }
    ],
    explanation: "Они ходили в воскресенье («El domingo»), купили билеты онлайн от очереди («para no hacer cola»), пользовались аудиогидом и купили две открытки семье."
  },
  {
    id: "read_vf_a1_92",
    tier: 1,
    type: "reading",
    typeLabel: "Чтение A1 • Verdadero o Falso",
    readingTitle: "Cocinar tortilla de patatas",
    readingText: "Hoy quiero preparar una tortilla de patatas para la cena. Necesito cinco huevos, cuatro patatas medianas, una cebolla dulce, aceite de oliva y un poco de sal. Primero pelo y corto las patatas en láminas finas y las frío despacio en la sartén. Mientras tanto, bato los huevos en un bol grande.",
    readingTranslation: "Сегодня я хочу приготовить картофельную тортилью на ужин. Мне нужны пять яиц, четыре средние картофелины, одна сладкая луковица, оливковое масло и немного соли. Сначала я чищу и нарезаю картофель тонкими ломтиками и медленно обжариваю их на сковороде. Тем временем я взбиваю яйца в большой миске.",
    prompt: "Verdadero o Falso — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "Блюдо готовится на завтрак.", isTrue: false },
      { text: "В рецепте используются яйца, картофель, лук, масло и соль.", isTrue: true },
      { text: "Картофель нарезается тонкими ломтиками и обжаривается на сковороде.", isTrue: true },
      { text: "Автор готовит тортилью без яиц.", isTrue: false }
    ],
    explanation: "Тортилью готовят на ужин («para la cena»), в списке есть 5 яиц, картофель, лук, масло и соль, а картофель режется тонкими ломтиками («láminas finas») и жарится."
  },
  {
    id: "read_vf_a1_93",
    tier: 1,
    type: "reading",
    typeLabel: "Чтение A1 • Verdadero o Falso",
    readingTitle: "Llegó el otoño a la ciudad",
    readingText: "En octubre los días son más cortos y empieza a refrescar por las tardes. Las hojas de los árboles del parque cambian de color y cubren el suelo de tonos naranjas y marrones. Muchas mañanas hay niebla ligera cerca del río. Es la época perfecta para llevar un jersey cómodo y tomar bebidas calientes.",
    readingTranslation: "В октябре дни становятся короче, и по вечерам начинает холодать. Листья на деревьях в парке меняют цвет и покрывают землю оранжевыми и коричневыми оттенками. Многие утра у реки бывает лёгкий туман. Это идеальное время, чтобы носить уютный свитер и пить горячие напитки.",
    prompt: "Verdadero o Falso — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "В октябре дни становятся длиннее и жарче.", isTrue: false },
      { text: "Опавшие листья в парке окрашивают землю в оранжевые и коричневые цвета.", isTrue: true },
      { text: "По утрам возле реки нередко стоит лёгкий туман.", isTrue: true },
      { text: "В такую погоду люди носят летние футболки без свитеров.", isTrue: false }
    ],
    explanation: "В октябре дни короче («más cortos»), по вечерам прохладно, листья оранжевые и коричневые, у реки бывает лёгкий туман («niebla ligera»), и носят уютный свитер."
  },
  {
    id: "read_vf_a1_94",
    tier: 1,
    type: "reading",
    typeLabel: "Чтение A1 • Verdadero o Falso",
    readingTitle: "Perder el último metro",
    readingText: "El sábado salimos a cenar en un barrio bastante lejos de mi casa. La conversación fue tan divertida que no miramos el reloj hasta medianoche. Cuando llegamos a la estación de metro, la puerta ya estaba cerrada. Por suerte, pasó un autobús nocturno diez minutos después y no tuve que pagar un taxi caro.",
    readingTranslation: "В субботу мы пошли поужинать в районе довольно далеко от моего дома. Беседа была такой весёлой, что мы не смотрели на часы до полуночи. Когда мы дошли до станции метро, двери уже были закрыты. К счастью, через десять минут прошёл ночной автобус, и мне не пришлось платить за дорогое такси.",
    prompt: "Verdadero o Falso — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "Друзья ужинали совсем рядом с домом рассказчика.", isTrue: false },
      { text: "Они заметили время только в полночь.", isTrue: true },
      { text: "Станция метро уже закрылась к их приходу.", isTrue: true },
      { text: "Рассказчику пришлось ехать домой на дорогом такси.", isTrue: false }
    ],
    explanation: "Ужинали далеко от дома («bastante lejos»), посмотрели на часы в полночь («hasta medianoche»), метро было закрыто, а домой он уехал на ночном автобусе («autobús nocturno»)."
  },
  {
    id: "read_vf_b1_95",
    tier: 2,
    type: "reading",
    typeLabel: "Чтение A2–B1 • Verdadero o Falso",
    readingTitle: "Los cafés de intercambio de idiomas",
    readingText: "En muchas ciudades grandes se organizan encuentros semanales en cafeterías para practicar idiomas de manera informal. La idea es sencilla: personas de distintos países se sientan juntas y dedican la mitad del tiempo a conversar en español y la otra mitad en otra lengua, como inglés o francés. Además de perder el miedo a equivocarse, quienes asisten suelen hacer amistades nuevas y conocer expresiones cotidianas que no aparecen en los manuales.",
    readingTranslation: "Во многих крупных городах в кафе организуют еженедельные встречи для неформальной практики языков. Идея проста: люди из разных стран садятся вместе и половину времени общаются на испанском, а другую половину — на другом языке, например английском или французском. Помимо избавления от страха ошибиться, участники нередко заводят новых друзей и узнают живые выражения, которых нет в учебниках.",
    prompt: "Verdadero o Falso — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "Встречи языкового обмена проходят еженедельно в неформальной обстановке.", isTrue: true },
      { text: "Участники говорят исключительно на испанском языке всё время встречи.", isTrue: false },
      { text: "Подобная практика помогает перестать бояться ошибок в речи.", isTrue: true },
      { text: "На встречах обсуждают только сложные правила из академических учебников.", isTrue: false }
    ],
    explanation: "Встречи проходят каждую неделю в кафе, время делят пополам между языками, участники преодолевают страх ошибок («perder el miedo a equivocarse») и учат живые разговорные фразы."
  },
  {
    id: "read_vf_b1_96",
    tier: 2,
    type: "reading",
    typeLabel: "Чтение A2–B1 • Verdadero o Falso",
    readingTitle: "Viajar solo con equipaje de mano",
    readingText: "Cada vez más viajeros prefieren desplazarse únicamente con una mochila o una maleta pequeña de cabina incluso en escapadas de una semana. De este modo evitan esperar frente a las cintas de equipaje al aterrizar y reducen el riesgo de que su maleta se extravíe durante una escala. Aunque al hacer la maleta hay que elegir prendas que combinen bien entre sí, la ligereza al moverse por estaciones y calles empedradas compensa el esfuerzo.",
    readingTranslation: "Всё больше путешественников предпочитают ездить только с рюкзаком или небольшим чемоданом ручной клади даже в поездки длиной в неделю. Так они избегают ожидания у багажных лент после посадки и снижают риск потери чемодана при пересадке. Хотя при сборах приходится подбирать вещи, которые хорошо сочетаются друг с другом, лёгкость передвижения по вокзалам и мощёным улочкам окупает эти усилия.",
    prompt: "Verdadero o Falso — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "Путешествие с ручной кладью избавляет от ожидания у багажной ленты.", isTrue: true },
      { text: "Такой способ подходит только для поездок короче двух дней.", isTrue: false },
      { text: "При сборах важно выбирать одежду, которая легко комбинируется.", isTrue: true },
      { text: "Отказ от большого чемодана увеличивает риск его потери при пересадке.", isTrue: false }
    ],
    explanation: "Ручная кладь удобна даже на неделю («de una semana»), избавляет от ожидания у ленты и снижает риск потери («reducen el riesgo»), а одежду подбирают так, чтобы вещи сочетались."
  },
  {
    id: "read_vf_b1_97",
    tier: 2,
    type: "reading",
    typeLabel: "Чтение A2–B1 • Verdadero o Falso",
    readingTitle: "La vida en los mercados municipales",
    readingText: "Los mercados tradicionales de España han sabido renovarse sin perder su esencia original. Junto a los puestos de siempre donde los vecinos compran pescado fresco, embutidos y fruta de temporada, muchos mercados cuentan hoy con pequeñas barras gastronómicas. Allí es habitual pedir unas tapas recién cocinadas o charlar con los comerciantes, que conocen por su nombre a la clientela habitual.",
    readingTranslation: "Традиционные рынки Испании сумели обновиться, не утратив своей изначальной сути. Рядом с привычными прилавками, где местные жители покупают свежую рыбу, колбасы и сезонные фрукты, во многих рынках сегодня работают небольшие гастрономические стойки. Там принято заказывать свежеприготовленные тапас или болтать с продавцами, которые знают постоянных покупателей по именам.",
    prompt: "Verdadero o Falso — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "На испанских рынках больше не продают свежую рыбу и фрукты.", isTrue: false },
      { text: "Во многих обновлённых рынках появились небольшие стойки с тапас.", isTrue: true },
      { text: "Продавцы часто знают постоянных покупателей по имени.", isTrue: true },
      { text: "На рынках запрещено готовить и есть еду на месте.", isTrue: false }
    ],
    explanation: "На прилавках по-прежнему продают рыбу, колбасы и сезонные фрукты, рядом открылись гастрономические стойки со свежими тапас, а продавцы знают постоянных клиентов по именам."
  },
  {
    id: "read_vf_b1_98",
    tier: 2,
    type: "reading",
    typeLabel: "Чтение A2–B1 • Verdadero o Falso",
    readingTitle: "Apagar las pantallas antes de dormir",
    readingText: "Consultar el teléfono o ver series en la cama justo antes de acostarse se ha vuelto un hábito muy extendido, pero afecta al descanso nocturno. La luz intensa de las pantallas engaña al cerebro y retrasa la sensación natural de sueño, además de mantener la mente activa con noticias y mensajes. Dejar el móvil fuera del dormitorio y leer unas páginas en papel durante veinte minutos facilita conciliar el sueño mucho más rápido.",
    readingTranslation: "Проверка телефона или просмотр сериалов в постели прямо перед сном стали очень распространённой привычкой, но это вредит ночному отдыху. Яркий свет экранов обманывает мозг и задерживает естественное чувство сонливости, а также держит ум в напряжении из-за новостей и сообщений. Если оставлять телефон за пределами спальни и читать бумажную книгу двадцать минут, засыпать становится гораздо быстрее.",
    prompt: "Verdadero o Falso — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "Свет экранов задерживает естественное наступление сонливости.", isTrue: true },
      { text: "Чтение новостей в телефоне помогает мозгу быстрее расслабиться.", isTrue: false },
      { text: "Оставлять телефон вне спальни полезно для быстрого засыпания.", isTrue: true },
      { text: "Бумажные книги вредят сну так же сильно, как и экраны.", isTrue: false }
    ],
    explanation: "Свет экрана задерживает сонливость («retrasa la sensación natural de sueño»), новости и сообщения держат ум активным, а бумага в течение 20 минут без телефона в спальне помогает быстрее уснуть."
  },
  {
    id: "read_vf_b1_99",
    tier: 2,
    type: "reading",
    typeLabel: "Чтение A2–B1 • Verdadero o Falso",
    readingTitle: "Voluntariado en un refugio de animales",
    readingText: "Desde hace un año, Clara colabora los sábados como voluntaria en un refugio local para perros y gatos abandonados. Su tarea principal consiste en sacar a pasear a los perros más tímidos para que se acostumbren al contacto con las personas y ganen confianza. Aunque al principio le daba pena ver cuántos animales esperaban hogar, ahora disfruta al ver cómo muchos encuentran familias responsables gracias a la difusión en redes.",
    readingTranslation: "Вот уже год Клара по субботам помогает в качестве волонтёра в местном приюте для бездомных собак и кошек. Её главная задача заключается в том, чтобы выгуливать самых застенчивых собак, чтобы они привыкали к общению с людьми и обретали уверенность. Хотя сначала ей было грустно видеть, сколько животных ждут дом, теперь она радуется тому, как многие находят ответственные семьи благодаря публикациям в соцсетях.",
    prompt: "Verdadero o Falso — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "Клара работает волонтёром в приюте уже пять лет каждый день.", isTrue: false },
      { text: "Она выгуливает самых пугливых собак, чтобы они привыкали к людям.", isTrue: true },
      { text: "Социальные сети помогают животным из приюта находить новые семьи.", isTrue: true },
      { text: "В приюте живут только кошки и совсем нет собак.", isTrue: false }
    ],
    explanation: "Клара помогает один год по субботам («Desde hace un año... los sábados») в приюте для собак и кошек, выгуливает робких собак, а соцсети помогают животным обрести семьи."
  },
  {
    id: "read_vf_b1_100",
    tier: 2,
    type: "reading",
    typeLabel: "Чтение A2–B1 • Verdadero o Falso",
    readingTitle: "Mirar las estrellas desde el desierto de Atacama",
    readingText: "El desierto de Atacama, en el norte de Chile, está considerado uno de los mejores lugares del planeta para observar el cielo nocturno. Gracias a su altitud elevada, a la ausencia casi total de nubes y a la baja contaminación lumínica, las estrellas se ven con una nitidez extraordinaria. Por esta razón, varios observatorios internacionales han instalado allí sus telescopios más avanzados.",
    readingTranslation: "Пустыня Атакама на севере Чили считается одним из лучших мест на планете для наблюдения за ночным небом. Благодаря большой высоте над уровнем моря, почти полному отсутствию облаков и низкому световому загрязнению звёзды видны с поразительной чёткостью. По этой причине несколько международных обсерваторий установили там свои самые современные телескопы.",
    prompt: "Verdadero o Falso — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "Пустыня Атакама находится на самом юге Аргентины.", isTrue: false },
      { text: "Большая высота и ясное небо делают звёзды особенно чёткими.", isTrue: true },
      { text: "В этом регионе наблюдается очень высокое световое загрязнение.", isTrue: false },
      { text: "Международные обсерватории разместили в Атакаме современные телескопы.", isTrue: true }
    ],
    explanation: "Атакама расположена на севере Чили («norte de Chile»); там низкое световое загрязнение («baja contaminación lumínica»), большая высота и почти нет облаков, поэтому там стоят передовые телескопы."
  },
  {
    id: "read_a1_tortuga_4",
    tier: 1,
    type: "reading",
    typeLabel: "Чтение A0–A1 • Животные",
    readingTitle: "Tortugas grandes y lentas",
    readingText: "En las islas Galápagos hay tortugas gigantes. Son muy lentas, pero viven muchos años. Comen plantas y descansan al sol.",
    readingTranslation: "На Галапагосских островах есть гигантские черепахи. Они очень медленные, но живут много лет. Они едят растения и отдыхают на солнце.",
    prompt: "Чем питаются эти черепахи и какие они?",
    options: [
      "Едят растения, очень медленные и живут много лет",
      "Едят только рыбу и плавают очень быстро",
      "Живут в городе и спят зимой под снегом",
      "Живут только один год и летают"
    ],
    correct: 0,
    explanation: "В тексте сказано: «Son muy lentas, pero viven muchos años. Comen plantas»."
  },
  {
    id: "read_a1_cuba_5",
    tier: 1,
    type: "reading",
    typeLabel: "Чтение A0–A1 • Факты и транспорт",
    readingTitle: "Coches clásicos en La Habana",
    readingText: "Cuba es una isla en el mar Caribe. En las calles de La Habana hay muchos coches antiguos de colores. La gente los cuida mucho.",
    readingTranslation: "Куба — это остров в Карибском море. На улицах Гаваны много разноцветных старинных машин. Люди очень бережно за ними следят.",
    prompt: "Что можно часто увидеть на улицах Гаваны?",
    options: [
      "Много разноцветных старинных машин",
      "Только трамваи и поезда",
      "Огромные снежные сугробы",
      "Пустые улицы без домов"
    ],
    correct: 0,
    explanation: "Фраза «hay muchos coches antiguos de colores» — «много разноцветных старинных машин»."
  },

  /* --- БЛОК 2: 5 ОСНОВНЫХ ТЕКСТОВ (A2–B1) — ФАКТЫ И ГЕОГРАФИЯ --- */
  {
    id: "read_b1_patagonia_6",
    tier: 2,
    type: "reading",
    typeLabel: "Чтение A2–B1 • Южная Америка",
    readingTitle: "El viento y los glaciares de la Patagonia",
    readingText: "La Patagonia ocupa el sur de Chile y Argentina y es famosa por sus paisajes extremos. Allí sopla un viento fuerte que a veces dificulta caminar en línea recta. Sin embargo, los glaciares azulados y las lagunas rodeadas de picos nevados atraen a montañeros de todo el mundo.",
    readingTranslation: "Патагония занимает юг Чили и Аргентины и славится своими суровыми пейзажами. Там дует сильный ветер, который порой мешает идти прямо. Тем не менее ледники с голубоватым оттенком и лагуны в окружении снежных пиков привлекают альпинистов со всего мира.",
    prompt: "Какая особенность погоды в Патагонии упомянута в тексте?",
    options: [
      "Сильный ветер, который иногда мешает идти прямо",
      "Постоянная тропическая жара без ветра",
      "Полное отсутствие снега круглый год",
      "Короткие дожди только по ночам"
    ],
    correct: 0,
    explanation: "В тексте говорится: «sopla un viento fuerte que a veces dificulta caminar en línea recta»."
  },
  {
    id: "read_b1_canary_7",
    tier: 2,
    type: "reading",
    typeLabel: "Чтение A2–B1 • Испания, вулканы",
    readingTitle: "Volcanes y microclimas en las Islas Canarias",
    readingText: "Las Islas Canarias tienen origen volcánico y están frente a la costa noroeste de África, aunque pertenecen a España. En una misma isla puede haber niebla en la montaña, playas soleadas en la costa y campos de lava oscura. Por eso muchos visitantes dicen que parecen varios destinos en uno.",
    readingTranslation: "Канарские острова имеют вулканическое происхождение и находятся у северо-западного побережья Африки, хотя относятся к Испании. На одном и том же острове могут быть туман в горах, солнечные пляжи на побережье и поля тёмной лавы. Поэтому многие путешественники говорят, что они словно объединяют сразу несколько разных мест.",
    prompt: "Почему путешественникам кажется, что на одном острове сочетаются разные места?",
    options: [
      "На небольшом расстоянии встречаются туман в горах, солнечные пляжи и лавовые поля",
      "Острова каждый месяц меняют своё положение в океане",
      "Там нет ни гор, ни пляжей, только пустыня",
      "На всех островах круглый год идёт снег"
    ],
    correct: 0,
    explanation: "«En una misma isla puede haber niebla en la montaña, playas soleadas en la costa y campos de lava oscura»."
  },
  {
    id: "read_b1_condor_8",
    tier: 2,
    type: "reading",
    typeLabel: "Чтение A2–B1 • Фауна Анд",
    readingTitle: "El vuelo del cóndor andino",
    readingText: "El cóndor de los Andes es una de las aves voladoras más grandes del planeta y un símbolo en varios países andinos. En lugar de batir las alas sin parar, aprovecha las corrientes de aire cálido que suben por las laderas. Así logra planear durante horas sin apenas gastar energía.",
    readingTranslation: "Андский кондор — одна из крупнейших летающих птиц на планете и символ нескольких андских стран. Вместо того чтобы непрерывно махать крыльями, он использует потоки тёплого воздуха, поднимающиеся по склонам. Так ему удаётся парить часами, почти не тратя сил.",
    prompt: "Как кондору удаётся долго держаться в воздухе, почти не тратя энергию?",
    options: [
      "Он парит, используя восходящие потоки тёплого воздуха",
      "Он очень быстро машет крыльями каждую секунду",
      "Он летает только над поверхностью моря",
      "Он отдыхает на ветках каждые пять минут"
    ],
    correct: 0,
    explanation: "«Aprovecha las corrientes de aire cálido que suben por las laderas» и «logra planear durante horas sin apenas gastar energía»."
  },
  {
    id: "read_b1_siesta_9",
    tier: 2,
    type: "reading",
    typeLabel: "Чтение A2–B1 • Культура и ритм дня",
    readingTitle: "Horarios y vida en la calle en España",
    readingText: "En España los horarios de comida y de actividad social suelen ser más tardíos que en otros países europeos. A mediodía hace mucho calor en verano, por lo que mucha gente prefiere salir a pasear o reunirse al caer la tarde. Las plazas y terrazas se llenan entonces de familias y amigos conversando.",
    readingTranslation: "В Испании время приёмов пищи и вечерней активности обычно сдвинуто на более поздние часы, чем в других европейских странах. В полдень летом бывает очень жарко, поэтому многие предпочитают выходить на прогулку или встречаться ближе к вечеру. Площади и уличные столики тогда наполняются семьями и друзьями за беседой.",
    prompt: "Когда обычно оживляются улицы, площади и террасы по тексту?",
    options: [
      "Ближе к вечеру, когда спадает дневная жара",
      "Ранним утром до восхода солнца",
      "Только в дождливые дни зимой",
      "В самый пик полуденной жары"
    ],
    correct: 0,
    explanation: "«Mucha gente prefiere salir a pasear o reunirse al caer la tarde. Las plazas y terrazas se llenan entonces...»."
  },
  {
    id: "read_b1_amazon_10",
    tier: 2,
    type: "reading",
    typeLabel: "Чтение A2–B1 • Реки и тропики",
    readingTitle: "Los ríos de la cuenca amazónica",
    readingText: "La cuenca del Amazonas abarca partes de varios países sudamericanos, entre ellos Perú, Colombia y Bolivia. En muchas zonas donde no hay carreteras, los barcos fluviales funcionan como el transporte principal para personas y mercancías. La selva que rodea los ríos alberga una enorme variedad de plantas, aves e insectos.",
    readingTranslation: "Бассейн Амазонки охватывает части нескольких южноамериканских стран, в том числе Перу, Колумбию и Боливию. Во многих районах, где нет дорог, речные суда служат главным транспортом для людей и грузов. Сельва вокруг рек служит домом для огромного разнообразия растений, птиц и насекомых.",
    prompt: "Какую роль играют речные суда во многих районах бассейна Амазонки?",
    options: [
      "Служат основным транспортом для людей и грузов там, где нет дорог",
      "Используются только для ночных гонок",
      "Заменяют самолёты на дальних перелётах между континентами",
      "Ходят только один раз в год зимой"
    ],
    correct: 0,
    explanation: "В тексте указано: «donde no hay carreteras, los barcos fluviales funcionan como el transporte principal para personas y mercancías»."
  },
  /* ==========================================================================
     НОВЫЕ МИНИ-ТЕКСТЫ (3 A0 + 3 A1 + 4 A2–B1)
     ========================================================================== */
  {
    id: "read_a0_desayuno_11",
    tier: 0,
    type: "reading",
    typeLabel: "Чтение A0 • Завтрак",
    readingTitle: "El desayuno en la cocina",
    readingText: "Son las ocho de la mañana. Desayuno en la cocina con mi hermana. Tomo un vaso de leche fría y como pan con queso. El desayuno está muy rico.",
    readingTranslation: "Сейчас восемь утра. Я завтракаю на кухне с моей сестрой. Я пью стакан холодного молока и ем хлеб с сыром. Завтрак очень вкусный.",
    prompt: "Что герой ест и пьёт на завтрак?",
    options: [
      "Горячий чай и яблочный пирог",
      "Холодное молоко и хлеб с сыром",
      "Апельсиновый сок и рис с рыбой",
      "Кофе с сахаром и сладкое печенье"
    ],
    correct: 1,
    explanation: "В тексте сказано: «Tomo un vaso de leche fría y como pan con queso» — холодное молоко и хлеб с сыром."
  },
  {
    id: "read_a0_familia_12",
    tier: 0,
    type: "reading",
    typeLabel: "Чтение A0 • Семья",
    readingTitle: "Mi casa y mi perro Toby",
    readingText: "Vivo en una casa blanca con mi familia. Mi madre trabaja en una escuela y mi padre es médico. Tenemos un perro negro que se llama Toby. Toby duerme mucho en el jardín.",
    readingTranslation: "Я живу в белом доме со своей семьёй. Моя мама работает в школе, а мой папа — врач. У нас есть чёрная собака, которую зовут Тоби. Тоби много спит в саду.",
    prompt: "Кем работает папа и где спит собака Toby?",
    options: [
      "Папа работает в школе, собака спит на кухне",
      "Папа повар, собака спит в машине",
      "Папа врач, собака спит в саду",
      "Папа учитель, собака гуляет в парке"
    ],
    correct: 2,
    explanation: "«Mi padre es médico» (мой папа — врач) и «Toby duerme mucho en el jardín» (Тоби много спит в саду)."
  },
  {
    id: "read_a0_mercado_13",
    tier: 0,
    type: "reading",
    typeLabel: "Чтение A0 • Покупки",
    readingTitle: "Fruta fresca en el mercado",
    readingText: "Hoy voy al mercado con cinco euros. Quiero comprar cuatro manzanas rojas y dos plátanos amarillos. La fruta está fresca y barata. Pago tres euros y vuelvo a casa feliz.",
    readingTranslation: "Сегодня я иду на рынок с пятью евро. Я хочу купить четыре красных яблока и два жёлтых банана. Фрукты свежие и недорогие. Я плачу три евро и счастливый возвращаюсь домой.",
    prompt: "Сколько евро заплатил герой за фрукты?",
    options: [
      "Три евро",
      "Пять евро",
      "Четыре евро",
      "Два евро"
    ],
    correct: 0,
    explanation: "Фраза «Pago tres euros» означает «Я плачу три евро» (с собой у него было пять евро)."
  },
  {
    id: "read_a1_metro_14",
    tier: 1,
    type: "reading",
    typeLabel: "Чтение A1 • Транспорт",
    readingTitle: "En metro por Madrid",
    readingText: "En Madrid uso el metro casi todos los días para ir a la universidad. Compro una tarjeta recargable porque es más cómoda que un billete sencillo. El viaje dura unos veinte minutos y casi siempre leo un libro durante el trayecto.",
    readingTranslation: "В Мадриде я пользуюсь метро почти каждый день, чтобы ездить в университет. Я покупаю пополняемую карту, потому что она удобнее, чем разовый билет. Поездка длится около двадцати минут, и в пути я почти всегда читаю книгу.",
    prompt: "Почему герой покупает пополняемую карту?",
    options: [
      "Потому что разовые билеты не продаются утром",
      "Потому что по карте можно ездить бесплатно",
      "Потому что с ней поездка длится пять минут",
      "Потому что она удобнее, чем разовый билет"
    ],
    correct: 3,
    explanation: "В тексте написано: «porque es más cómoda que un billete sencillo» — «потому что она удобнее разового билета»."
  },
  {
    id: "read_a1_playa_15",
    tier: 1,
    type: "reading",
    typeLabel: "Чтение A1 • Выходные",
    readingText: "El sábado fuimos en autobús a una playa tranquila cerca de Valencia. El agua del mar estaba bastante cálida y nadamos durante una hora. Al mediodía comimos paella de mariscos en un chiringuito frente al mar.",
    readingTranslation: "В субботу мы поехали на автобусе на спокойный пляж недалеко от Валенсии. Морская вода была довольно тёплой, и мы плавали целый час. В полдень мы поели паэлью с морепродуктами в пляжном кафе прямо у моря.",
    prompt: "На чём герои поехали на пляж и что ели в полдень?",
    options: [
      "На поезде, ели тапас с сыром",
      "На автобусе, ели паэлью с морепродуктами",
      "На машине, ели фруктовый салат",
      "На велосипедах, ели холодный суп"
    ],
    correct: 1,
    explanation: "«Fuimos en autobús» (поехали на автобусе) и «comimos paella de mariscos» (ели паэлью с морепродуктами)."
  },
  {
    id: "read_a1_biblioteca_16",
    tier: 1,
    type: "reading",
    typeLabel: "Чтение A1 • Учёба",
    readingText: "Cuando necesito concentrarme para estudiar, voy a la biblioteca del barrio. Allí hay mucho silencio y mesas grandes con buena luz. Normalmente llevo mi cuaderno y me quedo hasta las siete de la tarde.",
    readingTranslation: "Когда мне нужно сосредоточиться на учёбе, я иду в районную библиотеку. Там очень тихо и есть большие столы с хорошим освещением. Обычно я беру с собой тетрадь и остаюсь до семи вечера.",
    prompt: "До которого часа герой обычно остаётся в библиотеке?",
    options: [
      "До пяти часов дня",
      "До девяти часов утра",
      "До семи часов вечера",
      "До полуночи"
    ],
    correct: 2,
    explanation: "«Me quedo hasta las siete de la tarde» переводится как «остаюсь до семи вечера»."
  },
  {
    id: "read_b1_sevilla_17",
    tier: 2,
    type: "reading",
    typeLabel: "Чтение A2–B1 • Испания, города",
    readingTitle: "Bicicletas y azahar en Sevilla",
    readingText: "En Sevilla es muy común desplazarse en bicicleta gracias a su terreno plano y a la amplia red de carriles bici. En primavera las calles huelen a azahar, la flor blanca de los naranjos que adornan las plazas. Aunque en verano el calor resulta intenso, por las noches la ciudad vuelve a llenarse de vida.",
    readingTranslation: "В Севилье очень удобно передвигаться на велосипеде благодаря ровному рельефу и широкой сети велодорожек. Весной улицы пахнут асааром — белыми цветками апельсиновых деревьев, которые украшают площади. Хотя летом жара бывает сильной, по вечерам город снова наполняется жизнью.",
    prompt: "Почему в Севилье удобно ездить на велосипеде?",
    options: [
      "Из-за ровного рельефа и развитой сети велодорожек",
      "Потому что в центре полностью запретили общественный транспорт",
      "Потому что там круглый год прохладная и дождливая погода",
      "Из-за бесплатной аренды велосипедов в каждом доме"
    ],
    correct: 0,
    explanation: "В тексте отмечено: «gracias a su terreno plano y a la amplia red de carriles bici»."
  },
  {
    id: "read_b1_mate_18",
    tier: 2,
    type: "reading",
    typeLabel: "Чтение A2–B1 • Культура",
    readingTitle: "El ritual de tomar mate",
    readingText: "Tomar mate es una costumbre diaria muy importante en Argentina y Uruguay. Más que una simple bebida, funciona como un gesto social para compartir tiempo con amigos, familiares o compañeros de trabajo. Se prepara con yerba seca y agua caliente en un recipiente especial y se bebe a través de una bombilla metálica.",
    readingTranslation: "Пить мате — очень важная повседневная традиция в Аргентине и Уругвае. Это не просто напиток, а социальный ритуал, чтобы провести время с друзьями, семьёй или коллегами. Его заваривают из сухих листьев йербы и горячей воды в специальном сосуде и пьют через металлическую трубочку — бомбилью.",
    prompt: "Какую роль играет традиция пить мате согласно тексту?",
    options: [
      "Это редкий праздничный напиток, который пьют только по воскресеньям",
      "Его готовят исключительно со льдом и фруктовым сиропом",
      "Его принято пить строго в одиночестве утром перед работой",
      "Это повод пообщаться и разделить время с близкими или коллегами"
    ],
    correct: 3,
    explanation: "«Funciona como un gesto social para compartir tiempo con amigos, familiares o compañeros de trabajo»."
  },
  {
    id: "read_b1_galicia_19",
    tier: 2,
    type: "reading",
    typeLabel: "Чтение A2–B1 • Испания, регионы",
    readingTitle: "El clima verde de Galicia",
    readingText: "A diferencia del sur seco de España, Galicia destaca por sus paisajes verdes, sus rías profundas y un clima mucho más húmedo. Muchas personas caminan durante semanas por distintas rutas hasta llegar a la plaza del Obradoiro, en Santiago de Compostela. La gastronomía local también es famosa, sobre todo por sus pescados y mariscos frescos.",
    readingTranslation: "В отличие от засушливого юга Испании, Галисия выделяется зелёными пейзажами, глубокими морскими заливами-риас и гораздо более влажным климатом. Многие люди неделями идут по разным маршрутам, чтобы добраться до площади Обрадойро в Сантьяго-де-Компостела. Местная кухня также славится прежде всего свежей рыбой и морепродуктами.",
    prompt: "Чем Галисия отличается от юга Испании?",
    options: [
      "Жаркими пустынями и почти полным отсутствием дождей",
      "Более влажным климатом, зелёными пейзажами и глубокими заливами",
      "Тем, что там нет выхода к морю и совсем не едят рыбу",
      "Отсутствием пеших маршрутов для путешественников"
    ],
    correct: 1,
    explanation: "В тексте говорится: «A diferencia del sur seco... Galicia destaca por sus paisajes verdes, sus rías profundas y un clima mucho más húmedo»."
  },
  {
    id: "read_b1_teatro_20",
    tier: 2,
    type: "reading",
    typeLabel: "Чтение A2–B1 • История из жизни",
    readingTitle: "El paraguas olvidado en el teatro",
    readingText: "El viernes pasado fui al teatro con Marta y, como había pronóstico de lluvia, llevé mi paraguas nuevo. La obra nos gustó tanto que al salir seguimos comentando las escenas y no me di cuenta de que lo había dejado debajo de la butaca. Por suerte, cuando llamé al día siguiente, el personal del teatro ya lo había guardado en objetos perdidos.",
    readingTranslation: "В прошлую пятницу я пошёл в театр с Мартой и, поскольку обещали дождь, взял свой новый зонт. Спектакль нам так понравился, что на выходе мы продолжили обсуждать сцены, и я не заметил, что оставил его под креслом. К счастью, когда я позвонил на следующий день, сотрудники театра уже убрали его в бюро находок.",
    prompt: "Почему герой забыл свой зонт в театре?",
    options: [
      "Он подарил его Марте до начала спектакля",
      "В зале выключили свет и он не нашёл своё место",
      "Он увлёкся обсуждением спектакля на выходе",
      "Зонт сломался ещё по дороге в театр"
    ],
    correct: 2,
    explanation: "«Al salir seguimos comentando las escenas y no me di cuenta de que lo había dejado debajo de la butaca»."
  },
  /* ==========================================================================
     ЕЩЁ 15 МИНИ-ТЕКСТОВ ДЛЯ READING (5 A0 + 5 A1 + 5 A2–B1)
     ========================================================================== */
  {
    id: "read_a0_colegio_21",
    tier: 0,
    type: "reading",
    typeLabel: "Чтение A0 • Школа и цвета",
    readingTitle: "Mi mochila escolar",
    readingText: "Tengo una mochila azul para la escuela. Dentro hay un libro rojo, un cuaderno verde y dos lápices amarillos. También llevo una botella de agua pequeña.",
    readingTranslation: "У меня есть синий рюкзак для школы. Внутри лежат красная книга, зелёная тетрадь и два жёлтых карандаша. Ещё я беру с собой маленькую бутылку воды.",
    prompt: "Какого цвета рюкзак и тетрадь?",
    options: [
      "Красный рюкзак и синяя тетрадь",
      "Жёлтый рюкзак и красная тетрадь",
      "Синий рюкзак и зелёная тетрадь",
      "Зелёный рюкзак и жёлтая тетрадь"
    ],
    correct: 2,
    explanation: "В тексте указано: «una mochila azul» (синий рюкзак) и «un cuaderno verde» (зелёная тетрадь)."
  },
  {
    id: "read_a0_clima_22",
    tier: 0,
    type: "reading",
    typeLabel: "Чтение A0 • Погода и одежда",
    readingTitle: "Un domingo frío de enero",
    readingText: "Hoy es domingo y hace mucho frío en enero. Llevo un abrigo negro y una bufanda caliente. En casa bebemos té con limón y miramos por la ventana.",
    readingTranslation: "Сегодня воскресенье, и в январе очень холодно. На мне чёрное пальто и тёплый шарф. Дома мы пьём чай с лимоном и смотрим в окно.",
    prompt: "Что герой надел из-за холодной погоды?",
    options: [
      "Белую футболку и солнечные очки",
      "Чёрное пальто и тёплый шарф",
      "Синие шорты и летнюю шляпу",
      "Красную рубашку и лёгкую куртку"
    ],
    correct: 1,
    explanation: "«Llevo un abrigo negro y una bufanda caliente» переводится как «На мне чёрное пальто и тёплый шарф»."
  },
  {
    id: "read_a0_cumple_23",
    tier: 0,
    type: "reading",
    typeLabel: "Чтение A0 • Праздник",
    readingTitle: "El cumpleaños de Diego",
    readingText: "Hoy es el cumpleaños de mi amigo Diego. Cumple quince años. Compramos un pastel de chocolate grande y tres globos de colores. Cantamos todos juntos en la sala.",
    readingTranslation: "Сегодня день рождения моего друга Диего. Ему исполняется пятнадцать лет. Мы купили большой шоколадный торт и три разноцветных шарика. Мы все вместе поём в гостиной.",
    prompt: "Сколько лет исполнилось Diego и какой торт купили друзья?",
    options: [
      "Двенадцать лет, клубничный торт",
      "Двадцать лет, ванильный торт",
      "Десять лет, яблочный пирог",
      "Пятнадцать лет, шоколадный торт"
    ],
    correct: 3,
    explanation: "«Cumple quince años» (ему исполняется 15 лет) и «un pastel de chocolate grande» (большой шоколадный торт)."
  },
  {
    id: "read_a0_tucan_24",
    tier: 0,
    type: "reading",
    typeLabel: "Чтение A0 • Животные",
    readingTitle: "El tucán de la selva",
    readingText: "El tucán vive en bosques cálidos de América Latina. Es un ave negra con un pico enorme de color naranja. Come frutas dulces y salta entre las ramas altas.",
    readingTranslation: "Тукан живёт в тёплых лесах Латинской Америки. Это чёрная птица с огромным оранжевым клювом. Он ест сладкие фрукты и прыгает по высоким веткам.",
    prompt: "Чем отличается внешний вид тукана?",
    options: [
      "Чёрным оперением и огромным оранжевым клювом",
      "Белыми крыльями и очень длинной шеей",
      "Зелёным хвостом и коротким белым клювом",
      "Серым цветом и умением плавать под водой"
    ],
    correct: 0,
    explanation: "В тексте сказано: «Es un ave negra con un pico enorme de color naranja»."
  },
  {
    id: "read_a0_rutina_25",
    tier: 0,
    type: "reading",
    typeLabel: "Чтение A0 • Вечер дома",
    readingTitle: "Antes de dormir",
    readingText: "Por la noche ceno sopa caliente a las nueve. Después leo un poco o escucho música tranquila en mi habitación. Me acuesto a las diez y media.",
    readingTranslation: "Вечером в девять часов я ужинаю горячим супом. Потом немного читаю или слушаю спокойную музыку в своей комнате. Я ложусь спать в половине одиннадцатого.",
    prompt: "Во сколько герой ложится спать?",
    options: [
      "В девять часов вечера",
      "В половине одиннадцатого",
      "В восемь часов утра",
      "Ровно в полночь"
    ],
    correct: 1,
    explanation: "«Me acuesto a las diez y media» означает «Я ложусь спать в половине одиннадцатого (10:30)»."
  },
  {
    id: "read_a1_restaurante_26",
    tier: 1,
    type: "reading",
    typeLabel: "Чтение A1 • В кафе",
    readingTitle: "Tapas cerca de la plaza",
    readingText: "Entramos en un bar pequeño cerca de la plaza Mayor. El camarero es muy amable y nos recomienda probar las croquetas caseras y la tortilla de patatas. De beber pedimos agua con gas y dos limonadas.",
    readingTranslation: "Мы зашли в небольшой бар рядом с Пласа-Майор. Официант очень любезный и советует нам попробовать домашние крокеты и картофельную тортилью. Из напитков мы заказали газированную воду и два лимонада.",
    prompt: "Что посоветовал официант?",
    options: [
      "Рыбный суп и зелёный салат",
      "Пиццу с сыром и горячий шоколад",
      "Домашние крокеты и картофельную тортилью",
      "Холодный гаспачо и фруктовый десерт"
    ],
    correct: 2,
    explanation: "«Nos recomienda probar las croquetas caseras y la tortilla de patatas» — рекомендует домашние крокеты и картофельную тортилью."
  },
  {
    id: "read_a1_tren_27",
    tier: 1,
    type: "reading",
    typeLabel: "Чтение A1 • Путешествия",
    readingTitle: "Viajar en tren rápido",
    readingText: "Para viajar de Madrid a Barcelona, mucha gente elige el tren rápido AVE. El trayecto dura menos de tres horas y no hace falta ir al aeropuerto. Los asientos son cómodos y desde la ventanilla se ven campos y pueblos.",
    readingTranslation: "Для поездки из Мадрида в Барселону многие выбирают скоростной поезд AVE. Дорога занимает меньше трёх часов, и не нужно ехать в аэропорт. Сиденья удобные, а из окна видны поля и деревни.",
    prompt: "Сколько длится поездка на поезде AVE из Мадрида в Барселону?",
    options: [
      "Меньше трёх часов",
      "Около шести часов",
      "Ровно пять часов",
      "Целую ночь"
    ],
    correct: 0,
    explanation: "В тексте написано: «El trayecto dura menos de tres horas» — «Поездка длится меньше трёх часов»."
  },
  {
    id: "read_a1_tienda_28",
    tier: 1,
    type: "reading",
    typeLabel: "Чтение A1 • Магазин",
    readingTitle: "Una chaqueta para el otoño",
    readingText: "Necesito una chaqueta nueva para el otoño. En la tienda encuentro una chaqueta gris muy bonita, pero la talla pequeña me queda un poco estrecha. Le pido a la dependienta una talla mediana y me queda perfecta.",
    readingTranslation: "Мне нужна новая куртка на осень. В магазине я нахожу очень красивую серую куртку, но маленький размер мне немного тесен. Я прошу у продавщицы средний размер, и он подходит мне идеально.",
    prompt: "Какая проблема возникла сначала с серой курткой?",
    options: [
      "Она стоила слишком дорого",
      "В магазине не было серого цвета",
      "Большой размер оказался слишком длинным",
      "Маленький размер оказался немного тесным"
    ],
    correct: 3,
    explanation: "«La talla pequeña me queda un poco estrecha» означает «Маленький размер сидит на мне немного тесно»."
  },
  {
    id: "read_a1_uruguay_29",
    tier: 1,
    type: "reading",
    typeLabel: "Чтение A1 • Уругвай",
    readingTitle: "La Rambla de Montevideo",
    readingText: "Montevideo es la capital de Uruguay y tiene un paseo muy largo junto al agua llamado la Rambla. Cada tarde cientos de personas caminan por allí, montan en bicicleta o miran la puesta de sol. Es un lugar tranquilo y muy popular entre los vecinos.",
    readingTranslation: "Монтевидео — столица Уругвая, и там есть очень длинная набережная у воды под названием Рамбла. Каждый вечер сотни людей гуляют там, катаются на велосипедах или смотрят на закат. Это спокойное и очень популярное среди местных жителей место.",
    prompt: "Что такое La Rambla в Монтевидео?",
    options: [
      "Крупный железнодорожный вокзал в центре",
      "Длинная набережная у воды для прогулок и отдыха",
      "Старинный университет в горах",
      "Большой рынок фруктов и специй"
    ],
    correct: 1,
    explanation: "«Tiene un paseo muy largo junto al agua llamado la Rambla» — длинная прогулочная набережная у воды."
  },
  {
    id: "read_a1_salud_30",
    tier: 1,
    type: "reading",
    typeLabel: "Чтение A1 • В аптеке",
    readingTitle: "Una visita a la farmacia",
    readingText: "Ayer por la tarde empecé a tener dolor de garganta por el aire frío. Esta mañana fui a la farmacia que está enfrente de mi edificio. El farmacéutico me dio unas pastillas suaves y me aconsejó beber mucho líquido caliente.",
    readingTranslation: "Вчера вечером у меня заболело горло из-за холодного воздуха. Сегодня утром я пошёл в аптеку, которая находится напротив моего дома. Аптекарь дал мне мягкие пастилки и посоветовал пить много горячей жидкости.",
    prompt: "Что посоветовал аптекарь?",
    options: [
      "Заняться бегом на свежем воздухе",
      "Есть больше холодного мороженого",
      "Пить много горячей жидкости",
      "Не выходить из дома целую неделю"
    ],
    correct: 2,
    explanation: "«Me aconsejó beber mucho líquido caliente» — «Он посоветовал мне пить много горячей жидкости»."
  },
  {
    id: "read_b1_costarica_31",
    tier: 2,
    type: "reading",
    typeLabel: "Чтение A2–B1 • Коста-Рика",
    readingTitle: "El significado de «pura vida»",
    readingText: "En Costa Rica la expresión «pura vida» se escucha en todas partes: sirve tanto para saludar como para agradecer o decir que todo marcha bien. El país protege una gran parte de su territorio en parques nacionales y reservas naturales. Por eso recibe a viajeros interesados en observar monos, perezosos y bosques nubosos sin dañar el entorno.",
    readingTranslation: "В Коста-Рике выражение «pura vida» слышно повсюду: оно используется и как приветствие, и как благодарность, и чтобы сказать, что всё идёт хорошо. Страна охраняет значительную часть своей территории в национальных парках и природных заповедниках. Поэтому она принимает путешественников, которым интересно наблюдать за обезьянами, ленивцами и облачными лесами, не вредя природе.",
    prompt: "Как используется выражение «pura vida» в Коста-Рике?",
    options: [
      "Только как официальное прощание в письмах",
      "И для приветствия, и для благодарности, и в значении «всё отлично»",
      "Исключительно как название национального парка",
      "Только среди гидов в высокогорье"
    ],
    correct: 1,
    explanation: "«Sirve tanto para saludar como para agradecer o decir que todo marcha bien»."
  },
  {
    id: "read_b1_metro_cdmx_32",
    tier: 2,
    type: "reading",
    typeLabel: "Чтение A2–B1 • Мексика, факты",
    readingTitle: "Los iconos del metro de Ciudad de México",
    readingText: "Quienes visitan Ciudad de México suelen fijarse en un detalle curioso del metro: cada estación tiene, además de su nombre, un símbolo gráfico único. Cuando se inauguró la red en 1969, este sistema ayudó a que personas que no sabían leer o que venían de otras regiones pudieran orientarse fácilmente. Hoy en día esos iconos forman parte de la identidad visual de la capital.",
    readingTranslation: "Те, кто приезжает в Мехико, часто замечают любопытную деталь метро: у каждой станции, помимо названия, есть уникальный графический символ. Когда сеть открыли в 1969 году, эта система помогла легко ориентироваться людям, которые не умели читать или приезжали из других регионов. Сегодня эти иконки стали частью визуальной идентичности столицы.",
    prompt: "Зачем станциям метро в Мехико изначально добавили уникальные символы?",
    options: [
      "Чтобы продавать сувениры туристам на выходе",
      "Чтобы отличать платные линии от бесплатных",
      "Потому что на табличках не хватало места для длинных слов",
      "Чтобы помочь ориентироваться людям, не умеющим читать или приехавшим из других регионов"
    ],
    correct: 3,
    explanation: "«Ayudó a que personas que no sabían leer o que venían de otras regiones pudieran orientarse fácilmente»."
  },
  {
    id: "read_b1_trabajo_33",
    tier: 2,
    type: "reading",
    typeLabel: "Чтение A2–B1 • Работа и привычки",
    readingTitle: "Concentración en el coworking",
    readingText: "Desde que trabajo a distancia, he aprendido que cambiar de ambiente mejora mucho mi concentración. Dos veces por semana llevo mi portátil a un espacio de coworking tranquilo, donde no tengo las distracciones de casa. Allí suelo aprovechar las primeras horas de la mañana para terminar las tareas más complejas antes de almorzar.",
    readingTranslation: "С тех пор как я работаю удалённо, я понял, что смена обстановки сильно улучшает мою концентрацию. Два раза в неделю я беру ноутбук в тихий коворкинг, где нет домашних отвлекающих факторов. Там я обычно использую ранние утренние часы, чтобы закончить самые сложные задачи до обеда.",
    prompt: "Когда автор обычно выполняет самые сложные задачи в коворкинге?",
    options: [
      "В первые утренние часы до обеда",
      "Поздно вечером перед закрытием",
      "Сразу после возвращения домой",
      "Только по выходным дням"
    ],
    correct: 0,
    explanation: "«Suelo aprovechar las primeras horas de la mañana para terminar las tareas más complejas antes de almorzar»."
  },
  {
    id: "read_b1_quijote_34",
    tier: 2,
    type: "reading",
    typeLabel: "Чтение A2–B1 • Испания и литература",
    readingTitle: "Los molinos de Castilla-La Mancha",
    readingText: "En la región española de Castilla-La Mancha aún se conservan antiguos molinos de viento blancos sobre suaves colinas. Son famosos en todo el mundo porque inspiraron uno de los episodios más conocidos de la novela «Don Quijote de la Mancha», escrita por Miguel de Cervantes. En la historia, el protagonista confunde los molinos con gigantes y decide enfrentarse a ellos.",
    readingTranslation: "В испанском регионе Кастилия-Ла-Манча до сих пор сохранились старинные белые ветряные мельницы на пологих холмах. Они известны во всём мире тем, что вдохновили один из самых знаменитых эпизодов романа «Дон Кихот Ламанчский», написанного Мигелем де Сервантесом. По сюжету главный герой принимает мельницы за великанов и решает сразиться с ними.",
    prompt: "Кем Дон Кихот посчитал ветряные мельницы в романе Сервантеса?",
    options: [
      "Замками старинных королей",
      "Огромными морскими кораблями",
      "Великанами, с которыми нужно сразиться",
      "Драконами, охраняющими сокровища"
    ],
    correct: 2,
    explanation: "«El protagonista confunde los molinos con gigantes y decide enfrentarse a ellos»."
  },
  {
    id: "read_b1_cafe_colombia_35",
    tier: 2,
    type: "reading",
    typeLabel: "Чтение A2–B1 • Колумбия",
    readingTitle: "El Eje Cafetero de Colombia",
    readingText: "El Eje Cafetero de Colombia está situado en zonas montañosas donde la altitud y las lluvias regulares favorecen el cultivo del café. En muchas fincas familiares la cosecha sigue haciéndose a mano para escoger únicamente los granos maduros de color rojo intenso. Quienes visitan estas haciendas pueden recorrer las plantaciones y aprender cómo el tostado influye en el aroma final.",
    readingTranslation: "Кофейный регион Колумбии расположен в горной местности, где высота над уровнем моря и регулярные дожди благоприятствуют выращиванию кофе. На многих семейных фермах урожай до сих пор собирают вручную, чтобы отбирать только спелые ягоды насыщенного красного цвета. Гости этих хозяйств могут пройтись по плантациям и узнать, как обжарка влияет на итоговый аромат.",
    prompt: "Почему на многих фермах Кофейного региона урожай собирают вручную?",
    options: [
      "Чтобы быстрее высушить листья на солнце",
      "Чтобы отбирать исключительно спелые красные зёрна",
      "Потому что в горах запрещено пользоваться электричеством",
      "Чтобы сразу обжаривать кофе прямо на ветках"
    ],
    correct: 1,
    explanation: "«La cosecha sigue haciéndose a mano para escoger únicamente los granos maduros de color rojo intenso»."
  },
  {
    id: "read_a0_lluvia_36",
    tier: 0,
    type: "reading",
    typeLabel: "Чтение A0–A1 • Природа и прогулка",
    readingTitle: "Paseo bajo la lluvia",
    readingText: "Hoy llueve un poco en el pueblo. Salgo a caminar con mi chaqueta impermeable. El aire huele a tierra mojada y las hojas brillan en los árboles.",
    readingTranslation: "Сегодня в городке немного идёт дождь. Я выхожу погулять в непромокаемой куртке. Воздух пахнет влажной землёй, а на деревьях блестят листья.",
    prompt: "Чем пахнет воздух на улице по тексту?",
    options: [
      "Влажной землёй",
      "Свежим хлебом",
      "Морской солью",
      "Горячим кофе"
    ],
    correct: 0,
    explanation: "Фраза «El aire huele a tierra mojada» переводится как «Воздух пахнет влажной землёй»."
  },
  {
    id: "read_b1_valparaiso_37",
    tier: 2,
    type: "reading",
    typeLabel: "Чтение A2–B1 • Чили, побережье",
    readingTitle: "Cerros y escaleras en Valparaíso",
    readingText: "Valparaíso, en la costa de Chile, crece sobre decenas de cerros inclinados frente al Pacífico. Para subir y bajar entre las casas pintadas de muchos colores, los vecinos usan escaleras largas y antiguos ascensores funiculares. Desde los miradores se contempla el puerto y el océano abierto a lo lejos.",
    readingTranslation: "Вальпараисо на побережье Чили раскинулся на десятках крутых холмов напротив Тихого океана. Чтобы подниматься и спускаться между разноцветными домами, местные жители пользуются длинными лестницами и старинными фуникулёрами. Со смотровых площадок открывается вид на порт и открытый океан вдали.",
    prompt: "Как жители Valparaíso перемещаются между домами на склонах холмов?",
    options: [
      "Пользуются длинными лестницами и старинными фуникулёрами",
      "Ездят только на скоростном метро под горами",
      "Передвигаются исключительно на лодках по каналам",
      "Ходят только по плоским дорогам без подъёмов"
    ],
    correct: 0,
    explanation: "В тексте указано: «usan escaleras largas y antiguos ascensores funiculares»."
  },{
    id: "read_b1_falklands_38",
    tier: 2,
    type: "reading",
    typeLabel: "Чтение A2–B1 • Южная Атлантика",
    readingTitle: "Viento, pingüinos y cabinas rojas en las islas Malvinas",
    readingText: "En el Atlántico Sur, lejos de la costa de Argentina, se encuentran las islas Malvinas, también conocidas en inglés como Falkland Islands. Aunque tienen un clima frío y muy ventoso casi sin árboles, sus costas rocosas albergan enormes colonias de pingüinos y aves marinas. En Stanley, su pequeña capital, llaman la atención los tejados de colores y las clásicas cabinas telefónicas rojas frente al mar.",
    readingTranslation: "В Южной Атлантике, вдали от побережья Аргентины, находятся Мальвинские острова, также известные по-английски как Фолклендские острова. Хотя там холодный и очень ветреный климат почти без деревьев, на их скалистых берегах обитают огромные колонии пингвинов и морских птиц. В Стэнли, их небольшой столице, привлекают внимание разноцветные крыши и классические красные телефонные будки прямо у моря.",
    prompt: "Что можно увидеть в столице островов Стэнли согласно тексту?",
    options: [
      "Густые тропические леса и песчаные пляжи без ветра",
      "Разноцветные крыши домов и классические красные телефонные будки у моря",
      "Высокие небоскрёбы и скоростные поезда",
      "Древние каменные пирамиды на вершинах гор"
    ],
    correct: 1,
    explanation: "В тексте говорится: «En Stanley, su pequeña capital, llaman la atención los tejados de colores y las clásicas cabinas telefónicas rojas frente al mar»."
  },
  /* ========================================================================
     НОВЫЕ 30 ВОПРОСОВ: УРОВЕНЬ A0 (tier: 0)
     12 translate + 6 grammar + 4 visual + 5 audio + 3 builder
     ======================================================================== */
  {
    id: "a0_622",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда и режим",
    prompt: "Как по-испански называется «Завтрак»?",
    options: ["El desayuno", "La cena", "La comida", "La merienda"],
    correct: 0,
    explanation: "«El desayuno» — завтрак (от глагола «desayunar» — завтракать)."
  },
  {
    id: "a0_623",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда и режим",
    prompt: "Что означает слово «La cena»?",
    options: ["Завтрак", "Ужин", "Обед", "Десерт"],
    correct: 1,
    explanation: "«La cena» — ужин (от глагола «cenar» — ужинать)."
  },
  {
    id: "a0_624",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда и режим",
    prompt: "Как по-испански обычно называют «Обед / еду»?",
    options: ["La bebida", "La fruta", "La comida", "La sopa"],
    correct: 2,
    explanation: "«La comida» означает как «еда» в целом, так и «обед» (главный дневной приём пищи)."
  },
  {
    id: "a0_625",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Звуки",
    prompt: "Что означает слово «El ruido»?",
    options: ["Тишина", "Музыка", "Голос", "Шум"],
    correct: 3,
    explanation: "«El ruido» — шум (например, «hay mucho ruido» — очень шумно)."
  },
  {
    id: "a0_626",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Досуг",
    prompt: "Как по-испански называется «Песня»?",
    options: ["La canción", "La música", "La fiesta", "La foto"],
    correct: 0,
    explanation: "«La canción» — песня (женского рода)."
  },
  {
    id: "a0_627",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Общение",
    prompt: "Что означает слово «La palabra»?",
    options: ["Буква", "Слово", "Предложение", "Книга"],
    correct: 1,
    explanation: "«La palabra» — слово."
  },
  {
    id: "a0_628",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Общение",
    prompt: "Как по-испански будет «Вопрос»?",
    options: ["La respuesta", "La carta", "La pregunta", "La regla"],
    correct: 2,
    explanation: "«La pregunta» — вопрос (от глагола «preguntar» — спрашивать)."
  },
  {
    id: "a0_629",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Общение",
    prompt: "Что означает слово «La respuesta»?",
    options: ["Вопрос", "Просьба", "Имя", "Ответ"],
    correct: 3,
    explanation: "«La respuesta» — ответ (от глагола «responder» — отвечать)."
  },
  {
    id: "a0_630",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • База",
    prompt: "Как по-испански называется «Число / номер»?",
    options: ["El número", "El nombre", "El color", "El precio"],
    correct: 0,
    explanation: "«El número» — число или номер (например, номер телефона или дома)."
  },
  {
    id: "a0_631",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Время",
    prompt: "Что означает слово «El minuto»?",
    options: ["Секунда", "Минута", "Час", "Неделя"],
    correct: 1,
    explanation: "«El minuto» — минута."
  },
  {
    id: "a0_632",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Вещи",
    prompt: "Как по-испански сказать «Бумага»?",
    options: ["El lápiz", "El mapa", "El papel", "El diario"],
    correct: 2,
    explanation: "«El papel» — бумага."
  },
  {
    id: "a0_633",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Прилагательные",
    prompt: "Что означает слово «Alegre»?",
    options: ["Грустный", "Усталый", "Тихий", "Весёлый / радостный"],
    correct: 3,
    explanation: "«Alegre» — весёлый, жизнерадостный."
  },
  {
    id: "a0_634",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Ser",
    prompt: "Вставь правильную форму глагола «ser» («Они — мои подруги»):",
    subprompt: "Ellas _____ mis amigas.",
    options: ["son", "es", "somos", "están"],
    correct: 0,
    explanation: "Для 3-го лица множественного числа («ellos / ellas») форма глагола «ser» — «son»."
  },
  {
    id: "a0_635",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Артикли мн. ч.",
    prompt: "Выбери правильный неопределённый артикль («несколько книг»):",
    subprompt: "Compro _____ libros en la tienda.",
    options: ["unos", "unas", "un", "el"],
    correct: 0,
    explanation: "«Libros» — мужской род множественного числа, поэтому «unos libros»."
  },
  {
    id: "a0_636",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Прилагательные на -e",
    prompt: "Выбери правильную форму прилагательного «verde» для женского рода («зелёная дверь»):",
    subprompt: "La puerta es _____.",
    options: ["verda", "verde", "verdes", "verdos"],
    correct: 1,
    explanation: "Прилагательные, оканчивающиеся на «-e» (как «verde», «grande», «alegre»), в единственном числе не меняются по родам."
  },
  {
    id: "a0_637",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Beber",
    prompt: "Вставь правильную форму глагола «beber» («Мы пьём воду»):",
    subprompt: "Nosotros _____ agua fría.",
    options: ["bebo", "bebes", "bebemos", "beben"],
    correct: 2,
    explanation: "Для «nosotros» глаголы на «-er» имеют окончание «-emos»: «bebemos»."
  },
  {
    id: "a0_638",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Принадлежность",
    prompt: "Какой предлог нужен, чтобы сказать «книга Хуана»?",
    subprompt: "Es el libro _____ Juan.",
    options: ["en", "con", "a", "de"],
    correct: 3,
    explanation: "Принадлежность в испанском всегда передаётся предлогом «de»: «el libro de Juan»."
  },
  {
    id: "a0_639",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Tener",
    prompt: "Вставь правильную форму глагола «tener» («У вас (друзья) есть время?»):",
    subprompt: "¿Vosotros _____ tiempo hoy?",
    options: ["tenéis", "tenemos", "tienen", "tienes"],
    correct: 0,
    explanation: "Для местоимения «vosotros» форма глагола «tener» — «tenéis»."
  },
  {
    id: "a0_640",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Формы",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <rect x="37" y="17" width="56" height="56" rx="4" fill="#38bdf8"/>
          </svg>`,
    prompt: "Какая геометрическая фигура изображена на картинке?",
    options: ["Un cuadrado", "Un círculo", "Un triángulo", "Una estrella"],
    correct: 0,
    explanation: "Квадрат по-испански — «un cuadrado»."
  },
  {
    id: "a0_641",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Еда",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <rect x="62" y="16" width="6" height="16" fill="#f8fafc"/>
            <path d="M65 8 C68 12 68 15 65 17 C62 15 62 12 65 8 Z" fill="#f97316"/>
            <rect x="34" y="32" width="62" height="38" rx="6" fill="#78350f"/>
            <path d="M34 38 Q49 48 65 38 T96 38 L96 32 L34 32 Z" fill="#fb7185"/>
          </svg>`,
    prompt: "Что изображено на картинке?",
    options: ["El pan", "El pastel", "El queso", "El huevo"],
    correct: 1,
    explanation: "Праздничный торт со свечкой — «el pastel»."
  },
  {
    id: "a0_642",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Часы",
    svg: `<svg width="110" height="100" viewBox="0 0 110 100">
            <circle cx="55" cy="50" r="40" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
            <text x="55" y="21" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">12</text>
            <text x="85" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">3</text>
            <text x="55" y="85" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">6</text>
            <text x="25" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">9</text>
            <line x1="55" y1="50" x2="43" y2="71" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/>
            <line x1="55" y1="50" x2="55" y2="23" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
            <circle cx="55" cy="50" r="3.5" fill="#38bdf8"/>
          </svg>`,
    prompt: "Который час показывают часы?",
    options: ["Son las cinco", "Son las seis", "Son las siete", "Son las ocho"],
    correct: 2,
    explanation: "Часовая стрелка на 7, минутная на 12 — ровно семь часов: «Son las siete»."
  },
  {
    id: "a0_643",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Предметы",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <rect x="26" y="24" width="78" height="44" rx="4" fill="#f8fafc" stroke="#94a3b8" stroke-width="2.5"/>
            <polyline points="26,24 65,52 104,24" fill="none" stroke="#38bdf8" stroke-width="3" stroke-linejoin="round"/>
          </svg>`,
    prompt: "Что изображено на картинке?",
    options: ["El libro", "La bolsa", "La caja", "La carta"],
    correct: 3,
    explanation: "Бумажный конверт / письмо — «la carta»."
  },
  {
    id: "a0_audio_121",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Вопросы",
    prompt: "О чём спрашивает собеседник?",
    audioText: "¿Cuál es tu color favorito?",
    options: [
      "Какой твой любимый цвет?",
      "Какой твой любимый фрукт?",
      "Какое сегодня число?",
      "Сколько у тебя друзей?"
    ],
    correct: 0,
    explanation: "«¿Cuál es tu color favorito?» — Какой твой любимый цвет?"
  },
  {
    id: "a0_audio_122",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Музыка",
    prompt: "Что говорит диктор о песне?",
    audioText: "Mi canción favorita es muy alegre.",
    options: [
      "Его любимая песня очень медленная.",
      "Его любимая песня очень весёлая.",
      "Он не любит слушать музыку утром.",
      "Эта песня слишком громкая."
    ],
    correct: 1,
    explanation: "«Mi canción favorita es muy alegre» — Моя любимая песня очень весёлая."
  },
  {
    id: "a0_audio_123",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Общение",
    prompt: "Что говорит ученик учителю?",
    audioText: "Tengo una pregunta fácil para ti.",
    options: [
      "У меня есть сложная книга для тебя.",
      "У меня нет ответа на этот вопрос.",
      "У меня есть простой вопрос для тебя.",
      "Я не понимаю это новое слово."
    ],
    correct: 2,
    explanation: "«Tengo una pregunta fácil para ti» — У меня есть лёгкий (простой) вопрос для тебя."
  },
  {
    id: "a0_audio_124",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Дом",
    prompt: "Что сообщает мама семье?",
    audioText: "La cena está lista en la mesa.",
    options: [
      "Завтрак будет через десять минут.",
      "Тарелки и ложки лежат в шкафу.",
      "Обед сегодня в другом ресторане.",
      "Ужин уже готов и стоит на столе."
    ],
    correct: 3,
    explanation: "«La cena está lista en la mesa» — Ужин готов на столе."
  },
  {
    id: "a0_audio_125",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Время",
    prompt: "О чём просит человек?",
    audioText: "Necesito diez minutos más, por favor.",
    options: [
      "Ему нужно ещё десять минут, пожалуйста.",
      "Ему нужно два стакана воды.",
      "Он ждёт уже двадцать минут.",
      "Поезд уходит через пять минут."
    ],
    correct: 0,
    explanation: "«Necesito diez minutos más, por favor» — Мне нужно ещё десять минут, пожалуйста."
  },
  {
    id: "a0_build_37",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Общение",
    prompt: "Собери на испанском: «У меня есть хороший вопрос»",
    words: ["pregunta", "Tengo", "buena", "una", "bueno", "un"],
    answer: ["Tengo", "una", "buena", "pregunta"],
    explanation: "«Tengo una buena pregunta» — «la pregunta» женского рода («una buena»)."
  },
  {
    id: "a0_build_38",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Музыка",
    prompt: "Собери на испанском: «Они слушают испанскую песню»",
    words: ["española", "Ellos", "una", "escuchan", "canción", "español", "un"],
    answer: ["Ellos", "escuchan", "una", "canción", "española"],
    explanation: "«Ellos escuchan una canción española» — слово «la canción» женского рода."
  },
  {
    id: "a0_build_39",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Еда",
    prompt: "Собери на испанском: «Завтрак сегодня очень вкусный»",
    words: ["rico", "El", "hoy", "muy", "desayuno", "está", "mucho", "es"],
    answer: ["El", "desayuno", "está", "muy", "rico", "hoy"],
    explanation: "«El desayuno está muy rico hoy» — вкус блюда описывается через «estar + rico»."
  },

  /* ========================================================================
     НОВЫЕ 20 ВОПРОСОВ: УРОВЕНЬ A2–B1 (tier: 2)
     7 grammar + 4 translate + 2 visual + 4 audio + 3 builder
     ======================================================================== */
  {
    id: "b1_128",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Condicional",
    prompt: "Выбери вежливую форму просьбы («Не мог бы ты открыть окно?»):",
    subprompt: "¿_____ abrir la ventana, por favor? Hace mucho calor.",
    options: ["Podrías", "Pudiste", "Podías", "Puedas"],
    correct: 0,
    explanation: "Для вежливых просьб используется Condicional Simple от «poder» — «podrías»."
  },
  {
    id: "b1_129",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Subjuntivo",
    prompt: "Выбери правильную форму после безличного выражения «Es necesario que...»:",
    subprompt: "Es necesario que nosotros _____ más vocabulario cada semana.",
    options: ["estudiamos", "estudiemos", "estudiaremos", "estudiábamos"],
    correct: 1,
    explanation: "После безличной необходимости («es necesario que», «hace falta que») требуется Subjuntivo: «estudiemos»."
  },
  {
    id: "b1_130",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Indefinido (ir / ser)",
    prompt: "Выбери правильную форму прошедшего времени («Мои родители ездили в Италию»):",
    subprompt: "El verano pasado mis padres _____ a Italia.",
    options: ["iban", "van", "fueron", "han ido"],
    correct: 2,
    explanation: "Для завершённой поездки в прошлом («el verano pasado») используется Pretérito Indefinido от «ir» — «fueron»."
  },
  {
    id: "b1_131",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Imperfecto (ser)",
    prompt: "Выбери форму описания в прошлом («Дом дедушки и бабушки был светлым»):",
    subprompt: "La casa de mis abuelos _____ muy luminosa y tranquila.",
    options: ["fue", "es", "sea", "era"],
    correct: 3,
    explanation: "Для описания обстановки и качеств в прошлом используется Imperfecto: «ser» → «era»."
  },
  {
    id: "b1_132",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Местоимения с инфинитивом",
    prompt: "Выбери правильный вариант («Не понимаю это правило, можешь мне его объяснить?»):",
    subprompt: "No entiendo esta regla, ¿puedes _____?",
    options: ["explicármela", "explicar me la", "explicártelo", "me la explicar"],
    correct: 0,
    explanation: "Местоимения «me» и «la» («la regla» — ж. р.) сливаются с инфинитивом в одно слово с ударением: «explicármela»."
  },
  {
    id: "b1_133",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Conocer в Indefinido",
    prompt: "Выбери правильный глагол в значении «познакомился»:",
    subprompt: "Ayer _____ a una chica muy simpática en el curso de baile.",
    options: ["supe", "conocí", "sabía", "conozco"],
    correct: 1,
    explanation: "Глагол «conocer» в Pretérito Indefinido («conocí a...») переводится как «познакомился с...»."
  },
  {
    id: "b1_134",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Отрицательный Imperativo",
    prompt: "Выбери правильную форму запрета на «tú» («Не теряй время!»):",
    subprompt: "Por favor, no _____ el tiempo con discusiones inútiles.",
    options: ["pierdes", "pierde", "pierdas", "perderás"],
    correct: 2,
    explanation: "Отрицательное повелительное наклонение строится через Presente de Subjuntivo: «no pierdas»."
  },
  {
    id: "b1_135",
    tier: 2,
    type: "translate",
    typeLabel: "Лексика A2–B1 • Ложные друзья",
    prompt: "Что означает испанский глагол «Realizar» в фразе «realizar un proyecto»?",
    options: [
      "Осознавать / догадываться",
      "Откладывать на потом",
      "Переделывать заново",
      "Осуществлять / выполнять"
    ],
    correct: 3,
    explanation: "«Realizar» = выполнять, воплощать в жизнь (а значение «осознавать» передаётся как «darse cuenta»)."
  },
  {
    id: "b1_136",
    tier: 2,
    type: "translate",
    typeLabel: "Лексика A2–B1 • Идиомы",
    prompt: "Что означает разговорное выражение «Ponerse las pilas»?",
    options: [
      "Собраться и взяться за дело (поднажать)",
      "Сильно разозлиться и уйти",
      "Забыть о важном обещании",
      "Отложить работу до понедельника"
    ],
    correct: 0,
    explanation: "«Ponerse las pilas» (буквально «вставить себе батарейки») — взбодриться, взяться за работу всерьёз."
  },
  {
    id: "b1_137",
    tier: 2,
    type: "translate",
    typeLabel: "Лексика A2–B1 • Устойчивые фразы",
    prompt: "Что означает выражение «Pasarlo bien»?",
    options: [
      "Сдать экзамен с первого раза",
      "Хорошо провести время",
      "Передать кому-то сообщение",
      "Быстро выздороветь"
    ],
    correct: 1,
    explanation: "«Pasarlo bien» (или «pasarlo genial») означает «хорошо / отлично провести время»."
  },
  {
    id: "b1_138",
    tier: 2,
    type: "translate",
    typeLabel: "Лексика A2–B1 • Связки речи",
    prompt: "Как переводится предложный оборот «A pesar de» (например, «a pesar del frío»)?",
    options: [
      "По причине / из-за",
      "Вместо того чтобы",
      "Несмотря на",
      "Благодаря чему-то"
    ],
    correct: 2,
    explanation: "«A pesar de» переводится как «несмотря на» (вопреки чему-либо)."
  },
  {
    id: "b1_139",
    tier: 2,
    type: "visual",
    typeLabel: "Картинка A2–B1 • Магазин",
    svg: `<svg width="240" height="96" viewBox="0 0 240 96">
            <rect x="8" y="6" width="224" height="84" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
            <text x="120" y="27" fill="#38bdf8" font-size="11" font-weight="bold" text-anchor="middle">CAMBIOS Y DEVOLUCIONES</text>
            <text x="120" y="48" fill="#f1f5f9" font-size="11" text-anchor="middle">Plazo máximo: 15 días</text>
            <text x="120" y="69" fill="#fbbf24" font-size="10.5" font-weight="bold" text-anchor="middle">Imprescindible presentar el tique</text>
          </svg>`,
    prompt: "Что требуется для обмена или возврата товара согласно табличке?",
    options: [
      "Обязательно предъявить чек в течение 15 дней",
      "Принести паспорт и оплатить комиссию 15%",
      "Вернуть товар строго в день покупки",
      "Обменять можно только на модель дороже"
    ],
    correct: 0,
    explanation: "«Plazo máximo: 15 días» (максимальный срок — 15 дней) и «Imprescindible presentar el tique» (обязательно предъявить чек)."
  },
  {
    id: "b1_140",
    tier: 2,
    type: "visual",
    typeLabel: "Картинка A2–B1 • Транспорт",
    svg: `<svg width="240" height="94" viewBox="0 0 240 94">
            <rect x="8" y="6" width="224" height="82" rx="8" fill="#0f172a" stroke="#22c55e" stroke-width="2"/>
            <text x="120" y="27" fill="#6ee7b7" font-size="11" font-weight="bold" text-anchor="middle">LÍNEA 3 • TREN DIRECTO</text>
            <text x="120" y="48" fill="#f1f5f9" font-size="12" font-weight="bold" text-anchor="middle">SIN TRANSBORDOS</text>
            <text x="120" y="68" fill="#fbbf24" font-size="11" text-anchor="middle">Duración estimada: 42 min</text>
          </svg>`,
    prompt: "Что означает фраза «SIN TRANSBORDOS» на табло маршрута?",
    options: [
      "Поезд идёт только в ночное время",
      "Поездка проходит без пересадок",
      "В вагоне запрещено перевозить багаж",
      "Поезд останавливается на каждой станции"
    ],
    correct: 1,
    explanation: "«El transbordo» — пересадка на другой поезд/линию, «sin transbordos» — прямой маршрут без пересадок."
  },
  {
    id: "b1_141",
    tier: 2,
    type: "audio",
    typeLabel: "Аудирование A2–B1 • Мечты",
    prompt: "Послушай фразу и выбери правильный перевод:",
    audioText: "Ojalá pudiéramos viajar más a menudo juntos.",
    options: [
      "Жаль, что мы больше не ездим вместе в отпуск.",
      "Мы точно поедем путешествовать вместе летом.",
      "Вот бы мы могли путешествовать вместе чаще.",
      "Раньше мы путешествовали почти каждый месяц."
    ],
    correct: 2,
    explanation: "«Ojalá + Imperfecto de Subjuntivo» («pudiéramos») выражает мечту или маловероятное желание в настоящем."
  },
  {
    id: "b1_142",
    tier: 2,
    type: "audio",
    typeLabel: "Аудирование A2–B1 • Последовательность",
    prompt: "Что сделали коллеги после встречи?",
    audioText: "En cuanto terminó la reunión, salimos a tomar un café.",
    options: [
      "Заказали кофе прямо в переговорную.",
      "Поехали домой, так как очень устали.",
      "Перенесли встречу в соседнее кафе.",
      "Как только встреча закончилась, вышли выпить кофе."
    ],
    correct: 3,
    explanation: "«En cuanto terminó la reunión, salimos a tomar un café» — «en cuanto» = как только."
  },
  {
    id: "b1_143",
    tier: 2,
    type: "audio",
    typeLabel: "Аудирование A2–B1 • Приглашение",
    prompt: "Что говорит хозяин дома гостю?",
    audioText: "No hace falta que traigas nada, ya lo tengo todo preparado.",
    options: [
      "Не нужно ничего приносить, у него уже всё готово.",
      "Просит купить напитки по дороге на ужин.",
      "Предупреждает, что ужин переносится на час.",
      "Сожалеет, что не успел всё приготовить вовремя."
    ],
    correct: 0,
    explanation: "«No hace falta que traigas nada» — нет необходимости что-то приносить."
  },
  {
    id: "b1_144",
    tier: 2,
    type: "audio",
    typeLabel: "Аудирование A2–B1 • Длительность",
    prompt: "Как долго человек ждёт автобус?",
    audioText: "Llevo media hora esperando el autobús bajo la lluvia.",
    options: [
      "Ждёт уже пятнадцать минут на остановке.",
      "Ждёт уже полчаса под дождём.",
      "Автобус опоздал ровно на один час.",
      "Он только что вышел из дома под дождь."
    ],
    correct: 1,
    explanation: "«Llevo media hora esperando» — я жду уже полчаса («media hora»)."
  },
  {
    id: "b1_build_49",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Subjuntivo",
    prompt: "Собери на испанском: «Не нужно ничего приносить на ужин»",
    words: ["traigas", "nada", "No", "la", "falta", "que", "hace", "a", "cena", "traes", "algo"],
    answer: ["No", "hace", "falta", "que", "traigas", "nada", "a", "la", "cena"],
    explanation: "«No hace falta que traigas nada a la cena» — после «no hace falta que» нужен Subjuntivo («traigas») и отрицательное «nada»."
  },
  {
    id: "b1_build_50",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Время в будущем",
    prompt: "Собери на испанском: «Как только перестанет идти дождь, мы выйдем погулять»",
    words: ["llover", "pasear", "En", "de", "saldremos", "cuanto", "deje", "a", "deja"],
    answer: ["En", "cuanto", "deje", "de", "llover", "saldremos", "a", "pasear"],
    explanation: "«En cuanto deje de llover saldremos a pasear» — после «en cuanto» в будущем времени нужен Subjuntivo («deje»), а «dejar de» = прекратить."
  },
  {
    id: "b1_build_51",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Пожелания",
    prompt: "Собери на испанском: «Надеюсь, что вы хорошо проведёте время в отпуске»",
    words: ["paséis", "vacaciones", "Espero", "bien", "las", "que", "en", "lo", "pasáis"],
    answer: ["Espero", "que", "lo", "paséis", "bien", "en", "las", "vacaciones"],
    explanation: "«Espero que lo paséis bien en las vacaciones» — после «espero que» ставится Subjuntivo («paséis»)."
  },
  /* ========================================================================
     НОВЫЕ 30 ВОПРОСОВ: УРОВЕНЬ A0 (tier: 0)
     12 translate + 6 grammar + 4 visual + 5 audio + 3 builder
     ======================================================================== */
  {
    id: "a0_645",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Что означает слово «Las verduras»?",
    options: ["Овощи", "Фрукты", "Сладости", "Напитки"],
    correct: 0,
    explanation: "«Las verduras» — овощи (слово женского рода, обычно во множественном числе)."
  },
  {
    id: "a0_646",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Как по-испански называется «Фрукты» (в собирательном значении)?",
    options: ["La carne", "La fruta", "La sopa", "La sal"],
    correct: 1,
    explanation: "«La fruta» — фрукты в целом или отдельный плод."
  },
  {
    id: "a0_647",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Как по-испански будет «Кит»?",
    options: ["El delfín", "El tiburón", "La ballena", "La tortuga"],
    correct: 2,
    explanation: "«La ballena» — кит (женского рода)."
  },
  {
    id: "a0_648",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Что означает слово «La araña»?",
    options: ["Муравей", "Пчела", "Лягушка", "Паук"],
    correct: 3,
    explanation: "«La araña» — паук."
  },
  {
    id: "a0_649",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Тело",
    prompt: "Как по-испански называется «Живот / желудок»?",
    options: ["El estómago", "El hombro", "El cuello", "El corazón"],
    correct: 0,
    explanation: "«El estómago» — желудок или живот."
  },
  {
    id: "a0_650",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Дом",
    prompt: "Что означает слово «La manta»?",
    options: ["Подушка", "Одеяло / плед", "Простыня", "Полотенце"],
    correct: 1,
    explanation: "«La manta» — одеяло или тёплый плед."
  },
  {
    id: "a0_651",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Дом",
    prompt: "Как по-испански будет «Балкон»?",
    options: ["El jardín", "El pasillo", "El balcón", "El techo"],
    correct: 2,
    explanation: "«El balcón» — балкон (пишется со знаком ударения на ó)."
  },
  {
    id: "a0_652",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Дом",
    prompt: "Что означает слово «La televisión»?",
    options: ["Радио", "Телефон", "Холодильник", "Телевизор / телевидение"],
    correct: 3,
    explanation: "«La televisión» (кратко «la tele») — телевидение или телевизор."
  },
  {
    id: "a0_653",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Предметы",
    prompt: "Как по-испански называется «Газета»?",
    options: ["El periódico", "El diccionario", "El cuaderno", "El libro"],
    correct: 0,
    explanation: "«El periódico» — газета."
  },
  {
    id: "a0_654",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Прилагательные",
    prompt: "Что означает слово «Oscuro»?",
    options: ["Светлый", "Тёмный", "Чистый", "Лёгкий"],
    correct: 1,
    explanation: "«Oscuro» — тёмный (антоним к «claro»)."
  },
  {
    id: "a0_655",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Прилагательные",
    prompt: "Как по-испански сказать «Сухой»?",
    options: ["Lleno", "Vacío", "Seco", "Sucio"],
    correct: 2,
    explanation: "«Seco» — сухой, «mojado» — мокрый."
  },
  {
    id: "a0_656",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Глаголы",
    prompt: "Что означает глагол «Viajar»?",
    options: ["Работать", "Отдыхать", "Покупать", "Путешествовать"],
    correct: 3,
    explanation: "«Viajar» — путешествовать (от «el viaje» — путешествие)."
  },
  {
    id: "a0_657",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Hablar",
    prompt: "Вставь правильную форму глагола «hablar» («Вы (друзья) говорите по-испански»):",
    subprompt: "Vosotros _____ español muy bien.",
    options: ["habláis", "hablamos", "hablan", "habla"],
    correct: 0,
    explanation: "Для местоимения «vosotros» глаголы на «-ar» имеют окончание «-áis»: «habláis»."
  },
  {
    id: "a0_658",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Escribir",
    prompt: "Вставь правильную форму глагола «escribir» («Ты пишешь письмо?»):",
    subprompt: "¿Tú _____ una carta?",
    options: ["escribo", "escribes", "escribe", "escribimos"],
    correct: 1,
    explanation: "Для местоимения «tú» глаголы на «-ir» имеют окончание «-es»: «escribes»."
  },
  {
    id: "a0_659",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Согласование",
    prompt: "Выбери правильную форму прилагательного («красные цветы»):",
    subprompt: "Las flores son _____.",
    options: ["rojo", "roja", "rojas", "rojos"],
    correct: 2,
    explanation: "«Las flores» — женский род множественное число, поэтому прилагательное «rojas»."
  },
  {
    id: "a0_660",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Артикли",
    prompt: "Выбери правильный неопределённый артикль («большой город»):",
    subprompt: "Madrid es _____ ciudad grande.",
    options: ["un", "unos", "el", "una"],
    correct: 3,
    explanation: "Слово «ciudad» женского рода единственного числа, поэтому используется «una»."
  },
  {
    id: "a0_661",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Вопросы",
    prompt: "Подбери вопросительное слово («Кто этот парень?»):",
    subprompt: "¿_____ es ese chico?",
    options: ["Quién", "Qué", "Dónde", "Cuándo"],
    correct: 0,
    explanation: "Чтобы спросить о человеке («Кто?»), используется «¿Quién?»."
  },
  {
    id: "a0_662",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Наречия",
    prompt: "Вставь слово «тоже» в утверждении («Я тоже живу на этой улице»):",
    subprompt: "Yo _____ vivo en esta calle.",
    options: ["tampoco", "también", "nunca", "algo"],
    correct: 1,
    explanation: "В утвердительном предложении «тоже» переводится как «también» (в отрицании было бы «tampoco»)."
  },
  {
    id: "a0_663",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Дом",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <polygon points="44,20 86,20 98,46 32,46" fill="#fbbf24"/>
            <rect x="61" y="46" width="8" height="24" fill="#94a3b8"/>
            <rect x="44" y="70" width="42" height="8" rx="3" fill="#64748b"/>
          </svg>`,
    prompt: "Что изображено на картинке?",
    options: ["La lámpara", "La mesa", "La puerta", "La ventana"],
    correct: 0,
    explanation: "Настольная лампа — «la lámpara»."
  },
  {
    id: "a0_664",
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
    options: ["La nieve", "El arcoíris", "La luna", "El viento"],
    correct: 1,
    explanation: "Разноцветная радуга по-испански — «el arcoíris»."
  },
  {
    id: "a0_665",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Часы",
    svg: `<svg width="110" height="100" viewBox="0 0 110 100">
            <circle cx="55" cy="50" r="40" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
            <text x="55" y="21" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">12</text>
            <text x="85" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">3</text>
            <text x="55" y="85" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">6</text>
            <text x="25" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">9</text>
            <line x1="55" y1="50" x2="66" y2="69" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/>
            <line x1="55" y1="50" x2="55" y2="23" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
            <circle cx="55" cy="50" r="3.5" fill="#38bdf8"/>
          </svg>`,
    prompt: "Который час показывают часы?",
    options: ["Son las tres", "Son las cuatro", "Son las cinco", "Son las siete"],
    correct: 2,
    explanation: "Часовая стрелка на 5, минутная на 12 — ровно пять часов: «Son las cinco»."
  },
  {
    id: "a0_666",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Школа",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <circle cx="40" cy="34" r="10" fill="none" stroke="#38bdf8" stroke-width="4"/>
            <circle cx="40" cy="58" r="10" fill="none" stroke="#38bdf8" stroke-width="4"/>
            <line x1="49" y1="38" x2="96" y2="54" stroke="#cbd5e1" stroke-width="4.5" stroke-linecap="round"/>
            <line x1="49" y1="54" x2="96" y2="38" stroke="#cbd5e1" stroke-width="4.5" stroke-linecap="round"/>
            <circle cx="67" cy="46" r="2.5" fill="#fbbf24"/>
          </svg>`,
    prompt: "Какой школьный предмет изображён на картинке?",
    options: ["La regla", "La goma", "El lápiz", "Las tijeras"],
    correct: 3,
    explanation: "Ножницы по-испански — «las tijeras»."
  },
  {
    id: "a0_audio_126",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Еда",
    prompt: "Что покупает мама?",
    audioText: "Mi madre compra verduras frescas en el mercado.",
    options: [
      "Свежие овощи на рынке",
      "Сладкие фрукты в супермаркете",
      "Свежий хлеб в булочной",
      "Рыбу и мясо в магазине"
    ],
    correct: 0,
    explanation: "«Compra verduras frescas en el mercado» — покупает свежие овощи на рынке."
  },
  {
    id: "a0_audio_127",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Дом",
    prompt: "Где лежит синее одеяло?",
    audioText: "La manta azul está encima de la cama.",
    options: [
      "Внутри шкафа",
      "На кровати",
      "На диване",
      "Под столом"
    ],
    correct: 1,
    explanation: "«Encima de la cama» — на кровати."
  },
  {
    id: "a0_audio_128",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Отдых",
    prompt: "Что делает человек днём?",
    audioText: "Por la tarde leo el periódico en el balcón.",
    options: [
      "Смотрит телевизор на диване.",
      "Пьёт кофе в саду.",
      "Читает газету на балконе.",
      "Пишет письмо на кухне."
    ],
    correct: 2,
    explanation: "«Leo el periódico en el balcón» — я читаю газету на балконе."
  },
  {
    id: "a0_audio_129",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Животные",
    prompt: "О каком животном говорит диктор?",
    audioText: "La ballena es un animal enorme del mar.",
    options: [
      "О дельфине",
      "О черепахе",
      "О рыбе",
      "О ките"
    ],
    correct: 3,
    explanation: "«La ballena es un animal enorme del mar» — Кит — огромное морское животное."
  },
  {
    id: "a0_audio_130",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Планы",
    prompt: "Куда хочет поехать говорящий?",
    audioText: "Quiero viajar a España el próximo año.",
    options: [
      "В Испанию в следующем году",
      "В Мексику этим летом",
      "В Аргентину в декабре",
      "В Италию в этом месяце"
    ],
    correct: 0,
    explanation: "«Quiero viajar a España el próximo año» — Я хочу поехать в Испанию в следующем году."
  },
  {
    id: "a0_build_40",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Дом",
    prompt: "Собери на испанском: «У нас есть большое окно»",
    words: ["grande", "Tenemos", "ventana", "una", "un", "grandes"],
    answer: ["Tenemos", "una", "ventana", "grande"],
    explanation: "«Tenemos una ventana grande» — «la ventana» женского рода единственного числа."
  },
  {
    id: "a0_build_41",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Покупки",
    prompt: "Собери на испанском: «Я покупаю свежие овощи сегодня»",
    words: ["hoy", "Compro", "frescas", "verduras", "frescos", "fresco"],
    answer: ["Compro", "verduras", "frescas", "hoy"],
    explanation: "«Compro verduras frescas hoy» — «verduras» женского рода во множественном числе («frescas»)."
  },
  {
    id: "a0_build_42",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Дом",
    prompt: "Собери на испанском: «Кот спит на одеяле»",
    words: ["manta", "El", "sobre", "gato", "la", "duerme", "el", "las"],
    answer: ["El", "gato", "duerme", "sobre", "la", "manta"],
    explanation: "«El gato duerme sobre la manta» — «sobre» означает «на / сверху»."
  },

  /* ========================================================================
     НОВЫЕ 10 ВОПРОСОВ: УРОВЕНЬ A1 (tier: 1)
     3 translate + 3 grammar + 1 visual + 2 audio + 1 builder
     ======================================================================== */
  {
    id: "a1_312",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Повседневность",
    prompt: "Что означает выражение «Hacer cola» в магазине или на кассе?",
    options: [
      "Стоять в очереди",
      "Платить наличными",
      "Спрашивать скидку",
      "Выбирать размер"
    ],
    correct: 0,
    explanation: "«La cola» (или «la fila») — очередь; «hacer cola» — стоять в очереди."
  },
  {
    id: "a1_313",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Здоровье и быт",
    prompt: "Что означает слово «La receta» (у врача или на кухне)?",
    options: ["Чек", "Рецепт", "Таблетка", "Скидка"],
    correct: 1,
    explanation: "«La receta» — как рецепт блюда, так и рецепт на лекарство от врача."
  },
  {
    id: "a1_314",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Город",
    prompt: "Как по-испански называется городской «Район»?",
    options: ["El puente", "El suelo", "El barrio", "El piso"],
    correct: 2,
    explanation: "«El barrio» — район города, квартал."
  },
  {
    id: "a1_315",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Долженствование",
    prompt: "Выбери правильную форму для «ты» («Тебе нужно больше заниматься»):",
    subprompt: "Si quieres aprobar el examen, _____ estudiar más.",
    options: ["tienes que", "tengo que", "tiene que", "tenemos que"],
    correct: 0,
    explanation: "Подлежащее «tú» («si quieres») требует форму «tienes que + инфинитив»."
  },
  {
    id: "a1_316",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Вопросы",
    prompt: "Вставь правильную форму вопросительного слова («Сколько часов?»):",
    subprompt: "¿_____ horas trabajas cada día?",
    options: ["Cuántos", "Cuántas", "Cuánto", "Cuánta"],
    correct: 1,
    explanation: "«Horas» — существительное женского рода во множественном числе, поэтому «¿Cuántas horas?»."
  },
  {
    id: "a1_317",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Jugar + a",
    prompt: "Вставь предлог с артиклем для спорта («играть в теннис»):",
    subprompt: "Los domingos juego _____ tenis con mi hermano.",
    options: ["en el", "del", "al", "con el"],
    correct: 2,
    explanation: "Глагол «jugar» с играми и видами спорта требует предлог «a» + артикль: «jugar al tenis»."
  },
  {
    id: "a1_318",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Кино",
    svg: `<svg width="230" height="94" viewBox="0 0 230 94">
            <rect x="8" y="6" width="214" height="82" rx="10" fill="#1e293b" stroke="#fbbf24" stroke-width="2"/>
            <text x="115" y="27" fill="#fbbf24" font-size="11" font-weight="bold" text-anchor="middle">CINE SOL • ENTRADA</text>
            <text x="115" y="48" fill="#f1f5f9" font-size="12" font-weight="bold" text-anchor="middle">FILA 6 • BUTACA 12</text>
            <text x="115" y="68" fill="#38bdf8" font-size="11" text-anchor="middle">SALA 3 • 19:30</text>
          </svg>`,
    prompt: "Где находится твоё место в зале по этому билету?",
    options: [
      "Зал 6, кресло 3",
      "Ряд 12, кресло 6",
      "Ряд 6, место 12",
      "Зал 12, ряд 19"
    ],
    correct: 2,
    explanation: "«Fila» — ряд (6), «butaca» — кресло/место (12), «sala» — зал (3)."
  },
  {
    id: "a1_audio_76",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Магазин",
    prompt: "Что нужно сделать покупателю?",
    audioText: "Tengo que hacer cola en la caja para pagar.",
    options: [
      "Постоять в очереди в кассу, чтобы оплатить.",
      "Вернуть товар на полку без оплаты.",
      "Найти продавца, чтобы спросить цену.",
      "Проверить сдачу и забрать чек."
    ],
    correct: 0,
    explanation: "«Tengo que hacer cola en la caja para pagar» — Мне нужно постоять в очереди в кассу, чтобы заплатить."
  },
  {
    id: "a1_audio_77",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Распорядок",
    prompt: "О чём спрашивает собеседник?",
    audioText: "¿Cuántas horas duermes normalmente por la noche?",
    options: [
      "Во сколько ты обычно ложишься спать?",
      "Сколько часов ты обычно спишь ночью?",
      "Почему ты так рано встаёшь утром?",
      "Сколько дней ты отдыхаешь в неделю?"
    ],
    correct: 1,
    explanation: "«¿Cuántas horas duermes normalmente por la noche?» — Сколько часов ты обычно спишь ночью?"
  },
  {
    id: "a1_build_48",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Спорт",
    prompt: "Собери на испанском: «По воскресеньям мы играем в теннис в парке»",
    words: ["parque", "Los", "tenis", "jugamos", "al", "domingos", "en", "el", "juegamos", "del"],
    answer: ["Los", "domingos", "jugamos", "al", "tenis", "en", "el", "parque"],
    explanation: "«Los domingos jugamos al tenis en el parque» — у «jugar» в форме «nosotros» нет чередования (пишется «jugamos»)."
  },

  /* ========================================================================
     НОВЫЕ 10 ВОПРОСОВ: УРОВЕНЬ A2–B1 (tier: 2)
     4 grammar + 2 translate + 1 visual + 2 audio + 1 builder
     ======================================================================== */
  {
    id: "b1_145",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Estar + participio",
    prompt: "Выбери правильную форму причастия для описания результата («Двери были открыты»):",
    subprompt: "Cuando llegamos al museo, las puertas ya estaban _____.",
    options: ["abiertas", "abiertos", "abridas", "abierta"],
    correct: 0,
    explanation: "Неправильное причастие от «abrir» — «abierto»; после «estar» оно согласуется с «las puertas» (ж. р., мн. ч.): «abiertas»."
  },
  {
    id: "b1_146",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Condicional (2 тип)",
    prompt: "Выбери форму условного наклонения («Что бы ты сделал, если бы выиграл в лотерею?»):",
    subprompt: "¿Qué _____ tú si ganaras la lotería?",
    options: ["hacías", "harías", "hagas", "hiciste"],
    correct: 1,
    explanation: "В гипотетическом условии 2-го типа («si + Imperfecto de Subjuntivo») в главной части используется Condicional Simple: «harías»."
  },
  {
    id: "b1_147",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Aunque + Subjuntivo",
    prompt: "Выбери форму после «aunque» при отсылке к неизвестному будущему («Мы пойдём бегать, даже если будет холодно»):",
    subprompt: "Mañana saldremos a correr aunque _____ frío.",
    options: ["hace", "hacía", "haga", "hará"],
    correct: 2,
    explanation: "Когда после «aunque» речь идёт о возможном или гипотетическом событии в будущем, используется Subjuntivo: «aunque haga frío»."
  },
  {
    id: "b1_148",
    tier: 2,
    type: "grammar",
    typeLabel: "Грамматика A2–B1 • Por vs Para",
    prompt: "Какой предлог нужен при указании цены или обмена («Я заплатил 20 евро за эту футболку»)?",
    subprompt: "Pagué veinte euros _____ esta camiseta.",
    options: ["para", "a", "en", "por"],
    correct: 3,
    explanation: "При покупке, цене или обмене одного на другое в испанском всегда используется предлог «por»."
  },
  {
    id: "b1_149",
    tier: 2,
    type: "translate",
    typeLabel: "Лексика A2–B1 • Ложные друзья",
    prompt: "Что означает испанский глагол «Pretender» в фразе «No pretendo molestarte»?",
    options: [
      "Намереваться / стремиться (не хочу/не собираюсь тебя беспокоить)",
      "Притворяться (делать вид)",
      "Запрещать кому-то что-либо",
      "Предлагать помощь"
    ],
    correct: 0,
    explanation: "«Pretender» — намереваться, пытаться, претендовать (ложный друг английского «pretend»; «притворяться» — «fingir»)."
  },
  {
    id: "b1_150",
    tier: 2,
    type: "translate",
    typeLabel: "Лексика A2–B1 • Идиомы",
    prompt: "Что означает разговорная идиома «Meter la pata»?",
    options: [
      "Быстро убежать из-за страха",
      "Сделать оплошность / попасть впросак",
      "Усердно готовиться к экзамену",
      "Споткнуться на ровном месте"
    ],
    correct: 1,
    explanation: "«Meter la pata» (буквально «засунуть лапу в капкан») — сморозить глупость, допустить неловкую ошибку."
  },
  {
    id: "b1_151",
    tier: 2,
    type: "visual",
    typeLabel: "Картинка A2–B1 • Офис",
    svg: `<svg width="240" height="94" viewBox="0 0 240 94">
            <rect x="8" y="6" width="224" height="82" rx="8" fill="#1e293b" stroke="#fbbf24" stroke-width="2"/>
            <text x="120" y="27" fill="#fbbf24" font-size="11" font-weight="bold" text-anchor="middle">ATENCIÓN AL CLIENTE</text>
            <text x="120" y="48" fill="#f1f5f9" font-size="11.5" font-weight="bold" text-anchor="middle">CITA PREVIA OBLIGATORIA</text>
            <text x="120" y="68" fill="#38bdf8" font-size="11" text-anchor="middle">Reservas en citalocal.es</text>
          </svg>`,
    prompt: "Что означает требование «CITA PREVIA OBLIGATORIA» на табличке учреждения?",
    options: [
      "Обязательна оплата наличными на месте",
      "Вход разрешён только с паспортом",
      "Обязательна предварительная запись",
      "Приём ведётся в порядке живой очереди"
    ],
    correct: 2,
    explanation: "«La cita previa» — предварительная запись на приём, «obligatoria» — обязательная."
  },
  {
    id: "b1_audio_152",
    tier: 2,
    type: "audio",
    typeLabel: "Аудирование A2–B1 • Условие",
    prompt: "Что говорит человек о своём свободном времени?",
    audioText: "Si tuviera más tiempo libre, aprendería a tocar la guitarra.",
    options: [
      "У него много свободного времени, поэтому он учится играть на гитаре.",
      "Он раньше играл на гитаре, но бросил из-за работы.",
      "В следующем месяце он купит гитару и пойдёт на курсы.",
      "Если бы у него было больше свободного времени, он научился бы играть на гитаре."
    ],
    correct: 3,
    explanation: "«Si tuviera más tiempo libre, aprendería a tocar la guitarra» — нереальное условие в настоящем (2-й тип условных предложений)."
  },
  {
    id: "b1_audio_153",
    tier: 2,
    type: "audio",
    typeLabel: "Аудирование A2–B1 • Эмоции",
    prompt: "Что чувствует говорящий?",
    audioText: "Me da mucha vergüenza hablar en público, pero lo intento.",
    options: [
      "Ему очень неловко (стыдно) выступать на публике, но он старается.",
      "Ему безумно нравится выступать перед большой аудиторией.",
      "Он слишком устал, чтобы говорить громко перед классом.",
      "Он забыл текст выступления и отказался выходить на сцену."
    ],
    correct: 0,
    explanation: "«Dar vergüenza» — вызывать стеснение / стыд («мне неловко»)."
  },
  {
    id: "b1_build_52",
    tier: 2,
    type: "builder",
    typeLabel: "Конструктор A2–B1 • Condicional (2 тип)",
    prompt: "Собери на испанском: «Если бы я жил рядом с морем, я бы плавал каждый день»",
    words: ["nadaría", "mar", "Si", "del", "días", "viviera", "los", "cerca", "todos", "vivo", "nadaba"],
    answer: ["Si", "viviera", "cerca", "del", "mar", "nadaría", "todos", "los", "días"],
    explanation: "«Si viviera cerca del mar nadaría todos los días» — связка «si + Imperfecto de Subjuntivo (viviera)» + «Condicional (nadaría)»."
  },
  /* ========================================================================
     НОВЫЕ 15 ТЕКСТОВ ДЛЯ READING (5 A0 + 5 A1 + 5 A2–B1)
     ======================================================================== */
  {
    id: "read_a0_parque_39",
    tier: 0,
    type: "reading",
    typeLabel: "Чтение A0 • Прогулка",
    readingTitle: "Los patos en el parque",
    readingText: "Hoy hace sol y camino por el parque con mi abuela. En el lago pequeño hay cinco patos blancos que nadan despacio. Compramos dos helados de fresa y miramos el agua.",
    readingTranslation: "Сегодня солнечно, и я гуляю по парку с бабушкой. В маленьком озере пять белых уток, которые медленно плывут. Мы покупаем два клубничных мороженых и смотрим на воду.",
    prompt: "Сколько уток в озере и какое мороженое купили герои?",
    options: [
      "Пять белых уток, клубничное мороженое",
      "Три чёрных утки, шоколадное мороженое",
      "Пять серых рыб, лимонное мороженое",
      "Две белых утки, ванильное мороженое"
    ],
    correct: 0,
    explanation: "В тексте сказано: «cinco patos blancos» (пять белых уток) и «dos helados de fresa» (два клубничных мороженых)."
  },
  {
    id: "read_a0_clase_40",
    tier: 0,
    type: "reading",
    typeLabel: "Чтение A0 • Учёба",
    readingTitle: "Mi clase de español",
    readingText: "Los martes tengo clase de español por la mañana. Nuestra profesora se llama Elena y es muy paciente. En la pizarra escribe palabras nuevas y nosotros leemos en voz alta. La clase es fácil y alegre.",
    readingTranslation: "По вторникам утром у меня урок испанского языка. Нашу учительницу зовут Элена, и она очень терпеливая. На доске она пишет новые слова, а мы читаем вслух. Урок лёгкий и весёлый.",
    prompt: "В какой день недели проходит урок и что учительница делает на доске?",
    options: [
      "По средам, рисует картинки",
      "По вторникам, пишет новые слова",
      "По пятницам, проверяет тетради",
      "По понедельникам, читает книгу"
    ],
    correct: 1,
    explanation: "«Los martes» — по вторникам, «en la pizarra escribe palabras nuevas» — на доске пишет новые слова."
  },
  {
    id: "read_a0_ropa_41",
    tier: 0,
    type: "reading",
    typeLabel: "Чтение A0 • Одежда и отпуск",
    readingTitle: "Ropa para el verano",
    readingText: "En julio voy a la isla de Mallorca con mi familia. Hace mucho calor, por eso preparo una maleta ligera. Llevo tres camisetas blancas, unas gafas de sol y una gorra azul para la playa.",
    readingTranslation: "В июле я еду на остров Майорка со своей семьёй. Очень жарко, поэтому я собираю лёгкий чемодан. Я беру три белые футболки, солнечные очки и синюю кепку для пляжа.",
    prompt: "Что герой берёт с собой для пляжа?",
    options: [
      "Тёплое пальто, шарф и сапоги",
      "Чёрный свитер и зонт от дождя",
      "Три белые футболки, солнечные очки и синюю кепку",
      "Синие брюки, рубашку и галстук"
    ],
    correct: 2,
    explanation: "«Tres camisetas blancas, unas gafas de sol y una gorra azul» — три белые футболки, солнечные очки и синяя кепка."
  },
  {
    id: "read_a0_alpaca_42",
    tier: 0,
    type: "reading",
    typeLabel: "Чтение A0 • Животные Анд",
    readingTitle: "La alpaca y el frío",
    readingText: "La alpaca vive en zonas muy altas y frías de los Andes. Tiene una lana muy suave, gruesa y caliente. Con esta lana la gente hace jerséis, bufandas y gorros para el invierno.",
    readingTranslation: "Альпака живёт в очень высоких и холодных районах Анд. У неё очень мягкая, густая и тёплая шерсть. Из этой шерсти люди делают свитера, шарфы и шапки для зимы.",
    prompt: "Что люди делают из шерсти альпаки?",
    options: [
      "Летние сандалии и шляпы",
      "Лёгкие платья для пляжа",
      "Спортивные сумки и мячи",
      "Свитера, шарфы и шапки на зиму"
    ],
    correct: 3,
    explanation: "«Hace jerséis, bufandas y gorros para el invierno» — делает свитера, шарфы и шапки для зимы."
  },
  /* ========================================================================
     ЕЩЁ 12 ЗАДАНИЙ READING В ФОРМАТЕ VERDADERO O FALSO (A0, A1, A2–B1)
     ======================================================================== */
  {
    id: "read_vf_a0_69",
    tier: 0,
    type: "reading",
    typeLabel: "Чтение A0 • Verdadero o Falso",
    readingTitle: "Mi mochila para clase",
    readingText: "Hoy es lunes y voy a la escuela. En mi mochila llevo un cuaderno grande, dos bolígrafos azules, una regla y una botella de agua. No llevo el ordenador porque hoy no tenemos clase de informática. La mochila pesa poco y es muy cómoda.",
    readingTranslation: "Сегодня понедельник, и я иду в школу. В рюкзаке я несу большую тетрадь, две синие ручки, линейку и бутылку воды. Компьютер я не беру, потому что сегодня у нас нет урока информатики. Рюкзак весит мало и он очень удобный.",
    prompt: "Verdadero o Falso — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "В рюкзаке героя есть большая тетрадь и две синие ручки.", isTrue: true },
      { text: "Сегодня в расписании есть урок информатики.", isTrue: false },
      { text: "Герой взял с собой бутылку воды и линейку.", isTrue: true },
      { text: "Рюкзак очень тяжёлый и неудобный.", isTrue: false }
    ],
    explanation: "В рюкзаке тетрадь, две синие ручки, линейка и вода; урока информатики сегодня нет («no tenemos clase de informática»), а рюкзак лёгкий и удобный («pesa poco y es muy cómoda»)."
  },
  {
    id: "read_vf_a0_70",
    tier: 0,
    type: "reading",
    typeLabel: "Чтение A0 • Verdadero o Falso",
    readingTitle: "En el supermercado",
    readingText: "Por la tarde voy al supermercado con mi hermano. Compramos leche, huevos, arroz y unas manzanas verdes. También vemos un pastel de chocolate muy bonito, pero no lo compramos porque es caro. Pagamos en caja y volvemos a casa a pie.",
    readingTranslation: "Днём я иду в супермаркет со своим братом. Мы покупаем молоко, яйца, рис и немного зелёных яблок. Мы также видим очень красивый шоколадный торт, но не покупаем его, потому что он дорогой. Мы платим на кассе и возвращаемся домой пешком.",
    prompt: "Verdadero o Falso — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "Герой идёт в супермаркет один.", isTrue: false },
      { text: "Они покупают молоко, яйца, рис и зелёные яблоки.", isTrue: true },
      { text: "Они покупают шоколадный торт, потому что он дешёвый.", isTrue: false },
      { text: "Домой они идут пешком.", isTrue: true }
    ],
    explanation: "Герой идёт с братом («con mi hermano»), они берут молоко, яйца, рис и зелёные яблоки; торт не покупают, так как он дорогой («porque es caro»), а домой идут пешком («a pie»)."
  },
  {
    id: "read_vf_a0_71",
    tier: 0,
    type: "reading",
    typeLabel: "Чтение A0 • Verdadero o Falso",
    readingTitle: "La rutina de Sofía",
    readingText: "Sofía se levanta a las siete y media todos los días. Se ducha, se viste y toma un vaso de zumo de naranja. Sale de casa a las ocho y va a la oficina en autobús. Termina de trabajar a las cuatro y luego va al gimnasio.",
    readingTranslation: "София встаёт в семь тридцать каждый день. Она принимает душ, одевается и выпивает стакан апельсинового сока. Она выходит из дома в восемь и едет в офис на автобусе. Она заканчивает работать в четыре и затем идёт в спортзал.",
    prompt: "Verdadero o Falso — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "София просыпается в семь тридцать утра.", isTrue: true },
      { text: "Она едет в офис на машине.", isTrue: false },
      { text: "Рабочий день Софии заканчивается в шестнадцать часов.", isTrue: true },
      { text: "После работы она сразу идёт домой и ложится спать.", isTrue: false }
    ],
    explanation: "София встаёт в 7:30 («a las siete y media»), ездит на автобусе («en autobús»), заканчивает работу в 4 («a las cuatro») и после этого идёт в спортзал («va al gimnasio»)."
  },
  {
    id: "read_vf_a0_72",
    tier: 0,
    type: "reading",
    typeLabel: "Чтение A0 • Verdadero o Falso",
    readingTitle: "En la biblioteca",
    readingText: "La biblioteca del barrio abre a las nueve de la mañana. Allí hay muchas mesas, sillas y estanterías llenas de libros. En la biblioteca hay que hablar en voz baja y apagar el sonido del móvil. A mí me gusta estudiar allí porque es un lugar tranquilo.",
    readingTranslation: "Районная библиотека открывается в девять часов утра. Там много столов, стульев и полок, полных книг. В библиотеке нужно говорить тихо и выключать звук на телефоне. Мне нравится заниматься там, потому что это спокойное место.",
    prompt: "Verdadero o Falso — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "Библиотека открывается в девять утра.", isTrue: true },
      { text: "В библиотеке разрешено громко разговаривать по телефону.", isTrue: false },
      { text: "В зале много столов, стульев и книжных полок.", isTrue: true },
      { text: "Герою не нравится библиотека, потому что там слишком шумно.", isTrue: false }
    ],
    explanation: "Библиотека открывается в 9:00, там много столов, стульев и полок с книгами; нужно говорить тихо («hablar en voz baja») и выключать звук телефона, а место спокойное («un lugar tranquilo»)."
  },
  {
    id: "read_vf_a1_73",
    tier: 1,
    type: "reading",
    typeLabel: "Чтение A1 • Verdadero o Falso",
    readingTitle: "Una cena con amigos",
    readingText: "Anoche cenamos en un restaurante mexicano con cuatro compañeros de trabajo. Pedimos tacos, guacamole y nachos para compartir. Yo no pedí comida picante porque no me sienta bien, pero probé una bebida sin alcohol. Lo pasamos muy bien y charlamos hasta las once.",
    readingTranslation: "Вчера вечером мы поужинали в мексиканском ресторане с четырьмя коллегами по работе. Мы заказали тако, гуакамоле и начос, чтобы разделить на всех. Я не заказывал острую еду, потому что она мне не подходит, но попробовал безалкогольный напиток. Мы отлично провели время и болтали до одиннадцати.",
    prompt: "Verdadero o Falso — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "Герой ужинал в мексиканском ресторане с четырьмя коллегами.", isTrue: true },
      { text: "Они заказали суши и рамен на всю компанию.", isTrue: false },
      { text: "Герой отказался от острой еды, так как она ему не подходит.", isTrue: true },
      { text: "Компания ушла из ресторана в шесть часов вечера.", isTrue: false }
    ],
    explanation: "Они были в мексиканском ресторане с четырьмя коллегами, ели тако, гуакамоле и начос; герой не брал острое («no pedí comida picante»), а общались они до одиннадцати («hasta las once»)."
  },
  {
    id: "read_vf_a1_74",
    tier: 1,
    type: "reading",
    typeLabel: "Чтение A1 • Verdadero o Falso",
    readingTitle: "La lluvia de este fin de semana",
    readingText: "Este fin de semana ha llovido mucho en toda la ciudad y ha hecho bastante frío. Por eso cancelamos nuestra excursión a la montaña. En su lugar, nos quedamos en casa, vimos dos películas y preparamos sopa caliente. El domingo por la tarde salió un poco el sol y dimos un paseo corto.",
    readingTranslation: "В эти выходные во всём городе шёл сильный дождь и было довольно холодно. Поэтому мы отменили нашу поездку в горы. Вместо этого мы остались дома, посмотрели два фильма и приготовили горячий суп. В воскресенье днём ненадолго выглянуло солнце, и мы сделали короткую прогулку.",
    prompt: "Verdadero o Falso — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "В эти выходные в городе была жаркая и солнечная погода.", isTrue: false },
      { text: "Поездку в горы пришлось отменить из-за погоды.", isTrue: true },
      { text: "Дома они посмотрели два фильма и сварили горячий суп.", isTrue: true },
      { text: "В воскресенье они не выходили из дома ни на минуту.", isTrue: false }
    ],
    explanation: "Было холодно и дождливо, поездку в горы отменили («cancelamos nuestra excursión»); дома смотрели фильмы и ели суп, а в воскресенье днём вышли на короткую прогулку («paseo corto»)."
  },
  {
    id: "read_vf_a1_75",
    tier: 1,
    type: "reading",
    typeLabel: "Чтение A1 • Verdadero o Falso",
    readingTitle: "Empezar a estudiar portugués",
    readingText: "El mes pasado empecé a estudiar portugués porque quiero viajar a Brasil el próximo año. Practico veinte minutos cada día con una aplicación y escucho pódcast sencillos. Al principio me costaba entender la pronunciación, pero ahora noto un gran progreso. Mi objetivo es poder mantener conversaciones básicas antes del viaje.",
    readingTranslation: "В прошлом месяце я начал учить португальский, потому что хочу поехать в Бразилию в следующем году. Я занимаюсь по двадцать минут каждый день с помощью приложения и слушаю простые подкасты. Сначала мне было трудно понимать произношение, но теперь я замечаю большой прогресс. Моя цель — уметь вести базовые беседы до поездки.",
    prompt: "Verdadero o Falso — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "Герой учит португальский, так как планирует поездку в Бразилию.", isTrue: true },
      { text: "Он занимается только раз в месяц по три часа.", isTrue: false },
      { text: "Сейчас он уже замечает прогресс в изучении языка.", isTrue: true },
      { text: "Он уже свободно читает сложные научные книги на португальском.", isTrue: false }
    ],
    explanation: "Цель — поездка в Бразилию в следующем году; герой занимается по 20 минут ежедневно с приложением и подкастами, видит прогресс и хочет освоить базовое общение."
  },
  {
    id: "read_vf_a1_76",
    tier: 1,
    type: "reading",
    typeLabel: "Чтение A1 • Verdadero o Falso",
    readingTitle: "Olvidar las llaves en casa",
    readingText: "Esta mañana salí con prisas y dejé las llaves dentro de casa. Cuando volví a las cinco de la tarde, no pude abrir la puerta. Por suerte, mi vecina del segundo piso tenía una copia de mis llaves. Le di las gracias y le llevé una caja de bombones por la noche.",
    readingTranslation: "Сегодня утром я вышел в спешке и оставил ключи внутри квартиры. Когда я вернулся в пять вечера, я не смог открыть дверь. К счастью, у моей соседки со второго этажа была копия моих ключей. Я поблагодарил её и вечером принёс ей коробку конфет.",
    prompt: "Verdadero o Falso — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "Утром герой торопился и оставил ключи дома.", isTrue: true },
      { text: "Он легко открыл дверь своим ключом в пять вечера.", isTrue: false },
      { text: "Соседка со второго этажа помогла ему, потому что у неё была копия ключей.", isTrue: true },
      { text: "В знак благодарности герой подарил ей коробку конфет.", isTrue: true }
    ],
    explanation: "Утром он забыл ключи дома («dejé las llaves dentro»), в 17:00 не смог открыть дверь, помогла соседка со второго этажа с копией ключей, а вечером он подарил ей коробку конфет."
  },
  {
    id: "read_vf_b1_77",
    tier: 2,
    type: "reading",
    typeLabel: "Чтение A2–B1 • Verdadero o Falso",
    readingTitle: "El consumo responsable de moda",
    readingText: "En los últimos años ha crecido el interés por la moda sostenible frente al modelo de producción rápida y barata. Cada vez más consumidores compran ropa de segunda mano, reparan sus prendas o eligen marcas transparentes sobre el origen de sus materiales. Aunque el precio inicial de una prenda duradera puede ser más alto, a largo plazo suele resultar más económico y reduce el impacto ambiental.",
    readingTranslation: "В последние годы вырос интерес к экологичной моде в противовес модели быстрого и дешёвого производства. Всё больше покупателей приобретают одежду секонд-хенд, чинят свои вещи или выбирают бренды, открыто рассказывающие о происхождении материалов. Хотя начальная цена долговечной вещи может быть выше, в долгосрочной перспективе это часто оказывается выгоднее и снижает воздействие на окружающую среду.",
    prompt: "Verdadero o Falso — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "Покупатели всё чаще выбирают одежду секонд-хенд и ремонтируют вещи.", isTrue: true },
      { text: "Долговечная одежда всегда стоит дешевле самой дешёвой вещи в момент покупки.", isTrue: false },
      { text: "Экологичный подход может быть выгоднее в долгосрочной перспективе.", isTrue: true },
      { text: "Спрос на прозрачность брендов в отношении материалов полностью исчез.", isTrue: false }
    ],
    explanation: "Люди чаще берут секонд-хенд, чинят одежду и ищут прозрачные бренды; начальная цена качественной вещи бывает выше («puede ser más alto»), но в долгую это экономичнее и экологичнее."
  },
  {
    id: "read_vf_b1_78",
    tier: 2,
    type: "reading",
    typeLabel: "Чтение A2–B1 • Verdadero o Falso",
    readingTitle: "Los beneficios de aprender un segundo idioma",
    readingText: "Aprender una lengua extranjera no solo facilita viajar o ampliar oportunidades laborales, sino que también ejercita la memoria y la capacidad de atención. Diversos estudios psicológicos indican que alternar entre dos idiomas fortalece la flexibilidad cognitiva. Sin embargo, los especialistas señalan que la constancia diaria es más eficaz que estudiar muchas horas de golpe solo una vez a la semana.",
    readingTranslation: "Изучение иностранного языка не только упрощает путешествия или расширяет карьерные возможности, но и тренирует память и способность концентрироваться. Различные психологические исследования показывают, что переключение между двумя языками укрепляет когнитивную гибкость. Тем не менее специалисты отмечают, что ежедневное постоянство эффективнее, чем многочасовые занятия залпом лишь раз в неделю.",
    prompt: "Verdadero o Falso — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "Изучение иностранного языка полезно для памяти и концентрации внимания.", isTrue: true },
      { text: "Переключение между двумя языками снижает когнитивную гибкость.", isTrue: false },
      { text: "Специалисты считают ежедневную регулярность более эффективной, чем редкие долгие занятия.", isTrue: true },
      { text: "Знание второго языка не влияет на возможности при путешествиях или работе.", isTrue: false }
    ],
    explanation: "Изучение языка тренирует память и внимание, укрепляет когнитивную гибкость («fortalece la flexibilidad cognitiva»), помогает в поездках и работе, а регулярность важнее редких долгих занятий."
  },
  {
    id: "read_vf_b1_79",
    tier: 2,
    type: "reading",
    typeLabel: "Чтение A2–B1 • Verdadero o Falso",
    readingTitle: "La importancia de las zonas verdes urbanas",
    readingText: "Los parques y arbolados dentro de las ciudades actúan como refugios térmicos durante las olas de calor, ya que la vegetación refresca el ambiente mediante la sombra y la evaporación. Además, ofrecen espacios abiertos para hacer ejercicio y socializar al aire libre. Por ello, muchos urbanistas insisten en proteger los parques existentes y crear nuevos corredores verdes en los barrios más densos.",
    readingTranslation: "Парки и зелёные насаждения внутри городов работают как температурные убежища во время волн жары, поскольку растительность охлаждает воздух за счёт тени и испарения. Кроме того, они дают открытые пространства для спорта и общения на свежем воздухе. Поэтому многие урбанисты настаивают на защите существующих парков и создании новых зелёных коридоров в наиболее плотно застроенных районах.",
    prompt: "Verdadero o Falso — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "Городская растительность помогает снижать температуру воздуха за счёт тени и испарения.", isTrue: true },
      { text: "Парки нужны только для отдыха зимой и не помогают в жару.", isTrue: false },
      { text: "Зелёные зоны предоставляют пространство для занятий спортом и общения.", isTrue: true },
      { text: "Урбанисты предлагают вырубать парки в густонаселённых районах.", isTrue: false }
    ],
    explanation: "Деревья и парки охлаждают среду в жару через тень и испарение («sombra y la evaporación»), подходят для спорта и общения, а урбанисты выступают за сохранение и расширение зелёных зон."
  },
  {
    id: "read_vf_b1_80",
    tier: 2,
    type: "reading",
    typeLabel: "Чтение A2–B1 • Verdadero o Falso",
    readingTitle: "Leer en papel o en pantalla",
    readingText: "Muchos lectores combinan hoy los libros impresos con los lectores electrónicos según el momento del día o el tipo de viaje. El formato digital resulta muy práctico cuando se llevan varios títulos en poco peso y permite ajustar el tamaño de la letra. Por su parte, algunas investigaciones sugieren que la lectura en papel facilita la retención de detalles en textos largos, aunque las preferencias personales siguen siendo decisivas.",
    readingTranslation: "Многие читатели сегодня сочетают печатные книги с электронными читалками в зависимости от времени суток или формата поездки. Цифровой формат очень удобен, когда нужно взять несколько книг при небольшом весе, и позволяет настраивать размер шрифта. В свою очередь, некоторые исследования показывают, что чтение на бумаге помогает лучше запоминать детали в длинных текстах, хотя личные предпочтения по-прежнему остаются решающими.",
    prompt: "Verdadero o Falso — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "Электронные читалки позволяют брать несколько книг и менять размер шрифта.", isTrue: true },
      { text: "Печатные книги невозможно сочетать с электронными в повседневной жизни.", isTrue: false },
      { text: "Некоторые исследования связывают чтение на бумаге с лучшим запоминанием деталей в длинных текстах.", isTrue: true },
      { text: "Личные предпочтения читателей не имеют никакого значения при выборе формата.", isTrue: false }
    ],
    explanation: "Читатели часто совмещают оба формата; электронные книги лёгкие для поездок и позволяют менять шрифт («ajustar el tamaño de la letra»), чтение с бумаги помогает запоминать детали в длинных текстах, а личный выбор остаётся ключевым."
  },
  {
    id: "read_a0_cocina_43",
    tier: 0,
    type: "reading",
    typeLabel: "Чтение A0 • Кухня",
    readingTitle: "Cena especial el viernes",
    readingText: "Cada viernes por la noche cocinamos en casa con mi padre. Preparamos una pizza con tomate rojo, queso y un poco de ajo. Mientras está en el horno, cortamos una ensalada verde y ponemos la mesa.",
    readingTranslation: "Каждую пятницу вечером мы готовим дома с моим папой. Мы делаем пиццу с красным помидором, сыром и небольшим количеством чеснока. Пока она в духовке, мы нарезаем зелёный салат и накрываем на стол.",
    prompt: "Что папа и герой делают, пока пицца готовится в духовке?",
    options: [
      "Нарезают зелёный салат и накрывают на стол",
      "Идут в магазин за холодным соком",
      "Смотрят фильм в гостиной",
      "Моют посуду на кухне"
    ],
    correct: 0,
    explanation: "«Cortamos una ensalada verde y ponemos la mesa» — нарезаем зелёный салат и накрываем на стол."
  },
  {
    id: "read_a1_barcelona_44",
    tier: 1,
    type: "reading",
    typeLabel: "Чтение A1 • Испания, Барселона",
    readingTitle: "El mosaico del Parque Güell",
    readingText: "En Barcelona visitamos el Parque Güell, diseñado por el arquitecto Antoni Gaudí. Lo que más me gustó fue un banco largo cubierto de cerámica rota de muchos colores. Desde la terraza principal pudimos ver toda la ciudad y el mar al fondo.",
    readingTranslation: "В Барселоне мы посетили парк Гуэль, спроектированный архитектором Антонио Гауди. Больше всего мне понравилась длинная скамейка, покрытая разноцветными кусочками керамики. С главной террасы мы смогли увидеть весь город и море на фоне.",
    prompt: "Что больше всего понравилось рассказчику в парке Гуэль?",
    options: [
      "Маленькое кафе рядом с метро",
      "Длинная скамейка, покрытая разноцветной керамикой",
      "Старинная церковь на вершине горы",
      "Большой фонтан у входа в парк"
    ],
    correct: 1,
    explanation: "«Lo que más me gustó fue un banco largo cubierto de cerámica rota de muchos colores»."
  },
  {
    id: "read_a1_oaxaca_45",
    tier: 1,
    type: "reading",
    typeLabel: "Чтение A1 • Мексика, Оахака",
    readingTitle: "Chocolate tradicional en Oaxaca",
    readingText: "En la ciudad mexicana de Oaxaca el cacao tiene una historia muy antigua. En los mercados locales venden tabletas de chocolate artesanal con canela y almendras. Mucha gente lo prepara caliente con agua o con leche para acompañar un pan dulce por la tarde.",
    readingTranslation: "В мексиканском городе Оахака у какао очень древняя история. На местных рынках продают плитки ремесленного шоколада с корицей и миндалём. Многие готовят его горячим на воде или на молоке к сладкой сдобе во второй половине дня.",
    prompt: "С чем обычно продают ремесленный шоколад на рынках Оахаки?",
    options: [
      "С острым перцем и лимоном",
      "С солью и оливковым маслом",
      "С корицей и миндалём",
      "С мёдом и зелёным чаем"
    ],
    correct: 2,
    explanation: "«Venden tabletas de chocolate artesanal con canela y almendras» — с корицей («canela») и миндалём («almendras»)."
  },
  {
    id: "read_a1_dentista_46",
    tier: 1,
    type: "reading",
    typeLabel: "Чтение A1 • Здоровье",
    readingTitle: "Una revisión sin miedo",
    readingText: "Ayer fui al dentista para una revisión anual y al principio estaba bastante nervioso. Sin embargo, la doctora fue muy amable y me explicó cada paso con calma. Al terminar me dijo que todos mis dientes estaban sanos y solo me recomendó usar hilo dental.",
    readingTranslation: "Вчера я ходил к стоматологу на ежегодный осмотр и сначала довольно сильно нервничал. Однако врач оказалась очень любезной и спокойно объяснила мне каждый шаг. В конце она сказала, что все мои зубы здоровы, и лишь посоветовала пользоваться зубной нитью.",
    prompt: "Что сказала врач после осмотра?",
    options: [
      "Нужно прийти снова через неделю на лечение",
      "Нельзя есть сладкое весь следующий месяц",
      "Следует сменить зубную щётку на электрическую",
      "Все зубы здоровы, стоит лишь пользоваться зубной нитью"
    ],
    correct: 3,
    explanation: "«Todos mis dientes estaban sanos y solo me recomendó usar hilo dental»."
  },
  {
    id: "read_a1_aeropuerto_47",
    tier: 1,
    type: "reading",
    typeLabel: "Чтение A1 • Аэропорт",
    readingTitle: "Antes de subir al avión",
    readingText: "Llegamos al aeropuerto dos horas antes de la salida del vuelo. Primero facturamos la maleta grande en el mostrador y recibimos nuestras tarjetas de embarque. Después pasamos el control de seguridad rápido y compramos agua antes de ir a la puerta de embarque.",
    readingTranslation: "Мы приехали в аэропорт за два часа до вылета рейса. Сначала мы сдали большой чемодан в багаж на стойке и получили посадочные талоны. Затем мы быстро прошли контроль безопасности и купили воду перед тем, как пойти к выходу на посадку.",
    prompt: "Что сделали путешественники сначала, приехав в аэропорт?",
    options: [
      "Сдали большой чемодан на стойке и получили посадочные талоны",
      "Пообедали в ресторане у выхода на посадку",
      "Купили сувениры в магазине после контроля",
      "Зарегистрировались на другой утренний рейс"
    ],
    correct: 0,
    explanation: "«Primero facturamos la maleta grande en el mostrador y recibimos nuestras tarjetas de embarque»."
  },
  {
    id: "read_a1_futbol_48",
    tier: 1,
    type: "reading",
    typeLabel: "Чтение A1 • Спорт и досуг",
    readingTitle: "El partido del domingo",
    readingText: "Todos los domingos por la mañana juego al fútbol con mis vecinos en una cancha del barrio. Aunque no somos jugadores profesionales, nos divertimos mucho corriendo durante una hora. Al terminar el partido solemos sentarnos en la sombra para descansar y charlar un rato.",
    readingTranslation: "Каждое воскресенье утром я играю в футбол с соседями на площадке в нашем районе. Хотя мы и не профессиональные игроки, мы отлично проводим время, бегая целый час. После окончания матча мы обычно сидим в тени, чтобы отдохнуть и немного поболтать.",
    prompt: "Что делают соседи после окончания футбольного матча?",
    options: [
      "Сразу уходят домой принимать душ",
      "Отдыхают в тени и немного болтают",
      "Начинают второй матч с другой командой",
      "Едут в центр города смотреть кино"
    ],
    correct: 1,
    explanation: "«Al terminar el partido solemos sentarnos en la sombra para descansar y charlar un rato»."
  },
  {
    id: "read_b1_buenos_aires_49",
    tier: 2,
    type: "reading",
    typeLabel: "Чтение A2–B1 • Аргентина, культура",
    readingTitle: "Una librería dentro de un antiguo teatro",
    readingText: "En Buenos Aires existe una de las librerías más famosas del mundo, situada en un edificio que hace un siglo era un teatro elegante. Al entrar, los visitantes ven los palcos antiguos llenos de estanterías con libros en lugar de espectadores. El escenario principal conserva las cortinas rojas de terciopelo y ahora funciona como una cafetería tranquila donde se puede leer.",
    readingTranslation: "В Буэнос-Айресе находится один из самых известных книжных магазинов мира, расположенный в здании, которое сто лет назад было элегантным театром. Войдя внутрь, посетители видят старинные ложи, заполненные книжными полками вместо зрителей. На главной сцене сохранились красные бархатные занавесы, и теперь там работает тихое кафе, где можно почитать.",
    prompt: "Во что превратилась главная сцена бывшего театра в Буэнос-Айресе?",
    options: [
      "В небольшой музей истории музыки",
      "В концертный зал для вечерних спектаклей",
      "В тихое кафе, где можно почитать",
      "В кассу для продажи театральных билетов"
    ],
    correct: 2,
    explanation: "«El escenario principal... ahora funciona como una cafetería tranquila donde se puede leer»."
  },
  {
    id: "read_b1_puertorico_50",
    tier: 2,
    type: "reading",
    typeLabel: "Чтение A2–B1 • Пуэрто-Рико, природа",
    readingTitle: "El brillo nocturno de las bahías en Puerto Rico",
    readingText: "En algunas costas de Puerto Rico ocurre un fenómeno natural sorprendente cuando cae la noche. Millones de microorganismos marinos emiten una luz azulada brillante cada vez que algo agita el agua. Quienes salen en kayak por estas bahías ven estelas luminosas al mover los remos en la oscuridad.",
    readingTranslation: "На некоторых побережьях Пуэрто-Рико с наступлением ночи происходит удивительное природное явление. Миллионы морских микроорганизмов излучают яркий голубоватый свет каждый раз, когда что-то колышет воду. Те, кто выходит на каяках в эти бухты, видят светящиеся следы от движений вёсел в темноте.",
    prompt: "Почему вода в этих бухтах Пуэрто-Рико светится по ночам?",
    options: [
      "Из-за подводных фонарей, установленных для туристов",
      "Из-за отражения уличных огней города на воде",
      "Из-за редких минералов в вулканическом песке",
      "Миллионы морских микроорганизмов излучают свет при движении воды"
    ],
    correct: 3,
    explanation: "«Millones de microorganismos marinos emiten una luz azulada brillante cada vez que algo agita el agua»."
  },
  {
    id: "read_b1_toledo_51",
    tier: 2,
    type: "reading",
    typeLabel: "Чтение A2–B1 • Испания, история",
    readingTitle: "Las callejuelas históricas de Toledo",
    readingText: "A menos de una hora en tren desde Madrid se encuentra Toledo, una ciudad amurallada situada sobre una colina rodeada por el río Tajo. Durante siglos convivieron allí tradiciones cristianas, judías y musulmanas, lo que dejó una mezcla única de monumentos. Pasear por sus calles estrechas y probar el mazapán tradicional es casi obligatorio para quien la visita.",
    readingTranslation: "Менее чем в часе езды на поезде от Мадрида расположен Толедо — город за крепостной стеной, стоящий на холме в излучине реки Тахо. Веками там сосуществовали христианская, иудейская и мусульманская традиции, что оставило уникальное смешение памятников. Прогулка по его узким улочкам и дегустация традиционного марципана почти обязательны для каждого гостя.",
    prompt: "Что делает архитектуру и наследие Толедо уникальными согласно тексту?",
    options: [
      "Многовековое сосуществование христианской, иудейской и мусульманской традиций",
      "Полностью современная застройка из стекла на берегу океана",
      "То, что город был построен всего сто лет назад вокруг завода",
      "Расположение на острове посреди высокогорного озера"
    ],
    correct: 0,
    explanation: "«Durante siglos convivieron allí tradiciones cristianas, judías y musulmanas, lo que dejó una mezcla única de monumentos»."
  },
  {
    id: "read_b1_silbo_52",
    tier: 2,
    type: "reading",
    typeLabel: "Чтение A2–B1 • Канарские острова",
    readingTitle: "El lenguaje silbado de La Gomera",
    readingText: "En la isla canaria de La Gomera se conserva el «silbo gomero», un sistema de comunicación basado en silbidos que imitan las sílabas del español. Surgió hace siglos para transmitir mensajes a kilómetros de distancia a través de barrancos profundos donde gritar no bastaba. Hoy en día se enseña en los colegios de la isla para que esta tradición no desaparezca.",
    readingTranslation: "На канарском острове Гомера сохранился «сильбо гомеро» — система общения на основе свиста, который имитирует слоги испанского языка. Она возникла века назад, чтобы передавать сообщения на километры через глубокие ущелья, где обычного крика было недостаточно. Сегодня этому языку учат в школах острова, чтобы традиция не исчезла.",
    prompt: "Зачем изначально возник язык свиста на острове Гомера?",
    options: [
      "Чтобы моряки могли общаться во время сильного шторма в океане",
      "Чтобы передавать сообщения на большие расстояния через глубокие ущелья",
      "Чтобы туристы могли легко находить горные тропы",
      "Чтобы пугать диких птиц на фермах острова"
    ],
    correct: 1,
    explanation: "«Surgió hace siglos para transmitir mensajes a kilómetros de distancia a través de barrancos profundos»."
  },
  {
    id: "read_b1_mudanza_53",
    tier: 2,
    type: "reading",
    typeLabel: "Чтение A2–B1 • Повседневная история",
    readingTitle: "El primer día en un piso nuevo",
    readingText: "Cuando me mudé a mi piso nuevo el mes pasado, todo el salón estaba lleno de cajas cerradas y no encontraba ni la cafetera. Justo cuando pensaba que iba a pasar la tarde sin café, llamaron a la puerta dos vecinos del cuarto piso. Traían una bandeja con bizcocho casero y se ofrecieron a ayudarme a montar la mesa de la cocina.",
    readingTranslation: "Когда в прошлом месяце я переехал в свою новую квартиру, вся гостиная была заставлена закрытыми коробками, и я не мог найти даже кофеварку. Как раз когда я уже думал, что проведу день без кофе, в дверь постучали двое соседей с четвёртого этажа. Они принесли поднос с домашним пирогом и предложили помочь собрать кухонный стол.",
    prompt: "Как соседи помогли рассказчику в день переезда?",
    options: [
      "Одолжили ему ключи от гаража и карту района",
      "Забрали часть закрытых коробок к себе на хранение",
      "Принесли домашний пирог и предложили помочь собрать кухонный стол",
      "Пригласили его поужинать в ресторане на первом этаже"
    ],
    correct: 2,
    explanation: "«Traían una bandeja con bizcocho casero y se ofrecieron a ayudarme a montar la mesa de la cocina»."
  },
  /* ========================================================================
     НОВЫЕ ЗАДАНИЯ READING В ФОРМАТЕ VERDADERO O FALSO (A0, A1, A2–B1)
     ======================================================================== */
  {
    id: "read_vf_a0_57",
    tier: 0,
    type: "reading",
    typeLabel: "Чтение A0 • Verdadero o Falso",
    readingTitle: "Mi perro Toby",
    readingText: "Tengo un perro pequeño que se llama Toby. Es de color marrón y tiene las orejas muy largas. Todos los días jugamos en el parque cerca de mi casa. A Toby le gusta mucho correr detrás de su pelota roja, pero no le gusta el agua.",
    readingTranslation: "У меня есть маленькая собака, которую зовут Тоби. Он коричневого цвета и у него очень длинные уши. Каждый день мы играем в парке рядом с моим домом. Тоби очень любит бегать за своим красным мячом, но не любит воду.",
    prompt: "Verdadero o Falso — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "Тоби — это большая белая собака с короткими ушами.", isTrue: false },
      { text: "Герой и Тоби каждый день играют в парке недалеко от дома.", isTrue: true },
      { text: "Собаке нравится бегать за красным мячом.", isTrue: true },
      { text: "Тоби обожает плавать и играть в воде.", isTrue: false }
    ],
    explanation: "Тоби маленький, коричневый и с длинными ушами («pequeño, marrón, orejas largas»), они играют в парке, он любит красный мяч, но не любит воду («no le gusta el agua»)."
  },
  {
    id: "read_vf_a0_58",
    tier: 0,
    type: "reading",
    typeLabel: "Чтение A0 • Verdadero o Falso",
    readingTitle: "En la cafetería",
    readingText: "Por la mañana siempre tomo un café con leche en la cafetería de la esquina. El camarero es muy amable y se llama Carlos. Hoy también pido una tostada con tomate porque tengo mucha hambre. Pago cuatro euros en total y voy al trabajo.",
    readingTranslation: "По утрам я всегда пью кофе с молоком в кафе на углу. Официант очень любезный, его зовут Карлос. Сегодня я также заказываю тост с помидором, потому что я очень голоден. Я плачу всего четыре евро и иду на работу.",
    prompt: "Verdadero o Falso — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "По утрам герой обычно пьёт чай с лимоном.", isTrue: false },
      { text: "Официанта в кафе зовут Карлос.", isTrue: true },
      { text: "Сегодня герой заказывает тост с помидором, так как голоден.", isTrue: true },
      { text: "Завтрак стоит четырнадцать евро.", isTrue: false }
    ],
    explanation: "Герой пьёт кофе с молоком («café con leche»), официанта зовут Карлос, он берёт тост из-за голода («tengo mucha hambre») и платит 4 евро («cuatro euros»)."
  },
  {
    id: "read_vf_a0_59",
    tier: 0,
    type: "reading",
    typeLabel: "Чтение A0 • Verdadero o Falso",
    readingTitle: "Mi habitación nueva",
    readingText: "Mi habitación es muy luminosa porque tiene una ventana grande. Hay una cama cómoda, un escritorio blanco y una silla azul. Encima del escritorio están mis libros de español y mi ordenador portátil. No tengo televisión en el dormitorio.",
    readingTranslation: "Моя комната очень светлая, потому что в ней есть большое окно. Там есть удобная кровать, белый письменный стол и синий стул. На письменном столе лежат мои учебники испанского и мой ноутбук. Телевизора в спальне у меня нет.",
    prompt: "Verdadero o Falso — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "В комнате мало света, потому что окно очень маленькое.", isTrue: false },
      { text: "В комнате есть белый письменный стол и синий стул.", isTrue: true },
      { text: "Ноутбук и книги по испанскому находятся на письменном столе.", isTrue: true },
      { text: "Герой любит смотреть телевизор в своей спальне.", isTrue: false }
    ],
    explanation: "Комната светлая с большим окном («luminosa», «ventana grande»), стол белый, стул синий, книги и ноутбук на столе, а телевизора нет («No tengo televisión»)."
  },
  {
    id: "read_vf_a0_60",
    tier: 0,
    type: "reading",
    typeLabel: "Чтение A0 • Verdadero o Falso",
    readingTitle: "La familia de Elena",
    readingText: "Elena vive en Madrid con su marido y sus dos hijos. Su hija mayor tiene diez años y estudia en el colegio. El hijo pequeño tiene cuatro años y es muy alegre. Los domingos toda la familia visita a los abuelos y comen paella juntos.",
    readingTranslation: "Елена живёт в Мадриде со своим мужем и двумя детьми. Её старшей дочери десять лет, и она учится в школе. Младшему сыну четыре года, и он очень весёлый. По воскресеньям вся семья навещает бабушку с дедушкой и они вместе едят паэлью.",
    prompt: "Verdadero o Falso — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "Елена живёт в Мадриде с мужем и двумя детьми.", isTrue: true },
      { text: "Старшему сыну Елены десять лет.", isTrue: false },
      { text: "По воскресеньям семья ходит в гости к бабушке и дедушке.", isTrue: true },
      { text: "На воскресный обед они обычно едят пиццу.", isTrue: false }
    ],
    explanation: "Елена живёт в Мадриде с мужем и двумя детьми; 10 лет старшей дочери («hija mayor»), по воскресеньям они навещают бабушку с дедушкой и едят паэлью."
  },
  {
    id: "read_vf_a1_61",
    tier: 1,
    type: "reading",
    typeLabel: "Чтение A1 • Verdadero o Falso",
    readingTitle: "Un viaje en tren a Toledo",
    readingText: "El viernes pasado fui a Toledo en tren con unos amigos. El viaje desde Madrid duró solo media hora y los billetes no fueron muy caros. Caminamos por el centro histórico, visitamos la catedral y compramos mazapán típico. Volvimos por la noche muy cansados, pero contentos.",
    readingTranslation: "В прошлую пятницу я ездил на поезде в Толедо с друзьями. Поездка из Мадрида заняла всего полчаса, и билеты были не очень дорогими. Мы погуляли по историческому центру, посетили собор и купили традиционный марципан. Мы вернулись вечером очень уставшими, но довольными.",
    prompt: "Verdadero o Falso — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "Поездка на поезде из Мадрида в Толедо заняла три часа.", isTrue: false },
      { text: "Билеты на поезд стоили недорого.", isTrue: true },
      { text: "Друзья посетили собор и купили местный марципан.", isTrue: true },
      { text: "Они вернулись в Мадрид на следующее утро.", isTrue: false }
    ],
    explanation: "Дорога заняла полчаса («media hora»), билеты были недорогими («no fueron muy caros»), они посетили собор и купили марципан, а вернулись тем же вечером («por la noche»)."
  },
  {
    id: "read_vf_a1_62",
    tier: 1,
    type: "reading",
    typeLabel: "Чтение A1 • Verdadero o Falso",
    readingTitle: "Clases de cocina en línea",
    readingText: "Desde hace dos meses hago un curso de cocina italiana por internet. Las clases son los martes y jueves por la tarde, y cada sesión dura noventa minutos. El profesor explica las recetas paso a paso y responde a nuestras preguntas. Gracias al curso, ya sé preparar pasta fresca y tiramisú.",
    readingTranslation: "Вот уже два месяца я прохожу онлайн-курс итальянской кухни. Занятия проходят по вторникам и четвергам вечером, и каждый урок длится девяносто минут. Преподаватель объясняет рецепты шаг за шагом и отвечает на наши вопросы. Благодаря курсу я уже умею готовить свежую пасту и тирамису.",
    prompt: "Verdadero o Falso — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "Герой изучает французскую кухню в кулинарной школе.", isTrue: false },
      { text: "Занятия проходят два раза в неделю по полтора часа.", isTrue: true },
      { text: "Преподаватель отвечает на вопросы учеников во время урока.", isTrue: true },
      { text: "Герой уже научился готовить пасту и тирамису.", isTrue: true }
    ],
    explanation: "Курс посвящён итальянской кухне и проходит онлайн; уроки идут по вторникам и четвергам по 90 минут (1,5 часа), преподаватель отвечает на вопросы, а ученик уже умеет делать пасту и тирамису."
  },
  {
    id: "read_vf_a1_63",
    tier: 1,
    type: "reading",
    typeLabel: "Чтение A1 • Verdadero o Falso",
    readingTitle: "Buscando piso en el centro",
    readingText: "Marta quiere mudarse porque su apartamento actual está muy lejos de la universidad. Esta tarde va a ver un piso de dos dormitorios cerca del metro. El alquiler incluye los gastos de agua e internet, pero la electricidad se paga aparte. Si le gusta el piso, firmará el contrato mañana mismo.",
    readingTranslation: "Марта хочет переехать, потому что её нынешняя квартира находится очень далеко от университета. Сегодня днём она пойдёт смотреть двухкомнатную квартиру рядом с метро. В арендную плату включены расходы на воду и интернет, но электричество оплачивается отдельно. Если квартира ей понравится, она подпишет договор уже завтра.",
    prompt: "Verdadero o Falso — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "Марта ищет новое жильё, так как сейчас живёт далеко от университета.", isTrue: true },
      { text: "Квартира, которую она посмотрит, находится далеко от станции метро.", isTrue: false },
      { text: "В стоимость аренды уже включены вода, интернет и электричество.", isTrue: false },
      { text: "Если вариант подойдёт, Марта подпишет контракт завтра.", isTrue: true }
    ],
    explanation: "Марта переезжает из-за расстояния до университета; новая квартира рядом с метро («cerca del metro»), электричество оплачивается отдельно («se paga aparte»), а договор она готова подписать завтра."
  },
  {
    id: "read_vf_a1_64",
    tier: 1,
    type: "reading",
    typeLabel: "Чтение A1 • Verdadero o Falso",
    readingTitle: "Un resfriado inesperado",
    readingText: "Ayer salí a correr sin chaqueta y hoy me duele mucho la garganta. Tengo un poco de fiebre y me siento bastante débil, así que no he ido a la oficina. He llamado a mi jefa para avisar y voy a trabajar desde casa. Por la tarde tomaré té caliente con miel y descansaré.",
    readingTranslation: "Вчера я вышел на пробежку без куртки, и сегодня у меня сильно болит горло. У меня небольшая температура и я чувствую себя довольно слабым, поэтому я не пошёл в офис. Я позвонил начальнице, чтобы предупредить, и буду работать из дома. Днём я выпью горячий чай с мёдом и отдохну.",
    prompt: "Verdadero o Falso — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "Герой заболел после того, как бегал без куртки.", isTrue: true },
      { text: "Несмотря на температуру, он всё равно поехал в офис.", isTrue: false },
      { text: "Он предупредил начальницу и работает удалённо из дома.", isTrue: true },
      { text: "Днём герой планирует пойти в аптеку за антибиотиками.", isTrue: false }
    ],
    explanation: "Он бегал без куртки («sin chaqueta»), в офис не пошёл («no he ido a la oficina»), позвонил начальнице, работает из дома, а днём будет пить чай с мёдом и отдыхать."
  },
  {
    id: "read_vf_b1_65",
    tier: 2,
    type: "reading",
    typeLabel: "Чтение A2–B1 • Verdadero o Falso",
    readingTitle: "La siesta: ¿mito o realidad?",
    readingText: "Aunque en el extranjero existe el tópico de que todos los españoles duermen la siesta a diario, la realidad es bastante distinta. Según varios estudios recientes, casi el sesenta por ciento de la población nunca duerme después de comer debido a los horarios laborales actuales. Sin embargo, los médicos coinciden en que un descanso breve de unos veinte minutos mejora la concentración y reduce el estrés.",
    readingTranslation: "Хотя за границей существует стереотип, что все испанцы спят сиесту ежедневно, реальность совсем иная. Согласно ряду недавних исследований, почти шестьдесят процентов населения никогда не спит после обеда из-за современного рабочего графика. Тем не менее врачи сходятся во мнении, что короткий отдых около двадцати минут улучшает концентрацию и снижает стресс.",
    prompt: "Verdadero o Falso — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "Большинство жителей Испании спят после обеда каждый день.", isTrue: false },
      { text: "Почти 60% населения не спит сиесту из-за рабочего графика.", isTrue: true },
      { text: "Врачи рекомендуют спать днём не меньше двух часов.", isTrue: false },
      { text: "Короткий дневной отдых помогает снизить уровень стресса.", isTrue: true }
    ],
    explanation: "Почти 60% испанцев вообще не спят днём из-за работы («debido a los horarios laborales»), а врачи считают полезным короткий отдых около 20 минут («unos veinte minutos»)."
  },
  {
    id: "read_vf_b1_66",
    tier: 2,
    type: "reading",
    typeLabel: "Чтение A2–B1 • Verdadero o Falso",
    readingTitle: "El auge de las bicicletas en las ciudades",
    readingText: "En los últimos años, muchas ciudades europeas han ampliado sus carriles bici para reducir el tráfico y la contaminación. Como resultado, cada vez más ciudadanos eligen la bicicleta o el patinete eléctrico para desplazarse al trabajo. Aunque todavía existen zonas donde falta infraestructura segura, el transporte sostenible se ha convertido en una prioridad para los ayuntamientos.",
    readingTranslation: "В последние годы многие европейские города расширили свои велодорожки, чтобы сократить пробки и загрязнение воздуха. В результате всё больше горожан выбирают велосипед или электросамокат для поездок на работу. Хотя всё ещё есть районы, где не хватает безопасной инфраструктуры, экологичный транспорт стал приоритетом для муниципалитетов.",
    prompt: "Verdadero o Falso — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "Европейские города расширяют велодорожки для борьбы с пробками и загрязнением.", isTrue: true },
      { text: "Горожане стали реже пользоваться велосипедами для поездок на работу.", isTrue: false },
      { text: "Во всех районах городов уже создана полностью безопасная велоинфраструктура.", isTrue: false },
      { text: "Муниципалитеты считают экологичный транспорт приоритетным направлением.", isTrue: true }
    ],
    explanation: "Велодорожки расширяют против трафика и загрязнения, люди чаще ездят на велосипедах и самокатах, но в некоторых зонах безопасной инфраструктуры всё ещё не хватает («todavía existen zonas donde falta infraestructura segura»)."
  },
  {
    id: "read_vf_b1_67",
    tier: 2,
    type: "reading",
    typeLabel: "Чтение A2–B1 • Verdadero o Falso",
    readingTitle: "El café de especialidad",
    readingText: "A diferencia del café comercial tradicional, el café de especialidad se cultiva en condiciones climáticas muy concretas y se recolecta a mano cuando el grano está en su punto óptimo de maduración. Los tostadores artesanales cuidan cada detalle del proceso para resaltar los aromas naturales sin quemar el grano. Por eso, este tipo de café suele tener notas frutales o florales y no necesita azúcar para resultar agradable.",
    readingTranslation: "В отличие от традиционного коммерческого кофе, спешелти-кофе выращивается в очень конкретных климатических условиях и собирается вручную, когда зерно достигает оптимальной зрелости. Ремесленные обжарщики следят за каждой деталью процесса, чтобы подчеркнуть природные ароматы и не пережечь зерно. Поэтому такой кофе обычно имеет фруктовые или цветочные ноты и не нуждается в сахаре, чтобы быть приятным на вкус.",
    prompt: "Verdadero o Falso — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "Спешелти-кофе собирают исключительно с помощью специальных машин.", isTrue: false },
      { text: "Обжарщики стараются не пережечь зерно, чтобы сохранить природный аромат.", isTrue: true },
      { text: "У такого кофе часто встречаются фруктовые или цветочные оттенки вкуса.", isTrue: true },
      { text: "Спешелти-кофе слишком горький, поэтому в него всегда добавляют много сахара.", isTrue: false }
    ],
    explanation: "Спешелти-кофе собирают вручную («se recolecta a mano»), бережно обжаривают («sin quemar el grano»), он обладает фруктовыми или цветочными нотами и не требует сахара («no necesita azúcar»)."
  },
  {
    id: "read_vf_b1_68",
    tier: 2,
    type: "reading",
    typeLabel: "Чтение A2–B1 • Verdadero o Falso",
    readingTitle: "El teletrabajo y la conciliación",
    readingText: "El trabajo remoto ha transformado la rutina de millones de profesionales al eliminar los desplazamientos diarios y ofrecer mayor flexibilidad horaria. No obstante, muchos empleados reconocen que les cuesta desconectar al final de la jornada cuando la oficina está en el salón de casa. Para evitar el agotamiento, los expertos aconsejan establecer un horario fijo y reservar un espacio exclusivo para trabajar.",
    readingTranslation: "Удалённая работа изменила распорядок миллионов специалистов, избавив их от ежедневных поездок и предоставив большую гибкость графика. Тем не менее многие сотрудники признают, что им трудно переключиться в конце рабочего дня, когда офис находится в гостиной дома. Чтобы избежать выгорания, эксперты советуют установить фиксированный график и выделить отдельное пространство для работы.",
    prompt: "Verdadero o Falso — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "Удалённая работа позволила специалистам не тратить время на ежедневную дорогу.", isTrue: true },
      { text: "Сотрудникам на удалёнке всегда легко забыть о работе сразу после окончания смены.", isTrue: false },
      { text: "Эксперты рекомендуют работать прямо с дивана, чтобы меньше уставать.", isTrue: false },
      { text: "Фиксированный график и отдельное рабочее место помогают избежать выгорания.", isTrue: true }
    ],
    explanation: "Удалёнка убрала поездки («eliminar los desplazamientos»), но многим сложно отключаться от работы («les cuesta desconectar»), поэтому эксперты советуют чёткий график и отдельное рабочее место («un espacio exclusivo»)."
  },
  /* ========================================================================
     ПРИМЕРЫ READING В ФОРМАТЕ VERDADERO O FALSO (A0, A1, A2–B1)
     ======================================================================== */
  {
    id: "read_vf_a0_54",
    tier: 0,
    type: "reading",
    typeLabel: "Чтение A0 • Verdadero o Falso",
    readingTitle: "Un sábado en el mercado",
    readingText: "Hoy es sábado y hace buen tiempo. Voy al mercado con mi madre a las diez de la mañana. Compramos seis naranjas dulces, un poco de queso y pan fresco. No compramos carne porque hoy queremos preparar una ensalada grande.",
    readingTranslation: "Сегодня суббота и хорошая погода. В десять утра я иду на рынок со своей мамой. Мы покупаем шесть сладких апельсинов, немного сыра и свежий хлеб. Мясо мы не покупаем, потому что сегодня хотим приготовить большой салат.",
    prompt: "Verdadero o Falso — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "Герой идёт на рынок с мамой в субботу утром.", isTrue: true },
      { text: "На улице идёт сильный дождь и очень холодно.", isTrue: false },
      { text: "Они покупают апельсины, сыр и свежий хлеб.", isTrue: true },
      { text: "Они покупают много мяса для ужина.", isTrue: false }
    ],
    explanation: "В тексте суббота и хорошая погода («hace buen tiempo»), они покупают 6 апельсинов, сыр и хлеб, а мясо не берут («no compramos carne»)."
  },
  {
    id: "read_vf_a1_55",
    tier: 1,
    type: "reading",
    typeLabel: "Чтение A1 • Verdadero o Falso",
    readingTitle: "Cambio de horario en el gimnasio",
    readingText: "Esta semana mi gimnasio abre una hora más tarde por obras en la entrada. Normalmente llego a las siete, pero ahora tengo que esperar hasta las ocho. Para no perder tiempo por la mañana, primero desayuno en casa y leo las noticias. A partir del lunes próximo todo volverá al horario habitual.",
    readingTranslation: "На этой неделе мой спортзал открывается на час позже из-за ремонта на входе. Обычно я прихожу в семь, но теперь мне приходится ждать до восьми. Чтобы не терять время утром, я сначала завтракаю дома и читаю новости. Со следующего понедельника всё вернётся к обычному расписанию.",
    prompt: "Verdadero o Falso — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "На этой неделе спортзал открывается в 8:00 вместо 7:00.", isTrue: true },
      { text: "Зал открывается позже из-за ремонта на входе.", isTrue: true },
      { text: "Герой не завтракает дома, а ждёт открытия перед дверью.", isTrue: false },
      { text: "Обычное расписание вернётся только через месяц.", isTrue: false }
    ],
    explanation: "Зал открывается в восемь из-за ремонта («por obras»), утром герой завтракает дома и читает новости, а обычный график вернётся уже в следующий понедельник."
  },
  {
    id: "read_vf_b1_56",
    tier: 2,
    type: "reading",
    typeLabel: "Чтение A2–B1 • Verdadero o Falso",
    readingTitle: "El origen del nombre «Andalucía»",
    readingText: "Muchos viajeros creen que el sur de España siempre tuvo el mismo nombre, pero «Andalucía» procede de «Al-Ándalus», como se conocía a gran parte de la península ibérica durante la época musulmana. Hoy la región destaca por sus patios blancos, el flamenco y ciudades como Sevilla, Córdoba y Granada. Aunque el verano en el interior suele ser muy caluroso, la costa mediterránea y atlántica atrae a visitantes durante todo el año.",
    readingTranslation: "Многие путешественники думают, что у юга Испании всегда было одно и то же название, но «Андалусия» происходит от «Аль-Андалус» — так называлась большая часть Пиренейского полуострова в мусульманскую эпоху. Сегодня регион славится белыми двориками, фламенко и такими городами, как Севилья, Кордова и Гранада. Хотя лето во внутренних районах обычно очень жаркое, средиземноморское и атлантическое побережье привлекает гостей круглый год.",
    prompt: "Verdadero o Falso — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "Название «Andalucía» происходит от исторического «Al-Ándalus».", isTrue: true },
      { text: "У Андалусии нет выхода к морю или океану.", isTrue: false },
      { text: "Севилья, Кордова и Гранада находятся в этом регионе.", isTrue: true },
      { text: "Летом во внутренних районах Андалусии обычно прохладно.", isTrue: false }
    ],
    explanation: "Название восходит к «Al-Ándalus». У региона есть выход и к Средиземному морю, и к Атлантике, а лето внутри региона очень жаркое («muy caluroso»)."
  },
  /* ========================================================================
     НОВЫЕ 50 ВОПРОСОВ: УРОВЕНЬ A0 (tier: 0)
     18 translate + 10 grammar + 6 visual + 10 audio + 4 builder + 2 reading
     ======================================================================== */
  {
    id: "a0_700",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Что означает слово «La ardilla»?",
    options: ["Белка", "Ёж", "Крот", "Мышь"],
    correct: 0,
    explanation: "«La ardilla» — белка (слово женского рода)."
  },
  {
    id: "a0_701",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Природа",
    prompt: "Как по-испански называется лесной «Гриб»?",
    options: ["La fruta", "La seta", "La hoja", "La hierba"],
    correct: 1,
    explanation: "«La seta» — лесной гриб (а шампиньон — «el champiñón»)."
  },
  {
    id: "a0_702",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Что означает слово «El aguacate»?",
    options: ["Ананас", "Огурец", "Авокадо", "Лимон"],
    correct: 2,
    explanation: "«El aguacate» — авокадо (мужского рода)."
  },
  {
    id: "a0_703",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Что означает слово «El cangrejo»?",
    options: ["Улитка", "Лягушка", "Дельфин", "Краб"],
    correct: 3,
    explanation: "«El cangrejo» — краб (а также рак)."
  },
  {
    id: "a0_704",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Вещи",
    prompt: "Как по-испански называется «Кошелёк / бумажник»?",
    options: ["La cartera", "La mochila", "La maleta", "La caja"],
    correct: 0,
    explanation: "«La cartera» — кошелёк или бумажник."
  },
  {
    id: "a0_705",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Дом",
    prompt: "Что означает слово «La vela»?",
    options: ["Лампа", "Свеча", "Зеркало", "Картина"],
    correct: 1,
    explanation: "«La vela» — свеча (а также парус на лодке)."
  },
  {
    id: "a0_706",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Места",
    prompt: "Как по-испански будет «Деревня / небольшой городок»?",
    options: ["La ciudad", "El barrio", "El pueblo", "El puente"],
    correct: 2,
    explanation: "«El pueblo» — деревня, посёлок или небольшой городок."
  },
  {
    id: "a0_707",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Места",
    prompt: "Что означает слово «La granja»?",
    options: ["Лес", "Остров", "Пляж", "Ферма"],
    correct: 3,
    explanation: "«La granja» — ферма."
  },
  {
    id: "a0_708",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Прилагательные",
    prompt: "Как по-испански сказать «Умный»?",
    options: ["Inteligente", "Amable", "Alegre", "Fuerte"],
    correct: 0,
    explanation: "«Inteligente» — умный (форма не меняется по родам в единственном числе)."
  },
  {
    id: "a0_709",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Прилагательные",
    prompt: "Что означает слово «Amable»?",
    options: ["Скучный", "Любезный / добрый", "Сильный", "Громкий"],
    correct: 1,
    explanation: "«Amable» — любезный, доброжелательный, приветливый."
  },
  {
    id: "a0_710",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Прилагательные",
    prompt: "Как по-испански сказать «Скучный» (о фильме или книге)?",
    options: ["Divertido", "Rápido", "Aburrido", "Fácil"],
    correct: 2,
    explanation: "«Aburrido» — скучный (с глаголом «ser»)."
  },
  {
    id: "a0_711",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Прилагательные",
    prompt: "Что означает слово «Divertido»?",
    options: ["Грустный", "Сложный", "Усталый", "Весёлый / увлекательный"],
    correct: 3,
    explanation: "«Divertido» — весёлый, интересный, забавный."
  },
  {
    id: "a0_712",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Вкус",
    prompt: "Как по-испански сказать «Острый» (о вкусе еды)?",
    options: ["Picante", "Salado", "Dulce", "Amargo"],
    correct: 0,
    explanation: "«Picante» — острый, жгучий (например, с перцем чили)."
  },
  {
    id: "a0_713",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Вкус",
    prompt: "Что означает слово «Salado»?",
    options: ["Сладкий", "Солёный", "Горький", "Кислый"],
    correct: 1,
    explanation: "«Salado» — солёный (от слова «la sal» — соль)."
  },
  {
    id: "a0_714",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Глаголы",
    prompt: "Как по-испански будет глагол «Спрашивать»?",
    options: ["Responder", "Escuchar", "Preguntar", "Buscar"],
    correct: 2,
    explanation: "«Preguntar» — спрашивать (от существительного «la pregunta» — вопрос)."
  },
  {
    id: "a0_715",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Глаголы",
    prompt: "Что означает глагол «Descansar»?",
    options: ["Работать", "Бегать", "Готовить", "Отдыхать"],
    correct: 3,
    explanation: "«Descansar» — отдыхать."
  },
  {
    id: "a0_716",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Прилагательные",
    prompt: "Как по-испански сказать «Светлый» (антоним к «oscuro»)?",
    options: ["Claro", "Sucio", "Lleno", "Seco"],
    correct: 0,
    explanation: "«Claro» — светлый, ясный (также означает «конечно / понятно»)."
  },
  {
    id: "a0_717",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Вещи",
    prompt: "Что означает слово «La moneda»?",
    options: ["Бумажник", "Монета", "Письмо", "Сумка"],
    correct: 1,
    explanation: "«La moneda» — монета (или валюта)."
  },
  {
    id: "a0_718",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Артикли",
    prompt: "Выбери правильный определённый артикль для слова «luz» (свет):",
    subprompt: "_____ luz del sol es brillante.",
    options: ["El", "La", "Los", "Las"],
    correct: 1,
    explanation: "«La luz» — существительное женского рода единственного числа."
  },
  {
    id: "a0_719",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Множественное число",
    prompt: "Как будет «голоса» во множественном числе от «la voz»?",
    options: ["Las vozes", "Los voces", "Las voces", "Las voz"],
    correct: 2,
    explanation: "Буква «z» перед окончанием «-es» всегда меняется на «c»: «la voz» → «las voces»."
  },
  {
    id: "a0_720",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Ir",
    prompt: "Вставь правильную форму глагола «ir» («Я иду в школу»):",
    subprompt: "Yo _____ a la escuela.",
    options: ["vas", "va", "vamos", "voy"],
    correct: 3,
    explanation: "Для местоимения «yo» форма неправильного глагола «ir» — «voy»."
  },
  {
    id: "a0_721",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Ir",
    prompt: "Вставь правильную форму глагола «ir» («Ты идёшь сегодня на пляж?»):",
    subprompt: "¿Tú _____ a la playa hoy?",
    options: ["vas", "voy", "va", "van"],
    correct: 0,
    explanation: "Для местоимения «tú» форма глагола «ir» — «vas»."
  },
  {
    id: "a0_722",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Descansar",
    prompt: "Вставь правильную форму глагола «descansar» («Мы отдыхаем в саду»):",
    subprompt: "Nosotros _____ en el jardín.",
    options: ["descanso", "descansamos", "descansas", "descansan"],
    correct: 1,
    explanation: "Для «nosotros» глаголы на «-ar» получают окончание «-amos»: «descansamos»."
  },
  {
    id: "a0_723",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Limpiar",
    prompt: "Вставь правильную форму глагола «limpiar» («Она убирает кухню»):",
    subprompt: "Ella _____ la cocina.",
    options: ["limpio", "limpias", "limpia", "limpian"],
    correct: 2,
    explanation: "Для 3-го лица единственного числа («él / ella») глаголы на «-ar» имеют окончание «-a»: «limpia»."
  },
  {
    id: "a0_724",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Притяжательные",
    prompt: "Выбери правильное притяжательное слово («его / её собака»):",
    subprompt: "_____ perro es muy simpático.",
    options: ["Mi", "Tu", "Mis", "Su"],
    correct: 3,
    explanation: "«Su» в единственном числе означает «его», «её», «их» или «Ваш»."
  },
  {
    id: "a0_725",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Согласование",
    prompt: "Выбери правильную форму прилагательного («высокие деревья»):",
    subprompt: "Los árboles del parque son _____.",
    options: ["altos", "alto", "alta", "altas"],
    correct: 0,
    explanation: "«Los árboles» — мужской род множественное число, поэтому прилагательное — «altos»."
  },
  {
    id: "a0_726",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Профессии и Ser",
    prompt: "Выбери правильный глагол для профессии («Мой дядя — повар»):",
    subprompt: "Mi tío _____ cocinero.",
    options: ["está", "es", "tiene", "hay"],
    correct: 1,
    explanation: "Профессия или род деятельности всегда выражаются через глагол «ser» («es»)."
  },
  {
    id: "a0_727",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Артикли мн. ч.",
    prompt: "Выбери правильный неопределённый артикль («несколько карандашей»):",
    subprompt: "En el estuche hay _____ lápices.",
    options: ["unas", "un", "unos", "la"],
    correct: 2,
    explanation: "«Lápices» — мужской род множественного числа, поэтому используется «unos»."
  },
  {
    id: "a0_728",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Дом",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <ellipse cx="65" cy="74" rx="22" ry="6" fill="#94a3b8"/>
            <rect x="55" y="34" width="20" height="40" rx="3" fill="#fef3c7" stroke="#eab308" stroke-width="2"/>
            <line x1="65" y1="27" x2="65" y2="34" stroke="#0f172a" stroke-width="2"/>
            <path d="M65 10 C71 18 71 25 65 28 C59 25 59 18 65 10 Z" fill="#f97316"/>
            <path d="M65 17 C68 21 68 25 65 27 C62 25 62 21 65 17 Z" fill="#fde047"/>
          </svg>`,
    prompt: "Что изображено на картинке?",
    options: ["La vela", "El lápiz", "La taza", "La flor"],
    correct: 0,
    explanation: "Горящая свеча — «la vela»."
  },
  {
    id: "a0_729",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Еда",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <path d="M65 14 C82 14 90 44 86 64 C83 75 74 80 65 80 C56 80 47 75 44 64 C40 44 48 14 65 14 Z" fill="#15803d"/>
            <path d="M65 19 C78 19 84 45 81 62 C78 71 71 75 65 75 C59 75 52 71 49 62 C46 45 52 19 65 19 Z" fill="#bef264"/>
            <circle cx="65" cy="54" r="12" fill="#78350f"/>
          </svg>`,
    prompt: "Какой плод изображён на картинке?",
    options: ["La manzana", "El aguacate", "El limón", "La pera"],
    correct: 1,
    explanation: "Половинка авокадо с косточкой — «el aguacate»."
  },
  {
    id: "a0_730",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Город",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <rect x="14" y="60" width="102" height="18" fill="#0284c7"/>
            <path d="M18 46 Q65 26 112 46" fill="none" stroke="#94a3b8" stroke-width="6" stroke-linecap="round"/>
            <path d="M36 60 A29 22 0 0 1 94 60" fill="none" stroke="#64748b" stroke-width="5"/>
            <line x1="28" y1="42" x2="28" y2="60" stroke="#64748b" stroke-width="4"/>
            <line x1="102" y1="42" x2="102" y2="60" stroke="#64748b" stroke-width="4"/>
          </svg>`,
    prompt: "Что изображено над рекой на картинке?",
    options: ["La casa", "La calle", "El puente", "La montaña"],
    correct: 2,
    explanation: "Мост над водой — «el puente»."
  },
  {
    id: "a0_731",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Предметы",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <line x1="46" y1="14" x2="40" y2="78" stroke="#d97706" stroke-width="5" stroke-linecap="round"/>
            <line x1="84" y1="14" x2="90" y2="78" stroke="#d97706" stroke-width="5" stroke-linecap="round"/>
            <line x1="45" y1="26" x2="85" y2="26" stroke="#b45309" stroke-width="4"/>
            <line x1="43" y1="42" x2="87" y2="42" stroke="#b45309" stroke-width="4"/>
            <line x1="42" y1="58" x2="88" y2="58" stroke="#b45309" stroke-width="4"/>
            <line x1="41" y1="72" x2="89" y2="72" stroke="#b45309" stroke-width="4"/>
          </svg>`,
    prompt: "Что изображено на картинке?",
    options: ["La silla", "La mesa", "La puerta", "La escalera"],
    correct: 3,
    explanation: "Лестница по-испански — «la escalera»."
  },
  {
    id: "a0_732",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Одежда",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <path d="M40 50 C40 24 90 24 90 50 Z" fill="#f59e0b"/>
            <rect x="40" y="44" width="50" height="6" fill="#dc2626"/>
            <ellipse cx="65" cy="52" rx="44" ry="10" fill="#fbbf24"/>
          </svg>`,
    prompt: "Какой головной убор изображён на картинке?",
    options: ["El sombrero", "El zapato", "La camisa", "El guante"],
    correct: 0,
    explanation: "Шляпа с полями — «el sombrero»."
  },
  {
    id: "a0_733",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Животные",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <path d="M26 66 Q58 68 92 64 Q102 62 98 54 Q93 48 84 54 L36 58 Q24 60 26 66 Z" fill="#84cc16"/>
            <circle cx="56" cy="44" r="19" fill="#d97706"/>
            <circle cx="56" cy="44" r="11" fill="none" stroke="#78350f" stroke-width="2.5"/>
            <circle cx="56" cy="44" r="4" fill="none" stroke="#78350f" stroke-width="2"/>
            <line x1="93" y1="51" x2="98" y2="40" stroke="#84cc16" stroke-width="2.5" stroke-linecap="round"/>
            <line x1="88" y1="52" x2="89" y2="40" stroke="#84cc16" stroke-width="2.5" stroke-linecap="round"/>
          </svg>`,
    prompt: "Кто изображён на картинке?",
    options: ["La mariposa", "El caracol", "La rana", "El pez"],
    correct: 1,
    explanation: "Улитка по-испански — «el caracol»."
  },
  {
    id: "a0_audio_138",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Природа",
    prompt: "Послушай фразу и выбери правильный перевод:",
    audioText: "Hoy el cielo está azul y no hay nubes.",
    options: [
      "Сегодня идёт дождь и небо серое.",
      "На небе много звёзд и луна.",
      "Сегодня небо голубое, и облаков нет.",
      "Солнце садится за высокие горы."
    ],
    correct: 2,
    explanation: "«Hoy el cielo está azul y no hay nubes» — Сегодня небо голубое, и нет облаков."
  },
  {
    id: "a0_audio_139",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Семья и животные",
    prompt: "О ком говорит диктор?",
    audioText: "Mi abuela tiene un gato muy tranquilo.",
    options: [
      "У моей бабушки очень спокойный кот.",
      "У моего дедушки большая белая собака.",
      "Моя сестра любит маленьких птиц.",
      "Мой кот спит весь день на диване."
    ],
    correct: 0,
    explanation: "«Mi abuela tiene un gato muy tranquilo» — У моей бабушки есть очень спокойный кот."
  },
  {
    id: "a0_audio_140",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Вещи",
    prompt: "Что ищет человек?",
    audioText: "¿Dónde está la cartera marrón?",
    options: [
      "Синий рюкзак",
      "Чёрную сумку",
      "Новые ключи",
      "Коричневый кошелёк"
    ],
    correct: 3,
    explanation: "«¿Dónde está la cartera marrón?» — Где находится коричневый кошелёк?"
  },
  {
    id: "a0_audio_141",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Выходные",
    prompt: "Где семья отдыхает по воскресеньям?",
    audioText: "Los domingos descansamos en el pueblo.",
    options: [
      "В центре большого города",
      "В деревне",
      "На морском пляже",
      "В парке рядом со школой"
    ],
    correct: 1,
    explanation: "«Los domingos descansamos en el pueblo» — По воскресеньям мы отдыхаем в деревне."
  },
  {
    id: "a0_audio_142",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Еда",
    prompt: "Какой вкус у супа?",
    audioText: "Esta sopa no es picante, es suave.",
    options: [
      "Очень солёный и горячий",
      "Горький и холодный",
      "Не острый, а нежный",
      "Слишком сладкий"
    ],
    correct: 2,
    explanation: "«Esta sopa no es picante, es suave» — Этот суп не острый, он нежный (мягкий на вкус)."
  },
  {
    id: "a0_audio_143",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Транспорт",
    prompt: "Зачем человеку нужны четыре монеты?",
    audioText: "Necesito cuatro monedas para el autobús.",
    options: [
      "Для поездки на автобусе",
      "Чтобы купить хлеб и молоко",
      "Чтобы оплатить вход в музей",
      "Для телефона-автомата"
    ],
    correct: 0,
    explanation: "«Necesito cuatro monedas para el autobús» — Мне нужны четыре монеты для автобуса."
  },
  {
    id: "a0_audio_144",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Дом",
    prompt: "Какой свет у лампы?",
    audioText: "La luz de la lámpara es muy clara.",
    options: [
      "Очень тёмный",
      "Слишком красный",
      "Совсем слабый",
      "Очень светлый (яркий)"
    ],
    correct: 3,
    explanation: "«La luz de la lámpara es muy clara» — Свет лампы очень светлый / яркий."
  },
  {
    id: "a0_audio_145",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Быт",
    prompt: "Что делает тётя по утрам?",
    audioText: "Mi tía limpia las ventanas por la mañana.",
    options: [
      "Открывает двери в сад",
      "Моет окна",
      "Готовит завтрак",
      "Читает газету"
    ],
    correct: 1,
    explanation: "«Mi tía limpia las ventanas por la mañana» — Моя тётя моет (чистит) окна по утрам."
  },
  {
    id: "a0_audio_146",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Животные",
    prompt: "Какие животные есть на ферме?",
    audioText: "En la granja hay vacas y caballos.",
    options: [
      "Собаки и кошки",
      "Утки и куры",
      "Коровы и лошади",
      "Овцы и свиньи"
    ],
    correct: 2,
    explanation: "«En la granja hay vacas y caballos» — На ферме есть коровы и лошади."
  },
  {
    id: "a0_audio_147",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Книги",
    prompt: "Как описывается книга?",
    audioText: "Este libro es muy divertido y corto.",
    options: [
      "Очень увлекательная и короткая",
      "Слишком длинная и скучная",
      "Старая и трудная",
      "Новая и дорогая"
    ],
    correct: 0,
    explanation: "«Este libro es muy divertido y corto» — Эта книга очень увлекательная и короткая."
  },
  {
    id: "a0_build_48",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Вещи",
    prompt: "Собери на испанском: «Я ищу мою чёрную сумку»",
    words: ["negra", "Yo", "bolsa", "busco", "mi", "negro", "mis"],
    answer: ["Yo", "busco", "mi", "bolsa", "negra"],
    explanation: "«Yo busco mi bolsa negra» — «la bolsa» женского рода («negra»)."
  },
  {
    id: "a0_build_49",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Отдых",
    prompt: "Собери на испанском: «Моя тётя отдыхает на зелёной ферме»",
    words: ["verde", "Mi", "en", "descansa", "granja", "tía", "la", "el"],
    answer: ["Mi", "tía", "descansa", "en", "la", "granja", "verde"],
    explanation: "«Mi tía descansa en la granja verde» — «la granja» женского рода, а «verde» не меняется по родам."
  },
  {
    id: "a0_build_50",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Школа",
    prompt: "Собери на испанском: «Эти ученики очень умные»",
    words: ["inteligentes", "Estos", "muy", "son", "alumnos", "mucho", "están"],
    answer: ["Estos", "alumnos", "son", "muy", "inteligentes"],
    explanation: "«Estos alumnos son muy inteligentes» — постоянное качество передаётся через «ser» («son»)."
  },
  {
    id: "a0_build_51",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Семья",
    prompt: "Собери на испанском: «Мои родители готовят вкусный ужин»",
    words: ["rica", "Mis", "una", "preparan", "padres", "cena", "rico", "un"],
    answer: ["Mis", "padres", "preparan", "una", "cena", "rica"],
    explanation: "«Mis padres preparan una cena rica» — «la cena» женского рода («una», «rica»)."
  },
  {
    id: "read_a0_granja_44",
    tier: 0,
    type: "reading",
    typeLabel: "Чтение A0 • Ферма",
    readingTitle: "Un día en la granja",
    readingText: "El sábado visito la granja de mi tío Pedro. Por la mañana veo tres vacas blancas y negras, seis ovejas y un caballo rápido. También doy pan a los patos junto al lago. Me gusta mucho el aire fresco del campo.",
    readingTranslation: "В субботу я навещаю ферму моего дяди Педро. Утром я вижу трёх чёрно-белых коров, шесть овец и быструю лошадь. Ещё я даю хлеб уткам у озера. Мне очень нравится свежий деревенский воздух.",
    prompt: "Кого герой кормит хлебом у озера?",
    options: [
      "Трёх коров",
      "Шесть овец",
      "Уток",
      "Быструю лошадь"
    ],
    correct: 2,
    explanation: "В тексте сказано: «También doy pan a los patos junto al lago» — «Ещё я даю хлеб уткам у озера»."
  },
  {
    id: "read_vf_a0_101",
    tier: 0,
    type: "reading",
    typeLabel: "Чтение A0 • Verdadero o Falso",
    readingTitle: "La frutería del barrio",
    readingText: "La frutería de mi calle abre a las nueve de la mañana. Hoy compro dos kilos de naranjas dulces, unas fresas rojas y cuatro plátanos. No compro manzanas porque todavía tengo muchas en casa. La fruta cuesta seis euros en total.",
    readingTranslation: "Фруктовая лавка на моей улице открывается в девять утра. Сегодня я покупаю два килограмма сладких апельсинов, немного красной клубники и четыре банана. Яблоки я не покупаю, потому что дома их ещё много. Фрукты стоят всего шесть евро.",
    prompt: "Verdadero o Falso — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "Фруктовая лавка открывается в десять часов утра.", isTrue: false },
      { text: "Герой покупает апельсины, клубнику и бананы.", isTrue: true },
      { text: "Яблоки не покупаются, потому что они закончились в лавке.", isTrue: false },
      { text: "Вся покупка стоит шесть евро.", isTrue: true }
    ],
    explanation: "Лавка открывается в 9:00 («a las nueve»), герой берёт апельсины, клубнику и бананы, а яблоки не покупает, так как их много дома («tengo muchas en casa»). Итоговая сумма — 6 евро."
  },

  /* ========================================================================
     НОВЫЕ 25 ВОПРОСОВ: УРОВЕНЬ A1 (tier: 1)
     8 translate + 7 grammar + 2 visual + 5 audio + 2 builder + 1 reading
     ======================================================================== */
  {
    id: "a1_359",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Дом",
    prompt: "Что означает слово «El sótano» в доме?",
    options: ["Чердак", "Подвал", "Балкон", "Крыша"],
    correct: 1,
    explanation: "«El sótano» — подвал или цокольный этаж."
  },
  {
    id: "a1_360",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Профессии",
    prompt: "Кто такой «El cartero»?",
    options: ["Водитель", "Почтальон", "Пекарь", "Писатель"],
    correct: 1,
    explanation: "«El cartero / la cartera» — почтальон (от «la carta» — письмо)."
  },
  {
    id: "a1_361",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Отдых",
    prompt: "Что означает выражение «Tomar el sol»?",
    options: [
      "Встречать рассвет",
      "Пить горячий чай",
      "Загорать на солнце",
      "Надевать солнечные очки"
    ],
    correct: 2,
    explanation: "«Tomar el sol» — устойчивое выражение со значением «загорать»."
  },
  {
    id: "a1_362",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Бытовая техника",
    prompt: "Как по-испански называется «Стиральная машина»?",
    options: ["La nevera", "El horno", "La cocina", "La lavadora"],
    correct: 3,
    explanation: "«La lavadora» — стиральная машина (от глагола «lavar» — мыть / стирать)."
  },
  {
    id: "a1_363",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Город",
    prompt: "Что означает слово «El horario»?",
    options: ["Расписание / график", "Адрес", "Сдача", "Билет"],
    correct: 0,
    explanation: "«El horario» — расписание работы, уроков или транспорта."
  },
  {
    id: "a1_364",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Общение",
    prompt: "Как сказать «Я согласен» (разделяю мнение собеседника)?",
    options: ["Tengo prisa", "Estoy de acuerdo", "No importa", "Tengo sueño"],
    correct: 1,
    explanation: "«Estar de acuerdo» — быть согласным («Estoy de acuerdo»)."
  },
  {
    id: "a1_365",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Досуг",
    prompt: "Что означает выражение «Dar un paseo»?",
    options: [
      "Спешить на работу",
      "Купить подарок",
      "Прогуляться",
      "Позвонить другу"
    ],
    correct: 2,
    explanation: "«Dar un paseo» — пойти на прогулку, прогуляться."
  },
  {
    id: "a1_366",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Числительные",
    prompt: "Какое число означает слово «Cuatrocientos»?",
    options: ["40", "14", "140", "400"],
    correct: 3,
    explanation: "«Cuatrocientos» — четыреста (400)."
  },
  {
    id: "a1_367",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Глагол Almorzar",
    prompt: "Выбери правильную форму глагола «almorzar» (обедать, o→ue):",
    subprompt: "Yo _____ siempre a las dos.",
    options: ["almuerzo", "almorzo", "almuerzas", "almorzamos"],
    correct: 0,
    explanation: "В глаголе «almorzar» ударная «o» в корне меняется на «ue»: «yo almuerzo»."
  },
  {
    id: "a1_368",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Глагол Repetir",
    prompt: "Выбери правильную форму глагола «repetir» (повторять, e→i):",
    subprompt: "El alumno _____ la frase después del profesor.",
    options: ["repete", "repite", "repito", "repetimos"],
    correct: 1,
    explanation: "В глаголе «repetir» корневая «e» переходит в «i»: «él repite»."
  },
  {
    id: "a1_369",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Ближайшее будущее",
    prompt: "Выбери правильную форму глагола «ir» для «мы» в конструкции будущего:",
    subprompt: "Este sábado nosotros _____ a visitar un museo.",
    options: ["van", "vais", "vamos", "voy"],
    correct: 2,
    explanation: "Конструкция «ir a + инфинитив» для «nosotros»: «vamos a visitar»."
  },
  {
    id: "a1_370",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Hay vs Está",
    prompt: "Выбери правильный глагол для поиска конкретного места («Где ближайшая аптека?»):",
    subprompt: "Perdone, ¿dónde _____ la farmacia más cercana?",
    options: ["hay", "es", "tiene", "está"],
    correct: 3,
    explanation: "С определённым артиклем («la farmacia más cercana») для местоположения всегда используется «estar» («está»)."
  },
  {
    id: "a1_371",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Неправильный герундий",
    prompt: "Выбери правильную форму герундия от глагола «hacer» («Что ты сейчас делаешь?»):",
    subprompt: "¿Qué estás _____ ahora?",
    options: ["haciendo", "hacendo", "hecho", "haces"],
    correct: 0,
    explanation: "Регулярный герундий для глаголов на «-er» образуется с «-iendo»: «haciendo»."
  },
  {
    id: "a1_372",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Сравнение",
    prompt: "Вставь правильное сравнительное слово («У меня больше времени, чем вчера»):",
    subprompt: "Hoy tengo más tiempo _____ ayer.",
    options: ["como", "que", "de", "tan"],
    correct: 1,
    explanation: "В сравнении «más ... que» (больше ... чем) используется союз «que»."
  },
  {
    id: "a1_373",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Глагол Encantar",
    prompt: "Выбери правильную форму глагола «encantar» («Мне очень нравятся эти горы»):",
    subprompt: "Me _____ estas montañas.",
    options: ["encanta", "encanto", "encantan", "encantamos"],
    correct: 2,
    explanation: "Подлежащее «estas montañas» во множественном числе требует форму «encantan»."
  },
  {
    id: "a1_374",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Город",
    svg: `<svg width="220" height="92" viewBox="0 0 220 92">
            <rect x="8" y="8" width="204" height="76" rx="10" fill="#0f172a" stroke="#22c55e" stroke-width="2.5"/>
            <rect x="34" y="25" width="12" height="42" rx="2" fill="#22c55e"/>
            <rect x="19" y="40" width="42" height="12" rx="2" fill="#22c55e"/>
            <text x="132" y="42" fill="#6ee7b7" font-size="14" font-weight="bold" text-anchor="middle">FARMACIA</text>
            <text x="132" y="62" fill="#fbbf24" font-size="13" font-weight="bold" text-anchor="middle">24 HORAS</text>
          </svg>`,
    prompt: "Что сообщает надпись «24 HORAS» на вывеске аптеки?",
    options: [
      "Аптека работает круглосуточно",
      "Скидка 24% на лекарства",
      "Аптека закрыта на 24 часа",
      "Вход только по записи"
    ],
    correct: 0,
    explanation: "«24 horas» на вывеске означает круглосуточный режим работы."
  },
  {
    id: "a1_375",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Вокзал",
    svg: `<svg width="230" height="92" viewBox="0 0 230 92">
            <rect x="8" y="8" width="214" height="76" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="2.5"/>
            <text x="115" y="34" fill="#38bdf8" font-size="13" font-weight="bold" text-anchor="middle">VÍA 2 • CENTRO</text>
            <text x="115" y="60" fill="#fbbf24" font-size="13" font-weight="bold" text-anchor="middle">PRÓXIMO TREN: 5 MIN</text>
          </svg>`,
    prompt: "Что означает строка «PRÓXIMO TREN: 5 MIN» на табло станции?",
    options: [
      "Поезд опоздает на 5 часов",
      "Следующий поезд прибудет через 5 минут",
      "Поездка занимает ровно 5 минут",
      "Последний поезд ушёл 5 минут назад"
    ],
    correct: 1,
    explanation: "«Próximo tren: 5 min» — следующий поезд (прибытие/отправление) через 5 минут."
  },
  {
    id: "a1_audio_87",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Досуг",
    prompt: "Что нравится делать говорящему вечером?",
    audioText: "Por la tarde me gusta dar un paseo por el barrio.",
    options: [
      "Покупать продукты на рынке",
      "Ужинать в кафе на углу",
      "Гулять (прогуливаться) по району",
      "Читать новости в библиотеке"
    ],
    correct: 2,
    explanation: "«Dar un paseo por el barrio» — прогуляться по району."
  },
  {
    id: "a1_audio_88",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Встреча",
    prompt: "На какое время предлагают назначить встречу?",
    audioText: "¿Podemos quedar el jueves a las seis menos cuarto de la tarde?",
    options: [
      "В четверг в 17:45",
      "В четверг в 18:15",
      "Во вторник в 17:45",
      "В пятницу в 18:45"
    ],
    correct: 0,
    explanation: "«El jueves a las seis menos cuarto de la tarde» — в четверг без четверти шесть вечера (17:45)."
  },
  {
    id: "a1_audio_89",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Лето",
    prompt: "Зачем многие люди ходят на пляж летом?",
    audioText: "En verano mucha gente va a la playa a tomar el sol.",
    options: [
      "Играть в волейбол",
      "Встречать рассвет",
      "Читать книги в тени",
      "Загорать на солнце"
    ],
    correct: 3,
    explanation: "«A tomar el sol» — чтобы позагорать."
  },
  {
    id: "a1_audio_90",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Мнение",
    prompt: "Что говорит собеседник об этом ресторане?",
    audioText: "Estoy de acuerdo contigo, este restaurante es carísimo.",
    options: [
      "Он не согласен и считает цены низкими.",
      "Он согласен с тобой, что ресторан очень дорогой.",
      "Он советует заказать там обед дня.",
      "Он говорит, что ресторан закрывается через час."
    ],
    correct: 1,
    explanation: "«Estoy de acuerdo contigo, este restaurante es carísimo» — Я согласен с тобой, этот ресторан безумно дорогой."
  },
  {
    id: "a1_audio_91",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Быт",
    prompt: "Что нужно сделать человеку перед выходом?",
    audioText: "Tengo que poner la lavadora antes de salir.",
    options: [
      "Закрыть все окна на кухне",
      "Найти ключи и зонт",
      "Запустить стиральную машину",
      "Помыть посуду после завтрака"
    ],
    correct: 2,
    explanation: "«Poner la lavadora» — включить / запустить стиральную машину."
  },
  {
    id: "a1_build_55",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Планы",
    prompt: "Собери на испанском: «Сегодня мы собираемся погулять по центру»",
    words: ["centro", "Hoy", "a", "vamos", "pasear", "por", "el", "van", "de"],
    answer: ["Hoy", "vamos", "a", "pasear", "por", "el", "centro"],
    explanation: "«Hoy vamos a pasear por el centro» — прогулка по какому-либо месту вводится предлогом «por»."
  },
  {
    id: "a1_build_56",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Лето",
    prompt: "Собери на испанском: «Мне нравится загорать на пляже»",
    words: ["playa", "Me", "sol", "tomar", "gusta", "el", "en", "la", "gustan"],
    answer: ["Me", "gusta", "tomar", "el", "sol", "en", "la", "playa"],
    explanation: "«Me gusta tomar el sol en la playa» — перед инфинитивом «tomar» глагол «gustar» стоит в единственном числе («gusta»)."
  },
  {
    id: "read_vf_a1_102",
    tier: 1,
    type: "reading",
    typeLabel: "Чтение A1 • Verdadero o Falso",
    readingTitle: "Un domingo en bicicleta por Valencia",
    readingText: "El domingo pasado alquilamos dos bicicletas en Valencia para recorrer los Jardines del Turia, un parque enorme que cruza la ciudad. Como hacía buen tiempo, vimos a muchas familias paseando y haciendo deporte al aire libre. Al mediodía paramos cerca de un café y probamos horchata fría con fartons dulces. Fue un plan muy divertido y económico.",
    readingTranslation: "В прошлое воскресенье мы взяли напрокат два велосипеда в Валенсии, чтобы проехать по садам Турии — огромному парку, который пересекает город. Поскольку погода была хорошей, мы увидели много семей, гуляющих и занимающихся спортом на свежем воздухе. В полдень мы остановились возле кафе и попробовали холодную орчату со сладкими фартонс. Это был очень весёлый и недорогой план.",
    prompt: "Verdadero o Falso — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "Друзья гуляли по парку в Валенсии пешком без велосипедов.", isTrue: false },
      { text: "Сады Турии — это большой парк, проходящий через город.", isTrue: true },
      { text: "В полдень они выпили холодную орчату со сладкими фартонс.", isTrue: true },
      { text: "Этот выходной оказался очень дорогим.", isTrue: false }
    ],
    explanation: "Они арендовали велосипеды («alquilamos dos bicicletas»), Сады Турии пересекают город, в полдень пили холодную орчату с фартонс, а план был недорогим («económico»)."
  },
  /* ========================================================================
     НОВЫЕ 15 ОБЫЧНЫХ ВОПРОСОВ: ИСПАНСКИЙ A0 (tier: 0)
     ======================================================================== */
  {
    id: "a0_734",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Фрукты",
    prompt: "Как по-испански называется «Кокос»?",
    options: ["El coco", "El melón", "El plátano", "El limón"],
    correct: 0,
    explanation: "«El coco» — кокос."
  },
  {
    id: "a0_735",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Внешность",
    prompt: "Что означает слово «La barba»?",
    options: ["Усы", "Борода", "Щека", "Лоб"],
    correct: 1,
    explanation: "«La barba» — борода, «el bigote» — усы."
  },
  {
    id: "a0_736",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Как по-испански будет «Петух»?",
    options: ["El pato", "El pájaro", "El gallo", "El pollo"],
    correct: 2,
    explanation: "«El gallo» — петух, «la gallina» — курица (несушка), «el pollo» — цыплёнок/курятина."
  },
  {
    id: "a0_737",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Что означает слово «El pulpo»?",
    options: ["Краб", "Кит", "Акула", "Осьминог"],
    correct: 3,
    explanation: "«El pulpo» — осьминог (популярное блюдо в Галисии — «pulpo a la gallega»)."
  },
  {
    id: "a0_738",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Как по-испански называется «Коза»?",
    options: ["La cabra", "La vaca", "La oveja", "La rana"],
    correct: 0,
    explanation: "«La cabra» — коза (например, «queso de cabra» — козий сыр)."
  },
  {
    id: "a0_739",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Что означает слово «El maíz»?",
    options: ["Рис", "Кукуруза", "Горох", "Фасоль"],
    correct: 1,
    explanation: "«El maíz» — кукуруза."
  },
  {
    id: "a0_740",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Овощи",
    prompt: "Как по-испански называется «Тыква»?",
    options: ["La cebolla", "La zanahoria", "La calabaza", "El pepino"],
    correct: 2,
    explanation: "«La calabaza» — тыква."
  },
  {
    id: "a0_741",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Кухня",
    prompt: "Что означает слово «La olla» на кухне?",
    options: ["Сковорода", "Тарелка", "Ложка", "Кастрюля"],
    correct: 3,
    explanation: "«La olla» — кастрюля, «la sartén» — сковорода."
  },
  {
    id: "a0_742",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Дом",
    prompt: "Как по-испански будет «Гараж»?",
    options: ["El garaje", "El jardín", "El techo", "El balcón"],
    correct: 0,
    explanation: "«El garaje» — гараж."
  },
  {
    id: "a0_743",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Прилагательные",
    prompt: "Что означает прилагательное «Duro» (например, о хлебе или камне)?",
    options: ["Мягкий", "Твёрдый / жёсткий", "Тёплый", "Сладкий"],
    correct: 1,
    explanation: "«Duro» — твёрдый, жёсткий (антоним к «blando» / «suave»)."
  },
  {
    id: "a0_744",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Глаголы",
    prompt: "Как по-испански будет глагол «Ждать»?",
    options: ["Entrar", "Buscar", "Esperar", "Ayudar"],
    correct: 2,
    explanation: "«Esperar» — ждать (а также надеяться)."
  },
  {
    id: "a0_745",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Escribir",
    prompt: "Вставь правильную форму глагола «escribir» («Они пишут в тетрадях»):",
    subprompt: "Ellos _____ en sus cuadernos.",
    options: ["escribo", "escribes", "escribimos", "escriben"],
    correct: 3,
    explanation: "Для 3-го лица множественного числа («ellos / ellas») глаголы на «-ir» имеют окончание «-en»: «escriben»."
  },
  {
    id: "a0_746",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Вопросы",
    prompt: "Выбери правильное вопросительное слово («Сколько у тебя братьев?»):",
    subprompt: "¿_____ hermanos tienes?",
    options: ["Cuántos", "Cuántas", "Cuánto", "Quiénes"],
    correct: 0,
    explanation: "«Hermanos» — мужской род множественного числа, поэтому «¿Cuántos hermanos?»."
  },
  {
    id: "a0_747",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Множественное число",
    prompt: "Как будет «самолёты» во множественном числе от «el avión»?",
    subprompt: "Los _____ vuelan muy alto.",
    options: ["aviónes", "aviones", "avións", "avión"],
    correct: 1,
    explanation: "У слов на «-ión» во множественном числе добавляется «-es» и знак ударения исчезает: «avión» → «aviones»."
  },
  {
    id: "a0_748",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Ser",
    prompt: "Выбери правильную форму глагола «ser» (материал предмета: «Столы деревянные»):",
    subprompt: "Las mesas _____ de madera.",
    options: ["están", "es", "son", "somos"],
    correct: 2,
    explanation: "Материал, из которого сделан предмет, всегда описывается глаголом «ser» (для мн. ч. — «son»)."
  },
  /* ========================================================================
     НОВЫЕ 25 ВОПРОСОВ: УРОВЕНЬ A0 (tier: 0)
     10 translate + 5 grammar + 3 visual + 4 audio + 2 builder + 1 reading
     ======================================================================== */
  {
    id: "a0_749",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Как по-испански называется «Олень»?",
    options: ["El ciervo", "El lobo", "El zorro", "El conejo"],
    correct: 0,
    explanation: "«El ciervo» — олень."
  },
  {
    id: "a0_750",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Что означает слово «El cocodrilo»?",
    options: ["Черепаха", "Крокодил", "Ящерица", "Змея"],
    correct: 1,
    explanation: "«El cocodrilo» — крокодил."
  },
  {
    id: "a0_751",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Как по-испански будет «Голубь»?",
    options: ["El loro", "El pato", "La paloma", "El búho"],
    correct: 2,
    explanation: "«La paloma» — голубь (женского рода)."
  },
  {
    id: "a0_752",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Тело",
    prompt: "Что означает слово «Los labios»?",
    options: ["Зубы", "Щёки", "Глаза", "Губы"],
    correct: 3,
    explanation: "«El labio / los labios» — губа / губы."
  },
  {
    id: "a0_753",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Кухня",
    prompt: "Как по-испански называется «Сковорода»?",
    options: ["La sartén", "La olla", "El plato", "La taza"],
    correct: 0,
    explanation: "«La sartén» — сковорода (женского рода), «la olla» — кастрюля."
  },
  {
    id: "a0_754",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Одежда",
    prompt: "Что означает слово «El bolsillo»?",
    options: ["Воротник", "Карман", "Ремень", "Пуговица"],
    correct: 1,
    explanation: "«El bolsillo» — карман (на куртке или брюках)."
  },
  {
    id: "a0_755",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Напитки",
    prompt: "Как по-испански называют «Газировку / прохладительный напиток»?",
    options: ["El café", "El vino", "El refresco", "El té"],
    correct: 2,
    explanation: "«El refresco» — прохладительный безалкогольный напиток (обычно газировка)."
  },
  {
    id: "a0_756",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Овощи",
    prompt: "Что означает слово «El pimiento» (овощ)?",
    options: ["Огурец", "Лук", "Чеснок", "Сладкий / болгарский перец"],
    correct: 3,
    explanation: "«El pimiento» — овощ перец, а молотая специя перец — «la pimienta»."
  },
  {
    id: "a0_757",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Прилагательные",
    prompt: "Как по-испански сказать «Лёгкий» (по весу, антоним к «pesado»)?",
    options: ["Ligero", "Fácil", "Corto", "Suave"],
    correct: 0,
    explanation: "«Ligero» — лёгкий по весу (например, «una maleta ligera» — лёгкий чемодан)."
  },
  {
    id: "a0_758",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Места",
    prompt: "Как по-испански называется «Зоопарк»?",
    options: ["El bosque", "El zoológico", "La granja", "El jardín"],
    correct: 1,
    explanation: "«El zoológico» (разговорное «el zoo») — зоопарк."
  },
  {
    id: "a0_759",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Estar",
    prompt: "Вставь правильную форму глагола «estar» для местоположения («Я сейчас в школе»):",
    subprompt: "Yo _____ en la escuela ahora.",
    options: ["estás", "está", "estoy", "soy"],
    correct: 2,
    explanation: "Для местоимения «yo» форма глагола «estar» — «estoy»."
  },
  {
    id: "a0_760",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Comprar",
    prompt: "Вставь правильную форму глагола «comprar» («Мы покупаем фрукты на рынке»):",
    subprompt: "Los sábados nosotros _____ fruta en el mercado.",
    options: ["compro", "compras", "compran", "compramos"],
    correct: 3,
    explanation: "Для местоимения «nosotros» глаголы на «-ar» получают окончание «-amos»: «compramos»."
  },
  {
    id: "a0_761",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Correr",
    prompt: "Вставь правильную форму глагола «correr» («Собака быстро бежит по саду»):",
    subprompt: "El perro _____ rápido por el jardín.",
    options: ["corre", "corro", "corres", "corremos"],
    correct: 0,
    explanation: "Для 3-го лица единственного числа («el perro») глаголы на «-er» имеют окончание «-e»: «corre»."
  },
  {
    id: "a0_762",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Притяжательные",
    prompt: "Выбери правильное притяжательное слово («наш кот»):",
    subprompt: "_____ gato es blanco y negro.",
    options: ["Nuestra", "Nuestro", "Nuestros", "Mis"],
    correct: 1,
    explanation: "«Gato» — мужской род единственного числа, поэтому «наш» будет «Nuestro»."
  },
  {
    id: "a0_763",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Множественное число",
    prompt: "Как будет «часы» (несколько штук) во множественном числе от «el reloj»?",
    subprompt: "En la tienda hay tres _____ nuevos.",
    options: ["relojs", "reloja", "relojes", "reloj"],
    correct: 2,
    explanation: "К существительным на согласную («reloj») во множественном числе добавляется «-es»: «relojes»."
  },
  {
    id: "a0_764",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Природа",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <polygon points="22,76 50,34 80,34 108,76" fill="#57534e"/>
            <path d="M50 34 Q65 44 80 34 L73 50 L65 42 L57 52 Z" fill="#ef4444"/>
            <circle cx="65" cy="20" r="8" fill="#cbd5e1" fill-opacity="0.8"/>
            <circle cx="74" cy="14" r="6" fill="#e2e8f0" fill-opacity="0.7"/>
          </svg>`,
    prompt: "Что изображено на картинке?",
    options: ["El volcán", "El río", "La isla", "El bosque"],
    correct: 0,
    explanation: "Извергающийся вулкан по-испански — «el volcán»."
  },
  {
    id: "a0_765",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Праздник",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <rect x="38" y="34" width="54" height="42" rx="4" fill="#ef4444"/>
            <rect x="34" y="28" width="62" height="12" rx="3" fill="#dc2626"/>
            <rect x="60" y="28" width="10" height="48" fill="#fbbf24"/>
            <rect x="38" y="50" width="54" height="8" fill="#fbbf24"/>
            <ellipse cx="56" cy="22" rx="8" ry="5" fill="none" stroke="#fbbf24" stroke-width="3"/>
            <ellipse cx="74" cy="22" rx="8" ry="5" fill="none" stroke="#fbbf24" stroke-width="3"/>
          </svg>`,
    prompt: "Что изображено на картинке?",
    options: ["La carta", "El regalo", "El pastel", "La bolsa"],
    correct: 1,
    explanation: "Коробка с бантом — подарок, «el regalo»."
  },
  {
    id: "a0_766",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Здания",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <rect x="32" y="36" width="18" height="42" fill="#94a3b8"/>
            <rect x="80" y="36" width="18" height="42" fill="#94a3b8"/>
            <rect x="50" y="46" width="30" height="32" fill="#cbd5e1"/>
            <polygon points="30,36 41,18 52,36" fill="#ef4444"/>
            <polygon points="78,36 89,18 100,36" fill="#ef4444"/>
            <path d="M58 78 V62 A7 7 0 0 1 72 62 V78 Z" fill="#78350f"/>
          </svg>`,
    prompt: "Какое здание изображено на картинке?",
    options: ["La tienda", "La escuela", "El castillo", "El cine"],
    correct: 2,
    explanation: "Старинный замок с башнями — «el castillo»."
  },
  {
    id: "a0_audio_148",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Животные",
    prompt: "Послушай фразу и выбери правильный перевод:",
    audioText: "El cocodrilo verde nada en el río.",
    options: [
      "Зелёный крокодил плывёт в реке.",
      "Большая черепаха спит на камне.",
      "Маленькая лягушка прыгает у озера.",
      "Серая рыба плавает в море."
    ],
    correct: 0,
    explanation: "«El cocodrilo verde nada en el río» — Зелёный крокодил плывёт в реке."
  },
  {
    id: "a0_audio_149",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Вещи",
    prompt: "Где находится кошелёк?",
    audioText: "Mi cartera está dentro del bolsillo.",
    options: [
      "Внутри рюкзака",
      "Внутри кармана",
      "На кухонном столе",
      "Под стулом в комнате"
    ],
    correct: 1,
    explanation: "«Mi cartera está dentro del bolsillo» — Мой кошелёк находится внутри кармана."
  },
  {
    id: "a0_audio_150",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Напитки",
    prompt: "Что просит человек?",
    audioText: "Quiero un refresco frío sin hielo, por favor.",
    options: [
      "Тёплый чай с лимоном, пожалуйста.",
      "Апельсиновый сок с сахаром, пожалуйста.",
      "Холодную газировку без льда, пожалуйста.",
      "Стакан воды со льдом, пожалуйста."
    ],
    correct: 2,
    explanation: "«Quiero un refresco frío sin hielo, por favor» — Я хочу холодный прохладительный напиток без льда, пожалуйста."
  },
  {
    id: "a0_audio_151",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Выходные",
    prompt: "Куда семья ходит по воскресеньям?",
    audioText: "Los domingos visitamos el zoológico con los niños.",
    options: [
      "В кинотеатр",
      "На ферму",
      "В музей",
      "В зоопарк"
    ],
    correct: 3,
    explanation: "«Los domingos visitamos el zoológico con los niños» — По воскресеньям мы ходим в зоопарк с детьми."
  },
  {
    id: "a0_build_52",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Покупки",
    prompt: "Собери на испанском: «Мы покупаем жёлтые лимоны на рынке»",
    words: ["mercado", "Compramos", "amarillos", "en", "limones", "el", "la", "amarillas"],
    answer: ["Compramos", "limones", "amarillos", "en", "el", "mercado"],
    explanation: "«Compramos limones amarillos en el mercado» — «limones» мужского рода во мн. ч. («amarillos»)."
  },
  {
    id: "a0_build_53",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Животные",
    prompt: "Собери на испанском: «Большой слон пьёт холодную воду»",
    words: ["fría", "El", "agua", "bebe", "elefante", "grande", "frío", "come"],
    answer: ["El", "elefante", "grande", "bebe", "agua", "fría"],
    explanation: "«El elefante grande bebe agua fría» — существительное «agua» женского рода («agua fría»)."
  },
  {
    id: "read_vf_a0_103",
    tier: 0,
    type: "reading",
    typeLabel: "Чтение A0 • Verdadero o Falso",
    readingTitle: "Una visita al zoológico",
    readingText: "Hoy es sábado y voy al zoológico con mis dos amigos. El cielo está despejado y hace calor. Primero vemos un elefante gris muy grande y tres jirafas altas. Después miramos unos loros verdes y un cocodrilo tranquilo en el agua. Antes de salir compramos tres refrescos fríos.",
    readingTranslation: "Сегодня суббота, и я иду в зоопарк с двумя своими друзьями. Небо ясное, и на улице жарко. Сначала мы видим очень большого серого слона и трёх высоких жирафов. Потом мы смотрим на зелёных попугаев и спокойного крокодила в воде. Перед уходом мы покупаем три холодных газировки.",
    prompt: "Verdadero o Falso — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "Герой пошёл в зоопарк в субботу с двумя друзьями.", isTrue: true },
      { text: "На улице холодно и идёт сильный дождь.", isTrue: false },
      { text: "В зоопарке они увидели слона, жирафов, попугаев и крокодила.", isTrue: true },
      { text: "Перед выходом друзья купили горячий чай.", isTrue: false }
    ],
    explanation: "Они пошли в субботу в жаркую ясную погоду («hace calor»), увидели слона, жирафов, попугаев и крокодила, а перед уходом купили холодные прохладительные напитки («refrescos fríos»)."
  },

  /* ========================================================================
     НОВЫЕ 25 ВОПРОСОВ: УРОВЕНЬ A1 (tier: 1)
     8 translate + 7 grammar + 3 visual + 4 audio + 2 builder + 1 reading
     ======================================================================== */
  {
    id: "a1_376",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Город",
    prompt: "Где в Испании покупают свежую рыбу и морепродукты — что такое «La pescadería»?",
    options: ["Рыбный магазин", "Мясная лавка", "Булочная", "Аптека"],
    correct: 0,
    explanation: "«La pescadería» — рыбный магазин / рыбная лавка (от «el pescado» — рыба)."
  },
  {
    id: "a1_377",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Техника",
    prompt: "Что означает слово «Los auriculares»?",
    options: ["Клавиатура", "Наушники", "Зарядка", "Колонки"],
    correct: 1,
    explanation: "«Los auriculares» — наушники (обычно во множественном числе)."
  },
  {
    id: "a1_378",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Город",
    prompt: "Что означает слово «El ayuntamiento» в центре испанского города?",
    options: ["Университет", "Музей", "Мэрия / ратуша", "Супермаркет"],
    correct: 2,
    explanation: "«El ayuntamiento» — мэрия, городская ратуша."
  },
  {
    id: "a1_379",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Профессии",
    prompt: "Кто лечит домашних животных — как по-испански «Ветеринар»?",
    options: ["El médico", "El enfermero", "El bombero", "El veterinario"],
    correct: 3,
    explanation: "«El veterinario / la veterinaria» — ветеринар."
  },
  {
    id: "a1_380",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Дом и быт",
    prompt: "Что означает выражение «Poner la mesa»?",
    options: [
      "Накрывать на стол",
      "Убирать со стола",
      "Покупать новый стол",
      "Садиться за стол"
    ],
    correct: 0,
    explanation: "«Poner la mesa» — накрывать на стол (расставлять тарелки и приборы), а убирать со стола — «quitar la mesa»."
  },
  {
    id: "a1_381",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Числительные",
    prompt: "Какое число означает слово «Trescientos»?",
    options: ["30", "300", "130", "3000"],
    correct: 1,
    explanation: "«Trescientos» — триста (300)."
  },
  {
    id: "a1_382",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Наречия",
    prompt: "Что означает выражение «A menudo»?",
    options: ["Редко", "Никогда", "Часто", "Позавчера"],
    correct: 2,
    explanation: "«A menudo» переводится как «часто» (синоним «con frecuencia»)."
  },
  {
    id: "a1_383",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Техника",
    prompt: "Что такое «La pantalla» у смартфона или компьютера?",
    options: ["Батарея", "Кнопка", "Корпус", "Экран"],
    correct: 3,
    explanation: "«La pantalla» — экран или дисплей."
  },
  {
    id: "a1_384",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Сравнение с числами",
    prompt: "Выбери правильный предлог перед числом в значении «более тридцати»:",
    subprompt: "En mi estantería hay más _____ treinta libros.",
    options: ["de", "que", "como", "por"],
    correct: 0,
    explanation: "Перед числительными в конструкциях «más de ...» (более) и «menos de ...» (менее) всегда ставится «de», а не «que»."
  },
  {
    id: "a1_385",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Глагол Servir",
    prompt: "Выбери правильную форму глагола «servir» (подавать / обслуживать, e→i):",
    subprompt: "En este restaurante el camarero _____ la comida muy rápido.",
    options: ["serve", "sirve", "sirvo", "servimos"],
    correct: 1,
    explanation: "В глаголе «servir» ударная «e» в корне меняется на «i»: «él sirve»."
  },
  {
    id: "a1_386",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Глагол Probar",
    prompt: "Выбери правильную форму глагола «probar» (пробовать, o→ue):",
    subprompt: "Cuando viajo, yo siempre _____ los platos típicos.",
    options: ["probo", "pruebas", "pruebo", "probamos"],
    correct: 2,
    explanation: "В глаголе «probar» корневая «o» переходит в «ue»: «yo pruebo»."
  },
  {
    id: "a1_387",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Навык (Saber)",
    prompt: "Какой глагол нужен, чтобы спросить об умении/навыке («Ты умеешь играть на гитаре?»):",
    subprompt: "¿_____ tú tocar la guitarra?",
    options: ["Conoces", "Tienes", "Eres", "Sabes"],
    correct: 3,
    explanation: "Приобретённые умения и навыки («уметь что-то делать») в испанском выражаются глаголом «saber + инфинитив»."
  },
  {
    id: "a1_388",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Согласование Demasiado",
    prompt: "Выбери правильную форму слова «слишком много» перед «maletas» (чемоданы — ж. р., мн. ч.):",
    subprompt: "No lleves _____ maletas para un viaje de tres días.",
    options: ["demasiadas", "demasiado", "demasiados", "muy"],
    correct: 0,
    explanation: "Перед существительным «demasiado» согласуется в роде и числе: «las maletas» → «demasiadas maletas»."
  },
  {
    id: "a1_389",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Согласование Todo",
    prompt: "Выбери правильную форму («Каждое утро я бегаю в парке»):",
    subprompt: "_____ las mañanas corro media hora en el parque.",
    options: ["Todos", "Todas", "Todo", "Toda"],
    correct: 1,
    explanation: "«Las mañanas» — женский род множественного числа, поэтому «Todas las mañanas»."
  },
  {
    id: "a1_390",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Передвижение",
    prompt: "Вставь правильный предлог («Я иду на работу пешком»):",
    subprompt: "Hoy no cojo el autobús, voy al trabajo _____ pie.",
    options: ["en", "con", "a", "por"],
    correct: 2,
    explanation: "С видами транспорта используется «en» («en autobús»), но для ходьбы пешком — «a pie»."
  },
  {
    id: "a1_391",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Время",
    svg: `<svg width="110" height="100" viewBox="0 0 110 100">
            <circle cx="55" cy="50" r="40" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
            <text x="55" y="21" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">12</text>
            <text x="85" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">3</text>
            <text x="55" y="85" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">6</text>
            <text x="25" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">9</text>
            <line x1="55" y1="50" x2="36" y2="59" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/>
            <line x1="55" y1="50" x2="77" y2="63" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
            <circle cx="55" cy="50" r="3.5" fill="#38bdf8"/>
          </svg>`,
    prompt: "Который час показывают часы?",
    options: [
      "Son las ocho y veinte",
      "Son las cuatro y cuarenta",
      "Son las ocho menos veinte",
      "Son las nueve y veinte"
    ],
    correct: 0,
    explanation: "Часовая стрелка чуть за 8, минутная на 4 (20 минут) — «Son las ocho y veinte»."
  },
  {
    id: "a1_392",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Музей",
    svg: `<svg width="110" height="100" viewBox="0 0 110 100">
            <circle cx="55" cy="50" r="38" fill="#1e293b" stroke="#ef4444" stroke-width="6"/>
            <rect x="36" y="40" width="38" height="24" rx="4" fill="#cbd5e1"/>
            <rect x="46" y="34" width="18" height="7" rx="2" fill="#94a3b8"/>
            <circle cx="55" cy="52" r="7" fill="#0f172a"/>
            <line x1="30" y1="25" x2="80" y2="75" stroke="#ef4444" stroke-width="6" stroke-linecap="round"/>
          </svg>`,
    prompt: "Что запрещает этот знак в зале музея?",
    options: [
      "Prohibido hablar",
      "Prohibido hacer fotos",
      "Prohibido comer",
      "Prohibido entrar"
    ],
    correct: 1,
    explanation: "Перечёркнутый фотоаппарат означает «Prohibido hacer fotos» (Фотографировать запрещено)."
  },
  {
    id: "a1_393",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Магазин",
    svg: `<svg width="215" height="92" viewBox="0 0 215 92">
            <rect x="8" y="6" width="199" height="80" rx="10" fill="#1e293b" stroke="#22c55e" stroke-width="2.5"/>
            <text x="107" y="31" fill="#6ee7b7" font-size="13" font-weight="bold" text-anchor="middle">OFERTA ESPECIAL</text>
            <text x="107" y="54" fill="#fbbf24" font-size="18" font-weight="900" text-anchor="middle">2 x 1</text>
            <text x="107" y="74" fill="#f1f5f9" font-size="10.5" text-anchor="middle">En todos los zumos naturales</text>
          </svg>`,
    prompt: "Что означает акция «OFERTA 2 x 1» в супермаркете?",
    options: [
      "Магазин работает с двух часов до часу",
      "Скидка действует только на один товар",
      "Берёшь два товара, а платишь за один",
      "Цена выросла в два раза"
    ],
    correct: 2,
    explanation: "«Oferta 2x1» в испанских магазинах означает «два товара по цене одного»."
  },
  {
    id: "a1_audio_92",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Животные",
    prompt: "Куда и зачем человек ведёт собаку?",
    audioText: "Llevo mi perro al veterinario porque está enfermo.",
    options: [
      "К ветеринару, потому что собака больна.",
      "В парк, чтобы погулять с друзьями.",
      "В магазин за новым кормом и игрушкой.",
      "На пляж, чтобы искупаться в море."
    ],
    correct: 0,
    explanation: "«Llevo mi perro al veterinario porque está enfermo» — Я веду свою собаку к ветеринару, потому что она больна."
  },
  {
    id: "a1_audio_93",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Техника",
    prompt: "Что ищет собеседник?",
    audioText: "No encuentro mis auriculares para escuchar el pódcast.",
    options: [
      "Зарядное устройство для телефона",
      "Свои наушники, чтобы послушать подкаст",
      "Пароль от домашнего интернета",
      "Ключи от рабочего кабинета"
    ],
    correct: 1,
    explanation: "«No encuentro mis auriculares para escuchar el pódcast» — Я не нахожу свои наушники, чтобы послушать подкаст."
  },
  {
    id: "a1_audio_94",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Покупки",
    prompt: "Как часто она покупает свежую рыбу?",
    audioText: "A menudo compro pescado fresco en la pescadería del barrio.",
    options: [
      "Никогда не покупает рыбу в районе",
      "Покупает рыбу только по праздникам",
      "Часто покупает свежую рыбу в районном рыбном магазине",
      "Покупает рыбу раз в год в отпуске"
    ],
    correct: 2,
    explanation: "«A menudo compro pescado fresco en la pescadería del barrio» — Я часто покупаю свежую рыбу в рыбном магазине нашего района."
  },
  {
    id: "a1_audio_95",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Распорядок",
    prompt: "Что делает говорящий перед завтраком?",
    audioText: "Todas las mañanas pongo la mesa antes de desayunar.",
    options: [
      "Открывает все окна в спальне.",
      "Моет посуду после вчерашнего ужина.",
      "Готовит кофе и тосты на кухне.",
      "Накрывает на стол каждое утро."
    ],
    correct: 3,
    explanation: "«Todas las mañanas pongo la mesa antes de desayunar» — Каждое утро я накрываю на стол перед завтраком."
  },
  {
    id: "a1_build_57",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Числа",
    prompt: "Собери на испанском: «В моей комнате больше двадцати книг»",
    words: ["libros", "En", "hay", "mi", "de", "habitación", "veinte", "más", "que", "están"],
    answer: ["En", "mi", "habitación", "hay", "más", "de", "veinte", "libros"],
    explanation: "«En mi habitación hay más de veinte libros» — перед числом после «más» ставится предлог «de»."
  },
  {
    id: "a1_build_58",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Привычки",
    prompt: "Собери на испанском: «Каждое утро мы идём на работу пешком»",
    words: ["pie", "Todas", "vamos", "mañanas", "a", "las", "trabajo", "al", "Todos", "en"],
    answer: ["Todas", "las", "mañanas", "vamos", "al", "trabajo", "a", "pie"],
    explanation: "«Todas las mañanas vamos al trabajo a pie» — «mañanas» женского рода («Todas»), а «пешком» — «a pie»."
  },
  {
    id: "read_vf_a1_104",
    tier: 1,
    type: "reading",
    typeLabel: "Чтение A1 • Verdadero o Falso",
    readingTitle: "Sábado de compras en el barrio",
    readingText: "El sábado por la mañana salgo a comprar por mi barrio. Primero paso por la pescadería que está detrás del ayuntamiento y compro pescado fresco para la cena. Después voy a la frutería porque hoy tienen una oferta dos por uno en naranjas. Hay un poco de cola en la caja, pero pago rápido y vuelvo a casa a pie.",
    readingTranslation: "В субботу утром я выхожу за покупками по своему району. Сначала я захожу в рыбный магазин, который находится за ратушей, и покупаю свежую рыбу на ужин. Затем я иду во фруктовую лавку, потому что сегодня там акция «два по цене одного» на апельсины. На кассе есть небольшая очередь, но я быстро плачу и возвращаюсь домой пешком.",
    prompt: "Verdadero o Falso — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "Рыбный магазин находится прямо перед вокзалом.", isTrue: false },
      { text: "Герой покупает свежую рыбу на ужин.", isTrue: true },
      { text: "Во фруктовой лавке действует акция 2x1 на апельсины.", isTrue: true },
      { text: "На кассе совсем не было очереди, а домой герой поехал на автобусе.", isTrue: false }
    ],
    explanation: "Рыбный магазин за ратушей («detrás del ayuntamiento»), рыба куплена на ужин, на апельсины акция 2x1, на кассе была небольшая очередь («un poco de cola»), а домой герой пошёл пешком («a pie»)."
  },
  /* ========================================================================
     НОВЫЕ 25 ВОПРОСОВ: УРОВЕНЬ A0 (tier: 0)
     a0_767..784 + a0_audio_152..155 + a0_build_54..55 + read_vf_a0_105
     ======================================================================== */
  {
    id: "a0_767",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Животные",
    prompt: "Как по-испански будет «Осёл»?",
    options: ["El caballo", "El burro", "El ciervo", "El lobo"],
    correct: 1,
    explanation: "«El burro» — осёл."
  },
  {
    id: "a0_768",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Еда",
    prompt: "Что означает слово «La lechuga»?",
    options: ["Капуста", "Морковь", "Салат-латук", "Шпинат"],
    correct: 2,
    explanation: "«La lechuga» — листовой салат-латук."
  },
  {
    id: "a0_769",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Овощи",
    prompt: "Как по-испански называется «Баклажан»?",
    options: ["La calabaza", "El pepino", "El pimiento", "La berenjena"],
    correct: 3,
    explanation: "«La berenjena» — баклажан."
  },
  {
    id: "a0_770",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Внешность",
    prompt: "Что означает слово «El bigote»?",
    options: ["Усы", "Борода", "Щека", "Бровь"],
    correct: 0,
    explanation: "«El bigote» — усы, «la barba» — борода."
  },
  {
    id: "a0_771",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Одежда",
    prompt: "Как по-испански называются «Кроссовки / тапочки»?",
    options: ["Las botas", "Las zapatillas", "Los zapatos", "Las sandalias"],
    correct: 1,
    explanation: "«Las zapatillas» — кроссовки (или домашние тапочки)."
  },
  {
    id: "a0_772",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Дом",
    prompt: "Что означает слово «El sillón»?",
    options: ["Диван", "Стул", "Кресло", "Шкаф"],
    correct: 2,
    explanation: "«El sillón» — мягкое кресло."
  },
  {
    id: "a0_773",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Предметы",
    prompt: "Как по-испански называется «Будильник»?",
    options: ["El reloj", "El espejo", "El teléfono", "El despertador"],
    correct: 3,
    explanation: "«El despertador» — будильник (от глагола «despertar» — будить)."
  },
  {
    id: "a0_774",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Предметы",
    prompt: "Что означает слово «La bandera»?",
    options: ["Флаг", "Карта", "Монета", "Письмо"],
    correct: 0,
    explanation: "«La bandera» — флаг."
  },
  {
    id: "a0_775",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Прилагательные",
    prompt: "Как по-испански сказать «Спокойный / тихий»?",
    options: ["Rápido", "Tranquilo", "Pesado", "Fuerte"],
    correct: 1,
    explanation: "«Tranquilo / tranquila» — спокойный, тихий."
  },
  {
    id: "a0_776",
    tier: 0,
    type: "translate",
    typeLabel: "База A0 • Глаголы",
    prompt: "Что означает глагол «Pagar»?",
    options: ["Покупать", "Искать", "Платить", "Продавать"],
    correct: 2,
    explanation: "«Pagar» — платить (например, в магазине или кафе)."
  },
  {
    id: "a0_777",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Ir",
    prompt: "Вставь правильную форму глагола «ir» («Мой брат идёт в парк»):",
    subprompt: "Mi hermano _____ al parque.",
    options: ["voy", "vas", "va", "vamos"],
    correct: 2,
    explanation: "Для 3-го лица единственного числа («él / ella / mi hermano») форма глагола «ir» — «va»."
  },
  {
    id: "a0_778",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Aprender",
    prompt: "Вставь правильную форму глагола «aprender» («Мы учим новые слова»):",
    subprompt: "Nosotros _____ palabras nuevas.",
    options: ["aprendo", "aprendes", "aprende", "aprendemos"],
    correct: 3,
    explanation: "Для местоимения «nosotros» глаголы на «-er» имеют окончание «-emos»: «aprendemos»."
  },
  {
    id: "a0_779",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Притяжательные",
    prompt: "Выбери правильное притяжательное слово для «их» во множественном числе («их рюкзаки»):",
    subprompt: "Ellos buscan _____ mochilas.",
    options: ["su", "sus", "mis", "tu"],
    correct: 1,
    explanation: "«Mochilas» — множественное число, поэтому притяжательное слово «их» принимает «-s»: «sus mochilas»."
  },
  {
    id: "a0_780",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Множественное число",
    prompt: "Как будет «страны» во множественном числе от «el país»?",
    subprompt: "En el mundo hay muchos _____.",
    options: ["país", "países", "paísos", "paízes"],
    correct: 1,
    explanation: "К существительным на согласную («país») добавляется «-es»: «países» (ударение на «í» сохраняется)."
  },
  {
    id: "a0_781",
    tier: 0,
    type: "grammar",
    typeLabel: "Грамматика A0 • Глагол Estar",
    prompt: "Вставь правильную форму глагола «estar» во множественном числе («Где находятся книги?»):",
    subprompt: "¿Dónde _____ los libros?",
    options: ["son", "es", "están", "está"],
    correct: 2,
    explanation: "Для местоположения нескольких предметов («los libros») используется форма «están»."
  },
  {
    id: "a0_782",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Предметы",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <line x1="34" y1="14" x2="34" y2="78" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round"/>
            <rect x="36" y="18" width="66" height="14" fill="#ef4444"/>
            <rect x="36" y="32" width="66" height="16" fill="#fbbf24"/>
            <rect x="36" y="48" width="66" height="14" fill="#ef4444"/>
          </svg>`,
    prompt: "Что изображено на картинке?",
    options: ["La carta", "La bandera", "El mapa", "La puerta"],
    correct: 1,
    explanation: "На рисунке флаг — «la bandera»."
  },
  {
    id: "a0_783",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Дом",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <rect x="34" y="20" width="62" height="36" rx="8" fill="#0284c7"/>
            <rect x="24" y="40" width="16" height="30" rx="5" fill="#38bdf8"/>
            <rect x="90" y="40" width="16" height="30" rx="5" fill="#38bdf8"/>
            <rect x="40" y="52" width="50" height="18" rx="4" fill="#0ea5e9"/>
            <rect x="32" y="70" width="8" height="8" fill="#94a3b8"/>
            <rect x="90" y="70" width="8" height="8" fill="#94a3b8"/>
          </svg>`,
    prompt: "Какой предмет мебели изображён на картинке?",
    options: ["La cama", "La mesa", "El sillón", "El armario"],
    correct: 2,
    explanation: "Мягкое кресло по-испански — «el sillón»."
  },
  {
    id: "a0_784",
    tier: 0,
    type: "visual",
    typeLabel: "Картинка A0 • Праздник",
    svg: `<svg width="130" height="90" viewBox="0 0 130 90">
            <ellipse cx="65" cy="36" rx="22" ry="26" fill="#ec4899"/>
            <polygon points="62,62 68,62 65,67" fill="#ec4899"/>
            <path d="M65 67 Q59 75 67 84" fill="none" stroke="#e2e8f0" stroke-width="2" stroke-linecap="round"/>
            <ellipse cx="56" cy="26" rx="4" ry="7" fill="#f9a8d4" transform="rotate(-20 56 26)"/>
          </svg>`,
    prompt: "Что изображено на картинке?",
    options: ["La pelota", "La nube", "La flor", "El globo"],
    correct: 3,
    explanation: "Воздушный шарик — «el globo»."
  },
  {
    id: "a0_audio_152",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Животные",
    prompt: "Послушай фразу и выбери правильный перевод:",
    audioText: "El burro gris camina por el campo.",
    options: [
      "Серый осёл идёт по полю.",
      "Белая корова стоит у реки.",
      "Коричневая лошадь бежит по лесу.",
      "Чёрная овца спит на траве."
    ],
    correct: 0,
    explanation: "«El burro gris camina por el campo» — Серый осёл идёт по полю."
  },
  {
    id: "a0_audio_153",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Внешность",
    prompt: "Что говорит диктор о своём дедушке?",
    audioText: "Mi abuelo tiene bigote blanco.",
    options: [
      "У его дедушки чёрная шляпа.",
      "У его дедушки белые усы.",
      "У его дедушки голубые глаза.",
      "У его дедушки длинная борода."
    ],
    correct: 1,
    explanation: "«Mi abuelo tiene bigote blanco» — У моего дедушки белые усы."
  },
  {
    id: "a0_audio_154",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Утро",
    prompt: "Что происходит в семь утра?",
    audioText: "El despertador suena a las siete de la mañana.",
    options: [
      "Приезжает школьный автобус.",
      "Открывается магазин на углу.",
      "Будильник звонит в семь часов утра.",
      "Семья завтракает на кухне."
    ],
    correct: 2,
    explanation: "«El despertador suena a las siete de la mañana» — Будильник звонит в семь часов утра."
  },
  {
    id: "a0_audio_155",
    tier: 0,
    type: "audio",
    typeLabel: "Аудирование A0 • Одежда",
    prompt: "Зачем человек надевает синие кроссовки?",
    audioText: "Llevo mis zapatillas azules para correr.",
    options: [
      "Чтобы пойти на работу в офис",
      "Чтобы поехать на велосипеде в школу",
      "Чтобы погулять по пляжу у моря",
      "Чтобы бегать"
    ],
    correct: 3,
    explanation: "«Llevo mis zapatillas azules para correr» — Я надеваю синие кроссовки, чтобы бегать."
  },
  {
    id: "a0_build_54",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Покупки",
    prompt: "Собери на испанском: «Мы платим за свежий хлеб»",
    words: ["fresco", "Pagamos", "pan", "el", "la", "fresca"],
    answer: ["Pagamos", "el", "pan", "fresco"],
    explanation: "«Pagamos el pan fresco» — «el pan» мужского рода («fresco»)."
  },
  {
    id: "a0_build_55",
    tier: 0,
    type: "builder",
    typeLabel: "Конструктор A0 • Еда",
    prompt: "Собери на испанском: «Эта жёлтая дыня очень сладкая»",
    words: ["dulce", "Este", "muy", "amarillo", "es", "melón", "Esta", "mucho"],
    answer: ["Este", "melón", "amarillo", "es", "muy", "dulce"],
    explanation: "«Este melón amarillo es muy dulce» — слово «el melón» мужского рода («Este», «amarillo»)."
  },
  {
    id: "read_vf_a0_105",
    tier: 0,
    type: "reading",
    typeLabel: "Чтение A0 • Verdadero o Falso",
    readingTitle: "Un domingo tranquilo en el pueblo",
    readingText: "Los domingos paso el día en el pueblo con mi familia. El despertador no suena y duermo hasta las nueve. Desayuno tostadas con miel y una ensalada de lechuga fresca del jardín. Por la tarde leo un libro divertido en el sillón del balcón y luego pago un helado para mi hermana pequeña.",
    readingTranslation: "По воскресеньям я провожу день в деревне со своей семьёй. Будильник не звонит, и я сплю до девяти. Я завтракаю тостами с мёдом и салатом из свежего латука из сада. Днём я читаю увлекательную книгу в кресле на балконе, а потом покупаю (оплачиваю) мороженое для моей младшей сестры.",
    prompt: "Verdadero o Falso — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "По воскресеньям герой рано просыпается от звука будильника.", isTrue: false },
      { text: "На завтрак он ест тосты с мёдом и свежий салат-латук.", isTrue: true },
      { text: "Днём герой читает увлекательную книгу в кресле на балконе.", isTrue: true },
      { text: "После чтения он покупает горячий суп для своего брата.", isTrue: false }
    ],
    explanation: "Будильник не звонит («no suena»), он спит до девяти, завтракает тостами с мёдом и латуком, читает книгу в кресле на балконе и покупает мороженое младшей сестре."
  },

  /* ========================================================================
     НОВЫЕ 25 ВОПРОСОВ: УРОВЕНЬ A1 (tier: 1)
     a1_394..411 + a1_audio_96..99 + a1_build_59..60 + read_vf_a1_106
     ======================================================================== */
  {
    id: "a1_394",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Город",
    prompt: "Что продают в магазине под названием «La zapatería»?",
    options: ["Обувь", "Цветы", "Свежее мясо", "Лекарства"],
    correct: 0,
    explanation: "«La zapatería» — обувной магазин (от слова «el zapato» — туфля/ботинок)."
  },
  {
    id: "a1_395",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Город",
    prompt: "Как по-испански называется «Цветочный магазин»?",
    options: ["La frutería", "La floristería", "La librería", "La panadería"],
    correct: 1,
    explanation: "«La floristería» — цветочный магазин (от «la flor» — цветок)."
  },
  {
    id: "a1_396",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Профессии",
    prompt: "Кто такой «El escritor»?",
    options: ["Художник", "Фотограф", "Писатель", "Журналист"],
    correct: 2,
    explanation: "«El escritor / la escritora» — писатель / писательница (от глагола «escribir»)."
  },
  {
    id: "a1_397",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Техника и быт",
    prompt: "Что такое «El enchufe» в комнате или отеле?",
    options: ["Лампа", "Экран", "Зарядное устройство", "Электрическая розетка"],
    correct: 3,
    explanation: "«El enchufe» — розетка (а также штепсель / вилка)."
  },
  {
    id: "a1_398",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Быт",
    prompt: "Что означает слово «La basura»?",
    options: ["Мусор", "Отопление", "Уборка", "Пыль"],
    correct: 0,
    explanation: "«La basura» — мусор («sacar la basura» — выносить мусор)."
  },
  {
    id: "a1_399",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Почта",
    prompt: "Как по-испански называется «Почтовая марка»?",
    options: ["El sobre", "El sello", "La postal", "El paquete"],
    correct: 1,
    explanation: "«El sello» — почтовая марка (а «el sobre» — конверт)."
  },
  {
    id: "a1_400",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Здоровье",
    prompt: "Что означает слово «La tirita» в домашней аптечке?",
    options: ["Таблетка", "Сироп", "Лейкопластырь", "Рецепт"],
    correct: 2,
    explanation: "«La tirita» (в Испании) — бактерицидный пластырь."
  },
  {
    id: "a1_401",
    tier: 1,
    type: "translate",
    typeLabel: "Перевод A1 • Дом",
    prompt: "Что означает слово «La calefacción» в описании квартиры?",
    options: ["Кондиционер", "Лифт", "Освещение", "Отопление"],
    correct: 3,
    explanation: "«La calefacción» — отопление."
  },
  {
    id: "a1_402",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Глагол Perder",
    prompt: "Выбери правильную форму глагола «perder» (терять / опаздывать, e→ie):",
    subprompt: "Si salgo tarde, siempre _____ el autobús.",
    options: ["pierdo", "perdo", "pierde", "perdemos"],
    correct: 0,
    explanation: "В глаголе «perder» ударная «e» в корне меняется на «ie»: «yo pierdo»."
  },
  {
    id: "a1_403",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Глагол Recordar",
    prompt: "Выбери правильную форму глагола «recordar» (помнить, o→ue):",
    subprompt: "¿_____ tú el nombre de aquel restaurante?",
    options: ["Recordas", "Recuerdas", "Recuerdo", "Recordamos"],
    correct: 1,
    explanation: "В глаголе «recordar» корневая «o» переходит в «ue»: «¿Recuerdas tú?»."
  },
  {
    id: "a1_404",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Глагол Conducir",
    prompt: "Выбери правильную форму глагола «conducir» (водить машину) для «yo»:",
    subprompt: "Yo nunca _____ por la noche cuando llueve.",
    options: ["conduco", "conduces", "conduzco", "conducimos"],
    correct: 2,
    explanation: "Глаголы на «-ducir» в 1-м лице ед. числа получают «-zc-»: «yo conduzco»."
  },
  {
    id: "a1_405",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Указательные",
    prompt: "Выбери указательное местоимение («та юбка» на некотором расстоянии):",
    subprompt: "¿Cuánto cuesta _____ falda azul?",
    options: ["ese", "este", "aquel", "esa"],
    correct: 3,
    explanation: "«Falda» — женский род единственного числа, поэтому используется «esa falda»."
  },
  {
    id: "a1_406",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Сравнение возраста",
    prompt: "Как сказать «младше» при сравнении возраста («Мой брат младше меня»)?",
    subprompt: "Mi hermano tiene diez años y yo quince; él es _____ que yo.",
    options: ["menor", "mayor", "mejor", "peor"],
    correct: 0,
    explanation: "Для возраста вместо «más pequeño / más joven» обычно используется особая форма «menor» (младше)."
  },
  {
    id: "a1_407",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Сравнение",
    prompt: "Вставь правильное слово в сравнении («Зима здесь менее холодная, чем на севере»):",
    subprompt: "Aquí el invierno es _____ frío que en el norte.",
    options: ["más", "menos", "tan", "muy"],
    correct: 1,
    explanation: "Для снижения степени признака используется «menos ... que» («менее ... чем»)."
  },
  {
    id: "a1_408",
    tier: 1,
    type: "grammar",
    typeLabel: "Грамматика A1 • Притяжательные",
    prompt: "Вставь притяжательное слово для «ваш» (при обращении к группе друзей «vosotros»):",
    subprompt: "Chicos, ¿dónde está _____ profesor hoy?",
    options: ["nuestro", "tu", "vuestro", "su"],
    correct: 2,
    explanation: "При обращении к нескольким людям на «vosotros» используется «vuestro / vuestra» («ваш / ваша»)."
  },
  {
    id: "a1_409",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Время",
    svg: `<svg width="110" height="100" viewBox="0 0 110 100">
            <circle cx="55" cy="50" r="40" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
            <text x="55" y="21" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">12</text>
            <text x="85" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">3</text>
            <text x="55" y="85" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">6</text>
            <text x="25" y="54" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">9</text>
            <line x1="55" y1="50" x2="45" y2="71" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/>
            <line x1="55" y1="50" x2="29" y2="50" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
            <circle cx="55" cy="50" r="3.5" fill="#38bdf8"/>
          </svg>`,
    prompt: "Который час показывают часы?",
    options: [
      "Son las siete menos cuarto",
      "Son las seis y cuarto",
      "Son las nueve menos cuarto",
      "Son las siete y cuarto"
    ],
    correct: 0,
    explanation: "Часовая стрелка почти на 7, минутная на 9 (без пятнадцати семь) — «Son las siete menos cuarto»."
  },
  {
    id: "a1_410",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Магазин",
    svg: `<svg width="230" height="92" viewBox="0 0 230 92">
            <rect x="8" y="6" width="214" height="80" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
            <text x="115" y="27" fill="#38bdf8" font-size="11" font-weight="bold" text-anchor="middle">TIENDA DE ROPA</text>
            <text x="115" y="48" fill="#6ee7b7" font-size="11.5" font-weight="bold" text-anchor="middle">HORARIO CONTINUO</text>
            <text x="115" y="68" fill="#f1f5f9" font-size="11" text-anchor="middle">10:00 - 21:00</text>
          </svg>`,
    prompt: "Что означает надпись «HORARIO CONTINUO» на графике работы магазина?",
    options: [
      "Закрывается на обед с 14:00 до 17:00",
      "Работает весь день без перерыва на обед",
      "Открыт только по выходным",
      "Вход по предварительной записи"
    ],
    correct: 1,
    explanation: "«Horario continuo» — непрерывный график работы без дневного перерыва (сиесты)."
  },
  {
    id: "a1_411",
    tier: 1,
    type: "visual",
    typeLabel: "Картинка A1 • Отель",
    svg: `<svg width="225" height="92" viewBox="0 0 225 92">
            <rect x="8" y="6" width="209" height="80" rx="10" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
            <text x="112" y="34" fill="#38bdf8" font-size="12" font-weight="bold" text-anchor="middle">AIRE ACONDICIONADO</text>
            <text x="112" y="56" fill="#f1f5f9" font-size="14" font-weight="bold" text-anchor="middle">22 °C</text>
            <text x="112" y="74" fill="#94a3b8" font-size="10" text-anchor="middle">Incluido en la habitación</text>
          </svg>`,
    prompt: "Какое удобство обозначено на этой табличке в отеле?",
    options: [
      "Бесплатный завтрак",
      "Круглосуточный лифт",
      "Кондиционер",
      "Камера хранения"
    ],
    correct: 2,
    explanation: "«El aire acondicionado» — кондиционер."
  },
  {
    id: "a1_audio_96",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Город",
    prompt: "Куда и зачем идёт человек?",
    audioText: "Voy a la floristería para comprar rosas rojas.",
    options: [
      "В цветочный магазин, чтобы купить красные розы.",
      "На рынок, чтобы купить свежую клубнику.",
      "В книжный магазин, чтобы выбрать подарок.",
      "В обувной магазин за новой парой туфель."
    ],
    correct: 0,
    explanation: "«Voy a la floristería para comprar rosas rojas» — Я иду в цветочный магазин, чтобы купить красные розы."
  },
  {
    id: "a1_audio_97",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Техника",
    prompt: "Что ищет собеседник?",
    audioText: "¿Sabes dónde hay un enchufe libre para mi ordenador?",
    options: [
      "Пароль от беспроводного интернета",
      "Свободную розетку для своего компьютера",
      "Зарядное устройство для телефона",
      "Тихий стол в читальном зале"
    ],
    correct: 1,
    explanation: "«¿Sabes dónde hay un enchufe libre para mi ordenador?» — Знаешь, где здесь свободная розетка для моего компьютера?"
  },
  {
    id: "a1_audio_98",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Почта",
    prompt: "Что нужно купить на почте?",
    audioText: "Necesito comprar un sobre y un sello en correos.",
    options: [
      "Ручку и тетрадь",
      "Открытку и коробку",
      "Конверт и почтовую марку",
      "Билет и карту города"
    ],
    correct: 2,
    explanation: "«Un sobre y un sello» — конверт и марка."
  },
  {
    id: "a1_audio_99",
    tier: 1,
    type: "audio",
    typeLabel: "Аудирование A1 • Дом",
    prompt: "Что делают жильцы зимой?",
    audioText: "En invierno encendemos la calefacción porque hace frío.",
    options: [
      "Открывают окна утром для свежего воздуха.",
      "Покупают тёплые одеяла на рынке.",
      "Спят дольше в выходные дни.",
      "Включают отопление, потому что холодно."
    ],
    correct: 3,
    explanation: "«Encendemos la calefacción porque hace frío» — мы включаем отопление, потому что холодно."
  },
  {
    id: "a1_build_59",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Привычки",
    prompt: "Собери на испанском: «Если я не спешу, я никогда не теряю ключи»",
    words: ["llaves", "Si", "prisa", "no", "pierdo", "tengo", "las", "nunca", "perdo", "los"],
    answer: ["Si", "no", "tengo", "prisa", "nunca", "pierdo", "las", "llaves"],
    explanation: "«Si no tengo prisa nunca pierdo las llaves» — у «perder» для «yo» корневая «e» меняется на «ie» («pierdo»)."
  },
  {
    id: "a1_build_60",
    tier: 1,
    type: "builder",
    typeLabel: "Конструктор A1 • Сравнение",
    prompt: "Собери на испанском: «Эта книга менее длинная, чем та»",
    words: ["aquel", "Este", "largo", "es", "menos", "libro", "que", "Esta", "de"],
    answer: ["Este", "libro", "es", "menos", "largo", "que", "aquel"],
    explanation: "«Este libro es menos largo que aquel» — конструкция сравнения «menos ... que»."
  },
  {
    id: "read_vf_a1_106",
    tier: 1,
    type: "reading",
    typeLabel: "Чтение A1 • Verdadero o Falso",
    readingTitle: "Un paquete para mi hermana",
    readingText: "El martes por la tarde fui a la oficina de correos para enviar un libro de cocina a mi hermana, que vive en Granada. En la taquilla compré un sobre grande y varios sellos. Tuve que hacer un poco de cola porque había cinco personas delante de mí. Al salir pasé por una zapatería y me compré unas zapatillas muy cómodas para caminar por la ciudad.",
    readingTranslation: "Во вторник днём я пошла на почту, чтобы отправить кулинарную книгу своей сестре, которая живёт в Гранаде. В окошке я купила большой конверт и несколько марок. Мне пришлось немного постоять в очереди, потому что передо мной было пять человек. На выходе я зашла в обувной магазин и купила себе очень удобные кроссовки для прогулок по городу.",
    prompt: "Verdadero o Falso — оцени все 4 утверждения по тексту:",
    statements: [
      { text: "Героиня ходила на почту во вторник днём, чтобы отправить книгу сестре.", isTrue: true },
      { text: "На почте совсем не было очереди.", isTrue: false },
      { text: "Её сестра живёт в Гранаде.", isTrue: true },
      { text: "По пути домой героиня купила зимнее пальто в магазине одежды.", isTrue: false }
    ],
    explanation: "Поход на почту был во вторник днём, книга отправлена сестре в Гранаду; в очереди было 5 человек («hacer un poco de cola»), а после почты она зашла в обувной («zapatería») и купила кроссовки."
  }
];

/* ==========================================================================
   100 САМЫХ ЧАСТЫХ ИСПАНСКИХ СЛОВ (TOP_100_SPANISH_WORDS)
   Вставь этот блок в самый конец файла questions.js (после "];" у QUESTIONS_DB)
   ========================================================================== */
var TOP_100_SPANISH_WORDS = [
  { word: "ser", pos: "глагол", tier: "A0", ru: "быть, являться", ex: "Yo soy de aquí." },
  { word: "estar", pos: "глагол", tier: "A0", ru: "находиться, быть (состояние)", ex: "Estoy muy bien." },
  { word: "tener", pos: "глагол", tier: "A0", ru: "иметь", ex: "Tengo dos hermanos." },
  { word: "hacer", pos: "глагол", tier: "A0", ru: "делать", ex: "¿Qué haces hoy?" },
  { word: "poder", pos: "глагол", tier: "A0", ru: "мочь", ex: "¿Puedes ayudarme?" },
  { word: "decir", pos: "глагол", tier: "A1", ru: "говорить, сказать", ex: "Dime la verdad." },
  { word: "ir", pos: "глагол", tier: "A0", ru: "идти, ехать", ex: "Vamos al parque." },
  { word: "ver", pos: "глагол", tier: "A0", ru: "видеть, смотреть", ex: "Veo una casa." },
  { word: "dar", pos: "глагол", tier: "A1", ru: "давать", ex: "¿Me das el libro?" },
  { word: "saber", pos: "глагол", tier: "A1", ru: "знать (факт/уметь)", ex: "No sé la respuesta." },
  { word: "querer", pos: "глагол", tier: "A0", ru: "хотеть, любить", ex: "Quiero un café." },
  { word: "llegar", pos: "глагол", tier: "A1", ru: "прибывать, приходить", ex: "Llego a las ocho." },
  { word: "pasar", pos: "глагол", tier: "A1", ru: "проходить, случаться", ex: "¿Qué pasa?" },
  { word: "deber", pos: "глагол", tier: "A1", ru: "долженствовать", ex: "Debo estudiar hoy." },
  { word: "poner", pos: "глагол", tier: "A1", ru: "класть, ставить", ex: "Pon la mesa aquí." },
  { word: "parecer", pos: "глагол", tier: "A1", ru: "казаться", ex: "Me parece bien." },
  { word: "creer", pos: "глагол", tier: "A1", ru: "верить, думать", ex: "Creo que sí." },
  { word: "hablar", pos: "глагол", tier: "A0", ru: "говорить, разговаривать", ex: "Hablo un poco de español." },
  { word: "llevar", pos: "глагол", tier: "A1", ru: "носить, вести", ex: "Llevo una mochila." },
  { word: "dejar", pos: "глагол", tier: "A1", ru: "оставлять, позволять", ex: "Déjame en paz." },

  { word: "el / la", pos: "артикль", tier: "A0", ru: "определённый артикль", ex: "El sol y la luna." },
  { word: "un / una", pos: "артикль", tier: "A0", ru: "неопределённый артикль", ex: "Tengo una pregunta." },
  { word: "de", pos: "предлог", tier: "A0", ru: "из, от, принадлежность", ex: "Un vaso de agua." },
  { word: "en", pos: "предлог", tier: "A0", ru: "в, на", ex: "Vivo en la ciudad." },
  { word: "a", pos: "предлог", tier: "A0", ru: "к, в, на (направление)", ex: "Voy a casa." },
  { word: "por", pos: "предлог", tier: "A1", ru: "по, через, из-за, ради", ex: "Gracias por todo." },
  { word: "para", pos: "предлог", tier: "A1", ru: "для, чтобы, к (сроку)", ex: "Esto es para ti." },
  { word: "con", pos: "предлог", tier: "A0", ru: "с", ex: "Café con leche." },
  { word: "sin", pos: "предлог", tier: "A1", ru: "без", ex: "Té sin azúcar." },
  { word: "sobre", pos: "предлог", tier: "A1", ru: "о, над, на поверхности", ex: "Hablamos sobre el viaje." },
  { word: "entre", pos: "предлог", tier: "A1", ru: "между, среди", ex: "Entre amigos." },
  { word: "hasta", pos: "предлог", tier: "A0", ru: "до", ex: "Hasta mañana." },
  { word: "desde", pos: "предлог", tier: "A1", ru: "с, от (времени/места)", ex: "Desde las nueve." },
  { word: "hacia", pos: "предлог", tier: "A2–B1", ru: "к, по направлению к", ex: "Caminamos hacia el norte." },
  { word: "y", pos: "союз", tier: "A0", ru: "и", ex: "Tú y yo." },
  { word: "o", pos: "союз", tier: "A0", ru: "или", ex: "¿Hoy o mañana?" },
  { word: "pero", pos: "союз", tier: "A0", ru: "но", ex: "Es pequeño, pero rápido." },
  { word: "porque", pos: "союз", tier: "A1", ru: "потому что", ex: "Porque tengo prisa." },
  { word: "si", pos: "союз", tier: "A1", ru: "если", ex: "Si llueve, nos quedamos." },
  { word: "que", pos: "союз/мест.", tier: "A0", ru: "что, который", ex: "El libro que leo." },

  { word: "yo", pos: "местоимение", tier: "A0", ru: "я", ex: "Yo soy estudiante." },
  { word: "tú", pos: "местоимение", tier: "A0", ru: "ты", ex: "¿Tú hablas español?" },
  { word: "él / ella", pos: "местоимение", tier: "A0", ru: "он / она", ex: "Ella es mi amiga." },
  { word: "nosotros", pos: "местоимение", tier: "A0", ru: "мы", ex: "Nosotros estamos listos." },
  { word: "ellos / ellas", pos: "местоимение", tier: "A0", ru: "они", ex: "Ellos vienen hoy." },
  { word: "usted", pos: "местоимение", tier: "A1", ru: "Вы (вежливое)", ex: "¿Cómo está usted?" },
  { word: "me", pos: "местоимение", tier: "A0", ru: "мне, меня", ex: "Me gusta mucho." },
  { word: "te", pos: "местоимение", tier: "A0", ru: "тебе, тебя", ex: "¿Te ayudo?" },
  { word: "le", pos: "местоимение", tier: "A1", ru: "ему, ей, Вам", ex: "Le digo la hora." },
  { word: "nos", pos: "местоимение", tier: "A1", ru: "нам, нас", ex: "Nos vemos pronto." },
  { word: "este / esta", pos: "местоимение", tier: "A0", ru: "этот / эта", ex: "Este café está bueno." },
  { word: "ese / esa", pos: "местоимение", tier: "A1", ru: "тот / та", ex: "¿Qué es eso?" },
  { word: "mi / mis", pos: "местоимение", tier: "A0", ru: "мой / мои", ex: "Mi casa es pequeña." },
  { word: "tu / tus", pos: "местоимение", tier: "A0", ru: "твой / твои", ex: "Tu nombre es bonito." },
  { word: "su / sus", pos: "местоимение", tier: "A1", ru: "его, её, их, Ваш", ex: "Su perro es grande." },
  { word: "todo", pos: "местоимение", tier: "A0", ru: "весь, всё, каждый", ex: "Todo está listo." },
  { word: "algo", pos: "местоимение", tier: "A1", ru: "что-то, немного", ex: "¿Quieres algo de beber?" },
  { word: "nada", pos: "местоимение", tier: "A0", ru: "ничего", ex: "No pasa nada." },
  { word: "alguien", pos: "местоимение", tier: "A1", ru: "кто-то", ex: "¿Hay alguien aquí?" },
  { word: "nadie", pos: "местоимение", tier: "A1", ru: "никто", ex: "Nadie lo sabe." },

  { word: "no", pos: "наречие", tier: "A0", ru: "не, нет", ex: "No entiendo." },
  { word: "sí", pos: "наречие", tier: "A0", ru: "да", ex: "Sí, claro." },
  { word: "muy", pos: "наречие", tier: "A0", ru: "очень", ex: "Hace muy buen tiempo." },
  { word: "mucho", pos: "наречие/прил.", tier: "A0", ru: "много, сильно", ex: "Muchas gracias." },
  { word: "poco", pos: "наречие/прил.", tier: "A0", ru: "мало, немного", ex: "Un poco de agua." },
  { word: "más", pos: "наречие", tier: "A0", ru: "больше, ещё", ex: "Un poco más, por favor." },
  { word: "menos", pos: "наречие", tier: "A1", ru: "меньше, без", ex: "Cinco menos dos son tres." },
  { word: "ya", pos: "наречие", tier: "A1", ru: "уже, сейчас", ex: "Ya voy." },
  { word: "todavía", pos: "наречие", tier: "A1", ru: "ещё, до сих пор", ex: "Todavía no ha llegado." },
  { word: "siempre", pos: "наречие", tier: "A0", ru: "всегда", ex: "Siempre llego a tiempo." },
  { word: "nunca", pos: "наречие", tier: "A1", ru: "никогда", ex: "Nunca digo mentiras." },
  { word: "hoy", pos: "наречие", tier: "A0", ru: "сегодня", ex: "Hoy es lunes." },
  { word: "ayer", pos: "наречие", tier: "A1", ru: "вчера", ex: "Ayer estuve en casa." },
  { word: "mañana", pos: "наречие/сущ.", tier: "A0", ru: "завтра / утро", ex: "Nos vemos mañana." },
  { word: "ahora", pos: "наречие", tier: "A0", ru: "сейчас", ex: "Trabajo ahora." },
  { word: "aquí", pos: "наречие", tier: "A0", ru: "здесь, тут", ex: "Ven aquí." },
  { word: "allí", pos: "наречие", tier: "A1", ru: "там", ex: "La estación está allí." },
  { word: "bien", pos: "наречие", tier: "A0", ru: "хорошо", ex: "Todo está bien." },
  { word: "mal", pos: "наречие", tier: "A0", ru: "плохо", ex: "No está mal." },
  { word: "también", pos: "наречие", tier: "A0", ru: "тоже, также", ex: "Yo también." },

  { word: "tiempo", pos: "существительное", tier: "A1", ru: "время, погода", ex: "No tengo tiempo." },
  { word: "día", pos: "существительное", tier: "A0", ru: "день", ex: "¡Buen día!" },
  { word: "año", pos: "существительное", tier: "A0", ru: "год", ex: "Este año." },
  { word: "vez", pos: "существительное", tier: "A1", ru: "раз", ex: "Una vez más." },
  { word: "cosa", pos: "существительное", tier: "A0", ru: "вещь, дело", ex: "Una cosa importante." },
  { word: "vida", pos: "существительное", tier: "A2–B1", ru: "жизнь", ex: "¡Qué bonita es la vida!" },
  { word: "mundo", pos: "существительное", tier: "A1", ru: "мир", ex: "Todo el mundo." },
  { word: "persona", pos: "существительное", tier: "A0", ru: "человек", ex: "Es una buena persona." },
  { word: "hombre", pos: "существительное", tier: "A0", ru: "мужчина", ex: "El hombre lee el libro." },
  { word: "mujer", pos: "существительное", tier: "A0", ru: "женщина", ex: "La mujer trabaja aquí." },
  { word: "amigo", pos: "существительное", tier: "A0", ru: "друг", ex: "Es mi mejor amigo." },
  { word: "casa", pos: "существительное", tier: "A0", ru: "дом", ex: "Vamos a casa." },
  { word: "país", pos: "существительное", tier: "A1", ru: "страна", ex: "España es un país." },
  { word: "ciudad", pos: "существительное", tier: "A1", ru: "город", ex: "Una ciudad grande." },
  { word: "agua", pos: "существительное", tier: "A0", ru: "вода", ex: "Un vaso de agua." },
  { word: "gran", pos: "прилагательное", tier: "A1", ru: "большой, великий", ex: "Una gran idea." },
  { word: "bueno", pos: "прилагательное", tier: "A0", ru: "хороший", ex: "¡Qué buen café!" },
  { word: "nuevo", pos: "прилагательное", tier: "A0", ru: "новый", ex: "Tengo un libro nuevo." },
  { word: "mismo", pos: "местоимение/прил.", tier: "A1", ru: "тот же самый, сам", ex: "Lo mismo, por favor." },
  { word: "otro", pos: "местоимение/прил.", tier: "A0", ru: "другой, ещё один", ex: "Otro día, por favor." },
  

  
  










];