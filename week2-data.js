window.SPANISH_WEEK_2 = [
  {
    day: 8, week: 2, title: "Time, Days & Morning-to-Night Flow", minutes: "15–20 min",
    goal: "Tell time effortlessly, talk about your weekly schedule, and chain events in order.",
    grammar: [
      { rule: "Telling Time", detail: "1:00 uses singular: <strong>Es la una</strong>. 2:00–12:00 use plural: <strong>Son las dos / tres / ocho</strong>.<br/>Add minutes with <code>y</code> (<em>y cuarto</em> = :15, <em>y media</em> = :30). Subtract with <code>menos</code> (<em>Son las diez menos diez</em> = 9:50).", examples: [["¿Qué hora es? — Son las siete y media.", "What time is it? — It's 7:30."], ["Trabajo a las ocho de la mañana.", "I work at 8:00 AM."]] },
      { rule: "Days of the Week (Lowercase!)", detail: "<em>lunes, martes, miércoles, jueves, viernes, sábado, domingo</em>. Use <code>el</code> for 'on' (<em>el lunes</em> = on Monday; <em>los lunes</em> = on Mondays).", examples: [["Los lunes trabajo temprano.", "On Mondays I work early."], ["El sábado descanso.", "On Saturday I rest."]] }
    ],
    vocab: [
      { es: "¿Qué hora es?", en: "What time is it?", pron: "keh OH-rah ehs" },
      { es: "a las ocho", en: "at 8 o'clock", pron: "ah lahs OH-choh" },
      { es: "y cuarto / y media", en: ":15 / :30", pron: "ee KWAHR-toh / ee MEH-dyah" },
      { es: "por la mañana", en: "in the morning", pron: "pohr lah mah-NYAH-nah" },
      { es: "por la tarde", en: "in the afternoon", pron: "pohr lah TAR-deh" },
      { es: "por la noche", en: "at night", pron: "pohr lah NOH-cheh" },
      { es: "primero / luego / después", en: "first / then / after", pron: "pree-MEH-roh / LWEH-goh / dehs-PWEHS" },
      { es: "temprano / tarde", en: "early / late", pron: "tehm-PRAH-noh / TAR-deh" }
    ],
    dialogue: [
      { who: "Paula", es: "¿A qué hora trabajas los lunes?", en: "What time do you work on Mondays?" },
      { who: "Tú", es: "Trabajo a las nueve de la mañana. ¿Y tú?", en: "I work at 9:00 AM. And you?" },
      { who: "Paula", es: "Empiezo temprano, a las siete y media. Después como a la una.", en: "I start early, at 7:30. Afterward I eat at 1:00." },
      { who: "Tú", es: "¡Qué temprano! Yo descanso por la noche.", en: "So early! I rest at night." }
    ],
    exercises: [
      { type: "mc", q: "How do you say 'It is 1:00'?", opts: ["Son las una.", "Es la una.", "Es las una."], ans: 1, exp: "1:00 is singular: Es la una." },
      { type: "fill", q: "It is 3:30 → Son las tres ___ ___.", ans: ["y media"], exp: "y media = :30." },
      { type: "fill", q: "On Mondays I study → ___ lunes estudio.", ans: ["los"], exp: "los lunes = on Mondays (plural)." },
      { type: "mc", q: "'A las ocho de la noche' means:", opts: ["At 8:00 AM", "At 8:00 PM", "Until 8:00"], ans: 1, exp: "de la noche = PM (at night)." },
      { type: "fill", q: "First I work, then I rest → ___ trabajo, luego descanso.", ans: ["primero"], exp: "primero = first." }
    ],
    chat: {
      partner: "Paula (Organized Coworker)",
      intro: "Walk Paula through your weekday schedule using times and flow words!",
      turns: [
        { bot: "¡Hola! ¿Qué día es hoy y a qué hora trabajas o estudias?", en: "Hi! What day is today and what time do you work or study?", hint: "Try: 'Hoy es... Trabajo a las...'", expect: ["a las", "a la", "trabajo", "estudio", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado", "domingo"], model: "Hoy es lunes y trabajo a las nueve." },
        { bot: "¿A qué hora comes el almuerzo?", en: "What time do you eat lunch?", hint: "Use 'Como a la una / a las dos.'", expect: ["como", "a la", "a las"], model: "Como a la una y media." },
        { bot: "¿Qué haces por la tarde y por la noche? Usa 'primero' y 'luego'.", en: "What do you do in the afternoon and at night? Use 'first' and 'then'.", hint: "Primero..., luego...", expect: ["primero", "luego", "después", "despues", "tarde", "noche"], model: "Primero camino un poco, luego cocino y descanso." },
        { bot: "¡Buena rutina! ¿Cuál es tu día favorito de la semana?", en: "Good routine! What is your favorite day of the week?", hint: "Mi día favorito es el sábado / viernes...", expect: ["lunes", "martes", "miércoles", "miercoles", "jueves", "viernes", "sábado", "sabado", "domingo"], model: "Mi día favorito es el sábado." }
      ]
    }
  },
  {
    day: 9, week: 2, title: "Reflexive Verbs (Your Actual Daily Routine)", minutes: "15–20 min",
    goal: "Describe waking up, showering, getting dressed, and going to bed like a native speaker.",
    grammar: [
      { rule: "What Is a Reflexive Verb?", detail: "Actions you do <strong>to yourself</strong> end in <code>-se</code> in the dictionary (<em>levantarse, ducharse</em>). Move the pronoun in front: <code>yo → me</code>, <code>tú → te</code>, <code>él/ella → se</code>, <code>nosotros → nos</code>, <code>ellos → se</code>.", examples: [["Me levanto a las siete.", "I get up at 7:00."], ["¿A qué hora te acuestas?", "What time do you go to bed?"]] },
      { rule: "Quick Stem Changes in Routine Verbs", detail: "<em>despertarse</em> (e→ie): <strong>me despierto</strong> · <em>acostarse</em> (o→ue): <strong>me acuesto</strong> · <em>vestirse</em> (e→i): <strong>me visto</strong>.", examples: [["Me despierto a las seis y media.", "I wake up at 6:30."], ["Me acuesto a las once.", "I go to bed at 11:00."]] }
    ],
    vocab: [
      { es: "despertarse (me despierto)", en: "to wake up", pron: "meh dehs-PYEHR-toh" },
      { es: "levantarse (me levanto)", en: "to get up", pron: "meh leh-BAHN-toh" },
      { es: "ducharse (me ducho)", en: "to shower", pron: "meh DOO-choh" },
      { es: "cepillarse los dientes", en: "to brush one's teeth", pron: "seh-pee-YAHR-seh lohs DYEHN-tehs" },
      { es: "vestirse (me visto)", en: "to get dressed", pron: "meh BEES-toh" },
      { es: "acostarse (me acuesto)", en: "to go to bed", pron: "meh ah-KWEHS-toh" },
      { es: "dormirse (me duermo)", en: "to fall asleep", pron: "meh DWEHR-moh" },
      { es: "rápido", en: "fast / quickly", pron: "RAH-pee-doh" }
    ],
    dialogue: [
      { who: "Andrés", es: "¿A qué hora te despiertas entre semana?", en: "What time do you wake up on weekdays?" },
      { who: "Tú", es: "Me despierto a las siete, me ducho y me visto rápido.", en: "I wake up at 7:00, I shower and get dressed fast." },
      { who: "Andrés", es: "¿Y por la noche? ¿Te acuestas tarde?", en: "And at night? Do you go to bed late?" },
      { who: "Tú", es: "A veces. Normalmente me acuesto a las once y me duermo pronto.", en: "Sometimes. Normally I go to bed at 11:00 and fall asleep soon." }
    ],
    exercises: [
      { type: "fill", q: "Yo ___ levanto a las siete. (reflexive pronoun)", ans: ["me"], exp: "yo → me." },
      { type: "fill", q: "¿A qué hora ___ acuestas tú?", ans: ["te"], exp: "tú → te." },
      { type: "mc", q: "Which means 'I wake up'?", opts: ["Me despierto", "Me desparto", "Te despierto"], ans: 0, exp: "despertarse has e→ie: me despierto." },
      { type: "fill", q: "Ella ___ ducha por la mañana.", ans: ["se"], exp: "ella → se." },
      { type: "fill", q: "Nosotros ___ vestimos rápido.", ans: ["nos"], exp: "nosotros → nos." }
    ],
    chat: {
      partner: "Andrés (Fitness Buddy)",
      intro: "Tell Andrés your real morning and bedtime routine using reflexive verbs!",
      turns: [
        { bot: "¡Hola! ¿A qué hora te despiertas y te levantas?", en: "Hi! What time do you wake up and get up?", hint: "Use 'Me despierto a las...' and 'Me levanto a las...'", expect: ["me despierto", "me levanto"], model: "Me despierto a las siete y me levanto a las siete y cuarto." },
        { bot: "¿Te duchas por la mañana o por la noche?", en: "Do you shower in the morning or at night?", hint: "Use 'Me ducho por la...'", expect: ["me ducho", "mañana", "manana", "noche"], model: "Me ducho por la mañana y me cepillo los dientes." },
        { bot: "¿Y por la noche, a qué hora te acuestas?", en: "And at night, what time do you go to bed?", hint: "Use 'Me acuesto a las...'", expect: ["me acuesto", "me duermo", "a las"], model: "Me acuesto a las once y me duermo rápido." },
        { bot: "¡Súper saludable! ¡Hasta mañana!", en: "Super healthy! See you tomorrow!", hint: "Say '¡Hasta mañana, Andrés!'", expect: ["mañana", "manana", "hasta", "gracias", "adiós", "adios"], model: "¡Hasta mañana, Andrés!" }
      ]
    }
  },
  {
    day: 10, week: 2, title: "Café, Food, Gustar, Querer & Poder", minutes: "15–20 min",
    goal: "Order anything at a café or restaurant politely and talk about what you like, want, and can do.",
    grammar: [
      { rule: "GUSTAR (Flipped Structure!)", detail: "Literally 'to be pleasing to'. Use <strong>gusta</strong> for singular nouns or verbs; <strong>gustan</strong> for plural nouns!<br/><code>Me / Te / Le / Nos / Les + gusta(n)</code>.", examples: [["Me gusta el café y me gusta cocinar.", "I like coffee and I like cooking."], ["¿Te gustan los tacos?", "Do you like tacos?"]] },
      { rule: "Querer (Want) & Poder (Can) + Infinitive", detail: "<strong>querer:</strong> quiero, quieres, quiere, queremos, quieren.<br/><strong>poder:</strong> puedo, puedes, puede, podemos, pueden.<br/><strong>Super-polite hack:</strong> Say <code>Quisiera...</code> ('I would like...').", examples: [["Quisiera un café con leche, por favor.", "I would like a latte, please."], ["¿Me puede traer la cuenta?", "Can you bring me the check?"]] }
    ],
    vocab: [
      { es: "Me gusta / Me gustan", en: "I like (sg.) / I like (pl.)", pron: "meh GOOS-tah / GOOS-tahn" },
      { es: "Quisiera...", en: "I would like... (very polite)", pron: "kee-SYEH-rah" },
      { es: "el desayuno / almuerzo / cena", en: "breakfast / lunch / dinner", pron: "deh-sah-YOO-noh / ahl-MWEHR-soh / SEH-nah" },
      { es: "el pan / el queso", en: "bread / cheese", pron: "pahn / KEH-soh" },
      { es: "el pollo / el pescado / el arroz", en: "chicken / fish / rice", pron: "POH-yoh / pehs-KAH-doh / ah-RROHS" },
      { es: "las frutas / las verduras", en: "fruits / vegetables", pron: "FROO-tahs / behr-DOO-rahs" },
      { es: "la cuenta, por favor", en: "the check, please", pron: "lah KWEHN-tah pohr fah-BOHR" },
      { es: "¿Algo más?", en: "Anything else?", pron: "AHL-goh mahs" }
    ],
    dialogue: [
      { who: "Mesero", es: "¡Buenas tardes! ¿Qué desea ordenar?", en: "Good afternoon! What would you like to order?" },
      { who: "Tú", es: "Buenas tardes. Quisiera un café con leche y un pan con queso, por favor.", en: "Good afternoon. I would like a coffee with milk and bread with cheese, please." },
      { who: "Mesero", es: "¡Claro! ¿Algo más?", en: "Of course! Anything else?" },
      { who: "Tú", es: "Un vaso de agua, por favor. ¿Me puede traer la cuenta después?", en: "A glass of water, please. Can you bring me the check afterward?" }
    ],
    exercises: [
      { type: "mc", q: "Me ___ las frutas.", opts: ["gusta", "gustan"], ans: 1, exp: "'las frutas' is plural → gustan." },
      { type: "mc", q: "No me ___ cocinar.", opts: ["gusta", "gustan"], ans: 0, exp: "Before a verb (infinitive), ALWAYS use singular 'gusta'." },
      { type: "fill", q: "I would like a tea → ___ un té, por favor.", ans: ["quisiera"], exp: "Quisiera = I would like (polite)." },
      { type: "fill", q: "¿___ pagar con tarjeta? (Can I)", ans: ["puedo"], exp: "yo + poder → puedo." },
      { type: "fill", q: "The check, please → La ___, por favor.", ans: ["cuenta"], exp: "la cuenta = the bill/check." }
    ],
    chat: {
      partner: "Mesero (Café Waiter)",
      intro: "Order food and drinks politely at a Spanish café, then ask for the check!",
      turns: [
        { bot: "¡Buenas tardes! Bienvenido al Café Sol. ¿Qué quisiera tomar?", en: "Good afternoon! Welcome to Café Sol. What would you like to drink?", hint: "Try: 'Quisiera un café / té / jugo / agua, por favor.'", expect: ["quisiera", "quiero", "café", "cafe", "agua", "té", "te", "jugo", "leche"], model: "Buenas tardes. Quisiera un café con leche, por favor." },
        { bot: "¡Perfecto! ¿Quiere algo de comer? Tenemos pan con queso, pollo y frutas.", en: "Perfect! Do you want something to eat? We have bread with cheese, chicken, and fruit.", hint: "Use 'Quiero...' or 'Me gustan las frutas...'", expect: ["quiero", "quisiera", "gusta", "gustan", "pan", "queso", "pollo", "frutas", "no"], model: "Sí, quiero pan con queso, por favor. Me gusta mucho el queso." },
        { bot: "Aquí tiene su pedido. ¿Desea algo más?", en: "Here is your order. Would you like anything else?", hint: "Ask for water or the check: 'No, gracias. La cuenta, por favor.'", expect: ["cuenta", "no", "gracias", "agua", "pagar"], model: "No, gracias. ¿Me puede traer la cuenta, por favor?" },
        { bot: "Son ocho dólares. ¡Muchas gracias y buen día!", en: "That's eight dollars. Thank you very much and have a nice day!", hint: "Say 'Muchas gracias, ¡hasta luego!'", expect: ["gracias", "luego", "adiós", "adios", "aquí", "aqui", "buen"], model: "Aquí tiene. ¡Muchas gracias, hasta luego!" }
      ]
    }
  },
  {
    day: 11, week: 2, title: "Simple Past (Pretérito) — Regular Verbs", minutes: "20 min",
    goal: "Unlock the Past Tense! Talk about completed actions from yesterday and last week.",
    grammar: [
      { rule: "Regular Pretérito Endings", detail: "<strong>-ar</strong> (<em>hablar</em>): habl<strong>é</strong>, habl<strong>aste</strong>, habl<strong>ó</strong>, habl<strong>amos</strong>, habl<strong>aron</strong>.<br/><strong>-er / -ir</strong> (<em>comer / vivir</em>): com<strong>í</strong>, com<strong>iste</strong>, com<strong>ió</strong>, com<strong>imos</strong>, com<strong>ieron</strong>.", examples: [["Ayer trabajé mucho y comí pasta.", "Yesterday I worked a lot and ate pasta."], ["¿Con quién hablaste anoche?", "Who did you talk to last night?"]] },
      { rule: "Watch Those Accents!", detail: "<code>hablo</code> = I speak (Present) vs. <code>habló</code> = he/she spoke (Past)! The accent completely changes who and when.", examples: [["Ella compró un libro ayer.", "She bought a book yesterday."], ["Nosotros caminamos en el parque.", "We walked in the park."]] }
    ],
    vocab: [
      { es: "ayer", en: "yesterday", pron: "ah-YEHR" },
      { es: "anoche", en: "last night", pron: "ah-NOH-cheh" },
      { es: "la semana pasada", en: "last week", pron: "lah seh-MAH-nah pah-SAH-dah" },
      { es: "trabajé / estudié", en: "I worked / I studied", pron: "trah-bah-HEH / ehs-too-DYEH" },
      { es: "comí / bebí", en: "I ate / I drank", pron: "koh-MEE / beh-BEE" },
      { es: "hablé / compré", en: "I spoke / I bought", pron: "ah-BLEH / kohm-PREH" },
      { es: "cociné / descansé", en: "I cooked / I rested", pron: "koh-see-NEH / dehs-kahn-SEH" },
      { es: "salí", en: "I went out / left", pron: "sah-LEE" }
    ],
    dialogue: [
      { who: "Valeria", es: "¡Hola! ¿Qué hiciste ayer? ¿Trabajaste?", en: "Hi! What did you do yesterday? Did you work?" },
      { who: "Tú", es: "Sí, trabajé hasta las cinco. Después caminé un poco y cociné arroz con pollo.", en: "Yes, I worked until 5:00. Afterward I walked a bit and cooked rice with chicken." },
      { who: "Valeria", es: "¡Qué bien! Yo compré fruta y hablé con mi mamá.", en: "Nice! I bought fruit and talked with my mom." },
      { who: "Tú", es: "¿Y descansaste anoche?", en: "And did you rest last night?" }
    ],
    exercises: [
      { type: "fill", q: "Ayer yo ___ en casa. (trabajar - past)", ans: ["trabajé", "trabaje"], exp: "yo + -ar past → -é (trabajé)." },
      { type: "fill", q: "Anoche nosotros ___ pizza. (comer - past)", ans: ["comimos"], exp: "nosotros + -er/-ir past → -imos." },
      { type: "fill", q: "¿Qué ___ tú ayer? (comprar - past)", ans: ["compraste"], exp: "tú + -ar past → -aste." },
      { type: "fill", q: "Ella ___ con su amigo. (hablar - past)", ans: ["habló", "hablo"], exp: "ella + -ar past → -ó (habló)." },
      { type: "fill", q: "Ellos ___ en Perú dos años. (vivir - past)", ans: ["vivieron"], exp: "ellos + -er/-ir past → -ieron." }
    ],
    chat: {
      partner: "Valeria (Catching Up)",
      intro: "Tell Valeria about yesterday using regular past-tense verbs (-é, -í)!",
      turns: [
        { bot: "¡Hola! ¿Trabajaste o estudiaste ayer?", en: "Hi! Did you work or study yesterday?", hint: "Use 'Ayer trabajé / estudié...'", expect: ["trabajé", "trabaje", "estudié", "estudie", "no", "sí", "si"], model: "Sí, ayer trabajé y también estudié español." },
        { bot: "¿Qué comiste y bebiste ayer?", en: "What did you eat and drink yesterday?", hint: "Use 'Comí...' and 'Bebí / Tomé...'", expect: ["comí", "comi", "bebí", "bebi", "tomé", "tome", "cociné", "cocine"], model: "Ayer comí pollo con arroz y bebí agua." },
        { bot: "¿Hablaste con algún amigo o compraste algo?", en: "Did you talk with a friend or buy anything?", hint: "Use 'Hablé con...' or 'Compré...'", expect: ["hablé", "hable", "compré", "compre", "no"], model: "Sí, hablé con mi amigo y compré café." },
        { bot: "¡Súper! ¿Descansaste bien anoche?", en: "Super! Did you rest well last night?", hint: "Use 'Sí, descansé bien' or 'No descansé mucho.'", expect: ["descansé", "descanse", "dormí", "dormi", "sí", "si", "no"], model: "Sí, anoche descansé muy bien." }
      ]
    }
  },
  {
    day: 12, week: 2, title: "Simple Past — Top 5 Lifesaver Irregulars", minutes: "20 min",
    goal: "Master the 5 irregular past verbs you will use in almost every real conversation.",
    grammar: [
      { rule: "The Big 5 (No Accent Marks!)", detail: "<strong>ir / ser</strong> (went / was): <strong>fui</strong>, fuiste, fue, fuimos, fueron<br/><strong>hacer</strong> (did/made): <strong>hice</strong>, hiciste, hizo, hicimos, hicieron<br/><strong>tener</strong> (had): <strong>tuve</strong>, tuviste, tuvo, tuvimos, tuvieron<br/><strong>estar</strong> (was): <strong>estuve</strong>, estuviste, estuvo, estuvimos, estuvieron<br/><strong>decir</strong> (said): <strong>dije</strong>, dijiste, dijo, dijimos, dijeron", examples: [["Ayer fui al supermercado e hice la cena.", "Yesterday I went to the supermarket and made dinner."], ["Tuve un día ocupado y estuve cansado.", "I had a busy day and was tired."]] }
    ],
    vocab: [
      { es: "fui / fuiste / fue", en: "I went-was / you went-was / he-she went-was", pron: "fwee / FWEES-teh / fweh" },
      { es: "hice / hiciste / hizo", en: "I did / you did / he-she did", pron: "EE-seh / ee-SEES-teh / EE-soh" },
      { es: "tuve / tuviste / tuvo", en: "I had / you had / he-she had", pron: "TOO-beh / too-BEES-teh / TOO-boh" },
      { es: "estuve / estuvo", en: "I was / it was (state/loc.)", pron: "ehs-TOO-beh / ehs-TOO-boh" },
      { es: "dije / dijo", en: "I said / he-she said", pron: "DEE-heh / DEE-hoh" },
      { es: "el fin de semana pasado", en: "last weekend", pron: "ehl feen deh seh-MAH-nah pah-SAH-doh" }
    ],
    dialogue: [
      { who: "Javier", es: "¿Qué hiciste el fin de semana pasado?", en: "What did you do last weekend?" },
      { who: "Tú", es: "El sábado fui al parque y el domingo estuve en casa.", en: "On Saturday I went to the park and on Sunday I was at home." },
      { who: "Javier", es: "¿Cómo estuvo el clima?", en: "How was the weather?" },
      { who: "Tú", es: "Estuvo muy bonito. Tuve un fin de semana excelente.", en: "It was very nice. I had an excellent weekend." }
    ],
    exercises: [
      { type: "fill", q: "Ayer yo ___ al gimnasio. (ir - past)", ans: ["fui"], exp: "yo + ir (past) → fui." },
      { type: "fill", q: "¿Qué ___ tú anoche? (hacer - past)", ans: ["hiciste"], exp: "tú + hacer (past) → hiciste." },
      { type: "fill", q: "Nosotros ___ en casa todo el día. (estar - past)", ans: ["estuvimos"], exp: "nosotros + estar (past) → estuvimos." },
      { type: "fill", q: "Ella ___ mucho trabajo ayer. (tener - past)", ans: ["tuvo"], exp: "ella + tener (past) → tuvo." },
      { type: "mc", q: "'Fue un buen día' means:", opts: ["It is a good day", "It was a good day", "I went a good day"], ans: 1, exp: "fue = past of both ser and ir." }
    ],
    chat: {
      partner: "Javier (Weekend Catch-Up)",
      intro: "Use fui, hice, tuve, estuve to tell Javier about your weekend!",
      turns: [
        { bot: "¡Hola! ¿A dónde fuiste el fin de semana pasado?", en: "Hi! Where did you go last weekend?", hint: "Use 'Fui a / al...'", expect: ["fui", "estuve", "casa", "parque", "restaurante", "tienda", "trabajo"], model: "El sábado fui al parque y a un restaurante." },
        { bot: "¿Qué hiciste allí?", en: "What did you do there?", hint: "Use 'Hice...', 'Comí...', 'Caminé...'", expect: ["hice", "comí", "comi", "caminé", "camine", "hablé", "hable", "descansé", "descanse", "vi"], model: "Caminé mucho y después hice la cena en casa." },
        { bot: "¿Cómo estuvo tu fin de semana? ¿Tuviste tiempo para descansar?", en: "How was your weekend? Did you have time to rest?", hint: "Use 'Estuvo bien / excelente' and 'Tuve tiempo.'", expect: ["estuvo", "fue", "tuve", "sí", "si", "no", "bien"], model: "Estuvo muy bien y tuve tiempo para descansar." },
        { bot: "¡Qué bueno! Me alegro mucho. ¡Nos vemos pronto!", en: "How nice! I'm very glad. See you soon!", hint: "Say '¡Gracias! Nos vemos.'", expect: ["gracias", "nos vemos", "luego", "pronto", "adiós", "adios"], model: "¡Gracias, Javier! Nos vemos pronto." }
      ]
    }
  },
  {
    day: 13, week: 2, title: "Storytelling: Talking About Yesterday", minutes: "15–20 min",
    goal: "Tell a smooth 5-sentence story about yesterday combining regular + irregular past + reflexive verbs.",
    grammar: [
      { rule: "Reflexives in the Past", detail: "Just combine <code>me / te / se</code> with the past ending! <strong>me levanté</strong> (I got up), <strong>me duché</strong> (I showered), <strong>me acosté</strong> (I went to bed).", examples: [["Ayer me levanté temprano y fui al trabajo.", "Yesterday I got up early and went to work."], ["Anoche me acosté a las diez.", "Last night I went to bed at 10:00."]] }
    ],
    vocab: [
      { es: "me levanté", en: "I got up", pron: "meh leh-bahn-TEH" },
      { es: "me duché", en: "I showered", pron: "meh doo-CHEH" },
      { es: "me acosté", en: "I went to bed", pron: "meh ah-kohs-TEH" },
      { es: "dormí bien / mal", en: "I slept well / badly", pron: "dohr-MEE byehn / mahl" },
      { es: "¿Cómo estuvo tu día?", en: "How was your day?", pron: "KOH-moh ehs-TOO-boh too DEE-ah" },
      { es: "al final", en: "in the end / finally", pron: "ahl fee-NAHL" }
    ],
    dialogue: [
      { who: "Clara", es: "¿Cómo estuvo tu día ayer?", en: "How was your day yesterday?" },
      { who: "Tú", es: "Estuvo ocupado. Primero me levanté a las siete y fui al trabajo.", en: "It was busy. First I got up at 7:00 and went to work." },
      { who: "Clara", es: "¿Y qué hiciste por la noche?", en: "And what did you do at night?" },
      { who: "Tú", es: "Comí en casa, estudié español veinte minutos y me acosté temprano.", en: "I ate at home, studied Spanish 20 minutes, and went to bed early." }
    ],
    exercises: [
      { type: "fill", q: "Yesterday I got up at 7 → Ayer ___ ___ a las siete.", ans: ["me levanté", "me levante"], exp: "me + levanté." },
      { type: "fill", q: "Last night I slept well → Anoche ___ bien. (dormir)", ans: ["dormí", "dormi"], exp: "yo + dormir (past) → dormí." },
      { type: "mc", q: "How do you ask 'How was your day?'", opts: ["¿Cómo está tu día?", "¿Cómo estuvo tu día?"], ans: 1, exp: "estuvo = past of estar." },
      { type: "fill", q: "Finally I rested → Al ___, descansé.", ans: ["final"], exp: "al final = finally / in the end." },
      { type: "fill", q: "Anoche yo ___ a las once. (acostarse)", ans: ["me acosté", "me acoste"], exp: "me acosté = I went to bed." }
    ],
    chat: {
      partner: "Clara (Close Friend)",
      intro: "Give Clara a full recap of your day yesterday from morning to night!",
      turns: [
        { bot: "¡Hola! ¿Cómo estuvo tu día ayer?", en: "Hi! How was your day yesterday?", hint: "Estuvo bien / ocupado / tranquilo...", expect: ["estuvo", "fue", "bien", "ocupado", "tranquilo", "bueno", "cansado"], model: "Hola, Clara. Estuvo bien, pero un poco ocupado." },
        { bot: "¿A qué hora te levantaste y qué hiciste por la mañana?", en: "What time did you get up and what did you do in the morning?", hint: "Me levanté a las..., tomé café, trabajé / fui a...", expect: ["levanté", "levante", "fui", "trabajé", "trabaje", "tomé", "tome", "desayuné", "desayune", "hice"], model: "Me levanté a las siete, tomé café y trabajé." },
        { bot: "¿Y por la tarde o noche?", en: "And in the afternoon or at night?", hint: "Después comí..., caminé..., estudié...", expect: ["comí", "comi", "cociné", "cocine", "estudié", "estudie", "descansé", "descanse", "vi", "fui"], model: "Por la noche cociné pasta y estudié español." },
        { bot: "¡Qué productivo! ¿Dormiste bien?", en: "How productive! Did you sleep well?", hint: "Sí, dormí bien / me acosté a las...", expect: ["dormí", "dormi", "acosté", "acoste", "sí", "si", "no", "bien"], model: "Sí, me acosté temprano y dormí muy bien." }
      ]
    }
  },
  {
    day: 14, week: 2, title: "Week 2 Review — Present + Past Combo", minutes: "20 min",
    goal: "Switch smoothly between your normal routine (Present) and what actually happened yesterday (Past).",
    grammar: [
      { rule: "Contrast Pattern: Normalmente... pero ayer...", detail: "This single bridge makes you sound intermediate immediately: <code>Normalmente [Present], pero ayer [Past].</code>", examples: [["Normalmente tomo café, pero ayer tomé té.", "Normally I drink coffee, but yesterday I drank tea."], ["Siempre trabajo en casa, pero ayer fui a la oficina.", "I always work at home, but yesterday I went to the office."]] }
    ],
    vocab: [
      { es: "normalmente", en: "normally / usually", pron: "nohr-mahl-MEHN-teh" },
      { es: "casi siempre", en: "almost always", pron: "KAH-see SYEHM-preh" },
      { es: "a veces", en: "sometimes", pron: "ah BEH-sehs" },
      { es: "pero ayer...", en: "but yesterday...", pron: "PEH-roh ah-YEHR" },
      { es: "diferente", en: "different", pron: "dee-feh-REHN-teh" }
    ],
    dialogue: [
      { who: "Tutor", es: "¿Qué comes normalmente en el desayuno?", en: "What do you normally eat for breakfast?" },
      { who: "Tú", es: "Normalmente como pan con queso, pero ayer comí frutas.", en: "Normally I eat bread with cheese, but yesterday I ate fruit." },
      { who: "Tutor", es: "¿Y siempre te levantas temprano?", en: "And do you always get up early?" },
      { who: "Tú", es: "Casi siempre me levanto a las siete, pero el domingo me levanté a las nueve.", en: "Almost always I get up at 7:00, but on Sunday I got up at 9:00." }
    ],
    exercises: [
      { type: "fill", q: "Normalmente bebo café, pero ayer ___ té. (beber)", ans: ["bebí", "bebi"], exp: "Present (bebo) → Past (bebí)." },
      { type: "fill", q: "Siempre voy al parque, pero ayer ___ al gimnasio. (ir)", ans: ["fui"], exp: "Present (voy) → Past (fui)." },
      { type: "fill", q: "Normalmente cocino, pero ayer ___ en un restaurante. (comer)", ans: ["comí", "comi"], exp: "Past of comer (yo) = comí." },
      { type: "mc", q: "Which mixes Present + Past correctly?", opts: ["Normalmente trabajé, pero ayer trabajo.", "Normalmente trabajo, pero ayer descansé."], ans: 1, exp: "Normalmente = Present; ayer = Past." },
      { type: "fill", q: "Casi siempre ___ a las diez, pero anoche me acosté tarde. (acostarse)", ans: ["me acuesto"], exp: "Present reflexive = me acuesto." }
    ],
    chat: {
      partner: "Sofía (Week 2 Review)",
      intro: "Practice contrasting Present vs. Past using 'Normalmente..., pero ayer...'!",
      turns: [
        { bot: "¡Felicidades por llegar al Día 14! Dime: ¿qué tomas normalmente vs. qué tomaste ayer?", en: "Congrats on reaching Day 14! Tell me: what do you normally drink vs. what did you drink yesterday?", hint: "Normalmente tomo..., pero ayer tomé...", expect: ["tomo", "bebo", "tomé", "tome", "bebí", "bebi"], model: "Normalmente tomo café, pero ayer tomé té." },
        { bot: "¡Excelente! Ahora igual con el trabajo o estudio: normalmente vs. ayer.", en: "Excellent! Now the same with work or study: normally vs. yesterday.", hint: "Normalmente trabajo/estudio..., pero ayer...", expect: ["trabajo", "estudio", "trabajé", "trabaje", "estudié", "estudie", "fui", "descansé", "descanse"], model: "Normalmente trabajo en casa, pero ayer fui a la oficina." },
        { bot: "¿Y tu hora de dormir? Normalmente vs. anoche.", en: "And your bedtime? Normally vs. last night.", hint: "Normalmente me acuesto..., pero anoche me acosté...", expect: ["acuesto", "acosté", "acoste", "duermo", "dormí", "dormi"], model: "Normalmente me acuesto a las diez, pero anoche me acosté a las doce." },
        { bot: "¡Increíble! Ya dominas Presente y Pasado. ¡Listo para el Futuro en la Semana 3!", en: "Incredible! You already master Present and Past. Ready for the Future in Week 3!", hint: "Say '¡Sí, estoy listo/lista!'", expect: ["sí", "si", "listo", "lista", "gracias", "claro"], model: "¡Sí, estoy listo para la Semana 3!" }
      ]
    }
  }
];
