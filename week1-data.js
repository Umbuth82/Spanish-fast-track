window.SPANISH_WEEK_1 = [
  {
    day: 1, week: 1, title: "Sounds, Survival Greetings & 'Save Me' Phrases", minutes: "15–20 min",
    goal: "Pronounce Spanish vowels cleanly, greet anyone at any time of day, and survive when someone speaks too fast.",
    grammar: [
      { rule: "5 Pure Vowels (Never Change!)", detail: "Unlike English, Spanish vowels always make the exact same sound: <strong>a</strong> (ah), <strong>e</strong> (eh), <strong>i</strong> (ee), <strong>o</strong> (oh), <strong>u</strong> (oo).", examples: [["Hola, ¿cómo estás?", "Hello, how are you?"], ["Buenos días, amigo.", "Good morning, friend."]] },
      { rule: "Tricky Consonants & Punctuation", detail: "<strong>h</strong> is always silent (<em>hola</em> = OH-lah). <strong>j</strong> sounds like a strong English <em>h</em> (<em>jugo</em> = HOO-goh). <strong>ñ</strong> sounds like <em>ny</em> (<em>mañana</em>). Questions open with <code>¿</code> and exclamations with <code>¡</code>.", examples: [["¡Mucho gusto!", "Nice to meet you!"], ["Más despacio, por favor.", "Slower, please."]] }
    ],
    vocab: [
      { es: "Hola", en: "Hello", pron: "OH-lah" },
      { es: "Buenos días", en: "Good morning", pron: "BWEH-nohs DEE-ahs" },
      { es: "Buenas tardes", en: "Good afternoon", pron: "BWEH-nahs TAR-dehs" },
      { es: "Buenas noches", en: "Good evening / night", pron: "BWEH-nahs NOH-chehs" },
      { es: "¿Cómo estás?", en: "How are you? (informal)", pron: "KOH-moh ehs-TAHS" },
      { es: "Bien, gracias. ¿Y tú?", en: "Good, thanks. And you?", pron: "byehn GRAH-syahs ee too" },
      { es: "Me llamo...", en: "My name is...", pron: "meh YAH-moh" },
      { es: "Mucho gusto", en: "Nice to meet you", pron: "MOO-choh GOOS-toh" },
      { es: "No entiendo", en: "I don't understand", pron: "noh ehn-TYEHN-doh" },
      { es: "Más despacio, por favor", en: "Slower, please", pron: "mahs dehs-PAH-syoh pohr fah-BOHR" }
    ],
    dialogue: [
      { who: "Sofía", es: "¡Hola! Buenos días. ¿Cómo estás?", en: "Hi! Good morning. How are you?" },
      { who: "Tú", es: "Hola, Sofía. Bien, gracias. ¿Y tú?", en: "Hi, Sofía. Good, thanks. And you?" },
      { who: "Sofía", es: "Muy bien. ¿Cómo te llamas?", en: "Very well. What is your name?" },
      { who: "Tú", es: "Me llamo Alex. ¡Mucho gusto!", en: "My name is Alex. Nice to meet you!" },
      { who: "Sofía", es: "¡Mucho gusto, Alex! Hasta luego.", en: "Nice to meet you, Alex! See you later." }
    ],
    exercises: [
      { type: "mc", q: "What do you say at 8:30 AM?", opts: ["Buenas noches", "Buenos días", "Buenas tardes"], ans: 1, exp: "Buenos días = Good morning." },
      { type: "mc", q: "How is the 'h' in 'hola' pronounced?", opts: ["Like English 'h'", "Silent", "Like 'k'"], ans: 1, exp: "H is always silent in Spanish: OH-lah." },
      { type: "fill", q: "Complete: ___ llamo Carlos. (My name is Carlos.)", ans: ["me"], exp: "Me llamo = My name is (literally 'I call myself')." },
      { type: "fill", q: "Complete: Más ___, por favor. (Slower, please.)", ans: ["despacio"], exp: "Más despacio = slower." },
      { type: "mc", q: "Someone speaks too fast. What saves your life?", opts: ["Mucho gusto", "De nada", "No entiendo. Más despacio, por favor."], ans: 2, exp: "No entiendo = I don't understand." }
    ],
    chat: {
      partner: "Sofía (Friendly Neighbor)",
      intro: "Practice greeting Sofía, saying your name, and using polite survival phrases!",
      turns: [
        { bot: "¡Hola! Buenos días. ¿Cómo estás?", en: "Hi! Good morning. How are you?", hint: "Try: 'Hola, bien, gracias. ¿Y tú?'", expect: ["hola", "bien", "gracias", "buenos", "buenas"], model: "¡Hola! Bien, gracias. ¿Y tú?" },
        { bot: "Muy bien, gracias. Me llamo Sofía. ¿Cómo te llamas?", en: "Very well, thanks. My name is Sofía. What is your name?", hint: "Try: 'Me llamo [your name]. Mucho gusto.'", expect: ["me llamo", "soy", "gusto"], model: "Me llamo Alex. ¡Mucho gusto!" },
        { bot: "¡Mucho gusto! Hablas un poco de español, ¿verdad? Perdón si hablo rápido...", en: "Nice to meet you! You speak a little Spanish, right? Sorry if I speak fast...", hint: "Try using a Save-Me phrase: 'Más despacio, por favor' or 'No entiendo'", expect: ["despacio", "entiendo", "por favor", "gracias", "sí", "si", "poco"], model: "Gracias. Más despacio, por favor." },
        { bot: "¡Claro! Sin problema. Nos vemos mañana. ¡Adiós!", en: "Of course! No problem. See you tomorrow. Bye!", hint: "Say goodbye: '¡Adiós!' or 'Hasta luego, gracias.'", expect: ["adiós", "adios", "hasta", "nos vemos", "chao", "gracias"], model: "¡Hasta luego, Sofía! Gracias." }
      ]
    }
  },
  {
    day: 2, week: 1, title: "The Spanish Sentence Formula & Ser", minutes: "15–20 min",
    goal: "Build real sentences from scratch using (Subject) + Verb + Detail and the verb ser.",
    grammar: [
      { rule: "The Golden Sentence Formula", detail: "<code>(Subject) + VERB + Detail</code>. Because Spanish verb endings already tell you WHO is doing the action, you can usually drop <em>yo, tú, nosotros</em>!", examples: [["Soy estudiante.", "I am a student. (No 'un' needed!)"], ["¿Eres de España?", "Are you from Spain?"]] },
      { rule: "SER (Identity, Origin, Profession)", detail: "<strong>yo</strong> soy · <strong>tú</strong> eres · <strong>él/ella/Ud.</strong> es · <strong>nosotros</strong> somos · <strong>ellos/Uds.</strong> son.", examples: [["Ella es doctora y es de Colombia.", "She is a doctor and is from Colombia."], ["Somos amigos.", "We are friends."]] }
    ],
    vocab: [
      { es: "yo soy", en: "I am", pron: "yoh soy" },
      { es: "tú eres", en: "you are (informal)", pron: "too EH-rehs" },
      { es: "él / ella es", en: "he / she is", pron: "ehl / EH-yah ehs" },
      { es: "nosotros somos", en: "we are", pron: "noh-SOH-trohs SOH-mohs" },
      { es: "ellos son", en: "they are", pron: "EH-yohs sohn" },
      { es: "de", en: "from / of", pron: "deh" },
      { es: "estudiante", en: "student", pron: "ehs-too-DYAHN-teh" },
      { es: "profesor / profesora", en: "teacher", pron: "proh-feh-SOHR" },
      { es: "amigo / amiga", en: "friend", pron: "ah-MEE-goh" },
      { es: "pero", en: "but", pron: "PEH-roh" }
    ],
    dialogue: [
      { who: "Diego", es: "¡Hola! Soy Diego. ¿De dónde eres?", en: "Hi! I'm Diego. Where are you from?" },
      { who: "Tú", es: "Hola, Diego. Soy de Canadá. ¿Y tú?", en: "Hi, Diego. I'm from Canada. And you?" },
      { who: "Diego", es: "Soy de México. ¿Eres estudiante?", en: "I'm from Mexico. Are you a student?" },
      { who: "Tú", es: "No, soy ingeniero, pero estudio español.", en: "No, I'm an engineer, but I study Spanish." }
    ],
    exercises: [
      { type: "fill", q: "Yo ___ de Argentina. (ser)", ans: ["soy"], exp: "yo → soy." },
      { type: "fill", q: "¿Tú ___ profesor? (ser)", ans: ["eres"], exp: "tú → eres." },
      { type: "fill", q: "María y Luis ___ amigos. (ser)", ans: ["son"], exp: "ellos → son." },
      { type: "mc", q: "Which sentence is MORE natural in Spanish?", opts: ["Soy un doctor.", "Soy doctor."], ans: 1, exp: "Drop 'un/una' before professions with ser." },
      { type: "fill", q: "Nosotros ___ estudiantes. (ser)", ans: ["somos"], exp: "nosotros → somos." }
    ],
    chat: {
      partner: "Diego (New Coworker)",
      intro: "Introduce yourself to Diego: tell him where you're from and what you do!",
      turns: [
        { bot: "¡Hola! Soy Diego. ¿Cómo te llamas y de dónde eres?", en: "Hi! I'm Diego. What's your name and where are you from?", hint: "Try: 'Soy [name] y soy de [country/city].'", expect: ["soy", "me llamo", "de"], model: "Hola, Diego. Me llamo Alex y soy de Estados Unidos." },
        { bot: "¡Qué bien! Yo soy de México. ¿Qué haces? ¿Eres estudiante o trabajas?", en: "Nice! I'm from Mexico. What do you do? Are you a student or do you work?", hint: "Try: 'Soy [job/estudiante].'", expect: ["soy", "estudiante", "trabajo", "profesor", "ingeniero", "doctor"], model: "Soy estudiante de español." },
        { bot: "¡Genial! Mi amiga Ana también es estudiante. ¿De dónde es tu mejor amigo?", en: "Great! My friend Ana is also a student. Where is your best friend from?", hint: "Use 'es de...': 'Mi amigo es de...'", expect: ["es", "de", "amigo", "amiga"], model: "Mi amigo es de Brasil." },
        { bot: "¡Súper! Somos un grupo internacional. ¡Mucho gusto!", en: "Super! We are an international group. Nice to meet you!", hint: "Say '¡Mucho gusto, Diego!'", expect: ["gusto", "gracias", "igualmente", "sí", "si"], model: "¡Mucho gusto, Diego!" }
      ]
    }
  },
  {
    day: 3, week: 1, title: "Ser vs. Estar Meaning-Shifters, Events & Gender Traps", minutes: "20 min",
    goal: "Go beyond basics: learn how ser vs. estar flips an adjective's meaning, master the Event vs. Location trap, and handle tricky Spanish gender/plural rules.",
    grammar: [
      {
        rule: "1. ESTAR Conjugation & Core Uses",
        detail: "<strong>estoy, estás, está, estamos, están</strong>. Use <code>estar</code> for physical <strong>location</strong> of people/places, temporary <strong>mood/health</strong>, and <strong>conditions</strong> (hot, cold, open, closed).",
        examples: [
          ["Estambul está en Turquía.", "Istanbul is in Turkey. (Physical place = estar)"],
          ["La tienda está cerrada, pero el café está abierto.", "The store is closed, but the café is open."]
        ]
      },
      {
        rule: "2. The Meaning-Shifters (Same Adjective, Different Meaning!)",
        detail: "Using <code>ser</code> vs. <code>estar</code> with these adjectives <strong>completely changes what you say</strong>:<br/>• <strong>ser listo</strong> (to be smart) vs. <strong>estar listo</strong> (to be ready)<br/>• <strong>ser aburrido</strong> (to be boring) vs. <strong>estar aburrido</strong> (to be bored)<br/>• <strong>ser rico</strong> (to be wealthy) vs. <strong>estar rico</strong> (to taste delicious)<br/>• <strong>ser seguro</strong> (to be safe) vs. <strong>estar seguro</strong> (to be sure/certain)<br/>• <strong>ser bueno</strong> (to be good/healthy) vs. <strong>estar bueno</strong> (to taste great / look good)",
        examples: [
          ["Soy aburrido ≠ Estoy aburrido.", "I am boring ≠ I am bored! (Huge difference!)"],
          ["Este café está muy rico. ¿Estás seguro?", "This coffee tastes delicious. Are you sure?"]
        ]
      },
      {
        rule: "3. The Event vs. Location Trap",
        detail: "Physical places and people use <code>estar</code>, but <strong>events</strong> ('takes place at') ALWAYS use <code>ser</code>!",
        examples: [
          ["El restaurante está en el centro.", "The restaurant is downtown. (Place = estar)"],
          ["La cena es en el restaurante a las ocho.", "The dinner is (takes place) at the restaurant at 8. (Event = ser!)"]
        ]
      },
      {
        rule: "4. Tricky Gender & Plural Rules",
        detail: "• Greek <code>-ma</code> words are <strong>masculine</strong>: <em>el problema, el sistema, el programa, el idioma</em>.<br/>• <code>-ción / -sión / -dad / -tad</code> are <strong>feminine</strong>: <em>la estación, la ciudad, la universidad</em>.<br/>• <strong>el agua fría</strong>: <em>agua</em> is feminine, so adjectives stay feminine (<em>fría</em>), but singular uses <code>el</code> so 'la-a' doesn't clash! (Plural: <em>las aguas frías</em>.)<br/>• Plurals: vowel → <code>-s</code>, consonant → <code>-es</code>, <code>-z</code> → <code>-ces</code> (<em>la luz → las luces</em>, <em>el lápiz → los lápices</em>).",
        examples: [
          ["El sistema es rápido, pero el problema es difícil.", "The system is fast, but the problem is difficult."],
          ["Quisiera el agua fría, por favor.", "I'd like the cold water, please."]
        ]
      }
    ],
    vocab: [
      { es: "estar listo / ser listo", en: "to be ready / to be smart", pron: "ehs-TAHR LEES-toh / sehr LEES-toh" },
      { es: "estar aburrido / ser aburrido", en: "to be bored / to be boring", pron: "ah-boo-RREE-doh" },
      { es: "estar rico / ser rico", en: "to taste delicious / to be rich", pron: "RREE-koh" },
      { es: "estar seguro / ser seguro", en: "to be sure / to be safe", pron: "seh-GOO-roh" },
      { es: "abierto / cerrado", en: "open / closed", pron: "ah-BYEHR-toh / seh-RRAH-doh" },
      { es: "la reunión / la fiesta", en: "the meeting / the party (events → ser!)", pron: "reh-oo-NYOHN / FYEHS-tah" },
      { es: "el sistema / el idioma", en: "the system / the language (masc.!)", pron: "sees-TEH-mah / ee-DYOH-mah" },
      { es: "el agua fría", en: "the cold water (fem. noun, 'el' in sg.!)", pron: "ehl AH-gwah FREE-ah" },
      { es: "la mano / la foto", en: "the hand / the photo (fem. exceptions!)", pron: "MAH-noh / FOH-toh" },
      { es: "la luz → las luces", en: "the light → the lights (-z → -ces)", pron: "loos → LOO-sehs" }
    ],
    dialogue: [
      { who: "Lucía", es: "¡Hola! ¿Estás listo para la reunión?", en: "Hi! Are you ready for the meeting?" },
      { who: "Tú", es: "Sí, estoy listo, pero no estoy seguro dónde es la reunión.", en: "Yes, I'm ready, but I'm not sure where the meeting is (takes place)." },
      { who: "Lucía", es: "La reunión es en la oficina nueva, que está cerca de la estación.", en: "The meeting is at the new office, which is located near the station." },
      { who: "Tú", es: "Perfecto. ¿Está abierto el café de la esquina? El café allí está muy rico.", en: "Perfect. Is the corner café open? The coffee there is delicious." },
      { who: "Lucía", es: "Sí, está abierto y el agua fría es gratis. ¡El sistema aquí es genial!", en: "Yes, it's open and cold water is free. The system here is great!" },
      { who: "Tú", es: "¡Qué bien! Hoy no estoy aburrido para nada.", en: "Awesome! Today I'm not bored at all." }
    ],
    exercises: [
      { type: "mc", q: "You want to say 'I am bored' (NOT 'I am a boring person'). Which one?", opts: ["Soy aburrido.", "Estoy aburrido."], ans: 1, exp: "Estoy aburrido = I am bored. Soy aburrido = I am boring!" },
      { type: "mc", q: "'The party is (takes place) at my house.' Choose the right verb:", opts: ["La fiesta está en mi casa.", "La fiesta es en mi casa."], ans: 1, exp: "Events (parties, meetings, concerts) ALWAYS use SER!" },
      { type: "mc", q: "'The food tastes delicious!' Which verb flips 'rico' to 'delicious'?", opts: ["La comida es rica.", "La comida está rica."], ans: 1, exp: "estar rico/a = tastes delicious; ser rico/a = wealthy." },
      { type: "mc", q: "Which phrase is 100% grammatically correct?", opts: ["La agua frío", "El agua frío", "El agua fría"], ans: 2, exp: "Agua is feminine (fría), but takes 'el' in singular to avoid 'la-a'." },
      { type: "fill", q: "Complete with el/la: ___ idioma español es interesante.", ans: ["el"], exp: "Greek -ma words (idioma, problema, sistema, programa) are masculine!" },
      { type: "fill", q: "Are you sure? → ¿___ seguro? (tú)", ans: ["estás", "estas"], exp: "estar seguro = to be sure/certain (ser seguro = to be safe)." },
      { type: "fill", q: "Make plural (-z → -ces): la luz → las ___", ans: ["luces"], exp: "Nouns ending in -z change to -ces in plural: luz → luces." }
    ],
    chat: {
      partner: "Lucía (Sharp Coworker)",
      intro: "Practice real ser vs. estar meaning-shifters (listo, aburrido, seguro, rico) and event vs. location!",
      turns: [
        { bot: "¡Hola! ¿Estás listo para la cena de hoy? ¿Dónde es la cena?", en: "Hi! Are you ready for dinner today? Where is dinner taking place?", hint: "Use 'Estoy listo' AND 'La cena es en...' (event = ser!)", expect: ["estoy", "listo", "lista", "es en", "cena"], model: "Sí, estoy listo. La cena es en un restaurante italiano." },
        { bot: "¿Y dónde está ese restaurante? ¿Está abierto ahora?", en: "And where is that restaurant located? Is it open now?", hint: "Physical place = está! Try: 'Está en el centro y está abierto.'", expect: ["está", "esta", "abierto", "cerrado", "cerca", "centro"], model: "El restaurante está cerca de mi casa y está abierto." },
        { bot: "¿Estás seguro de que la comida allí está rica?", en: "Are you sure that the food there is delicious?", hint: "Use 'Estoy seguro' and 'está rica / buena.'", expect: ["estoy seguro", "estoy segura", "seguro", "segura", "rica", "buena", "sí", "si"], model: "Sí, estoy seguro. La pasta allí está muy rica." },
        { bot: "¡Genial! ¿Y tú estás aburrido hoy o estás ocupado?", en: "Great! And are you bored today or busy?", hint: "Remember: estar aburrido = bored (never 'soy aburrido'!)", expect: ["estoy", "ocupado", "ocupada", "aburrido", "aburrida", "feliz", "cansado"], model: "No estoy aburrido, hoy estoy muy ocupado." },
        { bot: "¡Perfecto! El idioma español no es difícil para ti. ¡Nos vemos en la cena!", en: "Perfect! The Spanish language isn't hard for you. See you at dinner!", hint: "Say '¡Gracias! Nos vemos allí.'", expect: ["gracias", "nos vemos", "luego", "allí", "alli", "claro"], model: "¡Gracias, Lucía! Nos vemos en la cena." }
      ]
    }
  },
  {
    day: 4, week: 1, title: "Tener (Age, Needs, Possession) & Numbers", minutes: "15–20 min",
    goal: "Say your age, what you have, what you feel (hungry/cold), and what you HAVE TO do.",
    grammar: [
      { rule: "TENER = To Have (and Age!)", detail: "<strong>tengo, tienes, tiene, tenemos, tienen</strong>. Never say <em>soy 25 años</em> — in Spanish you <strong>have</strong> years!", examples: [["Tengo veintiocho años.", "I am 28 years old."], ["¿Tienes hermanos?", "Do you have siblings?"]] },
      { rule: "TENER QUE + Infinitive = Have To", detail: "One of the most useful daily-life formulas in Spanish: <code>tengo que + [verb]</code>.", examples: [["Tengo que trabajar hoy.", "I have to work today."], ["Tenemos que comprar pan.", "We have to buy bread."]] },
      { rule: "Tener Idioms (Physical Needs)", detail: "Use <code>tener</code> (not <em>estar</em>) for hungry, thirsty, cold, hot, sleepy.", examples: [["Tengo hambre y tengo sed.", "I'm hungry and thirsty."], ["¿Tienes frío o calor?", "Are you cold or hot?"]] }
    ],
    vocab: [
      { es: "tengo / tienes / tiene", en: "I have / you have / he-she has", pron: "TEHN-goh / TYEH-nehs / TYEH-neh" },
      { es: "tengo que...", en: "I have to...", pron: "TEHN-goh keh" },
      { es: "tener hambre", en: "to be hungry", pron: "teh-NEHR AHM-breh" },
      { es: "tener sed", en: "to be thirsty", pron: "teh-NEHR sehd" },
      { es: "tener sueño", en: "to be sleepy", pron: "teh-NEHR SWEH-nyoh" },
      { es: "tener frío / calor", en: "to be cold / hot", pron: "teh-NEHR FREE-oh / kah-LOHR" },
      { es: "el año / los años", en: "year / years", pron: "ehl AH-nyoh" },
      { es: "tiempo / dinero", en: "time / money", pron: "TYEHM-poh / dee-NEH-roh" },
      { es: "el hermano / la hermana", en: "brother / sister", pron: "ehr-MAH-noh" },
      { es: "veinte / treinta / cuarenta", en: "20 / 30 / 40", pron: "BAYN-teh / TRAYN-tah / kwah-REHN-tah" }
    ],
    dialogue: [
      { who: "Carlos", es: "Oye, ¿tienes hambre? Es tarde.", en: "Hey, are you hungry? It's late." },
      { who: "Tú", es: "Sí, tengo mucha hambre, pero tengo que trabajar veinte minutos más.", en: "Yes, I'm very hungry, but I have to work 20 more minutes." },
      { who: "Carlos", es: "Está bien. ¿Tienes sed? Tengo agua fría.", en: "Okay. Are you thirsty? I have cold water." },
      { who: "Tú", es: "¡Sí, por favor! Gracias, Carlos.", en: "Yes, please! Thanks, Carlos." }
    ],
    exercises: [
      { type: "mc", q: "How do you say 'I am 30 years old'?", opts: ["Soy treinta años.", "Estoy treinta años.", "Tengo treinta años."], ans: 2, exp: "Age always uses tener!" },
      { type: "fill", q: "I have to study → ___ ___ estudiar.", ans: ["tengo que"], exp: "tener que + infinitive = have to." },
      { type: "fill", q: "How do you say '45' in Spanish?", ans: ["cuarenta y cinco"], exp: "40 (cuarenta) + y + 5 (cinco)." },
      { type: "mc", q: "'Tengo sueño' means:", opts: ["I have a dream only", "I am sleepy", "I am hungry"], ans: 1, exp: "tener sueño = to be sleepy." },
      { type: "fill", q: "Nosotros ___ dos gatos. (tener)", ans: ["tenemos"], exp: "nosotros + tener → tenemos." }
    ],
    chat: {
      partner: "Carlos (Roommate)",
      intro: "Chat with Carlos about your age, needs (hungry/tired/cold), and what you have to do today!",
      turns: [
        { bot: "¡Hola! ¿Cuántos años tienes? Yo tengo treinta.", en: "Hi! How old are you? I'm 30.", hint: "Use 'Tengo [number] años.'", expect: ["tengo", "años", "anos"], model: "Tengo veintiocho años." },
        { bot: "¿Tienes hambre o sed ahora? Yo tengo mucha hambre.", en: "Are you hungry or thirsty right now? I'm very hungry.", hint: "Try: 'Sí, tengo hambre' or 'No tengo hambre, pero tengo sed.'", expect: ["tengo", "hambre", "sed", "no", "sí", "si"], model: "Sí, tengo un poco de hambre y tengo sed." },
        { bot: "¿Qué tienes que hacer hoy? Yo tengo que trabajar y cocinar.", en: "What do you have to do today? I have to work and cook.", hint: "Use 'Tengo que [verb]': trabajar, estudiar, cocinar, descansar...", expect: ["tengo que", "trabajar", "estudiar", "cocinar", "dormir", "descansar"], model: "Hoy tengo que trabajar y estudiar español." },
        { bot: "¡Mucho ánimo! ¿Tienes mascotas (perro o gato)?", en: "Good luck! Do you have pets (dog or cat)?", hint: "Try: 'Sí, tengo un perro' or 'No tengo mascotas.'", expect: ["tengo", "perro", "gato", "no", "sí", "si"], model: "No tengo perro, pero tengo un gato." }
      ]
    }
  },
  {
    day: 5, week: 1, title: "Present Tense Actions (-ar / -er / -ir)", minutes: "15–20 min",
    goal: "Unlock hundreds of verbs at once using the 3 regular present-tense patterns.",
    grammar: [
      { rule: "3 Verb Families (Drop ending, add pattern)", detail: "<strong>-ar</strong> (<em>hablar</em>): -o, -as, -a, -amos, -an.<br/><strong>-er</strong> (<em>comer</em>): -o, -es, -e, -emos, -en.<br/><strong>-ir</strong> (<em>vivir</em>): -o, -es, -e, -imos, -en.", examples: [["Hablo español todos los días.", "I speak Spanish every day."], ["Comemos juntos y vivimos cerca.", "We eat together and live nearby."]] },
      { rule: "Two English Meanings in One!", detail: "Spanish present tense covers BOTH 'I work' and 'I am working' (<em>trabajo</em>).", examples: [["¿Qué lees ahora?", "What are you reading right now?"], ["Trabajo desde casa.", "I work from home."]] }
    ],
    vocab: [
      { es: "hablar", en: "to speak", pron: "ah-BLAHR" },
      { es: "trabajar", en: "to work", pron: "trah-bah-HAHR" },
      { es: "estudiar", en: "to study", pron: "ehs-too-DYAHR" },
      { es: "cocinar", en: "to cook", pron: "koh-see-NAHR" },
      { es: "caminar", en: "to walk", pron: "kah-mee-NAHR" },
      { es: "descansar", en: "to rest", pron: "dehs-kahn-SAHR" },
      { es: "comer", en: "to eat", pron: "koh-MEHR" },
      { es: "beber / tomar", en: "to drink (tomar is super common!)", pron: "beh-BEHR / toh-MAHR" },
      { es: "leer", en: "to read", pron: "leh-EHR" },
      { es: "vivir", en: "to live", pron: "bee-BEER" }
    ],
    dialogue: [
      { who: "Elena", es: "¿Dónde vives y qué haces todos los días?", en: "Where do you live and what do you do every day?" },
      { who: "Tú", es: "Vivo en el centro. Trabajo por la mañana y estudio español por la tarde.", en: "I live downtown. I work in the morning and study Spanish in the afternoon." },
      { who: "Elena", es: "¿Cocinas en casa?", en: "Do you cook at home?" },
      { who: "Tú", es: "Sí, cocino pasta o pollo y tomo mucha agua.", en: "Yes, I cook pasta or chicken and drink lots of water." }
    ],
    exercises: [
      { type: "fill", q: "Yo ___ español todos los días. (estudiar)", ans: ["estudio"], exp: "-ar + yo → -o (estudio)." },
      { type: "fill", q: "Ella ___ café por la mañana. (beber)", ans: ["bebe"], exp: "-er + ella → -e (bebe)." },
      { type: "fill", q: "Nosotros ___ en una casa grande. (vivir)", ans: ["vivimos"], exp: "-ir + nosotros → -imos (vivimos)." },
      { type: "fill", q: "¿Tú ___ en una oficina? (trabajar)", ans: ["trabajas"], exp: "-ar + tú → -as (trabajas)." },
      { type: "fill", q: "Ellos ___ muy bien. (cocinar)", ans: ["cocinan"], exp: "-ar + ellos → -an (cocinan)." }
    ],
    chat: {
      partner: "Elena (Language Exchange Partner)",
      intro: "Tell Elena about your daily habits using -ar, -er, and -ir verbs!",
      turns: [
        { bot: "¡Hola! ¿Dónde vives ahora?", en: "Hi! Where do you live right now?", hint: "Use 'Vivo en...'", expect: ["vivo", "en"], model: "Vivo en una ciudad grande." },
        { bot: "¿Trabajas en casa o en una oficina?", en: "Do you work at home or in an office?", hint: "Use 'Trabajo en...'", expect: ["trabajo", "estudio", "casa", "oficina"], model: "Trabajo en casa casi todos los días." },
        { bot: "¿Qué comes y bebes normalmente por la mañana?", en: "What do you normally eat and drink in the morning?", hint: "Use 'Como...' and 'Bebo / Tomo...'", expect: ["como", "bebo", "tomo", "café", "cafe", "agua", "pan", "té", "te"], model: "Como pan con queso y tomo café." },
        { bot: "¡Qué rico! ¿Lees libros o caminas en tu tiempo libre?", en: "Yum! Do you read books or walk in your free time?", hint: "Use 'Leo...', 'Camino...', 'Descanso...'", expect: ["leo", "camino", "descanso", "escucho", "cocino", "sí", "si", "no"], model: "Sí, camino en el parque y leo libros." }
      ]
    }
  },
  {
    day: 6, week: 1, title: "Saying 'No' & Asking Any Question", minutes: "15–20 min",
    goal: "Make any sentence negative in 1 second and ask natural questions without 'do/does'.",
    grammar: [
      { rule: "Instant Negation", detail: "Put <code>no</code> directly before the verb. Never add 'do/does'!", examples: [["No hablo francés.", "I don't speak French."], ["No tengo tiempo hoy.", "I don't have time today."]] },
      { rule: "Asking Questions (Zero Auxiliary Verbs!)", detail: "<strong>Yes/No:</strong> Just raise your pitch at the end (<em>¿Trabajas hoy?</em>).<br/><strong>Open:</strong> Put a question word (with accent!) at the start: <em>¿Qué? ¿Quién? ¿Dónde? ¿Cuándo? ¿Por qué? ¿Cómo? ¿Cuánto?</em>", examples: [["¿Por qué estudias español? — Porque quiero viajar.", "Why do you study Spanish? — Because I want to travel."], ["¿Cuánto cuesta esto?", "How much does this cost?"]] }
    ],
    vocab: [
      { es: "¿Qué?", en: "What?", pron: "keh" },
      { es: "¿Quién?", en: "Who?", pron: "kyehn" },
      { es: "¿Dónde?", en: "Where?", pron: "DOHN-deh" },
      { es: "¿Cuándo?", en: "When?", pron: "KWAHN-doh" },
      { es: "¿Por qué? / porque", en: "Why? / because", pron: "pohr KEH / POHR-keh" },
      { es: "¿Cómo?", en: "How?", pron: "KOH-moh" },
      { es: "¿Cuánto?", en: "How much?", pron: "KWAHN-toh" },
      { es: "nunca", en: "never", pron: "NOON-kah" },
      { es: "siempre", en: "always", pron: "SYEHM-preh" },
      { es: "tampoco", en: "neither / not either", pron: "tahm-POH-koh" }
    ],
    dialogue: [
      { who: "Mateo", es: "¿Hablas italiano?", en: "Do you speak Italian?" },
      { who: "Tú", es: "No, no hablo italiano. Solo hablo inglés y un poco de español.", en: "No, I don't speak Italian. I only speak English and a little Spanish." },
      { who: "Mateo", es: "¿Por qué estudias español?", en: "Why are you studying Spanish?" },
      { who: "Tú", es: "Porque quiero hablar en mis viajes. ¿Y tú, dónde vives?", en: "Because I want to speak on my trips. And you, where do you live?" }
    ],
    exercises: [
      { type: "fill", q: "Make negative: Tengo dinero. → ___ tengo dinero.", ans: ["no"], exp: "Place 'no' right before the verb." },
      { type: "mc", q: "'___ vives?' — 'Vivo en Lima.'", opts: ["¿Cuándo", "¿Dónde", "¿Quién"], ans: 1, exp: "¿Dónde? = Where?" },
      { type: "mc", q: "'___ estudias español?' — 'Porque me gusta.'", opts: ["¿Por qué", "¿Qué", "¿Cuánto"], ans: 0, exp: "¿Por qué? (2 words + accent) = Why? Porque (1 word) = Because." },
      { type: "fill", q: "Complete: ¿___ cuesta el café? (How much...)", ans: ["cuánto", "cuanto"], exp: "¿Cuánto cuesta? = How much does it cost?" },
      { type: "mc", q: "Which means 'Do you eat meat?'", opts: ["¿Haces comer carne?", "¿Comes carne?"], ans: 1, exp: "Spanish never uses 'do/does' for questions!" }
    ],
    chat: {
      partner: "Mateo (Curious Traveler)",
      intro: "Practice answering with 'no/porque' AND asking Mateo questions back!",
      turns: [
        { bot: "¡Hola! ¿Hablas francés o alemán?", en: "Hi! Do you speak French or German?", hint: "Try: 'No, no hablo francés.'", expect: ["no", "hablo", "sí", "si"], model: "No, no hablo francés ni alemán." },
        { bot: "¿Por qué estudias español?", en: "Why are you studying Spanish?", hint: "Start with 'Porque...'", expect: ["porque", "viajar", "trabajo", "hablar", "gusta", "quiero"], model: "Porque quiero hablar en mis viajes." },
        { bot: "¡Excelente! Ahora pregúntame algo a mí (usa ¿Dónde?, ¿Qué? o ¿Cómo?).", en: "Excellent! Now ask ME something (use Where, What, or How).", hint: "Try: '¿Dónde vives?' or '¿Qué haces?'", expect: ["dónde", "donde", "qué", "que", "cómo", "como", "cuándo", "cuando", "quién", "quien", "?"], model: "¿Dónde vives, Mateo?" },
        { bot: "¡Buena pregunta! Vivo en Bogotá, Colombia y siempre tomo café. ¡Nos vemos!", en: "Good question! I live in Bogotá, Colombia and I always drink coffee. See you!", hint: "Say '¡Qué bien! Hasta luego.'", expect: ["bien", "gracias", "luego", "adiós", "adios", "nos vemos", "genial"], model: "¡Qué bien! Hasta luego, Mateo." }
      ]
    }
  },
  {
    day: 7, week: 1, title: "Week 1 Survival Check-In (Full Review)", minutes: "20 min",
    goal: "Combine everything from Week 1: greetings, ser, estar, tener, present verbs, negation & questions.",
    grammar: [
      { rule: "Week 1 Power Combo", detail: "You can already introduce yourself, say how you feel, where you are, what you have/need, what you do every day, and ask questions!", examples: [["Soy de Canadá, pero vivo en México.", "I'm from Canada, but I live in Mexico."], ["Hoy estoy cansado porque tengo mucho trabajo.", "Today I'm tired because I have a lot of work."]] }
    ],
    vocab: [
      { es: "en mi tiempo libre", en: "in my free time", pron: "ehn mee TYEHM-poh LEE-breh" },
      { es: "un poco", en: "a little", pron: "oon POH-koh" },
      { es: "mucho", en: "a lot / much", pron: "MOO-choh" },
      { es: "todos los días", en: "every day", pron: "TOH-dohs lohs DEE-ahs" },
      { es: "también", en: "also / too", pron: "tahm-BYEHN" },
      { es: "cerca de", en: "near", pron: "SEHR-kah deh" }
    ],
    dialogue: [
      { who: "Marco", es: "¡Hola! Me llamo Marco. Soy de Perú, pero ahora estoy en Madrid.", en: "Hi! My name is Marco. I'm from Peru, but now I'm in Madrid." },
      { who: "Tú", es: "¡Mucho gusto, Marco! ¿Cuántos años tienes?", en: "Nice to meet you, Marco! How old are you?" },
      { who: "Marco", es: "Tengo veintisiete años. Hoy estoy un poco cansado porque trabajo mucho.", en: "I'm 27. Today I'm a little tired because I work a lot." },
      { who: "Tú", es: "Entiendo. Yo también trabajo mucho, pero hoy descanso en casa.", en: "I understand. I also work a lot, but today I'm resting at home." }
    ],
    exercises: [
      { type: "mc", q: "Pick the completely correct sentence:", opts: ["Soy en casa y soy 25 años.", "Estoy en casa y tengo 25 años."], ans: 1, exp: "Location = estar; Age = tener." },
      { type: "fill", q: "Nosotros ___ español todos los días. (hablar)", ans: ["hablamos"], exp: "nosotros + hablar → hablamos." },
      { type: "fill", q: "Yo ___ que trabajar hoy. (have to)", ans: ["tengo"], exp: "tengo que = I have to." },
      { type: "mc", q: "Translate 'I don't live here':", opts: ["No vivo aquí.", "Vivo no aquí.", "No soy aquí."], ans: 0, exp: "No goes directly before the verb." },
      { type: "fill", q: "¿___ estás hoy? (How...)", ans: ["cómo", "como"], exp: "¿Cómo estás? = How are you?" }
    ],
    chat: {
      partner: "Marco (Week 1 Check-In Host)",
      intro: "Full Week 1 survival chat! Use ser, estar, tener, present verbs, and ask a question.",
      turns: [
        { bot: "¡Hola! Bienvenido a tu repaso de la Semana 1. Preséntate: nombre, de dónde eres y edad.", en: "Hi! Welcome to your Week 1 review. Introduce yourself: name, origin, and age.", hint: "Me llamo..., soy de..., tengo... años.", expect: ["soy", "tengo", "me llamo"], model: "¡Hola! Me llamo Alex, soy de Canadá y tengo 29 años." },
        { bot: "¡Excelente! ¿Dónde estás hoy y cómo estás?", en: "Excellent! Where are you today and how are you feeling?", hint: "Use 'Estoy en...' and 'Estoy...'", expect: ["estoy"], model: "Hoy estoy en casa y estoy feliz." },
        { bot: "¿Qué haces normalmente en un día normal? Dime 2 acciones.", en: "What do you normally do on a normal day? Tell me 2 actions.", hint: "Trabajo, estudio, cocino, como, leo, camino...", expect: ["trabajo", "estudio", "cocino", "como", "bebo", "tomo", "leo", "camino", "descanso"], model: "Normalmente trabajo por la mañana y cocino por la noche." },
        { bot: "¡Semana 1 completada! ¿Tienes alguna pregunta para mí?", en: "Week 1 complete! Do you have any question for me?", hint: "Ask Marco anything with ¿Dónde?, ¿Qué?, ¿Tienes...?", expect: ["?", "dónde", "donde", "qué", "que", "tienes", "cómo", "como"], model: "¿De dónde eres, Marco?" }
      ]
    }
  }
];
