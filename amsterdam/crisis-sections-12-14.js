/* ═══════════════════════════════════════════════════════════════
   CRISIS DE VIVIENDA — Secciones 12–14: Propiedad, Suelo, Vacío
═══════════════════════════════════════════════════════════════ */

/* ── SECCIÓN 12 — ¿Quién es Tu Casero? ──────────────────────── */
registerSection(12, (lang) => {
  const isEN = lang === 'en';
  const isIT = lang === 'it';

  const t = {
    es: {
      act: 'Propiedad y Poder', num: 'Sección 13',
      title: '¿Quién es Tu Casero?',
      subtitle: 'El 44% de Ámsterdam vive en alquiler social —a la baja desde el pico del 54% en los 90. El resto se reparte entre propietarios, alquiler privado y fondos. Aquí el mapa.',
      intro: 'Cuando preguntas "¿de quién es este edificio?", en Ámsterdam la respuesta es siempre más complicada de lo que parece. Cuatro tipos de propietarios distintos con motivaciones opuestas compiten por el mismo suelo.',
      ownTitle: 'El reparto de Ámsterdam (~460.000 viviendas)',
      own: [
        { val: '44%', lbl: 'Woningcorporaties', desc: 'Asociaciones sin ánimo de lucro. ~200.000 viviendas en el municipio. Alquiler social regulado. Sin accionistas. Pico histórico: 54% en los 90.' },
        { val: '34%', lbl: 'Propietarios ocupantes', desc: 'Personas que compran para vivir. El grupo que más ha crecido desde los años 90, cuando el Estado promovió la compra.' },
        { val: '17%', lbl: 'Pequeños arrendadores', desc: 'Particulares con 1–3 pisos de inversión. Sector muy afectado por la Wet Betaalbare Huur 2024: muchos vendieron.' },
        { val: '5%', lbl: 'Fondos institucionales', desc: 'Vesteda, Bouwinvest, Syntrus Achmea. Propiedad de fondos de pensiones. ~20.000–25.000 viviendas. Alquiler de mercado.' },
      ],
      corpTitle: 'Las corporaties: caseros sin ánimo de lucro',
      corpBody: 'Una woningcorporatie no tiene accionistas. Sus beneficios no van a nadie: se reinvierten en el propio stock. Puede pedir préstamos muy baratos porque el Estado garantiza sus deudas a través del WSW (Waarborgfonds Sociale Woningbouw). Imagínalo como un aval del gobierno: si la corporatie no puede pagar, el Estado paga. Por eso los bancos le prestan a tipos casi de bono estatal.',
      corpBody2: 'El problema: las rentas sociales reguladas son demasiado bajas para cubrir el coste real de construir y mantener vivienda hoy. Las corporaties son ricas en activos (todos esos edificios) pero pobres en liquidez. Sin subvención pública y con los efectos de la verhuurdersheffing todavía frescos, muchas llevan años sin poder construir vivienda nueva de forma significativa.',
      top5: 'Las 5 grandes (región metropolitana)',
      corps: [
        ['Ymere', '~80.000 viviendas', '97% social'],
        ['Eigen Haard', '~68.000 viviendas', '95% social'],
        ['de Alliantie', '~55.000 viviendas', '95% social'],
        ['Rochdale', '~40.000 viviendas', '97% social'],
        ['Stadgenoot', '~32.000 viviendas', '95% social'],
      ],
      vestTitle: 'Vesteda: tu fondo de pensiones es tu casero',
      vestBody: 'Vesteda no es una corporatie. Es un fondo de inversión inmobiliaria privado, creado en 1999 como spin-off de ABN AMRO y Aegon. Hoy sus propietarios son los fondos de pensiones más grandes de los Países Bajos: APG (el fondo de los funcionarios), PGGM (el fondo de los trabajadores de la salud), Aegon.',
      vestBody2: 'Tradúcelo así: si eres enfermero o maestro en los Países Bajos, parte de tus ahorros de jubilación están invertidos en pisos de Ámsterdam. Esos pisos se alquilan a €1.000–1.800/mes. Los fondos necesitan una rentabilidad del 3–4% anual para poder pagarte la jubilación. Resultado: el fondo sube los alquileres hasta que la rentabilidad se cumple. La paradoja es perfecta: trabajas en un hospital, no puedes pagar el alquiler del piso que financia tu propia pensión.',
      vestBody3: 'Cuando en 2024 la Wet Betaalbare Huur reguló el alquiler de mercado, cientos de pisos de Vesteda cayeron bajo el precio máximo permitido. La respuesta de Vesteda: vender. No alquilar barato — vender. Los compradores son personas con ingresos altos. Los inquilinos anteriores, desplazados.',
      paradoxQ: 'Eres enfermero. Tu pensión está en Vesteda. Vesteda tiene un piso en tu barrio. No puedes pagarlo.',
    },
    it: {
      act: 'Proprietà e Potere', num: 'Sezione 13',
      title: 'Chi è il Tuo Padrone di Casa?',
      subtitle: 'Il 44% di Amsterdam vive in affitto sociale — in calo dal picco del 54% degli anni \'90. Il resto si divide tra proprietari, affitto privato e fondi.',
      intro: "Ad Amsterdam, quando chiedi 'di chi è questo edificio?', la risposta è sempre più complicata di quanto sembri. Quattro tipi di proprietari con motivazioni opposte competono per lo stesso suolo.",
      ownTitle: 'La ripartizione di Amsterdam (~460.000 abitazioni)',
      own: [
        { val: '44%', lbl: 'Woningcorporaties', desc: 'Associazioni senza scopo di lucro. ~200.000 abitazioni nel comune. Affitto sociale regolamentato. Senza azionisti. Picco storico: 54% negli anni \'90.' },
        { val: '34%', lbl: 'Proprietari occupanti', desc: "Persone che comprano per abitare. Il gruppo cresciuto di più dagli anni '90." },
        { val: '17%', lbl: 'Piccoli locatori', desc: "Privati con 1–3 appartamenti in affitto. Molto colpiti dalla Wet Betaalbare Huur 2024: molti hanno venduto." },
        { val: '5%', lbl: 'Fondi istituzionali', desc: 'Vesteda, Bouwinvest, Syntrus Achmea. Di proprietà di fondi pensione. Affitto di mercato.' },
      ],
      corpTitle: 'Le corporaties: padroni di casa senza scopo di lucro',
      corpBody: "Una woningcorporatie non ha azionisti. I suoi utili non vanno a nessuno: vengono reinvestiti nel patrimonio stesso. Può prendere in prestito a tassi molto bassi perché lo Stato garantisce i suoi debiti tramite il WSW. Se la corporatie non può pagare, paga lo Stato.",
      corpBody2: "Il problema: gli affitti sociali regolamentati sono troppo bassi per coprire il costo reale di costruire e mantenere abitazioni oggi. Le corporaties sono ricche di asset ma povere di liquidità. Senza sussidio pubblico, molte non riescono a costruire nuove abitazioni in modo significativo.",
      top5: 'Le 5 grandi (regione metropolitana)',
      corps: [
        ['Ymere', '~80.000 abitazioni', '97% sociale'],
        ['Eigen Haard', '~68.000 abitazioni', '95% sociale'],
        ['de Alliantie', '~55.000 abitazioni', '95% sociale'],
        ['Rochdale', '~40.000 abitazioni', '97% sociale'],
        ['Stadgenoot', '~32.000 abitazioni', '95% sociale'],
      ],
      vestTitle: 'Vesteda: il tuo fondo pensione è il tuo padrone di casa',
      vestBody: "Vesteda non è una corporatie. È un fondo d'investimento immobiliare privato. I suoi proprietari sono i maggiori fondi pensione olandesi: APG (fondo dei dipendenti pubblici), PGGM (fondo dei lavoratori della sanità), Aegon.",
      vestBody2: "Traduzione semplice: se sei infermiere o insegnante nei Paesi Bassi, parte dei tuoi risparmi pensionistici è investita in appartamenti ad Amsterdam. Quegli appartamenti si affittano a €1.000–1.800/mese. I fondi hanno bisogno di un rendimento del 3–4% annuo. Risultato: il fondo alza gli affitti fino a raggiungere quel rendimento. Paradosso perfetto: lavori in un ospedale, non puoi pagare l'affitto dell'appartamento che finanzia la tua pensione.",
      vestBody3: "Quando nel 2024 la Wet Betaalbare Huur regolamentò il mercato degli affitti, centinaia di appartamenti Vesteda caddero sotto il prezzo massimo consentito. La risposta di Vesteda: vendere, non affittare a prezzi calmierati.",
      paradoxQ: "Sei infermiere. La tua pensione è in Vesteda. Vesteda ha un appartamento nel tuo quartiere. Non puoi permettertelo.",
    },
    en: {
      act: 'Ownership and Power', num: 'Section 13',
      title: 'Who Is Your Landlord?',
      subtitle: '44% of Amsterdam lives in social rental housing — down from a peak of 54% in the 1990s. The rest is split between owner-occupiers, private rental and institutional funds.',
      intro: "When you ask 'who owns this building?' in Amsterdam, the answer is always more complicated than it looks. Four types of owner with opposing motivations compete for the same land.",
      ownTitle: 'How Amsterdam breaks down (~460,000 homes)',
      own: [
        { val: '44%', lbl: 'Woningcorporaties', desc: 'Non-profit associations. ~200,000 homes in the municipality. Regulated social rent. No shareholders. Historical peak: 54% in the 1990s.' },
        { val: '34%', lbl: 'Owner-occupiers', desc: "People who buy to live in. The group that grew most since the 1990s when the state promoted homeownership." },
        { val: '17%', lbl: 'Small private landlords', desc: 'Individuals with 1–3 investment flats. Hit hard by the 2024 Wet Betaalbare Huur: many have sold up.' },
        { val: '5%', lbl: 'Institutional funds', desc: 'Vesteda, Bouwinvest, Syntrus Achmea. Owned by pension funds. ~20,000–25,000 homes. Market-rate rental.' },
      ],
      corpTitle: 'The corporaties: non-profit landlords',
      corpBody: "A woningcorporatie has no shareholders. Its profits go to nobody: they are reinvested in the housing stock itself. It can borrow very cheaply because the state guarantees its debts through the WSW (Social Housing Guarantee Fund). Think of it as a government backstop: if the corporatie can't pay, the state pays. That's why banks lend to them at near-government-bond rates.",
      corpBody2: "The problem: regulated social rents are too low to cover the real cost of building and maintaining housing today. The corporaties are asset-rich (all those buildings) but cash-poor. Without public subsidy, and still recovering from the decade of verhuurdersheffing, many have been unable to build significant new social housing for years.",
      top5: 'The Big 5 (metropolitan region)',
      corps: [
        ['Ymere', '~80,000 homes', '97% social'],
        ['Eigen Haard', '~68,000 homes', '95% social'],
        ['de Alliantie', '~55,000 homes', '95% social'],
        ['Rochdale', '~40,000 homes', '97% social'],
        ['Stadgenoot', '~32,000 homes', '95% social'],
      ],
      vestTitle: 'Vesteda: your pension fund is your landlord',
      vestBody: "Vesteda is not a corporatie. It is a private real estate investment fund, created in 1999 as a spin-off from ABN AMRO and Aegon. Today its owners are the Netherlands' largest pension funds: APG (civil servants' fund), PGGM (healthcare workers' fund), Aegon.",
      vestBody2: "Put simply: if you are a nurse or a teacher in the Netherlands, part of your retirement savings is invested in Amsterdam flats. Those flats rent for €1,000–1,800 per month. The funds need a 3–4% annual return to be able to pay your pension. Result: the fund raises rents until the return target is met. The paradox is perfect: you work in a hospital, you can't afford the rent on the flat that funds your own pension.",
      vestBody3: "When the 2024 Wet Betaalbare Huur regulated the rental market, hundreds of Vesteda flats fell under the maximum permitted price. Vesteda's response: sell. Not rent cheaply — sell. The buyers are high-income households. The previous tenants, displaced.",
      paradoxQ: "You are a nurse. Your pension is in Vesteda. Vesteda owns a flat in your neighbourhood. You cannot afford it.",
    },
  }[lang];

  const corpRow = (name, stock, pct) => `
    <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 14px;border-bottom:1px solid var(--border);font-size:.85rem">
      <span style="font-family:var(--font-title);color:var(--dark-brown);font-weight:600">${name}</span>
      <span style="color:var(--text-muted)">${stock}</span>
      <span style="color:var(--terracotta);font-weight:600">${pct}</span>
    </div>`;

  return `
    <div class="section-hero">
      <div class="section-hero-inner">
        <div class="section-act">${t.act}</div>
        <div class="section-number">${t.num}</div>
        <h1 class="section-title">${t.title}</h1>
        <p class="section-subtitle">${t.subtitle}</p>
        ${sectionOrnament()}
      </div>
    </div>
    <div class="section-body">
      <p style="font-size:.95rem;line-height:1.75;color:var(--text-muted);max-width:700px;margin-bottom:36px">${t.intro}</p>

      <h3 style="font-family:var(--font-title);font-size:.9rem;letter-spacing:.1em;text-transform:uppercase;color:var(--copper);margin-bottom:20px">${t.ownTitle}</h3>
      <div class="laws-grid" style="margin-bottom:48px">
        ${t.own.map(o => `
          <div class="law-card law-historica">
            <div class="law-card-year">${o.val}</div>
            <div class="law-card-name">${o.lbl}</div>
            <div class="law-card-desc">${o.desc}</div>
          </div>`).join('')}
      </div>

      <div class="content-grid content-grid-2" style="margin-bottom:48px">
        <div class="text-block">
          <h3 style="font-family:var(--font-title);font-size:1.05rem;color:var(--dark-brown);margin-bottom:14px">${t.corpTitle}</h3>
          <p>${t.corpBody}</p>
          <p>${t.corpBody2}</p>
        </div>
        <div>
          <h4 style="font-family:var(--font-title);font-size:.75rem;letter-spacing:.12em;text-transform:uppercase;color:var(--copper);margin-bottom:12px">${t.top5}</h4>
          <div style="border:1px solid var(--border);border-radius:4px;overflow:hidden;background:var(--cream)">
            ${t.corps.map(c => corpRow(...c)).join('')}
          </div>
        </div>
      </div>

      <div class="highlight-box" style="max-width:860px">
        <h3>${t.vestTitle}</h3>
        <p>${t.vestBody}</p>
        <p>${t.vestBody2}</p>
        <p>${t.vestBody3}</p>
        ${pullQuote(t.paradoxQ)}
      </div>
    </div>`;
});

