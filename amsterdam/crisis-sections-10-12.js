/* ═══════════════════════════════════════════════════════════════
   CRISIS DE VIVIENDA — Secciones 9–11: Leyes y Futuro
═══════════════════════════════════════════════════════════════ */

/* ── SECCIÓN 9 — Leyes y Planes: 1901–2026 ──────────────────── */
registerSection(9, (lang) => {
  const t = {
    es: {
      act: 'Leyes y Futuro', num: 'Sección 10',
      title: 'Leyes y Planes: 1901–2026',
      subtitle: 'Ciento veinticinco años de política de vivienda neerlandesa en una línea del tiempo. Qué funcionó, qué falló y qué se propone.',
      intro: 'La legislación neerlandesa de vivienda refleja los vaivenes ideológicos del país: del Estado constructor al mercado liberalizado, y de vuelta a la regulación. Esta cronología muestra cómo cada ley respondía a la anterior —y cómo a veces la deshacía.',
      sLabel: lang === 'it' ? 'Stato' : 'Estado',
    },
    it: {
      act: 'Leggi e Futuro', num: 'Sezione 10',
      title: 'Leggi e Piani: 1901–2026',
      subtitle: 'Centoventicinque anni di politica abitativa olandese in una linea del tempo. Cosa ha funzionato, cosa ha fallito, cosa si propone.',
      intro: "La legislazione olandese sull'abitazione riflette le oscillazioni ideologiche del paese: dallo Stato costruttore al mercato liberalizzato, e di nuovo alla regolamentazione.",
      sLabel: 'Stato',
    },
    en: {
      act: 'Laws and Future', num: 'Section 10',
      title: 'Laws and Plans: 1901–2026',
      subtitle: 'One hundred and twenty-five years of Dutch housing policy in a timeline. What worked, what failed and what is proposed.',
      intro: 'Dutch housing legislation reflects the country\'s ideological pendulum swings: from the builder state to the liberalised market, and back to regulation. This timeline shows how each law responded to the previous one — and sometimes undid it.',
      sLabel: 'Status',
    },
  }[lang];

  const isEN = lang === 'en';
  const isIT = lang === 'it';

  /* law(year, name, status, desc_es, desc_it, desc_en) */
  const laws = [
    lawCard('1901', 'Woningwet', 'historica',
      isEN ? 'First national housing regulation. Mandatory building codes, municipal housing finance, legal framework for woningcorporaties. Foundation of the entire Dutch housing system.' :
      isIT ? "Prima regolamentazione abitativa nazionale. Codici edilizi obbligatori, finanziamento municipale, quadro giuridico per le woningcorporaties. Fondamento dell'intero sistema." :
      'Primera regulación habitacional nacional. Códigos de construcción, financiación municipal, marco legal para las woningcorporaties. Fundamento de todo el sistema neerlandés.'),
    lawCard('1947', 'Woonruimtewet', 'historica',
      isEN ? 'Post-war housing distribution law. Municipal powers to allocate scarce housing, control rents and requisition empty properties. Response to the post-WWII housing catastrophe.' :
      isIT ? "Legge post-bellica sulla distribuzione degli alloggi. Poteri comunali per allocare abitazioni scarse, controllare gli affitti e requisire proprietà vuote." :
      'Ley de distribución de vivienda post-bélica. Poderes municipales para asignar vivienda escasa, controlar alquileres y requisar propiedades vacías.'),
    lawCard('1989', "Nota Volkshuisvesting in de jaren '90", 'historica',
      isEN ? "Minister Heerma's policy note announcing the state's withdrawal from housing finance. Corporaties to become financially independent. End of direct construction subsidies." :
      isIT ? "La nota del ministro Heerma che annuncia il ritiro dello Stato dal finanziamento dell'edilizia. Le corporaties devono diventare finanziariamente indipendenti." :
      'Nota del ministro Heerma anunciando la retirada del Estado de la financiación de vivienda. Las corporaties deben ser independientes. Fin de las subvenciones directas.'),
    lawCard('1995', 'Bruteringsakkoord', 'historica',
      isEN ? "Government debts and subsidies mutually cancelled. Corporaties fully independent from public finance. Watershed moment: the state exits housing for good." :
      isIT ? "Debiti e sussidi statali cancellati reciprocamente. Le corporaties completamente indipendenti dal finanziamento pubblico." :
      'Deudas y subvenciones canceladas mutuamente. Las corporaties pasan a ser completamente independientes. El Estado sale definitivamente de la vivienda.'),
    lawCard('2013', 'Verhuurdersheffing', 'abolida',
      isEN ? 'Wealth tax on woningcorporaties proportional to portfolio size. Forced corporaties to sell homes to pay the tax, channelling stock to private investors. Abolished in 2023 — too late.' :
      isIT ? "Imposta patrimoniale sulle woningcorporaties proporzionale al portafoglio. Costrinse le corporaties a vendere case per pagare l'imposta. Abolita nel 2023 — troppo tardi." :
      'Impuesto patrimonial sobre las corporaties proporcional al tamaño de la cartera. Obligó a las corporaties a vender viviendas para pagarlo. Abolida en 2023 —demasiado tarde.'),
    lawCard('2015', 'Woningwet (revisada)', 'vigente',
      isEN ? "Revised housing law restricting woningcorporaties to their core mission: social housing only. Prohibited commercial activities. Intended to refocus, but reduced financial flexibility at the wrong moment." :
      isIT ? "Legge sull'edilizia rivista che limita le woningcorporaties alla loro missione principale: solo edilizia sociale. Vietate le attività commerciali." :
      'Ley de vivienda revisada que restringe las corporaties a su misión principal: solo vivienda social. Se prohíben las actividades comerciales.'),
    lawCard('2022', 'Programma Woningbouw 900.000', 'vigente',
      isEN ? 'National programme to build 900,000 new homes by 2030, prioritising affordable housing. Ambitious target; construction sector doubts viability given costs and regulatory barriers.' :
      isIT ? "Programma nazionale per costruire 900.000 nuove abitazioni entro il 2030, con priorità all'edilizia popolare. Obiettivo ambizioso; il settore edile dubita della fattibilità." :
      'Programa nacional para construir 900.000 viviendas nuevas antes de 2030, priorizando la asequible. Objetivo ambicioso; el sector constructor duda de su viabilidad.'),
    lawCard('2024', 'Wet Betaalbare Huur', 'vigente',
      isEN ? "Extension of the points-based rent regulation system to 90%+ of the rental market. Intended to cap mid-market rents. Unintended effect: landlord sell-off, further shrinking rental supply." :
      isIT ? "Estensione del sistema di regolamentazione degli affitti a punti al 90%+ del mercato degli affitti. Intenzione: calmierare gli affitti del segmento medio. Effetto indesiderato: vendita massiccia da parte dei proprietari." :
      'Extensión del sistema de puntos de regulación de alquileres al 90%+ del mercado. Intención: frenar los alquileres del segmento medio. Efecto no deseado: venta masiva de propietarios.'),
    lawCard('2025+', lang === 'en' ? 'Land Value Tax Reform (proposed)' : lang === 'it' ? 'Riforma tassa sul valore fondiario (proposta)' : 'Reforma impuesto sobre valor del suelo (propuesta)', 'propuesta',
      isEN ? 'Proposed reform to shift taxation from housing transactions to land value appreciation, reducing speculation. Politically toxic; blocked by homeowner lobby.' :
      isIT ? "Riforma proposta per spostare la tassazione dalle transazioni immobiliari all'apprezzamento del valore fondiario, riducendo la speculazione. Politicamente tossica." :
      'Reforma para gravar la revalorización del suelo en lugar de las transacciones. Frena la especulación. Políticamente tóxica; bloqueada por el lobby de propietarios.'),
    lawCard('2025+', lang === 'en' ? 'Volkshuisvestingsfonds (proposed expansion)' : lang === 'it' ? 'Volkshuisvestingsfonds (espansione proposta)' : 'Volkshuisvestingsfonds (expansión propuesta)', 'propuesta',
      isEN ? 'Proposed expansion of the national affordable housing fund to restore central government subsidies for construction. Requires political will to fund at the scale needed.' :
      isIT ? "Espansione proposta del fondo nazionale per l'edilizia popolare per ripristinare i sussidi statali alle costruzioni." :
      'Expansión del fondo nacional de vivienda asequible para restaurar las subvenciones estatales a la construcción. Requiere voluntad política a la escala necesaria.'),
  ];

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
      <div class="laws-grid">
        ${laws.join('')}
      </div>
    </div>`;
});

/* ── SECCIÓN 10 — Ámsterdam vs Europa ───────────────────────── */
registerSection(10, (lang) => {
  const t = {
    es: {
      act: 'Leyes y Futuro', num: 'Sección 11',
      title: 'Ámsterdam vs Europa',
      subtitle: '¿Es este el destino inevitable de las ciudades? No. Otros eligieron diferente. Aquí están las lecciones.',
      intro: 'La crisis de vivienda en Ámsterdam no es un fenómeno natural. Es el resultado de decisiones políticas concretas. Comparar con otras ciudades europeas lo confirma.',
      lesson: 'Lección clave',
    },
    it: {
      act: 'Leggi e Futuro', num: 'Sezione 11',
      title: 'Amsterdam vs Europa',
      subtitle: "È questo il destino inevitabile delle città? No. Altri hanno scelto diversamente. Ecco le lezioni.",
      intro: "La crisi abitativa di Amsterdam non è un fenomeno naturale. È il risultato di decisioni politiche concrete. Confrontarsi con altre città europee lo conferma.",
      lesson: 'Lezione chiave',
    },
    en: {
      act: 'Laws and Future', num: 'Section 11',
      title: 'Amsterdam vs Europe',
      subtitle: 'Is this the inevitable fate of cities? No. Others chose differently. Here are the lessons.',
      intro: "Amsterdam's housing crisis is not a natural phenomenon. It is the result of concrete political decisions. Comparing with other European cities confirms this.",
      lesson: 'Key lesson',
    },
  }[lang];

  const isEN = lang === 'en';
  const isIT = lang === 'it';

  const cities = [
    compareCity(
      isIT ? 'Vienna' : 'Viena', '🇦🇹',
      '60%', isEN ? 'subsidised housing' : isIT ? 'edilizia sovvenzionata' : 'vivienda subvencionada',
      '€500', isEN ? 'avg rent/month' : isIT ? 'affitto medio/mese' : 'alquiler medio/mes',
      isEN ? 'Never sold the stock. Gemeindebau social housing built since 1920s stays public. Result: most liveable city in Europe, accessible to middle and low incomes.' :
      isIT ? "Non ha mai venduto il patrimonio. L'edilizia sociale Gemeindebau costruita dagli anni '20 rimane pubblica. Risultato: la città più vivibile d'Europa." :
      'Nunca vendió el stock. La vivienda social Gemeindebau de los años 20 sigue siendo pública. Resultado: la ciudad más habitable de Europa, accesible a rentas medias y bajas.',
      'verdict-good'
    ),
    compareCity(
      isIT ? 'Singapore' : 'Singapur', '🇸🇬',
      '80%', isEN ? 'in public HDB housing' : isIT ? 'in edilizia pubblica HDB' : 'en vivienda pública HDB',
      '30 yrs', isEN ? 'lease term' : isIT ? 'durata contratto' : 'duración contrato',
      isEN ? 'Government builds at cost, not profit, via HDB. Mandatory CPF savings fund purchases. Not replicable 1:1 in Europe, but proves large-scale public housing can work.' :
      isIT ? "Il governo costruisce a costo, non a profitto, tramite HDB. Dimostra che l'edilizia pubblica su larga scala funziona." :
      'El gobierno construye a precio de coste, no de beneficio, a través de la HDB. Demuestra que la vivienda pública a gran escala funciona.',
      'verdict-good'
    ),
    compareCity(
      isIT ? 'Berlino' : 'Berlín', '🇩🇪',
      '85%', isEN ? 'renter city' : isIT ? 'città di inquilini' : 'ciudad de inquilinos',
      '2021', isEN ? 'Mietendeckel struck down' : isIT ? 'Mietendeckel annullato' : 'Mietendeckel anulado',
      isEN ? '2021: Constitutional Court struck down Berlin rent cap. 2021: 56% voted in referendum to socialise large landlords — not implemented. Good intentions, structural obstacles.' :
      isIT ? "2021: la Corte Costituzionale ha annullato il tetto agli affitti. 2021: il 56% ha votato per socializzare i grandi proprietari — non attuato." :
      '2021: el Tribunal Constitucional anuló el límite de alquileres. 2021: el 56% votó en referéndum por socializar a los grandes propietarios —no implementado.',
      'verdict-mixed'
    ),
    compareCity(
      isIT ? 'Londra' : 'Londres', '🇬🇧',
      '–50%', isEN ? 'council housing lost' : isIT ? 'edilizia pubblica persa' : 'vivienda pública perdida',
      '1980', isEN ? 'Right to Buy law' : isIT ? 'legge Right to Buy' : 'ley Right to Buy',
      isEN ? "Thatcher's 1980 Right to Buy allowed council tenants to buy at discount. Council housing stock halved. Now has a crisis identical to Amsterdam's. The cautionary tale." :
      isIT ? "Il Right to Buy di Thatcher del 1980 permise agli inquilini pubblici di acquistare a sconto. Il patrimonio si è dimezzato. Ora ha una crisi identica ad Amsterdam." :
      'El Right to Buy de Thatcher de 1980 permitió a los inquilinos públicos comprar con descuento. El stock se redujo a la mitad. Ahora tiene una crisis idéntica a la de Ámsterdam.',
      'verdict-bad'
    ),
    compareCity(
      isIT ? 'Helsinki' : 'Helsinki', '🇫🇮',
      '14%', isEN ? 'ARA social housing' : isIT ? 'edilizia sociale ARA' : 'vivienda social ARA',
      '#1', isEN ? 'Housing First globally' : isIT ? 'Housing First globale' : 'Housing First global',
      isEN ? "Successfully ended chronic homelessness via Housing First model. But supply is still constrained and prices rising. Smaller scale; the lesson is political will, not urban size." :
      isIT ? "Ha eliminato il senzatetto cronico tramite Housing First. Ma l'offerta è ancora limitata e i prezzi salgono." :
      'Acabó con la indigencia crónica mediante Housing First. Pero la oferta sigue limitada y los precios suben. La lección es la voluntad política.',
      'verdict-mixed'
    ),
  ];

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
      <div class="cities-grid">
        ${cities.join('')}
      </div>
    </div>`;
});

