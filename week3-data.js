window.SPANISH_WEEK_3 = [
  {
    day: 15, week: 3, title: "Near Future (ir + a + verb) — Plans & Goals", minutes: "15–20 min",
    goal: "Talk about tonight, tomorrow, and next week effortlessly using the #1 spoken future tense in Spanish.",
    grammar: [
      { rule: "The Easy Future Formula", detail: "<code>voy / vas / va / vamos / van + a + INFINITIVE</code>.<br/>You don't even conjugate the second verb! Native speakers use this 90% of the time in conversation.", examples: [["Voy a estudiar esta noche.", "I'm going to study tonight."], ["¿Qué vas a hacer mañana?", "What are you going to do tomorrow?"]] },
      { rule: "Mandatory Contraction: a + el = al", detail: "Never write or say <em>a el</em>! Always combine them into <strong>al</strong>. (<em>a la</em> stays separate.)", examples: [["Mañana voy al gimnasio.", "Tomorrow I'm going to the gym."], ["Vamos a la playa.", "We're going to the beach."]] }
    ],
    vocab: [
      { es: "voy a / vas a / va a", en: "I'm / you're / he-she's going to", pron: "boy ah / bahs ah / bah ah" },
      { es: "vamos a / van a", en: "we're / they're going to", pron: "BAH-mohs ah / bahn ah" },
      { es: "esta noche", en: "tonight", pron: "EHS-tah NOH-cheh" },
      { es: "mañana", en: "tomorrow", pron: "mah-NYAH-nah" },
      { es: "el fin de semana", en: "the weekend", pron: "ehl feen deh seh-MAH-nah" },
      { es: "la próxima semana", en: "next week", pron: "lah PROHK-see-mah seh-MAH-nah" },
      { es: "más tarde", en: "later", pron: "mahs TAR-deh" },
      { es: "viajar / descansar / salir", en: "to travel / to rest / to go out", pron: "byah-HAHR / dehs-kahn-SAHR / sah-LEER" }
    ],
    dialogue: [
      { who: "Luis", es: "¿Qué vas a hacer esta noche?", en: "What are you going to do tonight?" },
      { who: "Tú", es: "Voy a cocinar en casa y luego voy a ver una película.", en: "I'm going to cook at home and then I'm going to watch a movie." },
      { who: "Luis", es: "¡Qué buen plan! ¿Y mañana?", en: "What a good plan! And tomorrow?" },
      { who: "Tú", es: "Mañana voy al gimnasio y voy a estudiar español.", en: "Tomorrow I'm going to the gym and I'm going to study Spanish." }
    ],
    exercises: [
      { type: "fill", q: "Yo ___ ___ descansar hoy. (ir + a)", ans: ["voy a"], exp: "yo + ir + a → voy a." },
      { type: "fill", q: "Nosotros ___ ___ viajar en julio. (ir + a)", ans: ["vamos a"], exp: "nosotros + ir + a → vamos a." },
      { type: "mc", q: "Pick the correct sentence:", opts: ["Voy a el parque.", "Voy al parque."], ans: 1, exp: "a + el ALWAYS contracts to al." },
      { type: "fill", q: "¿Qué ___ ___ hacer mañana? (tú)", ans: ["vas a"], exp: "tú + ir + a → vas a." },
      { type: "fill", q: "Ellos ___ ___ comer pizza. (ir + a)", ans: ["van a"], exp: "ellos + ir + a → van a." }
    ],
    chat: {
      partner: "Luis (Planning the Weekend)",
      intro: "Tell Luis your plans for tonight, tomorrow, and this weekend using ir + a!",
      turns: [
        { bot: "¡Hola! ¿Qué vas a hacer esta noche?", en: "Hi! What are you going to do tonight?", hint: "Use 'Voy a [verb]...'", expect: ["voy a"], model: "Esta noche voy a cocinar y voy a descansar." },
        { bot: "¡Qué bien! ¿Y mañana por la mañana?", en: "Nice! And tomorrow morning?", hint: "Mañana voy a trabajar / estudiar / ir al...", expect: ["voy a", "voy al", "mañana", "manana"], model: "Mañana voy a trabajar y después voy al gimnasio." },
        { bot: "¿Vas a salir el fin de semana o vas a quedarte en casa?", en: "Are you going to go out this weekend or stay home?", hint: "Use 'Voy a salir' or 'Voy a descansar en casa.'", expect: ["voy a", "salir", "casa", "descansar", "ir", "comer"], model: "El sábado voy a salir con amigos y el domingo voy a descansar." },
        { bot: "¡Suena genial! ¡Que disfrutes!", en: "Sounds great! Enjoy!", hint: "Say '¡Gracias, Luis! Igualmente.'", expect: ["gracias", "igualmente", "luego", "adiós", "adios"], model: "¡Gracias, Luis! Igualmente." }
      ]
    }
  },
  {
    day: 16, week: 3, title: "The 3-Tense Time Machine (Past + Present + Future)", minutes: "20 min",
    goal: "Jump fluidly between Past, Present, and Future in a single real conversation!",
    grammar: [
      { rule: "The 3-Tense Blueprint", detail: "<strong>PAST (Ayer):</strong> <em>Ayer trabajé mucho y fui al parque.</em><br/><strong>PRESENT (Hoy):</strong> <em>Hoy estoy cansado, pero estudio español.</em><br/><strong>FUTURE (Mañana):</strong> <em>Mañana voy a descansar y voy a dormir más.</em>", examples: [["Ayer comí pasta, hoy como pollo y mañana voy a comer tacos.", "Yesterday I ate pasta, today I'm eating chicken, and tomorrow I'm going to eat tacos."]] }
    ],
    vocab: [
      { es: "ayer / hoy / mañana", en: "yesterday / today / tomorrow", pron: "ah-YEHR / oy / mah-NYAH-nah" },
      { es: "fui / voy / voy a ir", en: "I went / I go / I'm going to go", pron: "fwee / boy / boy ah eer" },
      { es: "hice / hago / voy a hacer", en: "I did / I do / I'm going to do", pron: "EE-seh / AH-goh / boy ah ah-SEHR" },
      { es: "comí / como / voy a comer", en: "I ate / I eat / I'm going to eat", pron: "koh-MEE / KOH-moh / boy ah koh-MEHR" },
      { es: "estuve / estoy / voy a estar", en: "I was / I am / I'm going to be", pron: "ehs-TOO-beh / ehs-TOY / boy ah ehs-TAHR" }
    ],
    dialogue: [
      { who: "Tutor", es: "Ayer, hoy y mañana — cuéntame sobre tu semana.", en: "Yesterday, today, and tomorrow — tell me about your week." },
      { who: "Tú", es: "Ayer fui a la oficina y trabajé ocho horas.", en: "Yesterday I went to the office and worked 8 hours." },
      { who: "Tutor", es: "¿Y hoy?", en: "And today?" },
      { who: "Tú", es: "Hoy estoy en casa, cocino tranquilo y mañana voy a salir con amigos.", en: "Today I'm at home, cooking calmly, and tomorrow I'm going to go out with friends." }
    ],
    exercises: [
      { type: "fill", q: "Ayer ___ (ir), hoy voy, mañana voy a ir.", ans: ["fui"], exp: "Past of ir (yo) = fui." },
      { type: "fill", q: "Ayer hice, hoy ___ (hacer), mañana voy a hacer.", ans: ["hago"], exp: "Present of hacer (yo) = hago." },
      { type: "fill", q: "Ayer estudié, hoy estudio, mañana ___ ___ estudiar.", ans: ["voy a"], exp: "Near future = voy a + infinitive." },
      { type: "mc", q: "Which 3-tense chain is 100% correct?", opts: ["Ayer como, hoy comí, mañana voy comer.", "Ayer comí, hoy como, mañana voy a comer."], ans: 1, exp: "comí (past) → como (present) → voy a comer (future)." },
      { type: "fill", q: "Ayer estuve ocupado, hoy ___ libre. (estar)", ans: ["estoy"], exp: "Present of estar (yo) = estoy." }
    ],
    chat: {
      partner: "Time Machine Coach",
      intro: "Answer in Past, Present, and Future — watch how naturally you switch tenses!",
      turns: [
        { bot: "¡Hola! Primero el PASADO: ¿qué hiciste ayer?", en: "Hi! First the PAST: what did you do yesterday?", hint: "Ayer trabajé / fui / comí / hice...", expect: ["fui", "hice", "comí", "comi", "trabajé", "trabaje", "estudié", "estudie", "estuve", "tuve"], model: "Ayer trabajé en casa y fui al supermercado." },
        { bot: "¡Bien! Ahora el PRESENTE: ¿cómo estás hoy y qué haces ahora?", en: "Good! Now the PRESENT: how are you today and what are you doing now?", hint: "Hoy estoy... y estudio / trabajo...", expect: ["estoy", "estudio", "trabajo", "descanso", "como", "hago"], model: "Hoy estoy feliz y estudio español." },
        { bot: "¡Súper! Ahora el FUTURO: ¿qué vas a hacer mañana?", en: "Super! Now the FUTURE: what are you going to do tomorrow?", hint: "Mañana voy a...", expect: ["voy a", "voy al"], model: "Mañana voy a caminar en el parque y voy a cocinar." },
        { bot: "¡Lo lograste! Acabas de hablar en Pasado, Presente y Futuro sin parar.", en: "You did it! You just spoke in Past, Present, and Future nonstop.", hint: "Celebrate: '¡Gracias! ¡Qué bien!'", expect: ["gracias", "bien", "genial", "feliz", "sí", "si"], model: "¡Muchas gracias! Estoy muy feliz." }
      ]
    }
  },
  {
    day: 17, week: 3, title: "Getting Around, Places & Hay", minutes: "15–20 min",
    goal: "Navigate any city, ask if something exists (hay), and understand directions.",
    grammar: [
      { rule: "HAY vs. ESTAR", detail: "<code>hay</code> = 'there is / there are' (general existence — never changes for plural!).<br/><code>estar</code> = where a <strong>specific</strong> place is located.", examples: [["¿Hay una farmacia cerca de aquí?", "Is there a pharmacy near here?"], ["¿Dónde está el baño?", "Where is the bathroom?"]] },
      { rule: "Two Must-Know Contractions", detail: "<code>a + el = al</code> · <code>de + el = del</code>.", examples: [["Está al lado del banco.", "It's next to the bank."], ["Voy al aeropuerto.", "I'm going to the airport."]] }
    ],
    vocab: [
      { es: "¿Hay...?", en: "Is there / Are there...?", pron: "eye" },
      { es: "¿Dónde está...?", en: "Where is...?", pron: "DOHN-deh ehs-TAH" },
      { es: "todo recto / derecho", en: "straight ahead", pron: "TOH-doh REHK-toh / deh-REH-choh" },
      { es: "a la derecha / a la izquierda", en: "to the right / to the left", pron: "deh-REH-chah / ees-KYEHR-dah" },
      { es: "cerca de / lejos de", en: "near / far from", pron: "SEHR-kah deh / LEH-hohs deh" },
      { es: "al lado de / en la esquina", en: "next to / on the corner", pron: "ahl LAH-doh deh / ehs-KEE-nah" },
      { es: "el banco / la farmacia / el baño", en: "bank / pharmacy / bathroom", pron: "BAHN-koh / fahr-MAH-syah / BAH-nyoh" },
      { es: "la estación / el supermercado", en: "station / supermarket", pron: "ehs-tah-SYOHN / soo-pehr-mehr-KAH-doh" }
    ],
    dialogue: [
      { who: "Tú", es: "Disculpe, ¿hay un banco cerca de aquí?", en: "Excuse me, is there a bank near here?" },
      { who: "Local", es: "Sí, siga todo recto dos calles y gire a la derecha.", en: "Yes, go straight ahead two blocks and turn right." },
      { who: "Tú", es: "¿Está lejos?", en: "Is it far?" },
      { who: "Local", es: "No, está muy cerca, al lado de la farmacia.", en: "No, it's very close, next to the pharmacy." }
    ],
    exercises: [
      { type: "mc", q: "Ask 'Is there a restaurant nearby?'", opts: ["¿Está un restaurante cerca?", "¿Hay un restaurante cerca?"], ans: 1, exp: "'Is there' = ¿Hay...?" },
      { type: "fill", q: "It is next to the hotel → Está al lado ___ hotel. (de + el)", ans: ["del"], exp: "de + el contracts to del." },
      { type: "fill", q: "Where is the bathroom? → ¿___ ___ el baño?", ans: ["dónde está", "donde esta"], exp: "Specific place = ¿Dónde está?" },
      { type: "mc", q: "'A la izquierda' means:", opts: ["To the right", "To the left", "Straight ahead"], ans: 1, exp: "izquierda = left; derecha = right." },
      { type: "fill", q: "Go straight → Siga todo ___.", ans: ["recto", "derecho"], exp: "todo recto / derecho = straight ahead." }
    ],
    chat: {
      partner: "Friendly Local in Town",
      intro: "Ask for a pharmacy, bank, or bathroom and understand the directions!",
      turns: [
        { bot: "¡Hola! Parece que buscas algo. ¿Te puedo ayudar?", en: "Hi! Looks like you're looking for something. Can I help you?", hint: "Ask: 'Disculpe, ¿hay una farmacia / un banco cerca?' or '¿Dónde está...?'", expect: ["hay", "dónde", "donde", "farmacia", "banco", "baño", "bano", "estación", "restaurante", "supermercado"], model: "Sí, disculpe. ¿Hay una farmacia cerca de aquí?" },
        { bot: "Sí, claro. Siga todo recto y gire a la derecha. Está en la esquina, al lado del banco.", en: "Yes, of course. Go straight and turn right. It's on the corner, next to the bank.", hint: "Ask if it's far or confirm: '¿Está lejos?' or '¿A la derecha?'", expect: ["lejos", "cerca", "derecha", "izquierda", "gracias", "recto", "lado"], model: "¿Está lejos o cerca?" },
        { bot: "Está muy cerca, a tres minutos caminando. ¿Necesitas algo más?", en: "It's very close, 3 minutes walking. Do you need anything else?", hint: "Ask where a café/bathroom is, or say 'No, muchas gracias.'", expect: ["no", "gracias", "dónde", "donde", "hay", "café", "cafe", "baño", "bano"], model: "No, muchas gracias. ¡Muy amable!" },
        { bot: "¡De nada! ¡Buen día!", en: "You're welcome! Have a good day!", hint: "Say '¡Igualmente, adiós!'", expect: ["igualmente", "gracias", "adiós", "adios", "luego", "buen"], model: "¡Igualmente, hasta luego!" }
      ]
    }
  },
  {
    day: 18, week: 3, title: "Polite Requests, Shopping & Prices", minutes: "15–20 min",
    goal: "Point at items (this/that), ask prices, pay by card or cash, and make polite requests.",
    grammar: [
      { rule: "This & That (Match Gender & Number)", detail: "<strong>this / these:</strong> <code>este / esta / estos / estas</code><br/><strong>that / those:</strong> <code>ese / esa / esos / esas</code>", examples: [["¿Cuánto cuesta esta camisa?", "How much does this shirt cost?"], ["¿Cuánto cuestan esos zapatos?", "How much do those shoes cost?"]] },
      { rule: "Polite Lifesavers", detail: "<code>¿Me puede ayudar?</code> (Can you help me?) · <code>¿Me puede repetir?</code> (Can you repeat?) · <code>Quisiera pagar.</code> (I'd like to pay.)", examples: [["¿Aceptan tarjeta o solo efectivo?", "Do you take card or only cash?"]] }
    ],
    vocab: [
      { es: "¿Cuánto cuesta / cuestan?", en: "How much is it / are they?", pron: "KWAHN-toh KWEHS-tah" },
      { es: "caro / barato", en: "expensive / cheap", pron: "KAH-roh / bah-RAH-toh" },
      { es: "¿Aceptan tarjeta?", en: "Do you take card?", pron: "ah-SEHP-tahn tar-HEH-tah" },
      { es: "en efectivo", en: "in cash", pron: "ehn eh-fehk-TEE-boh" },
      { es: "la camisa / la chaqueta", en: "shirt / jacket", pron: "kah-MEE-sah / chah-KEH-tah" },
      { es: "los zapatos / el recibo", en: "shoes / receipt", pron: "sah-PAH-tohs / reh-SEE-boh" },
      { es: "me lo llevo", en: "I'll take it!", pron: "meh loh YEH-boh" },
      { es: "solo estoy mirando", en: "I'm just looking", pron: "SOH-loh ehs-TOY mee-RAHN-doh" }
    ],
    dialogue: [
      { who: "Vendedor", es: "¡Buenas tardes! ¿En qué le puedo ayudar?", en: "Good afternoon! How can I help you?" },
      { who: "Tú", es: "Hola, ¿cuánto cuesta esta chaqueta negra?", en: "Hi, how much is this black jacket?" },
      { who: "Vendedor", es: "Cuesta cuarenta dólares. Es muy buena.", en: "It costs $40. It's very good." },
      { who: "Tú", es: "Perfecto, me la llevo. ¿Aceptan tarjeta?", en: "Perfect, I'll take it. Do you accept card?" }
    ],
    exercises: [
      { type: "fill", q: "___ camisa es bonita. (this - fem.)", ans: ["esta"], exp: "camisa is feminine → esta." },
      { type: "fill", q: "___ libro es barato. (this - masc.)", ans: ["este"], exp: "libro is masculine → este." },
      { type: "mc", q: "How do you ask the price of shoes (plural)?", opts: ["¿Cuánto cuesta estos zapatos?", "¿Cuánto cuestan estos zapatos?"], ans: 1, exp: "Plural item → cuestan." },
      { type: "fill", q: "Do you take card? → ¿Aceptan ___?", ans: ["tarjeta"], exp: "tarjeta = card." },
      { type: "mc", q: "'Solo estoy mirando' means:", opts: ["I want to buy it", "I'm just looking", "It's too expensive"], ans: 1, exp: "Super useful phrase in any store!" }
    ],
    chat: {
      partner: "Vendedor (Market Shopkeeper)",
      intro: "Browse a shop, ask the price of an item, decide if it's cheap/expensive, and pay!",
      turns: [
        { bot: "¡Hola! Bienvenido a mi tienda. Tenemos camisas, chaquetas y zapatos. ¿En qué te ayudo?", en: "Hi! Welcome to my store. We have shirts, jackets, and shoes. How can I help?", hint: "Ask: '¿Cuánto cuesta esta camisa / chaqueta?'", expect: ["cuánto", "cuanto", "cuesta", "cuestan", "camisa", "chaqueta", "zapatos", "mirando"], model: "Hola. ¿Cuánto cuesta esta chaqueta?" },
        { bot: "Esta chaqueta cuesta treinta y cinco dólares. ¿Te gusta?", en: "This jacket costs $35. Do you like it?", hint: "Say if it's cheap/expensive or 'Sí, me gusta / me la llevo.'", expect: ["gusta", "caro", "cara", "barato", "barata", "llevo", "sí", "si", "no", "quiero"], model: "Sí, me gusta y es barata. ¡Me la llevo!" },
        { bot: "¡Excelente elección! ¿Pagas con tarjeta o en efectivo?", en: "Excellent choice! Are you paying by card or cash?", hint: "Use 'Con tarjeta' or 'En efectivo.'", expect: ["tarjeta", "efectivo"], model: "Con tarjeta, por favor." },
        { bot: "Aquí tienes tu recibo. ¡Muchas gracias!", en: "Here is your receipt. Thank you very much!", hint: "Say '¡Gracias! Hasta luego.'", expect: ["gracias", "luego", "adiós", "adios"], model: "¡Muchas gracias! Hasta luego." }
      ]
    }
  },
  {
    day: 19, week: 3, title: "Connectors & Sounding Human (Not Robotic)", minutes: "15–20 min",
    goal: "Link your ideas smoothly and use natural Spanish fillers so conversations flow.",
    grammar: [
      { rule: "Glue Words", detail: "Instead of short choppy sentences, connect them with <code>pero</code> (but), <code>porque</code> (because), <code>entonces</code> (so/then), <code>por eso</code> (that's why), <code>además</code> (besides/also).", examples: [["Ayer llovió, por eso no salí.", "Yesterday it rained, that's why I didn't go out."], ["Me gusta viajar, además quiero aprender español.", "I like traveling, plus I want to learn Spanish."]] },
      { rule: "Natural Conversation Fillers", detail: "Buy yourself 2 seconds to think just like native speakers: <em>Bueno...</em> (Well...), <em>Pues...</em> (Well/So...), <em>A ver...</em> (Let's see...), <em>¡Claro!</em> (Of course!), <em>¡Qué bueno!</em> (How nice!).", examples: [["Pues, a ver... mañana voy a trabajar.", "Well, let's see... tomorrow I'm going to work."]] }
    ],
    vocab: [
      { es: "pero / porque", en: "but / because", pron: "PEH-roh / POHR-keh" },
      { es: "entonces / por eso", en: "so-then / that's why", pron: "ehn-TOHN-sehs / pohr EH-soh" },
      { es: "además", en: "also / besides", pron: "ah-deh-MAHS" },
      { es: "bueno... / pues...", en: "well... / so...", pron: "BWEH-noh / pwehs" },
      { es: "a ver...", en: "let's see...", pron: "ah behr" },
      { es: "¡claro!", en: "of course!", pron: "KLAH-roh" },
      { es: "¡qué bueno!", en: "how nice / awesome!", pron: "keh BWEH-noh" },
      { es: "en serio", en: "seriously / really", pron: "ehn SEH-ryoh" }
    ],
    dialogue: [
      { who: "Camila", es: "¿Vas a ir a la fiesta mañana?", en: "Are you going to the party tomorrow?" },
      { who: "Tú", es: "Bueno... quiero ir, pero tengo mucho trabajo.", en: "Well... I want to go, but I have a lot of work." },
      { who: "Camila", es: "Entiendo. ¿Y el sábado?", en: "I understand. And Saturday?" },
      { who: "Tú", es: "El sábado estoy libre, entonces vamos a cenar juntos. Además, tengo hambre.", en: "Saturday I'm free, so let's have dinner together. Besides, I'm hungry." }
    ],
    exercises: [
      { type: "mc", q: "Ayer llovió, ___ no salí.", opts: ["porque", "por eso", "pero"], ans: 1, exp: "por eso = that's why." },
      { type: "mc", q: "Me gusta el café, ___ no tomo café por la noche.", opts: ["pero", "porque", "además"], ans: 0, exp: "pero = but." },
      { type: "fill", q: "Estudio español ___ quiero viajar. (because)", ans: ["porque"], exp: "porque = because." },
      { type: "mc", q: "Need 2 seconds to think while speaking? Say:", opts: ["A ver... / Pues...", "Por eso..."], ans: 0, exp: "'A ver...' (Let's see...) and 'Pues...' sound super natural!" },
      { type: "fill", q: "Of course! → ¡___!", ans: ["claro"], exp: "¡Claro! = Of course!" }
    ],
    chat: {
      partner: "Camila (Chatty Friend)",
      intro: "Have a natural catch-up with Camila using at least 3 connectors or fillers!",
      turns: [
        { bot: "¡Hola! ¿Cómo va tu semana?", en: "Hi! How's your week going?", hint: "Start with 'Bueno...' or 'Pues...' + 'pero / porque'", expect: ["bueno", "pues", "pero", "porque", "bien", "ocupado", "ocupada"], model: "Pues, muy bien, pero un poco ocupada." },
        { bot: "¡En serio! ¿Por qué estás ocupado esta semana?", en: "Seriously! Why are you busy this week?", hint: "Use 'Porque...' and 'además...'", expect: ["porque", "además", "ademas", "entonces", "por eso", "trabajo", "estudio"], model: "Porque tengo mucho trabajo y además estudio español." },
        { bot: "¡Qué bueno que estudias español! ¿Vas a descansar el fin de semana?", en: "How nice that you're studying Spanish! Are you going to rest this weekend?", hint: "Use '¡Claro!' + 'entonces / por eso'", expect: ["claro", "sí", "si", "entonces", "por eso", "voy a", "descansar"], model: "¡Claro! Estoy cansado, por eso voy a descansar mucho." },
        { bot: "¡Perfecto! Hablamos pronto.", en: "Perfect! Talk soon.", hint: "Say '¡Claro! Hasta pronto.'", expect: ["claro", "pronto", "luego", "gracias", "adiós", "adios"], model: "¡Claro! Hablamos pronto, Camila." }
      ]
    }
  },
  {
    day: 20, week: 3, title: "Top Mistakes, Quick Fixes & Casual Texting", minutes: "15–20 min",
    goal: "Eliminate the top 6 English-to-Spanish traps and read casual Spanish texts like a pro.",
    grammar: [
      { rule: "The Top 6 Beginner Traps (Fixed!)", detail: "1. <s>Soy en casa</s> → <strong>Estoy en casa</strong> (location = estar)<br/>2. <s>Soy 25 años</s> → <strong>Tengo 25 años</strong> (age = tener)<br/>3. <s>Voy a el parque</s> → <strong>Voy al parque</strong> (a + el = al)<br/>4. <s>Me gusto la pizza</s> → <strong>Me gusta la pizza</strong> (agrees with pizza)<br/>5. <s>Ayer yo voy</s> → <strong>Ayer yo fui</strong> (past = pretérito)<br/>6. <s>Un negro perro</s> → <strong>Un perro negro</strong> (adjectives after noun)", examples: [["Tengo 30 años y estoy en casa.", "I'm 30 and I'm at home."], ["Me gusta el café negro.", "I like black coffee."]] },
      { rule: "Real-World Texting Shorthand", detail: "<code>q</code> = que · <code>tb</code> = también · <code>xq</code> = porque · <code>pf</code> = por favor · <code>ntp</code> = no te preocupes (no worries) · <code>tqm</code> = te quiero mucho.", examples: [["ntp, nos vemos mañana :)", "No worries, see you tomorrow :)"]] }
    ],
    vocab: [
      { es: "ntp (no te preocupes)", en: "no worries", pron: "noh teh preh-oh-KOO-pehs" },
      { es: "xq (porque)", en: "because (texting)", pron: "POHR-keh" },
      { es: "tb (también)", en: "also / too (texting)", pron: "tahm-BYEHN" },
      { es: "pf (por favor)", en: "please (texting)", pron: "pohr fah-BOHR" },
      { es: "un buen día", en: "a good day (bueno → buen before masc. sg.)", pron: "oon bwehn DEE-ah" },
      { es: "¡qué pena!", en: "what a shame / sorry!", pron: "keh PEH-nah" }
    ],
    dialogue: [
      { who: "Amigo (Text)", es: "Hola! Perdón xq llegué tarde ayer", en: "Hi! Sorry because I arrived late yesterday" },
      { who: "Tú", es: "ntp! Todo bien. ¿Vas al café hoy?", en: "No worries! All good. Going to the café today?" },
      { who: "Amigo (Text)", es: "Sí, voy a las 5. ¿Vienes tb?", en: "Yes, I'm going at 5. Coming too?" },
      { who: "Tú", es: "¡Claro! Nos vemos allí.", en: "Of course! See you there." }
    ],
    exercises: [
      { type: "mc", q: "Fix: 'Estoy de México y soy en España.'", opts: ["Soy de México y estoy en España.", "Soy de México y soy en España."], ans: 0, exp: "Origin = ser; Location = estar." },
      { type: "mc", q: "Fix: 'Me gustan el chocolate.'", opts: ["Me gusto el chocolate.", "Me gusta el chocolate."], ans: 1, exp: "el chocolate is singular → gusta." },
      { type: "fill", q: "Fix: 'Vamos a el cine.' → Vamos ___ cine.", ans: ["al"], exp: "a + el = al." },
      { type: "fill", q: "Fix: 'Él es 24 años.' → Él ___ 24 años.", ans: ["tiene"], exp: "Age uses tener." },
      { type: "mc", q: "What does 'ntp' mean in a Spanish text?", opts: ["No tengo pan", "No te preocupes (No worries)", "Nos toca pagar"], ans: 1, exp: "ntp = no te preocupes!" }
    ],
    chat: {
      partner: "Amigo (Text Chat)",
      intro: "Text casually with a Spanish-speaking friend and spot zero traps!",
      turns: [
        { bot: "¡Hola! Perdón xq no respondí ayer. Estuve muy ocupado.", en: "Hi! Sorry because I didn't reply yesterday. I was very busy.", hint: "Reply with 'ntp!' (no worries) or 'No te preocupes.'", expect: ["ntp", "preocupes", "bien", "problema", "tranquilo"], model: "¡ntp! Todo bien." },
        { bot: "Hoy voy al café a las cinco. ¿Quieres venir tb?", en: "Today I'm going to the café at 5. Want to come too?", hint: "Say '¡Claro! Voy a ir' or 'Sí, me gusta el café.'", expect: ["claro", "sí", "si", "voy", "quiero", "puedo", "no"], model: "¡Claro! Me gusta mucho ese café, voy a ir." },
        { bot: "Súper. ¿Dónde estás ahora?", en: "Super. Where are you right now?", hint: "Remember: ESTAR for location! 'Estoy en...'", expect: ["estoy"], model: "Ahora estoy en casa." },
        { bot: "¡Genial! Nos vemos al rato :)", en: "Great! See you in a bit :)", hint: "Say '¡Nos vemos!'", expect: ["nos vemos", "luego", "pronto", "adiós", "adios", "chao"], model: "¡Nos vemos a las cinco!" }
      ]
    }
  },
  {
    day: 21, week: 3, title: "Day 21: Final All-3-Tenses Survival Challenge", minutes: "20–25 min",
    goal: "Graduate! Prove to yourself that you can hold a real Spanish conversation across Past, Present, and Future.",
    grammar: [
      { rule: "You Made It — Your Complete A1 Toolkit", detail: "You can now: introduce yourself (<code>ser</code>), express mood/location (<code>estar</code>), state age/needs (<code>tener / tener que</code>), describe your routine (reflexives + time), order food & shop (<code>gustar, quisiera, puedo</code>), talk about <strong>yesterday</strong> (<em>pretérito</em>), and share <strong>future plans</strong> (<code>ir + a</code>)!", examples: [["Ayer trabajé mucho, hoy estoy orgulloso y mañana voy a seguir practicando.", "Yesterday I worked hard, today I'm proud, and tomorrow I'm going to keep practicing."]] }
    ],
    vocab: [
      { es: "orgulloso / orgullosa", en: "proud", pron: "ohr-goo-YOH-soh" },
      { es: "seguir practicando", en: "to keep practicing", pron: "seh-GEER prahk-tee-KAHN-doh" },
      { es: "¡Lo logré!", en: "I did it!", pron: "loh loh-GREH" },
      { es: "cada día", en: "each day", pron: "KAH-dah DEE-ah" },
      { es: "mejor", en: "better", pron: "meh-HOHR" }
    ],
    dialogue: [
      { who: "Tutor", es: "¡Felicidades por llegar al Día 21! ¿Cómo te sientes hoy?", en: "Congrats on reaching Day 21! How do you feel today?" },
      { who: "Tú", es: "Estoy muy feliz y orgulloso porque ya puedo hacer frases en español.", en: "I'm very happy and proud because I can already make sentences in Spanish." },
      { who: "Tutor", es: "¿Qué hiciste ayer y qué vas a hacer mañana?", en: "What did you do yesterday and what are you going to do tomorrow?" },
      { who: "Tú", es: "Ayer practiqué mucho y mañana voy a seguir hablando español.", en: "Yesterday I practiced a lot and tomorrow I'm going to keep speaking Spanish." }
    ],
    exercises: [
      { type: "fill", q: "Complete (Past): Ayer ___ (ir) a un restaurante.", ans: ["fui"], exp: "Past of ir = fui." },
      { type: "fill", q: "Complete (Present): Hoy ___ (estar) muy contento.", ans: ["estoy"], exp: "Present of estar = estoy." },
      { type: "fill", q: "Complete (Future): Mañana ___ ___ (estudiar) más.", ans: ["voy a"], exp: "Near future = voy a + infinitive." },
      { type: "fill", q: "Complete (Reflexive): Siempre ___ ___ a las siete. (levantarse)", ans: ["me levanto"], exp: "yo + levantarse = me levanto." },
      { type: "mc", q: "How do you say 'I did it!'?", opts: ["¡Lo logré!", "¡Lo logro!", "¡Voy a lograr!"], ans: 0, exp: "¡Lo logré! = I did it! (Pretérito)." }
    ],
    chat: {
      partner: "Graduation Coach (All-3-Tenses Final)",
      intro: "Your final graduation conversation! Mix Present, Past, Future, and connectors!",
      turns: [
        { bot: "¡Bienvenido al Día 21! Preséntate brevemente: nombre, origen, y cómo estás hoy.", en: "Welcome to Day 21! Briefly introduce yourself: name, origin, and how you are today.", hint: "Me llamo..., soy de..., hoy estoy...", expect: ["soy", "estoy", "me llamo"], model: "¡Hola! Me llamo Alex, soy de Canadá y hoy estoy muy feliz." },
        { bot: "Cuéntame sobre tu rutina diaria (usa un verbo reflexivo y una hora).", en: "Tell me about your daily routine (use a reflexive verb and a time).", hint: "Me levanto a las..., trabajo..., me acuesto...", expect: ["me levanto", "me despierto", "me ducho", "me acuesto", "a las"], model: "Normalmente me levanto a las siete, trabajo y por la noche descanso." },
        { bot: "Ahora el PASADO: ¿qué hiciste ayer?", en: "Now the PAST: what did you do yesterday?", hint: "Ayer fui / trabajé / comí / hice / estuve...", expect: ["fui", "hice", "comí", "comi", "trabajé", "trabaje", "estudié", "estudie", "estuve", "tuve"], model: "Ayer trabajé mucho, cociné pasta y dormí bien." },
        { bot: "Por último, el FUTURO: ¿qué vas a hacer mañana y la próxima semana?", en: "Finally, the FUTURE: what are you going to do tomorrow and next week?", hint: "Mañana voy a... porque...", expect: ["voy a", "voy al"], model: "Mañana voy a descansar y la próxima semana voy a seguir practicando español." }
      ]
    }
  }
];
