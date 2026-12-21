/* ═══════════════════════════════════════════════════════════════
   CRISIS DE VIVIENDA — Secciones 0–3: Contexto Histórico
═══════════════════════════════════════════════════════════════ */

/* ── SECCIÓN 0 — La Paradoja de Ámsterdam ────────────────────── */
registerSection(0, (lang) => {
  const t = {
    es: {
      act: 'Contexto Histórico', num: 'Sección 1',
      title: 'La Paradoja de Ámsterdam',
      subtitle: 'Una ciudad que fue líder mundial en vivienda asequible y que hoy figura entre las más inaccesibles de Europa.',
      p1: 'Ámsterdam enfrenta una de las peores crisis de vivienda de Europa. La lista de espera para vivienda social supera los diez años. El precio medio de una vivienda ronda los €700.000 y sigue subiendo. Los alquileres privados medios son los más altos del continente.',
      p2: 'La paradoja es que Ámsterdam fue alguna vez un modelo mundial. Como Viena, cerca del 40% de su parque inmobiliario era vivienda pública asequible. Las woningcorporaties —asociaciones sin ánimo de lucro— construyeron barrios enteros para trabajadores: ciudades jardín en el oeste y el norte, y joyas como la Zaanhof.',
      p3: 'Bram tiene 22 años, estudia en la universidad y vive con sus padres porque no puede pagar un alquiler. Le acaban de echar de su piso: el propietario vendió el edificio. Su padre duerme en la cocina familiar porque no encuentra piso tras el divorcio. Sus padres tienen contrato de vivienda social de los años 80: dos habitaciones en el barrio más cotizado de Ámsterdam por €400 al mes. Ese sistema ya no existe para Bram.',
      p4: 'Esta es la historia de cómo Ámsterdam dejó de saber construir para la gente.',
      f1: '+10 años', f1l: 'lista de espera social', f2: '€700.000', f2l: 'precio medio vivienda',
      f3: '40%', f3l: 'vivienda social en 1970', f4: '#1', f4l: 'alquileres más altos Europa',
    },
    it: {
      act: 'Contesto Storico', num: 'Sezione 1',
      title: 'Il Paradosso di Amsterdam',
      subtitle: "Una città che era leader mondiale nell'edilizia popolare e che oggi è tra le più inaccessibili d'Europa.",
      p1: "Amsterdam affronta una delle peggiori crisi abitative d'Europa. La lista d'attesa per l'edilizia sociale supera i dieci anni. Il prezzo medio di un'abitazione si avvicina ai €700.000. Gli affitti privati mediani sono i più alti del continente.",
      p2: "Il paradosso è che Amsterdam era un tempo un modello mondiale. Come Vienna, quasi il 40% del suo patrimonio immobiliare era edilizia popolare finanziata pubblicamente. Le woningcorporaties — associazioni senza scopo di lucro — costruirono interi quartieri per i lavoratori.",
      p3: "Bram ha 22 anni, studia all'università e vive coi genitori perché non può permettersi un affitto. È stato appena sfrattato: il proprietario ha venduto l'edificio. Suo padre dorme in cucina perché non trova dove vivere dopo il divorzio. I genitori hanno un contratto di edilizia sociale degli anni '80: due camere nel quartiere più alla moda di Amsterdam per €400 al mese.",
      p4: "Questa è la storia di come Amsterdam ha smesso di saper costruire per la gente.",
      f1: '+10 anni', f1l: "lista d'attesa sociale", f2: '€700.000', f2l: "prezzo medio abitazione",
      f3: '40%', f3l: 'edilizia sociale nel 1970', f4: '#1', f4l: 'affitti più alti Europa',
    },
    en: {
      act: 'Historical Context', num: 'Section 1',
      title: 'The Amsterdam Paradox',
      subtitle: 'A city once celebrated as a world leader in affordable housing, now one of the least accessible in Europe.',
      p1: 'Amsterdam faces one of the worst housing crises in Europe. The waiting list for social housing exceeds ten years. The average house price is around €700,000 and rising. Median private rents are the highest on the continent.',
      p2: 'The paradox is that Amsterdam was once a global model. Like Vienna, nearly 40% of its housing stock was publicly funded affordable housing. The woningcorporaties — non-profit associations — built entire neighbourhoods for workers: garden cities in the west and north, and architectural gems like the Zaanhof.',
      p3: 'Bram is 22. He studies at university and lives with his parents because he cannot afford rent. He was just kicked out of his shared flat — the landlord sold the building. His father sleeps in the family kitchen because he cannot find anywhere to live after the divorce. His parents hold a social housing contract from the 1980s: two bedrooms in Amsterdam\'s trendiest neighbourhood for €400 a month. That system no longer exists for Bram.',
      p4: 'This is the story of how Amsterdam forgot how to build for people.',
      f1: '10+ years', f1l: 'social housing wait', f2: '€700,000', f2l: 'average house price',
      f3: '40%', f3l: 'social housing in 1970', f4: '#1', f4l: 'highest rents in Europe',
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
      <div class="intro-feature">
        <div class="intro-feature-text">
          <p style="font-size:.97rem;color:var(--beige);opacity:.9;line-height:1.8;margin-bottom:15px">${t.p1}</p>
          <p style="font-size:.97rem;color:var(--beige);opacity:.85;line-height:1.8;margin-bottom:15px">${t.p2}</p>
          <p style="font-size:.97rem;color:var(--beige);opacity:.85;line-height:1.8;margin-bottom:15px">${t.p3}</p>
          <p style="font-size:.95rem;color:var(--terracotta);line-height:1.7;font-style:italic;font-family:'Cormorant Garamond',serif">${t.p4}</p>
        </div>
        <div class="intro-feature-visual">
          <div class="key-facts">
            ${keyFact(t.f1, t.f1l)}${keyFact(t.f2, t.f2l)}
            ${keyFact(t.f3, t.f3l)}${keyFact(t.f4, t.f4l)}
          </div>
        </div>
      </div>
    </div>`;
});

/* ── SECCIÓN 1 — Los Orígenes: Slums y Reforma ───────────────── */
registerSection(1, (lang) => {
  const t = {
    es: {
      act: 'Contexto Histórico', num: 'Sección 2',
      title: 'Los Orígenes: Slums y Reforma',
      subtitle: 'Finales del siglo XIX. La industrialización llena Ámsterdam de trabajadores pobres. Los poderes públicos intervienen por primera vez.',
      p1: 'En la segunda mitad del siglo XIX, Ámsterdam crecía a velocidad vertiginosa. La industrialización atraía a campesinos de todo el país. Se instalaban en barrios como el Jordaan: hacinados, sin saneamiento, con familias enteras durmiendo en sótanos. Los canales eran alcantarillas abiertas. Las epidemias de cólera y tifus arrasaban manzanas enteras.',
      p2: 'La vivienda no estaba regulada. Dos familias en un sótano no era un escándalo legal: era la norma. En este contexto, en 1901, el gobierno neerlandés aprobó la primera ley de vivienda de su historia: la Woningwet. Establecía códigos de construcción obligatorios —altura mínima de techos, luz natural, ventilación— y creó el marco financiero para las woningcorporaties.',
      p3: 'Las corporaties eran un invento neerlandés único. A diferencia de Rusia, Austria o el Reino Unido, el Estado neerlandés nunca construyó vivienda directamente. Financiaba en cambio a asociaciones independientes sin ánimo de lucro: maestros, católicos, socialistas, sindicalistas. Cada grupo tenía su propia corporatie y construía para sus miembros.',
      tl: [
        ['1870–1900', 'Industrialización masiva', 'Ámsterdam dobla su población. Trabajadores pobres se hacinan en barrios sin regulación. El Jordaan: densidades de slum, mortalidad infantil muy alta, canales como alcantarillas.'],
        ['1901', 'Woningwet — primera ley de vivienda', 'El parlamento neerlandés aprueba la primera regulación habitacional nacional. Códigos de construcción, financiación municipal, marco legal para las woningcorporaties.'],
        ['1901–1920', 'Primeras corporaties y planes', 'Nacen las primeras woningcorporaties. Ámsterdam desarrolla planes de expansión. Se construye el barrio obrero de Spaarndammerbuurt —incluida la Zaanhof (1917–28).'],
      ],
    },
    it: {
      act: 'Contesto Storico', num: 'Sezione 2',
      title: 'Le Origini: Slum e Riforma',
      subtitle: "Fine Ottocento. L'industrializzazione riempie Amsterdam di lavoratori poveri. I poteri pubblici intervengono per la prima volta.",
      p1: "Nella seconda metà dell'Ottocento, Amsterdam cresceva a ritmo vertiginoso. L'industrializzazione attirava contadini da tutto il paese. Si insediavano nel Jordaan: sovraffollati, senza fognature, famiglie intere nei seminterrati. I canali erano fogne a cielo aperto.",
      p2: "L'edilizia non era regolata: due famiglie in uno scantinato era la norma. Nel 1901 il governo olandese approvò la prima legge sull'abitazione: la Woningwet. Stabiliva codici edilizi obbligatori e creò il quadro finanziario per le woningcorporaties.",
      p3: "Le corporaties erano un'invenzione olandese unica. Lo Stato non costruì mai direttamente: finanziava associazioni indipendenti senza scopo di lucro — insegnanti, cattolici, socialisti, sindacalisti — ciascuna con la propria corporatie.",
      tl: [
        ['1870–1900', 'Industrializzazione massiccia', "Amsterdam raddoppia la popolazione. Lavoratori poveri nel Jordaan in condizioni di slum. Canali come fogne."],
        ['1901', 'Woningwet — prima legge abitativa', "Prima regolamentazione nazionale sull'abitazione. Codici edilizi, finanziamento municipale, quadro giuridico per le woningcorporaties."],
        ['1901–1920', 'Prime corporaties e piani', "Nascono le prime woningcorporaties. Amsterdam sviluppa piani di espansione, tra cui la Zaanhof (1917–28)."],
      ],
    },
    en: {
      act: 'Historical Context', num: 'Section 2',
      title: 'Origins: Slums and Reform',
      subtitle: 'Late 19th century. Industrialisation fills Amsterdam with poor workers. Public authorities intervene for the first time.',
      p1: "In the second half of the 19th century, Amsterdam was growing at breakneck speed. Industrialisation drew peasants from across the country. They packed into neighbourhoods like the Jordaan: overcrowded, unsanitary, whole families sleeping in basement rooms. The canals were open sewers. Cholera and typhus swept entire blocks.",
      p2: "Housing was completely unregulated. Two families in a basement wasn't a legal scandal — it was the norm. In 1901, the Dutch government passed the first housing law in its history: the Woningwet. It established mandatory building codes — minimum ceiling heights, natural light, ventilation — and created the financial framework for the woningcorporaties.",
      p3: "The corporaties were a uniquely Dutch invention. Unlike Russia, Austria or the UK, the Dutch state never built housing directly. Instead, it funded independent non-profit associations — teachers, Catholics, socialists, trade unionists — each with its own corporatie, building for its members.",
      tl: [
        ['1870–1900', 'Mass industrialisation', "Amsterdam doubles its population. Poor workers crowd into unregulated neighbourhoods. The Jordaan: slum-density conditions, high infant mortality, canals as open sewers."],
        ['1901', 'Woningwet — first housing law', "The Dutch parliament passes the first national housing regulation. Building codes, municipal finance, legal framework for woningcorporaties."],
        ['1901–1920', 'First corporaties and plans', "The first woningcorporaties are founded. Amsterdam develops expansion plans including the working-class Spaarndammerbuurt — and the Zaanhof (1917–28)."],
      ],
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
      <div class="content-grid content-grid-2">
        <div class="text-block">
          <p>${t.p1}</p><p>${t.p2}</p><p>${t.p3}</p>
        </div>
        <div class="timeline">
          ${t.tl.map(([d,ti,de]) => timelineItem(d,ti,de)).join('')}
        </div>
      </div>
    </div>`;
});

/* ── SECCIÓN 2 — La Era Dorada del Socialismo ────────────────── */
registerSection(2, (lang) => {
  const t = {
    es: {
      act: 'Contexto Histórico', num: 'Sección 3',
      title: 'La Era Dorada del Socialismo',
      subtitle: 'Entre 1920 y 1975, Ámsterdam construye el sistema de vivienda social más ambicioso de Europa occidental. Y funciona.',
      p1: 'En 1935, el Ayuntamiento de Ámsterdam aprobó el Algemeen Uitbreidingsplan (AUP), el plan de expansión general: ciudades jardín ordenadas y aireadas en el oeste y el norte, todas de vivienda de alquiler construida por las corporaties y fuertemente subvencionadas por el gobierno central.',
      p2: 'Tras la Segunda Guerra Mundial, la combinación de destrucción masiva y un baby boom sin precedentes provocó la mayor crisis de vivienda de la historia moderna. La respuesta del Estado neerlandés fue diametralmente opuesta a la americana: planificación central, subvenciones masivas, confiscación de habitaciones vacías, incluso un impuesto a los solteros para incentivar que compartiesen vivienda.',
      p3: 'Entre 1945 y 1970, el gasto público en vivienda pasó del 3% al 12% del PIB —equivalente a unos €24.000 millones anuales en términos actuales. El parque de vivienda social llegó al 40% del total en Ámsterdam. No existía mercado privado de alquiler. La propiedad era una opción minoritaria para la clase media alta. Para el trabajador, la vivienda era un servicio público.',
      q: 'No había mercado privado de alquiler. La propiedad era para pocos. La vivienda era un derecho.',
      f1: '40%', f1l: 'vivienda social en Ámsterdam (1970)',
      f2: '12% PIB', f2l: 'gasto público en vivienda',
      f3: '≈€24 Mrd', f3l: 'equivalente anual actual',
      f4: '0', f4l: 'mercado privado de alquiler',
    },
    it: {
      act: 'Contesto Storico', num: 'Sezione 3',
      title: "L'Era d'Oro dell'Edilizia Sociale",
      subtitle: "Tra il 1920 e il 1975, Amsterdam costruisce il sistema di edilizia sociale più ambizioso dell'Europa occidentale.",
      p1: "Nel 1935, il Comune di Amsterdam approvò l'Algemeen Uitbreidingsplan (AUP): città-giardino ordinate nel west e nel noord, tutte in affitto sociale, costruite dalle corporaties e fortemente sovvenzionate dallo Stato.",
      p2: "Dopo la Seconda Guerra Mondiale, distruzione massiccia e baby boom provocarono la peggiore crisi abitativa della storia moderna. La risposta olandese fu pianificazione centrale, sovvenzioni massicce, confisca delle stanze vuote, persino una tassa sui single.",
      p3: "Tra il 1945 e il 1970, la spesa pubblica per l'abitazione passò dal 3% al 12% del PIL. Il patrimonio di edilizia sociale raggiunse il 40% del totale ad Amsterdam. Non esisteva un mercato privato degli affitti. La proprietà era per pochi.",
      q: "Non esisteva un mercato privato degli affitti. La proprietà era per pochi. L'abitazione era un diritto.",
      f1: '40%', f1l: 'edilizia sociale ad Amsterdam (1970)',
      f2: '12% PIL', f2l: 'spesa pubblica per l\'abitazione',
      f3: '≈€24 Mrd', f3l: 'equivalente annuale attuale',
      f4: '0', f4l: 'mercato privato degli affitti',
    },
    en: {
      act: 'Historical Context', num: 'Section 3',
      title: 'The Golden Age of Social Housing',
      subtitle: 'Between 1920 and 1975, Amsterdam builds the most ambitious social housing system in Western Europe. And it works.',
      p1: "In 1935, Amsterdam's city council approved the Algemeen Uitbreidingsplan (AUP), the general expansion plan: ordered, spacious garden cities in the west and north, all rental housing built by the corporaties and heavily subsidised by the central government.",
      p2: "After World War II, the combination of massive destruction and an unprecedented baby boom caused the greatest housing crisis in modern history. The Dutch state's response was the opposite of America's: central planning, massive subsidies, confiscation of spare rooms, even a special tax on being single to encourage sharing.",
      p3: "Between 1945 and 1970, public spending on housing rose from 3% to 12% of GDP — equivalent to roughly €24 billion per year today. The social housing stock reached 40% of the total in Amsterdam. There was no private rental market. Homeownership was a minority option for the upper middle class. For the worker, housing was a public service.",
      q: 'There was no private rental market. Ownership was for the few. Housing was a right.',
      f1: '40%', f1l: 'social housing in Amsterdam (1970)',
      f2: '12% GDP', f2l: 'public spending on housing',
      f3: '≈€24bn', f3l: 'equivalent annual spend today',
      f4: '0', f4l: 'private rental market',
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
      <div class="content-grid content-grid-2">
        <div class="text-block">
          <p>${t.p1}</p><p>${t.p2}</p><p>${t.p3}</p>
          ${pullQuote(t.q)}
        </div>
        <div>
          <div class="key-facts" style="grid-template-columns:1fr 1fr">
            ${keyFact(t.f1, t.f1l)}${keyFact(t.f2, t.f2l)}
            ${keyFact(t.f3, t.f3l)}${keyFact(t.f4, t.f4l)}
          </div>
          ${divider()}
          <div class="highlight-box" style="margin-top:0">
            <h3>AUP 1935</h3>
            <p>${lang === 'en'
              ? 'The General Expansion Plan laid out Amsterdam\'s western and northern garden cities — entire new districts built as subsidised rental housing for workers. Still inhabited today.'
              : lang === 'it'
              ? "Il Piano Generale di Espansione pianificò le città-giardino nell'ovest e nel nord di Amsterdam — interi quartieri nuovi come edilizia sociale in affitto. Ancora abitati oggi."
              : 'El Plan de Expansión General planificó las ciudades jardín del oeste y del norte de Ámsterdam — barrios enteros nuevos como vivienda social de alquiler. Aún habitados hoy.'}</p>
          </div>
        </div>
      </div>
    </div>`;
});

/* ── SECCIÓN 3 — Suburbanización y Declive Urbano ────────────── */
registerSection(3, (lang) => {
  const t = {
    es: {
      act: 'Contexto Histórico', num: 'Sección 4',
      title: 'Suburbanización y Declive Urbano',
      subtitle: 'Los años 60 traen el coche, los suburbios y la fuga de la clase media. Ámsterdam entra en espiral de declive... y luego, inesperadamente, se recupera.',
      p1: 'En los años 60, el camión y el tren liberaron a la industria pesada de la necesidad de estar en la ciudad. El coche permitió a la clase media vivir lejos del trabajo. La gente dejó de necesitar vivir en Ámsterdam, y así lo hizo. La población cayó de ~880.000 (1964) a ~650.000 (1985).',
      p2: 'Menor población significaba menores ingresos fiscales, lo que significaba menor mantenimiento de calles y servicios, lo que significaba mayor deterioro, lo que significaba más gente marchándose. Los precios inmobiliarios cayeron. Las casas históricas del canal se hundían literalmente en el barro. Los edificios abandonados fueron ocupados por squatters. Una epidemia de heroína arrasó la ciudad.',
      p3: 'En 1985, la población de Ámsterdam empezó a crecer de nuevo. El gobierno municipal había apostado por la rehabilitación activa: compraba propiedades degradadas, las reformaba y las realquilaba a precio justo. Aplicó fondos nacionales, expropió cuando fue necesario y construyó una identidad de ciudad alternativa y bohemia que resultó enormemente atractiva. Fue este declive urbano —y la caída de precios que lo acompañó— lo que permitió a artistas, bohemios y estudiantes instalarse en la ciudad.',
      tl: [
        ['1960–1975', 'Suburbanización masiva', 'La clase media abandona Ámsterdam por suburbios con jardín. La población cae un 26%. Propiedades históricas abandonadas. Ingresos fiscales en caída libre.'],
        ['1975–1985', 'Crisis urbana', 'Squatters ocupan edificios vacíos. Enfrentamientos con la policía. Epidemia de heroína. Crimen en alza. El canal Prinsengracht huele. La ciudad parece condenada.'],
        ['1985', 'La recuperación', 'La población empieza a crecer. El gobierno municipal rehabilita el centro histórico. La imagen bohemia de Ámsterdam atrae a artistas, estudiantes y luego a trabajadores creativos.'],
        ['1990–2000', 'El auge', 'Ámsterdam se consolida como centro económico europeo de primer orden. Los precios inmobiliarios empiezan a subir. Nace un nuevo problema: demasiada demanda.'],
      ],
    },
    it: {
      act: 'Contesto Storico', num: 'Sezione 4',
      title: 'Suburbanizzazione e Declino Urbano',
      subtitle: "Gli anni '60 portano l'automobile, i sobborghi e la fuga della classe media. Amsterdam entra in una spirale di declino... e poi, inaspettatamente, si riprende.",
      p1: "Negli anni '60, camion e treni liberarono l'industria pesada dalla necessità di stare in città. L'automobile permise alla classe media di vivere lontano dal lavoro. La gente smise di aver bisogno di vivere ad Amsterdam. La popolazione scese da ~880.000 (1964) a ~650.000 (1985).",
      p2: "Meno popolazione significava meno entrate fiscali, quindi meno manutenzione, quindi più degrado, quindi più gente che se ne andava. Le case storiche dei canali affondavano nel fango. Gli edifici abbandonati furono occupati da squatters. Un'epidemia di eroina devastò la città.",
      p3: "Nel 1985, la popolazione di Amsterdam ricominciò a crescere. Il comune aveva puntato sulla riqualificazione attiva: comprava proprietà degradate, le ristrutturava e le riaffittava a prezzi equi. Questo declino urbano — e il calo dei prezzi che l'accompagnò — permise ad artisti, bohémien e studenti di insediarsi in città.",
      tl: [
        ["1960–1975", "Suburbanizzazione massiccia", "La classe media abbandona Amsterdam per i sobborghi. La popolazione cala del 26%. Proprietà storiche abbandonate."],
        ["1975–1985", "Crisi urbana", "Squatters occupano edifici vuoti. Scontri con la polizia. Epidemia di eroina. Criminalità in aumento."],
        ["1985", "La ripresa", "La popolazione torna a crescere. Il comune riqualifica il centro storico. L'immagine bohémien attrae artisti e lavoratori creativi."],
        ["1990–2000", "Il boom", "Amsterdam si consolida come centro economico europeo. I prezzi immobiliari iniziano a salire. Nasce un nuovo problema: troppa domanda."],
      ],
    },
    en: {
      act: 'Historical Context', num: 'Section 4',
      title: 'Suburbanisation and Urban Decay',
      subtitle: 'The 1960s bring the car, the suburbs, and middle-class flight. Amsterdam enters a spiral of decline... then, unexpectedly, recovers.',
      p1: "In the 1960s, trucks and trains freed heavy industry from the need to be in the city. The car allowed the middle classes to live further from work. People stopped needing to live in Amsterdam, and so they didn't. The population fell from ~880,000 (1964) to ~650,000 (1985).",
      p2: "Lower population meant lower tax income, which meant less street maintenance and services, which meant more deterioration, which meant more people leaving. Property values declined. Historic canal houses literally sank into the mud. Abandoned buildings were occupied by squatters. A heroin epidemic swept the city.",
      p3: "In 1985, Amsterdam's population began to grow again. The city government had bet on active rehabilitation: buying up distressed properties, renovating them and renting them out at fair prices. It was this urban decline — and the falling prices that came with it — that allowed artists, bohemians and students to move into the city, creating the cultural identity that Amsterdam still trades on today.",
      tl: [
        ['1960–1975', 'Mass suburbanisation', "The middle class abandons Amsterdam for garden suburbs. Population falls 26%. Historic properties abandoned. Tax income in free-fall."],
        ['1975–1985', 'Urban crisis', "Squatters occupy empty buildings. Clashes with police. Heroin epidemic. Rising crime. The city seems doomed."],
        ['1985', 'The recovery', "Population starts growing. The municipality rehabilitates the historic centre. Amsterdam's bohemian image attracts artists, students and then creative workers."],
        ['1990–2000', 'The boom', "Amsterdam consolidates as a first-tier European economic hub. Property prices start rising. A new problem emerges: too much demand."],
      ],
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
      <div class="content-grid content-grid-2">
        <div class="text-block">
          <p>${t.p1}</p><p>${t.p2}</p><p>${t.p3}</p>
        </div>
        <div class="timeline">
          ${t.tl.map(([d,ti,de]) => timelineItem(d,ti,de)).join('')}
        </div>
      </div>
    </div>`;
});