/* ── SECCIÓN 13 — El Suelo Manda ────────────────────────────── */
registerSection(13, (lang) => {
  const isEN = lang === 'en';
  const isIT = lang === 'it';
  const t = {
    es: {
      act: 'Propiedad y Poder', num: 'Sección 14',
      title: 'El Suelo Manda',
      subtitle: 'Ámsterdam es dueña del suelo bajo la mayoría de sus edificios. El canon del alquiler de ese suelo financió décadas de vivienda social. Ahora ese modelo se está agotando.',
      intro: 'Cuando compras un piso en Ámsterdam, muchas veces no estás comprando el suelo. Compras la estructura —la madera, el ladrillo, el techo— pero el suelo sigue siendo del Ayuntamiento. Es un sistema llamado erfpacht: arrendamiento enfitéutico. Y es la base de toda la política de vivienda de la ciudad.',
      howTitle: 'Cómo funciona el erfpacht, explicado simple',
      how1: 'Imagina que alquilas un piso y el dueño te dice que puedes hacer obras, cambiar la cocina, incluso vender el contrato a otra persona. Solo hay una condición: cada 50 años, recalculamos el precio del alquiler según el valor actual del suelo. Eso es el erfpacht.',
      how2: 'Empresa constructora quiere levantar oficinas en la Zuidas. Pide permiso al Ayuntamiento. El Ayuntamiento le cede el suelo en erfpacht: la empresa puede construir y usar el terreno, pero paga un canon anual. Cuando el contrato vence (50 años), el Ayuntamiento recalcula basándose en el precio de mercado actual del suelo. Si el suelo valía €500/m² en 1990 y vale €3.000/m² en 2040, el canon sube x6.',
      offTitle: 'La Zuidas como máquina de hacer dinero',
      off1: 'La Zuidas es el distrito financiero de Ámsterdam: ABN AMRO, ING, Deloitte, los bufetes de abogados más grandes del país, la World Trade Centre Amsterdam. Unas 500 hectáreas de oficinas y hoteles construidas sobre suelo del Ayuntamiento.',
      off2: 'Cada metro cuadrado de esa Zuidas paga un canon anual al Ayuntamiento. Los ingresos estimados de todo el erfpacht comercial de Ámsterdam rondan los €300–400 millones anuales. Ese dinero alimentó el vereveningsfonds que financiaba vivienda social nueva. El problema: la Zuidas ya está construida. No hay más parcelas. El grifo se está cerrando.',
      resTitle: 'El escándalo del erfpacht residencial',
      res1: 'El erfpacht comercial (oficinas) es controvertido pero calculable. El problema grave llegó con el erfpacht residencial. Muchísimos amsterdameses compraron un piso en los años 90-2000 sin entender del todo que el suelo bajo su edificio seguía siendo del Ayuntamiento y que el canon se revisaría.',
      res2: 'En 2018-2020, cuando venció el plazo de revisión de muchos contratos, el Ayuntamiento recalculó los cánones según el valor actual del suelo. Propietarios que pagaban €1.500/año de repente recibieron cartas con €8.000–15.000/año. Algunos no podían pagar. Otros intentaron vender y descubrieron que los bancos se negaban a dar hipotecas sobre pisos con canon incierto. Crisis política. El Ayuntamiento tuvo que revisar a la baja las nuevas tarifas tras la presión social.',
      q: 'El Ayuntamiento es el mayor terrateniente de Ámsterdam. Y como todos los terratenientes, cuando los precios suben, también sube lo que cobra.',
    },
    it: {
      act: 'Proprietà e Potere', num: 'Sezione 14',
      title: 'Il Suolo Comanda',
      subtitle: "Amsterdam è proprietaria del suolo sotto la maggior parte dei suoi edifici. Il canone di quel suolo ha finanziato decenni di edilizia sociale.",
      intro: "Quando compri un appartamento ad Amsterdam, spesso non stai comprando il suolo. Compri la struttura, ma il suolo rimane del Comune. È un sistema chiamato erfpacht: enfiteusi. Ed è la base di tutta la politica abitativa della città.",
      howTitle: "Come funziona l'erfpacht, spiegato semplicemente",
      how1: "Immagina di affittare un appartamento e il proprietario ti dice che puoi fare lavori, cambiare la cucina, persino vendere il contratto. C'è solo una condizione: ogni 50 anni, ricalcoliamo il prezzo in base al valore attuale del suolo. Questo è l'erfpacht.",
      how2: "Un'azienda costruttrice vuole erigere uffici alla Zuidas. Chiede il permesso al Comune. Il Comune cede il suolo in enfiteusi: l'azienda può costruire e usare il terreno, ma paga un canone annuale. Alla scadenza del contratto (50 anni), il Comune ricalcola in base al prezzo di mercato attuale.",
      offTitle: 'La Zuidas come macchina del denaro',
      off1: "La Zuidas è il distretto finanziario di Amsterdam: ABN AMRO, ING, Deloitte, i più grandi studi legali del paese. Circa 500 ettari di uffici e hotel costruiti su suolo comunale.",
      off2: "Ogni metro quadrato di quella Zuidas paga un canone annuale al Comune. I proventi stimati dell'erfpacht commerciale di Amsterdam si aggirano intorno ai €300–400 milioni annui. Quei soldi alimentavano il vereveningsfonds. Il problema: la Zuidas è già costruita. Non ci sono altri lotti. Il rubinetto si sta chiudendo.",
      resTitle: "Lo scandalo dell'erfpacht residenziale",
      res1: "Il problema grave è arrivato con l'erfpacht residenziale. Moltissimi amsterdamesi comprarono un appartamento negli anni '90-2000 senza capire del tutto che il suolo sotto il loro edificio era ancora del Comune.",
      res2: "Nel 2018-2020, alla scadenza dei contratti, il Comune ricalcolò i canoni secondo il valore attuale del suolo. Proprietari che pagavano €1.500/anno ricevettero all'improvviso lettere con €8.000–15.000/anno. Crisi politica. Il Comune dovette rivedere al ribasso le nuove tariffe dopo la pressione sociale.",
      q: "Il Comune è il più grande proprietario terriero di Amsterdam. E come tutti i proprietari terrieri, quando i prezzi salgono, aumenta anche quello che riscuote.",
    },
    en: {
      act: 'Ownership and Power', num: 'Section 14',
      title: 'The Ground Rules',
      subtitle: "Amsterdam owns the land beneath most of its buildings. The lease income from that land funded decades of social housing. Now that model is running out.",
      intro: "When you buy a flat in Amsterdam, you are often not buying the land. You buy the structure — the bricks, the timber, the roof — but the ground remains the city's. The system is called erfpacht: ground lease. And it is the foundation of the city's entire housing policy.",
      howTitle: 'How erfpacht works, explained simply',
      how1: "Imagine renting a flat where the owner says you can renovate, change the kitchen, even sell your contract to someone else. There is one condition: every 50 years, we recalculate the rent based on the current land value. That is erfpacht.",
      how2: "A developer wants to build offices on the Zuidas. They ask the city for permission. The city grants a ground lease: the developer can build and use the land, but pays an annual canon. When the contract expires (50 years), the city recalculates based on current market land values. If the land was worth €500/m² in 1990 and €3,000/m² in 2040, the canon rises sixfold.",
      offTitle: 'The Zuidas as a money machine',
      off1: "The Zuidas is Amsterdam's financial district: ABN AMRO, ING, Deloitte, the country's biggest law firms, Amsterdam's World Trade Centre. About 500 hectares of offices and hotels built on city-owned land.",
      off2: "Every square metre of the Zuidas pays an annual canon to the city. Total commercial erfpacht income in Amsterdam is estimated at €300–400 million per year. That money fed the vereveningsfonds that financed new social housing. The problem: the Zuidas is full. No more large plots. The tap is closing.",
      resTitle: 'The residential erfpacht scandal',
      res1: "Commercial erfpacht is controversial but predictable. The serious problem came with residential erfpacht. Many Amsterdammers bought flats in the 1990s and 2000s without fully understanding that the land beneath their building still belonged to the city, and that the canon would be revised.",
      res2: "In 2018-2020, when many contracts came up for revision, the city recalculated canons based on current land values. Homeowners paying €1,500/year suddenly received letters with €8,000–15,000/year. Some couldn't pay. Others tried to sell and found that banks refused to mortgage flats with uncertain future canon costs. Political crisis. The city was forced to revise the new rates downward after public pressure.",
      q: "The city is Amsterdam's largest landowner. And like all landowners, when prices rise, so does what they charge.",
    },
  }[lang];

  return `
    <div class="section-hero">
      <div class="section-hero-inner">
        <div class="section-act">${t.act}</div>
        <div class="section-number">${t.num}</div>
        <h1 class="section-title">${t.title}</h1>
        <p class="section-subtitle">${t.subtitle}</p>
        ${sectionOrnament()}
      </div>
    </div>
    <div class="section-body">
      <div class="content-grid content-grid-2" style="margin-bottom:44px">
        <div class="text-block">
          <h3 style="font-family:var(--font-title);font-size:1rem;color:var(--dark-brown);margin-bottom:14px">${t.howTitle}</h3>
          <p>${t.intro}</p>
          <p>${t.how1}</p>
          <p>${t.how2}</p>
        </div>
        <div>
          <div class="key-facts" style="grid-template-columns:1fr 1fr">
            ${keyFact('~80%', isEN ? 'city-owned land' : isIT ? 'suolo di proprietà comunale' : 'suelo de propiedad municipal')}
            ${keyFact('50 años', isEN ? 'canon review cycle' : isIT ? 'ciclo revisione canone' : 'ciclo de revisión del canon')}
            ${keyFact('€300–400M', isEN ? 'annual commercial canon' : isIT ? 'canone commerciale annuo' : 'canon comercial anual')}
            ${keyFact('500 ha', isEN ? 'Zuidas ground area' : isIT ? 'superficie Zuidas' : 'superficie Zuidas')}
          </div>
        </div>
      </div>

      <div class="content-grid content-grid-2">
        <div class="text-block">
          <h3 style="font-family:var(--font-title);font-size:1rem;color:var(--dark-brown);margin-bottom:14px">${t.offTitle}</h3>
          <p>${t.off1}</p>
          <p>${t.off2}</p>
        </div>
        <div class="text-block">
          <h3 style="font-family:var(--font-title);font-size:1rem;color:var(--dark-brown);margin-bottom:14px">${t.resTitle}</h3>
          <p>${t.res1}</p>
          <p>${t.res2}</p>
        </div>
      </div>
      <div style="max-width:780px;margin-top:36px">
        ${pullQuote(t.q)}
      </div>
    </div>`;
});