/* ── SECCIÓN 11 — ¿Hay Salida? ──────────────────────────────── */
registerSection(11, (lang) => {
  const t = {
    es: {
      act: 'Leyes y Futuro', num: 'Sección 12',
      title: '¿Hay Salida?',
      subtitle: 'No hay solución técnica. Hay solución política. Y esa es la más difícil de conseguir.',
      p1: 'Los ingredientes de la solución existen y son conocidos. Construir más vivienda accesible requiere: subvenciones públicas a la construcción, simplificación burocrática, reforma del impuesto al suelo para desincentivar la especulación, y voluntad para contrariar los intereses de los propietarios actuales. No hay ningún misterio técnico.',
      p2: 'El obstáculo es político. Los propietarios de vivienda son mayoría del electorado en casi todas las ciudades europeas. Sus activos valen más si la oferta es escasa. Cualquier partido que proponga medidas que bajen los precios de forma significativa pierde esos votos. El círculo es vicioso: escasez sostenida por los que se benefician de ella, que son también los que deciden.',
      p3: 'Bram no espera. Ya que el sistema ha fracasado para él, imagina megalópolis que vayan de Rotterdam a Ámsterdam a través del Groene Hart, conectadas por tren de alta velocidad, con comunidades de vivienda cooperativa y canales bioluminiscentes. Puede que suene a utopía. Pero la Zaanhof también lo era, en 1917.',
      q: lang === 'en'
        ? '"We cannot get outside of market thinking." The real crisis is not a housing crisis. It is a crisis of imagination.'
        : lang === 'it'
        ? '"Non riusciamo a uscire dal pensiero di mercato." La vera crisi non è una crisi abitativa. È una crisi di immaginazione.'
        : '"No podemos salir del pensamiento de mercado." La crisis real no es una crisis de vivienda. Es una crisis de imaginación.',
      sc: [
        {
          type: 'bad',
          label: lang === 'en' ? 'Scenario 1' : lang === 'it' ? 'Scenario 1' : 'Escenario 1',
          title: lang === 'en' ? 'Status Quo Deepens' : lang === 'it' ? 'Status Quo si Approfondisce' : 'Status Quo: la crisis se profundiza',
          desc: lang === 'en' ? 'No supply increase. Prices keep rising. City hollows out: only the wealthy and lucky old social tenants remain. Teachers, nurses and young people leave. Amsterdam becomes a museum-city.' :
                lang === 'it' ? "Nessun aumento dell'offerta. Prezzi in continuo aumento. La città si svuota: rimangono solo i ricchi e i fortunati vecchi inquilini sociali." :
                'Sin aumento de oferta. Los precios siguen subiendo. La ciudad se vacía: quedan solo los ricos y los afortunados inquilinos sociales de antes. Maestros, enfermeras y jóvenes se van. Ámsterdam se convierte en ciudad-museo.',
        },
        {
          type: 'medium',
          label: lang === 'en' ? 'Scenario 2' : lang === 'it' ? 'Scenario 2' : 'Escenario 2',
          title: lang === 'en' ? 'Moderate Reform' : lang === 'it' ? 'Riforma Moderata' : 'Reforma moderada',
          desc: lang === 'en' ? 'Adjust 40-40-20 rule to allow more free-market to cross-subsidise social. Expand city boundaries (Landelijk Noord). Streamline permitting. Raise property taxes gradually. Possible. Slow.' :
                lang === 'it' ? "Adeguare la regola 40-40-20. Espandere i confini della città. Semplificare i permessi. Alzare gradualmente le tasse sugli immobili. Possibile. Lento." :
                'Ajustar la regla 40-40-20. Expandir los límites de la ciudad hacia Landelijk Noord. Simplificar permisos. Subir el OZB gradualmente. Posible. Lento.',
        },
        {
          type: 'good',
          label: lang === 'en' ? 'Scenario 3' : lang === 'it' ? 'Scenario 3' : 'Escenario 3',
          title: lang === 'en' ? 'Structural Reform' : lang === 'it' ? 'Riforma Strutturale' : 'Reforma estructural',
          desc: lang === 'en' ? 'Land value tax replacing transaction taxes. Nationalise large housing investors. Restore central government construction subsidies. Redesign the volkshuisvestingsfonds. Requires political rupture.' :
                lang === 'it' ? "Tassa sul valore fondiario in sostituzione delle tasse sulle transazioni. Nazionalizzare i grandi investitori immobiliari. Ripristinare i sussidi statali alle costruzioni. Richiede una rottura politica." :
                'Impuesto sobre valor del suelo sustituyendo impuestos de transacción. Nacionalizar grandes inversores inmobiliarios. Restaurar subvenciones estatales a la construcción. Requiere ruptura política.',
        },
      ],
    },
    it: { /* populated below */ },
    en: { /* populated below */ },
  };

  /* Reuse 'es' object for it/en since full text is inside the sc[] blocks above */
  const tFull = t[lang] || t.es;
  /* For 'it' and 'en', override top-level labels */
  const act  = lang === 'en' ? 'Laws and Future' : lang === 'it' ? 'Leggi e Futuro' : 'Leyes y Futuro';
  const num  = lang === 'en' ? 'Section 12' : lang === 'it' ? 'Sezione 12' : 'Sección 12';
  const title = lang === 'en' ? 'Is There a Way Out?' : lang === 'it' ? "C'è Una Via d'Uscita?" : '¿Hay Salida?';
  const sub  = lang === 'en' ? 'There is no technical solution. There is a political solution. And that is the hardest to achieve.'
             : lang === 'it' ? 'Non esiste una soluzione tecnica. Esiste una soluzione politica. Ed è la più difficile da ottenere.'
             : tFull.subtitle;
  const p1   = lang === 'en' ? "The ingredients for a solution exist and are well known. Building more accessible housing requires: public construction subsidies, bureaucratic simplification, land tax reform to discourage speculation, and willingness to counter the interests of existing homeowners. There is no technical mystery."
             : lang === 'it' ? "Gli ingredienti per una soluzione esistono e sono noti. Costruire più abitazioni accessibili richiede: sussidi pubblici alle costruzioni, semplificazione burocratica, riforma dell'imposta fondiaria e volontà di contrastare gli interessi degli attuali proprietari."
             : tFull.p1;
  const p2   = lang === 'en' ? "The obstacle is political. Homeowners are a majority of the electorate in almost every European city. Their assets are worth more when supply is scarce. Any party proposing measures that significantly lower prices loses those votes. The vicious circle: scarcity maintained by those who benefit from it, who are also those who decide."
             : lang === 'it' ? "L'ostacolo è politico. I proprietari di casa sono maggioranza dell'elettorato in quasi tutte le città europee. I loro asset valgono di più quando l'offerta è scarsa. Il cerchio vizioso: scarsità mantenuta da chi ne beneficia, che sono anche quelli che decidono."
             : tFull.p2;
  const p3   = lang === 'en' ? "Bram is not waiting. Since the system has failed him, he imagines a megalopolis stretching from Rotterdam to Amsterdam across the Groene Hart, connected by high-speed rail, with cooperative housing communities and bioluminescent canals. It might sound like utopia. But the Zaanhof was too, in 1917."
             : lang === 'it' ? "Bram non aspetta. Immagina una megalopoli da Rotterdam ad Amsterdam attraverso il Groene Hart, con comunità di edilizia cooperativa e canali bioluminescenti. Potrebbe sembrare un'utopia. Ma lo era anche la Zaanhof nel 1917."
             : tFull.p3;
  const q    = lang === 'en' ? '"We cannot get outside of market thinking." The real crisis is not a housing crisis. It is a crisis of imagination.'
             : lang === 'it' ? '"Non riusciamo a uscire dal pensiero di mercato." La vera crisi non è una crisi abitativa. È una crisi di immaginazione.'
             : tFull.q;
  const sc   = tFull.sc;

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
      <div class="text-block" style="max-width:820px;margin-bottom:40px">
        <p>${p1}</p><p>${p2}</p><p>${p3}</p>
      </div>
      <div class="scenario-grid">
        ${sc.map(s => `
          <div class="scenario-card ${s.type}">
            <div class="scenario-label">${s.label}</div>
            <div class="scenario-title">${s.title}</div>
            <div class="scenario-desc">${s.desc}</div>
          </div>`).join('')}
      </div>
      <div style="margin-top:52px;max-width:720px">
        ${pullQuote(q)}
      </div>
    </div>`;
});