/* ── SECCIÓN 14 — Vacío, Okupa y Anti-Kraak ─────────────────── */
registerSection(14, (lang) => {
  const isEN = lang === 'en';
  const isIT = lang === 'it';

  const t = {
    es: {
      act: 'Propiedad y Poder', num: 'Sección 15',
      title: 'Vacío, Okupa y Anti-Kraak',
      subtitle: 'Ámsterdam tiene una larga historia de ocupación de edificios vacíos. Hoy el okupa es delito, pero ~15.000 personas viven en anti-kraak sin derechos como inquilinos.',
      intro: 'En una ciudad con 10 años de lista de espera para una vivienda social, la pregunta obvia es: ¿hay edificios vacíos? La respuesta es complicada. Muy pocas viviendas están vacías especulativamente. Pero sí hay cientos de edificios no residenciales —hospitales, escuelas, oficinas— esperando reconversión. Y ahí viven, en condiciones precarias, miles de personas.',
      leegTitle: '¿Cuántos edificios vacíos hay realmente?',
      leeg1: 'El mercado residencial de Ámsterdam tiene una tasa de vacancia de solo el ~2%: casi nada. En una ciudad normal, entre un 5-8% de viviendas están vacías en rotación —entre inquilinos, en venta, en reforma. En Ámsterdam, si una vivienda queda libre, se alquila en horas.',
      leeg2: 'Los edificios comerciales son otra historia. Las oficinas tienen ~5-6% de vacancia, cifra moderada. Donde hay vacío real es en el stock no residencial obsoleto: hospitales cerrados, iglesias, colegios abandonados, fábricas esperando permiso de conversión. Amsterdam tiene estimados entre 500-800 de estos edificios en espera activa.',
      leeg3: 'El mito del "millonario chino con el piso vacío": existe, especialmente en el canal belt (€1M+), pero es minoritario. El Ayuntamiento puede intervenir si un edificio residencial lleva más de 6 meses vacío —la Leegstandswet— pero la aplicación es débil.',
      kraakTitle: 'Historia del kraak: del movimiento al delito',
      tl: [
        ['1970s', 'Nace el movimiento okupa', 'Amsterdam tiene decenas de miles de trabajadores sin vivienda. Edificios corporativos vacíos, especulativos. Los activistas los ocupan. El kraken es legal si el edificio lleva más de 1 año vacío.'],
        ['1980', 'La coronación y las barricadas', 'El día de la coronación de la reina Beatrix, squatters y policía se enfrentan en pleno centro. Carros blindados en las calles de Amsterdam. El choque entre la crisis de vivienda y el estado es máximo.'],
        ['1990s–2000s', 'Declive gradual', 'Algunos edificios ocupados se legalizan, se convierten en centros culturales o vivienda cooperativa. El movimiento pierde fuerza. La ciudad va recuperando el centro.'],
        ['2010', 'El kraken se ilegaliza', 'La Wet Kraken en Leegstand convierte la ocupación en delito penal. El gobierno argumenta que hay instrumentos legales suficientes para gestionar el vacío. El movimiento lo considera una criminalización política.'],
        ['1997–2019', 'ADM: 22 años de resistencia', 'El antiguo astillero ADM en Westpoort es ocupado en 1997 por ~150 personas en caravanas y construcciones provisionales. En 2019, el propietario obtiene sentencia de desalojo. Desalojo polémico: muchos llevaban décadas viviendo allí.'],
      ],
      antTitle: 'Anti-kraak: vivir sin derechos',
      ant1: 'Cuando el kraken se ilegalizó, surgió un mercado alternativo: el anti-kraak. Funciona así: un propietario tiene un edificio vacío esperando reforma o permiso de construcción. En lugar de dejarlo completamente vacío —con el riesgo de vandalismo, ocupación ilegal, responsabilidad civil— contrata una agencia anti-kraak.',
      ant2: 'La agencia coloca "guardians" (guardianes) en el edificio: pagan entre €200-400/mes por una habitación. A cambio, mantienen el edificio habitado y visible. El contrato que firman NO es un contrato de alquiler. No tiene las protecciones de la ley de arrendamiento. El guardián puede ser expulsado con 4 semanas de aviso, sin causa necesaria.',
      ant3: 'Las agencias principales en los Países Bajos: Camelot Europe, NOOII, Ad Hoc, Zwerfkei. Estiman que hay entre 15.000-20.000 personas viviendo en anti-kraak en todo el país, de las cuales unas 3.000-5.000 en Amsterdam. Los edificios: ex hospitales, antiguas escuelas, conventos, edificios de oficinas, incluso barcos.',
      govTitle: 'El gobierno en 2025-26: ¿a favor o en contra?',
      gov1: 'La posición es ambigua. El gabinete Schoof (PVV, VVD, NSC, BBB, formado en 2024) está orientado a la desregulación y reducción de cargas a propietarios. No hay propuestas para regular el anti-kraak ni para reforzar los derechos de los guardianes.',
      gov2: 'Amsterdam municipio impulsa la reconversión de oficinas a viviendas como solución parcial: meta de convertir 500.000 m² de espacio comercial en apartamentos para 2030. Cada conversión cuesta entre €100.000-300.000 por piso. Técnicamente posible. Financieramente difícil sin subsidio.',
      gov3: 'En el parlamento, varios partidos (PvdA, SP, GroenLinks) han presentado propuestas para dar más derechos a los guardianes anti-kraak: mínimo 3 meses de aviso, protección contra desalojo sin causa. Ninguna ha prosperado en la coalición actual.',
      q: isEN ? 'In a city where the social housing wait is 10 years, sleeping in a former hospital under a contract you can lose in 4 weeks is what housing security looks like for thousands.'
         : isIT ? "In una città dove la lista d'attesa per l'edilizia sociale è di 10 anni, dormire in un ex ospedale con un contratto rescindibile in 4 settimane è quello che la sicurezza abitativa significa per migliaia di persone."
         : 'En una ciudad donde la lista de espera de vivienda social es 10 años, dormir en un antiguo hospital con un contrato que puedes perder en 4 semanas es lo que la seguridad habitacional significa para miles de personas.',
      f1: '~2%', f1l: isEN ? 'residential vacancy rate' : isIT ? "tasso di sfitto residenziale" : 'vacancia residencial',
      f2: '500–800', f2l: isEN ? 'non-residential bldgs awaiting conversion' : isIT ? 'edifici non residenziali in attesa' : 'edificios no residenciales en espera',
      f3: '15-20k', f3l: isEN ? 'anti-kraak residents (NL)' : isIT ? 'residenti anti-kraak (NL)' : 'residentes anti-kraak (NL)',
      f4: '€200–400', f4l: isEN ? 'monthly room fee (no tenant rights)' : isIT ? 'canone mensile (senza diritti)' : 'cuota mensual (sin derechos)',
    },
    it: { /* fallback to es handled via conditional above */ },
    en: { /* fallback to es handled via conditional above */ },
  };

  /* For it/en, swap top-level labels only — body text built inline with isEN/isIT */
  const act   = isEN ? 'Ownership and Power' : isIT ? 'Proprietà e Potere' : 'Propiedad y Poder';
  const num   = isEN ? 'Section 15' : isIT ? 'Sezione 15' : 'Sección 15';
  const title = isEN ? 'Empty, Squatted, Anti-Kraak' : isIT ? 'Vuoto, Occupato, Anti-Kraak' : 'Vacío, Okupa y Anti-Kraak';
  const sub   = isEN ? 'Amsterdam has a long tradition of occupying empty buildings. Today squatting is a crime, but ~15,000 people live in anti-kraak with no tenant rights.'
              : isIT ? "Amsterdam ha una lunga tradizione di occupazione di edifici vuoti. Oggi l'occupazione è reato, ma ~15.000 persone vivono in anti-kraak senza diritti di affittuario."
              : t.es.subtitle;

  const intro = isEN
    ? "In a city with a 10-year social housing waiting list, the obvious question is: are there empty buildings? The answer is complicated. Very few residential properties sit empty speculatively. But there are hundreds of non-residential buildings — hospitals, schools, offices — awaiting conversion. And thousands of people live in them under precarious conditions."
    : isIT
    ? "In una città con 10 anni di lista d'attesa per l'edilizia sociale, la domanda ovvia è: ci sono edifici vuoti? La risposta è complicata. Pochissime abitazioni sono vuote in modo speculativo. Ma ci sono centinaia di edifici non residenziali in attesa di riconversione, e migliaia di persone vi abitano in condizioni precarie."
    : t.es.intro;

  const leeg1 = isEN
    ? "Amsterdam's residential vacancy rate is only ~2%: almost nothing. In a normal city, 5–8% of homes are empty at any time — between tenants, on sale, under renovation. In Amsterdam, if a home becomes free, it is rented within hours."
    : isIT ? "Il tasso di sfitto residenziale di Amsterdam è solo ~2%: quasi nulla. In una città normale, il 5–8% delle abitazioni è vuoto in qualsiasi momento. Ad Amsterdam, se un'abitazione si libera, viene affittata in poche ore."
    : t.es.leeg1;

  const leeg2 = isEN
    ? "Commercial buildings are a different story. Offices have ~5–6% vacancy — moderate. The real emptiness is in obsolete non-residential stock: closed hospitals, churches, abandoned schools, factories awaiting conversion permits. Amsterdam has an estimated 500–800 such buildings in active limbo."
    : isIT ? "Gli edifici commerciali sono un'altra storia. Gli uffici hanno una vacanza del ~5–6%. Il vuoto reale è nel patrimonio non residenziale obsoleto: ospedali chiusi, chiese, scuole abbandonate in attesa di permessi di conversione."
    : t.es.leeg2;

  const tl = isEN ? [
    ['1970s', 'The squatting movement is born', "Amsterdam has tens of thousands of workers without housing. Corporate buildings sit empty speculatively. Activists occupy them. Squatting is legal if a building has been empty for more than a year."],
    ['1980', 'Coronation Day and the barricades', "On Queen Beatrix's coronation day, squatters and police clash in the city centre. Armoured vehicles in Amsterdam's streets. The collision between the housing crisis and the state at its most extreme."],
    ['1990s–2000s', 'Gradual decline', "Some occupied buildings are legalised, converted into cultural centres or cooperative housing. The movement loses momentum as the city recovers its centre."],
    ['2010', 'Squatting is criminalised', "The Wet Kraken en Leegstand makes occupation a criminal offence. The government argues there are sufficient legal tools to manage vacancy. The movement calls it political criminalisation."],
    ['1997–2019', 'ADM: 22 years of resistance', "The former ADM shipyard in Westpoort is occupied in 1997 by ~150 people in caravans and improvised structures. In 2019, the owner obtains an eviction order. Controversial: many residents had lived there for decades."],
  ] : isIT ? [
    ['Anni \'70', 'Nasce il movimento squat', "Amsterdam ha decine di migliaia di lavoratori senza casa. Edifici corporativi vuoti. Gli attivisti li occupano. Il kraken è legale se l'edificio è vuoto da più di un anno."],
    ['1980', 'Giorno dell\'incoronazione e barricate', "Il giorno dell'incoronazione della regina Beatrix, squatters e polizia si scontrano in centro. Veicoli blindati per le strade di Amsterdam."],
    ['Anni \'90–2000', 'Declino graduale', "Alcuni edifici occupati vengono legalizzati, convertiti in centri culturali o edilizia cooperativa."],
    ['2010', 'Il kraken diventa reato', "La Wet Kraken en Leegstand rende l'occupazione un reato penale."],
    ['1997–2019', 'ADM: 22 anni di resistenza', "L'ex cantiere ADM a Westpoort viene occupato nel 1997 da ~150 persone. Nel 2019, il proprietario ottiene l'ordine di sgombero."],
  ] : t.es.tl;

  const ant1 = isEN
    ? "When squatting was criminalised, an alternative market emerged: anti-kraak. It works like this: an owner has an empty building awaiting renovation or planning permission. Rather than leaving it completely empty — with the risks of vandalism, illegal occupation, liability — they contract an anti-kraak agency."
    : isIT ? "Quando il kraken fu criminalizzato, emerse un mercato alternativo: l'anti-kraak. Un proprietario ha un edificio vuoto in attesa di ristrutturazione. Invece di lasciarlo completamente vuoto, assume un'agenzia anti-kraak."
    : t.es.ant1;

  const ant2 = isEN
    ? "The agency places 'guardians' in the building: they pay €200–400/month for a room. In return, they keep the building occupied and visible. The contract they sign is NOT a rental agreement. It has none of the protections of tenancy law. The guardian can be removed with 4 weeks' notice, no reason required."
    : isIT ? "L'agenzia colloca 'guardiani' nell'edificio: pagano €200–400/mese per una stanza. Il contratto che firmano NON è un contratto di locazione. Il guardiano può essere rimosso con 4 settimane di preavviso, senza bisogno di motivazione."
    : t.es.ant2;

  const gov1 = isEN
    ? "The position is ambiguous. The Schoof cabinet (PVV-led, formed 2024) is oriented towards deregulation and reducing burdens on property owners. No proposals to regulate anti-kraak or strengthen guardians' rights."
    : isIT ? "La posizione è ambigua. Il gabinetto Schoof (guida PVV, formato nel 2024) è orientato alla deregolamentazione. Nessuna proposta per regolare l'anti-kraak o rafforzare i diritti dei guardiani."
    : t.es.gov1;

  const gov2 = isEN
    ? "Amsterdam city hall is pushing office-to-home conversion: target of converting 500,000 m² of commercial space to apartments by 2030. Each conversion costs €100,000–300,000 per flat. Technically feasible. Financially very hard without subsidy."
    : isIT ? "Il Comune di Amsterdam spinge per la riconversione uffici-abitazioni: obiettivo 500.000 m² di spazio commerciale convertito in appartamenti entro il 2030. Ogni conversione costa €100.000–300.000 per appartamento."
    : t.es.gov2;

  return `
    <div class="section-hero">
      <div class="section-hero-inner">
        <div class="section-act">${act}</div>
        <div class="section-number">${num}</div>
        <h1 class="section-title">${title}</h1>
        <p class="section-subtitle">${sub}</p>
        ${sectionOrnament()}
      </div>
    </div>
    <div class="section-body">
      <p style="font-size:.95rem;line-height:1.75;color:var(--text-muted);max-width:700px;margin-bottom:36px">${intro}</p>

      <div class="key-facts" style="grid-template-columns:repeat(4,1fr);max-width:860px;margin-bottom:44px">
        ${keyFact(t.es.f1, t.es.f1l)}${keyFact(t.es.f2, t.es.f2l)}
        ${keyFact(t.es.f3, t.es.f3l)}${keyFact(t.es.f4, t.es.f4l)}
      </div>

      <div class="content-grid content-grid-2" style="margin-bottom:44px">
        <div class="text-block">
          <h3 style="font-family:var(--font-title);font-size:1rem;color:var(--dark-brown);margin-bottom:14px">${isEN ? 'How many empty buildings are there really?' : isIT ? 'Quanti edifici vuoti ci sono davvero?' : t.es.leegTitle}</h3>
          <p>${leeg1}</p>
          <p>${leeg2}</p>
          <p>${isEN ? "The myth of the 'Chinese millionaire's empty flat': it exists, especially in the canal belt (€1M+), but it is a minority phenomenon. The city can intervene if a residential building has been empty for more than 6 months — the Leegstandswet — but enforcement is weak." : isIT ? "Il mito del 'cinese milionario con l'appartamento vuoto': esiste, soprattutto nel canal belt, ma è minoritario. Il Comune può intervenire se un edificio residenziale è vuoto da più di 6 mesi." : t.es.leeg3}</p>
        </div>
        <div class="timeline">
          ${tl.map(([d,ti,de]) => timelineItem(d,ti,de)).join('')}
        </div>
      </div>

      <div class="content-grid content-grid-2">
        <div class="text-block">
          <h3 style="font-family:var(--font-title);font-size:1rem;color:var(--dark-brown);margin-bottom:14px">${isEN ? 'Anti-kraak: living without rights' : isIT ? 'Anti-kraak: vivere senza diritti' : t.es.antTitle}</h3>
          <p>${ant1}</p>
          <p>${ant2}</p>
          <p>${isEN ? "Main agencies in the Netherlands: Camelot Europe, NOOII, Ad Hoc, Zwerfkei. Estimated 15,000–20,000 people living anti-kraak nationally; roughly 3,000–5,000 in Amsterdam. The buildings: former hospitals, schools, convents, office blocks, even ships." : isIT ? "Principali agenzie: Camelot Europe, NOOII, Ad Hoc, Zwerfkei. Stimati 15.000–20.000 persone in anti-kraak a livello nazionale; circa 3.000–5.000 ad Amsterdam." : t.es.ant3}</p>
        </div>
        <div class="text-block">
          <h3 style="font-family:var(--font-title);font-size:1rem;color:var(--dark-brown);margin-bottom:14px">${isEN ? 'The government in 2025–26' : isIT ? 'Il governo nel 2025–26' : t.es.govTitle}</h3>
          <p>${gov1}</p>
          <p>${gov2}</p>
          <p>${isEN ? "In parliament, several parties (PvdA, SP, GroenLinks) have proposed giving anti-kraak guardians more rights: minimum 3 months' notice, protection against eviction without cause. None have succeeded in the current coalition." : isIT ? "In parlamento, diversi partiti hanno proposto di dare più diritti ai guardiani anti-kraak. Nessuna proposta è riuscita nella coalizione attuale." : t.es.gov3}</p>
        </div>
      </div>
      <div style="max-width:780px;margin-top:36px">
        ${pullQuote(t.es.q)}
      </div>
    </div>`;
});
