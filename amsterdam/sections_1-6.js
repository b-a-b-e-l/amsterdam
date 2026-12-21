/* ═══════════════════════════════════════════════════════════════
   ZAANHOF — sections_1-6.js  (con imágenes reales)
═══════════════════════════════════════════════════════════════ */

/* ───────────────────────────────────────────────────────────────
   SECCIÓN 1 — Una ciudad ideal escondida dentro de Ámsterdam
─────────────────────────────────────────────────────────────── */
registerSection(0, (lang) => {
  const t = {
    es: {
      act: 'Introducción', num: 'Sección 1',
      title: 'Una ciudad ideal escondida dentro de Ámsterdam',
      subtitle: 'Un conjunto de vivienda social construido entre 1917 y 1928 que desafía la idea de que la arquitectura social es arquitectura menor.',
      intro1: 'En el extremo occidental del anillo de canales de Ámsterdam, en el barrio de Spaarndammerbuurt, existe un lugar que la mayoría de los visitantes de la ciudad nunca encuentran. Se llama Zaanhof.',
      intro2: 'Desde fuera, solo se ven fachadas de ladrillo oscuro, ventanas con marcos ornamentados y portales de piedra tallada. Nada anuncia que detrás de esas fachadas se esconde un patio interior de casi 200 metros de largo, rodeado por más de doscientas viviendas.',
      intro3: 'El Zaanhof no es un parque, ni una plaza, ni un monumento. Es un barrio completo contenido dentro de una sola manzana. Fue diseñado para que los trabajadores del puerto pudieran vivir con dignidad, en viviendas con luz, aire, servicios comunes y belleza arquitectónica.',
      f1: '223', f1l: 'viviendas originales',
      f2: '1917–28', f2l: 'período de construcción',
      f3: '~200 m', f3l: 'longitud del patio interior',
      f4: 'H. Walenkamp', f4l: 'arquitecto principal',
      cap1: 'Vista aérea del Zaanhof. El patio interior longitudinal, de casi 200 metros, es el elemento organizador del conjunto.',
      cap2: 'Fachada del Zaanhof hacia la Zaanstraat. El ladrillo expresivo y los remates ornamentados son característicos de la Amsterdamse School.',
    },
    it: {
      act: 'Introduzione', num: 'Sezione 1',
      title: 'Una città ideale nascosta dentro Amsterdam',
      subtitle: 'Un complesso di edilizia sociale costruito tra il 1917 e il 1928 che sfida l\'idea che l\'architettura sociale sia architettura minore.',
      intro1: 'All\'estremo occidentale della cintura di canali di Amsterdam, nel quartiere Spaarndammerbuurt, esiste un luogo che la maggior parte dei visitatori non trova mai. Si chiama Zaanhof.',
      intro2: 'Dall\'esterno si vedono solo facciate di mattoni scuri, finestre con cornici ornamentate e portali in pietra intagliata. Nulla annuncia che dietro quelle facciate si nasconde un cortile interno lungo quasi 200 metri, circondato da oltre duecento abitazioni.',
      intro3: 'Lo Zaanhof non è un parco, né una piazza, né un monumento. È un quartiere completo contenuto in un solo isolato. Fu progettato affinché i lavoratori del porto potessero vivere con dignità, in abitazioni con luce, aria, servizi comuni e bellezza architettonica.',
      f1: '223', f1l: 'abitazioni originali',
      f2: '1917–28', f2l: 'periodo di costruzione',
      f3: '~200 m', f3l: 'lunghezza del cortile interno',
      f4: 'H. Walenkamp', f4l: 'architetto principale',
      cap1: 'Vista aerea dello Zaanhof. Il cortile longitudinale interno, di quasi 200 metri, è l\'elemento organizzatore del complesso.',
      cap2: 'Facciata dello Zaanhof verso la Zaanstraat. Il mattone espressivo e i coronamenti ornati sono tipici della Amsterdamse School.',
    },
    en: {
      act: 'Introduction', num: 'Section 1',
      title: 'An Ideal City Hidden Within Amsterdam',
      subtitle: 'A social housing complex built between 1917 and 1928 that challenges the notion that social architecture is minor architecture.',
      intro1: 'At the western edge of Amsterdam\'s canal ring, in the Spaarndammerbuurt neighbourhood, there is a place that most visitors to the city never find. It is called the Zaanhof.',
      intro2: 'From the outside, all you see are dark brick facades, ornate window frames and carved stone portals. Nothing announces that behind those facades lies an inner courtyard nearly 200 metres long, surrounded by over two hundred dwellings.',
      intro3: 'The Zaanhof is not a park, nor a square, nor a monument. It is a complete neighbourhood contained within a single city block. It was designed so that dock workers could live with dignity, in homes with light, air, shared amenities and architectural beauty.',
      f1: '223', f1l: 'original dwellings',
      f2: '1917–28', f2l: 'construction period',
      f3: '~200 m', f3l: 'length of inner courtyard',
      f4: 'H. Walenkamp', f4l: 'principal architect',
      cap1: 'Aerial view of the Zaanhof. The longitudinal inner courtyard, nearly 200 metres long, is the organising element of the entire complex.',
      cap2: 'The Zaanhof facade facing Zaanstraat. The expressive brickwork and ornamental crestings are characteristic of the Amsterdamse School.',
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

    <!-- Imagen aérea como visual de apertura -->
    <div style="width:100%;background:var(--dark-brown)">
      ${img('zaanhof-aerial', t.cap1, '420px')}
    </div>

    <div class="intro-feature">
      <div class="intro-feature-text">
        <p>${t.intro1}</p>
        <p>${t.intro2}</p>
        <p>${t.intro3}</p>
        <div class="key-facts mt-8">
          ${keyFact(t.f1, t.f1l)}
          ${keyFact(t.f2, t.f2l)}
          ${keyFact(t.f3, t.f3l)}
          ${keyFact(t.f4, t.f4l)}
        </div>
      </div>
      <div class="intro-feature-visual">
        ${img('zaanhof-zaanstraat', t.cap2, '320px')}
      </div>
    </div>`;
});

/* ───────────────────────────────────────────────────────────────
   SECCIÓN 2 — ¿Por qué hablar de la Zaanhof?
─────────────────────────────────────────────────────────────── */
registerSection(1, (lang) => {
  const t = {
    es: {
      act: 'Introducción', num: 'Sección 2',
      title: '¿Por qué hablar de la Zaanhof?',
      subtitle: 'Un argumento para la belleza como derecho, no como privilegio.',
      body1: 'Durante la mayor parte de la historia urbana, la vivienda obrera fue construida de la manera más rápida y más barata posible. La velocidad y el coste importaban. La belleza no.',
      body2: 'El Zaanhof es una excepción deliberada. En un momento en que Ámsterdam necesitaba urgentemente vivienda para miles de familias trabajadoras, la ciudad eligió no construir bloques utilitarios, sino palacetes del pueblo. Eligió la ornamentación, el patio, la escala humana y el simbolismo.',
      body3: 'Hablar del Zaanhof hoy significa preguntarse qué valores queremos inscribir en los edificios donde vive la gente. Significa recordar que la vivienda pública puede ser hermosa y que la belleza no es un lujo reservado a quienes pueden pagarla.',
      body4: 'Es también una oportunidad para explorar uno de los movimientos arquitectónicos más singulares del siglo XX: la Amsterdamse School, que transformó una necesidad urgente en arte.',
      q: 'La vivienda social no tiene por qué ser fea. El Zaanhof es la prueba de que puede ser algo más.',
      qc: 'Principio rector de la Amsterdamse School',
      ph1: 'detalle ornamental en fachada del Zaanhof — ladrillo y piedra',
      ph1s: ['Beeldbank Amsterdam', 'Museum Het Schip'],
      ph1c: 'Detalle del trabajo en ladrillo del Zaanhof. La calidad artesanal es uno de los argumentos centrales de la Amsterdamse School.',
    },
    it: {
      act: 'Introduzione', num: 'Sezione 2',
      title: 'Perché parlare dello Zaanhof?',
      subtitle: 'Un argomento per la bellezza come diritto, non come privilegio.',
      body1: 'Per la maggior parte della storia urbana, l\'edilizia operaia fu costruita nel modo più rapido e più economico possibile. Velocità e costo contavano. La bellezza no.',
      body2: 'Lo Zaanhof è un\'eccezione deliberata. In un momento in cui Amsterdam aveva urgente bisogno di alloggi per migliaia di famiglie lavoratrici, la città scelse di non costruire blocchi utilitari, ma palazzi del popolo. Scelse l\'ornamentazione, il cortile, la scala umana e il simbolismo.',
      body3: 'Parlare dello Zaanhof oggi significa chiedersi quali valori vogliamo iscrivere negli edifici dove vive la gente. Significa ricordare che l\'edilizia pubblica può essere bella e che la bellezza non è un lusso riservato a chi può permettersela.',
      body4: 'È anche un\'opportunità per esplorare uno dei movimenti architettonici più singolari del XX secolo: la Amsterdamse School, che trasformò un\'urgenza in arte.',
      q: 'L\'edilizia sociale non deve essere brutta. Lo Zaanhof dimostra che può essere qualcosa di più.',
      qc: 'Principio guida della Amsterdamse School',
      ph1: 'dettaglio ornamentale sulla facciata dello Zaanhof — mattoni e pietra',
      ph1s: ['Beeldbank Amsterdam', 'Museum Het Schip'],
      ph1c: 'Dettaglio della lavorazione in mattoni dello Zaanhof. La qualità artigianale è uno degli argomenti centrali della Amsterdamse School.',
    },
    en: {
      act: 'Introduction', num: 'Section 2',
      title: 'Why Talk About the Zaanhof?',
      subtitle: 'An argument for beauty as a right, not a privilege.',
      body1: 'For most of urban history, working-class housing was built as quickly and cheaply as possible. Speed and cost mattered. Beauty did not.',
      body2: 'The Zaanhof is a deliberate exception. At a time when Amsterdam urgently needed housing for thousands of working families, the city chose not to build utilitarian blocks, but people\'s palaces. It chose ornamentation, the courtyard, human scale and symbolism.',
      body3: 'To talk about the Zaanhof today is to ask what values we want to inscribe in the buildings where people live. It means remembering that public housing can be beautiful, and that beauty is not a luxury reserved for those who can afford it.',
      body4: 'It is also an opportunity to explore one of the most singular architectural movements of the twentieth century: the Amsterdamse School, which transformed urgent need into art.',
      q: 'Social housing doesn\'t have to be ugly. The Zaanhof is proof that it can be something more.',
      qc: 'Guiding principle of the Amsterdamse School',
      ph1: 'ornamental detail on the Zaanhof facade — brick and stone',
      ph1s: ['Beeldbank Amsterdam', 'Museum Het Schip'],
      ph1c: 'Detail of the Zaanhof\'s brickwork. Craft quality is one of the central arguments of the Amsterdamse School.',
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
      <div class="content-grid content-grid-2" style="align-items:start;max-width:1100px">
        <div class="text-block">
          <p>${t.body1}</p>
          <p>${t.body2}</p>
          <p>${t.body3}</p>
          <p>${t.body4}</p>
          ${pullQuote(t.q, t.qc)}
        </div>
        <div>
          ${img('zaanhof-gevel-detail', t.ph1c, '400px')}
        </div>
      </div>
    </div>`;
});

/* ───────────────────────────────────────────────────────────────
   SECCIÓN 3 — Ámsterdam alrededor de 1900
─────────────────────────────────────────────────────────────── */
registerSection(2, (lang) => {
  const t = {
    es: {
      act: 'Contexto histórico', num: 'Sección 3',
      title: 'Ámsterdam alrededor de 1900',
      subtitle: 'Una ciudad próspera sobre una base de miseria.',
      body1: 'A finales del siglo XIX, Ámsterdam era una ciudad en contradicción. Su nombre evocaba comercio, arte y libertad. Pero en sus barrios interiores, la realidad era radicalmente diferente.',
      body2: 'La revolución industrial tardó en llegar a los Países Bajos en comparación con Inglaterra o Alemania, pero cuando llegó, lo hizo con fuerza. La ciudad creció deprisa. Entre 1850 y 1900, la población de Ámsterdam casi se triplicó, pasando de unos 220.000 a más de 510.000 habitantes.',
      body3: 'Ese crecimiento no fue planificado. Los barrios obreros como el Jordaan, la Pijp y el este de la ciudad estaban masificados más allá de lo sostenible. En muchos sótanos y callejones, varias familias compartían habitaciones húmedas sin ventilación, sin agua potable, sin alcantarillado. La tuberculosis, el cólera y la fiebre tifoidea eran endémicas.',
      body4: 'El contraste con las fachadas burguesas del Herengracht o el Keizersgracht no podía ser mayor. La misma ciudad que exhibía sus casas de canal al mundo contenía en su interior una crisis humanitaria de primer orden.',
      tlTitle: 'Cronología',
      tl: [
        ['1850', 'Inicio de industrialización tardía', 'La industria textil y el trabajo portuario empiezan a concentrar población en las ciudades.'],
        ['1870–1900', 'Explosión demográfica urbana', 'Ámsterdam pasa de ~220.000 a ~510.000 habitantes. Los barrios históricos no dan abasto.'],
        ['1890s', 'Crisis sanitaria documentada', 'Informes municipales alertan sobre condiciones en el Jordaan y la Pijp: hacinamiento, mortalidad infantil elevada, epidemias.'],
        ['1900', 'Presión política para una reforma', 'Movimientos obreros y reformadores liberales exigen intervención del Estado en materia de vivienda.'],
      ],
      cap1: 'Una calle del Jordaan hacia 1900. El barrio, construido en el siglo XVII, alojaba densidades muy superiores a las originalmente previstas.',
      cap2: 'Ámsterdam hacia 1895. La expansión urbana superó completamente la capacidad de los barrios históricos.',
    },
    it: {
      act: 'Contesto storico', num: 'Sezione 3',
      title: 'Amsterdam intorno al 1900',
      subtitle: 'Una città prospera su una base di miseria.',
      body1: 'Alla fine del XIX secolo, Amsterdam era una città in contraddizione. Il suo nome evocava commercio, arte e libertà. Ma nei quartieri interni, la realtà era radicalmente diversa.',
      body2: 'La rivoluzione industriale arrivò nei Paesi Bassi in ritardo rispetto a Inghilterra o Germania, ma quando arrivò, lo fece con forza. La città crebbe rapidamente. Tra il 1850 e il 1900, la popolazione di Amsterdam quasi triplicò, passando da circa 220.000 a oltre 510.000 abitanti.',
      body3: 'Questa crescita non fu pianificata. I quartieri operai come il Jordaan, il Pijp e l\'est della città erano sovraffollati oltre il sostenibile. In molti scantinati e vicoli, diverse famiglie condividevano stanze umide senza ventilazione, senza acqua potabile, senza fognatura. Tubercolosi, colera e febbre tifoidea erano endemiche.',
      body4: 'Il contrasto con le facciate borghesi dell\'Herengracht o del Keizersgracht non poteva essere maggiore. La stessa città che mostrava le sue case di canale al mondo conteneva al suo interno una crisi umanitaria di prima grandezza.',
      tlTitle: 'Cronologia',
      tl: [
        ['1850', 'Inizio dell\'industrializzazione tardiva', 'L\'industria tessile e il lavoro portuale iniziano a concentrare popolazione nelle città.'],
        ['1870–1900', 'Esplosione demografica urbana', 'Amsterdam passa da ~220.000 a ~510.000 abitanti. I quartieri storici non reggono.'],
        ['1890s', 'Crisi sanitaria documentata', 'Rapporti municipali avvertono sulle condizioni nel Jordaan e nel Pijp: sovraffollamento, alta mortalità infantile, epidemie.'],
        ['1900', 'Pressione politica per una riforma', 'Movimenti operai e riformatori liberali chiedono un intervento statale in materia di abitazione.'],
      ],
      cap1: 'Una strada del Jordaan verso il 1900. Il quartiere, costruito nel XVII secolo, ospitava densità molto superiori a quelle originariamente previste.',
      cap2: 'Amsterdam verso il 1895. L\'espansione urbana superò completamente la capacità dei quartieri storici.',
    },
    en: {
      act: 'Historical Context', num: 'Section 3',
      title: 'Amsterdam Around 1900',
      subtitle: 'A prosperous city built on a foundation of misery.',
      body1: 'At the end of the nineteenth century, Amsterdam was a city in contradiction. Its name evoked commerce, art and freedom. But in its inner neighbourhoods, reality was radically different.',
      body2: 'The industrial revolution came to the Netherlands later than to England or Germany, but when it arrived, it did so with force. The city grew rapidly. Between 1850 and 1900, Amsterdam\'s population nearly tripled, rising from around 220,000 to over 510,000 inhabitants.',
      body3: 'That growth was unplanned. Working-class neighbourhoods like the Jordaan, the Pijp and the east of the city were overcrowded beyond sustainability. In many cellars and alleyways, several families shared damp rooms with no ventilation, no clean water, no sewerage. Tuberculosis, cholera and typhoid fever were endemic.',
      body4: 'The contrast with the bourgeois facades of the Herengracht or the Keizersgracht could not have been greater. The same city that displayed its canal houses to the world harboured within it a first-order humanitarian crisis.',
      tlTitle: 'Timeline',
      tl: [
        ['1850', 'Start of late industrialisation', 'The textile industry and dock work begin to concentrate population in cities.'],
        ['1870–1900', 'Urban population explosion', 'Amsterdam grows from ~220,000 to ~510,000 inhabitants. Historic neighbourhoods cannot cope.'],
        ['1890s', 'Documented sanitary crisis', 'Municipal reports warn of conditions in the Jordaan and Pijp: overcrowding, high infant mortality, recurring epidemics.'],
        ['1900', 'Political pressure for reform', 'Labour movements and liberal reformers demand state intervention in housing.'],
      ],
      cap1: 'A street in the Jordaan around 1900. The neighbourhood, built in the seventeenth century, housed densities far higher than originally intended.',
      cap2: 'Amsterdam around 1895. Urban expansion completely outgrew the capacity of the historic neighbourhoods.',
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
      <div class="content-grid content-grid-2" style="align-items:start;max-width:1100px">
        <div>
          <div class="text-block">
            <p>${t.body1}</p>
            <p>${t.body2}</p>
            <p>${t.body3}</p>
            <p>${t.body4}</p>
          </div>
          ${divider()}
          <h3 style="font-family:var(--font-title);font-size:1rem;color:var(--brick);margin-bottom:20px;letter-spacing:.05em">${t.tlTitle}</h3>
          <div class="timeline">
            ${t.tl.map(([d,ti,de]) => timelineItem(d,ti,de)).join('')}
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:20px">
          ${img('jordaan-1900', t.cap1, '300px')}
          ${img('amsterdam-1895', t.cap2, '260px')}
        </div>
      </div>
    </div>`;
});

/* ───────────────────────────────────────────────────────────────
   SECCIÓN 4 — La Ley de Vivienda de 1901
─────────────────────────────────────────────────────────────── */
registerSection(3, (lang) => {
  const t = {
    es: {
      act: 'Contexto histórico', num: 'Sección 4',
      title: 'La Ley de Vivienda de 1901',
      subtitle: 'La <em>Woningwet</em>: cuando el Estado neerlandés decidió que la vivienda era una responsabilidad pública.',
      body1: 'El 22 de julio de 1901, los Países Bajos aprobaron la <em>Woningwet</em>, la primera ley de vivienda del país. Su aprobación no fue repentina: fue el resultado de décadas de presión por parte de reformadores sociales, médicos, periodistas y políticos que documentaban el horror de las condiciones de vida en las ciudades.',
      body2: 'La ley estableció dos cosas fundamentales. Primero, que el Estado tenía la obligación de garantizar condiciones mínimas de habitabilidad: luz, ventilación, estructura segura, acceso al agua. Segundo, que los municipios podían —y debían— intervenir activamente en la construcción de vivienda mediante corporaciones sin ánimo de lucro.',
      body3: 'Estas corporaciones, llamadas <em>woningcorporaties</em>, se convirtieron en el instrumento central de la política de vivienda neerlandesa durante el siglo XX. Financiadas en parte con fondos municipales y en parte con capital privado, podían construir a una escala que el sector privado no hacía.',
      body4: 'La Woningwet también introdujo algo conceptualmente revolucionario: la idea de que la vivienda obrera no debía ser simplemente habitable, sino digna. Esa idea tuvo consecuencias arquitectónicas directas en Ámsterdam, donde el municipio adoptó una política de calidad estética activa.',
      c1t: 'Antes de 1901',
      c1: ['Viviendas sin regulación', 'Hasta 4–5 personas por habitación', 'Sin requisitos de luz ni ventilación', 'Sótanos habitados', 'Alta mortalidad infantil'],
      c2t: 'Con la Woningwet',
      c2: ['Estándares mínimos exigibles por ley', 'Expropiación de viviendas insalubres', 'Financiación municipal para vivienda social', 'Supervisión estatal de la construcción', 'Base legal para las woningcorporaties'],
      hl: 'La Woningwet de 1901 es la raíz de la que brota toda la tradición neerlandesa de vivienda social: una de las más desarrolladas y mejor conservadas del mundo.',
      ph1: 'documento o fotografía de la promulgación de la Woningwet 1901',
      ph1s: ['Nationaal Archief', 'Wikimedia Commons'],
      ph1c: 'La Woningwet de 1901 estableció el marco legal para la vivienda social neerlandesa del siglo XX.',
    },
    it: {
      act: 'Contesto storico', num: 'Sezione 4',
      title: 'La Legge sull\'Abitazione del 1901',
      subtitle: 'La <em>Woningwet</em>: quando lo Stato olandese decise che l\'abitazione era una responsabilità pubblica.',
      body1: 'Il 22 luglio 1901, i Paesi Bassi approvarono la <em>Woningwet</em>, la prima legge sull\'abitazione del paese. La sua approvazione non fu improvvisa: fu il risultato di decenni di pressione da parte di riformatori sociali, medici, giornalisti e politici che documentavano l\'orrore delle condizioni di vita nelle città.',
      body2: 'La legge stabilì due cose fondamentali. Primo, che lo Stato aveva l\'obbligo di garantire condizioni minime di abitabilità: luce, ventilazione, struttura sicura, accesso all\'acqua. Secondo, che i comuni potevano — e dovevano — intervenire attivamente nella costruzione di alloggi tramite corporazioni senza scopo di lucro.',
      body3: 'Queste corporazioni, dette <em>woningcorporaties</em>, divennero lo strumento centrale della politica abitativa olandese nel XX secolo. Finanziate in parte con fondi comunali e in parte con capitale privato, potevano costruire su una scala che il settore privato non faceva.',
      body4: 'La Woningwet introdusse anche qualcosa di concettualmente rivoluzionario: l\'idea che l\'edilizia operaia non dovesse essere semplicemente abitabile, ma dignitosa. Quell\'idea ebbe conseguenze architettoniche dirette ad Amsterdam.',
      c1t: 'Prima del 1901',
      c1: ['Abitazioni senza regolamentazione', 'Fino a 4–5 persone per stanza', 'Nessun requisito di luce o ventilazione', 'Scantinati abitati', 'Alta mortalità infantile'],
      c2t: 'Con la Woningwet',
      c2: ['Standard minimi esigibili per legge', 'Esproprio di alloggi insalubri', 'Finanziamento comunale per l\'edilizia sociale', 'Supervisione statale della costruzione', 'Base legale per le woningcorporaties'],
      hl: 'La Woningwet del 1901 è la radice da cui germoglia tutta la tradizione olandese di edilizia sociale: una delle più sviluppate e meglio conservate al mondo.',
      ph1: 'documento o fotografia della promulgazione della Woningwet 1901',
      ph1s: ['Nationaal Archief', 'Wikimedia Commons'],
      ph1c: 'La Woningwet del 1901 stabilì il quadro giuridico per l\'edilizia sociale olandese del XX secolo.',
    },
    en: {
      act: 'Historical Context', num: 'Section 4',
      title: 'The Housing Act of 1901',
      subtitle: 'The <em>Woningwet</em>: when the Dutch state decided that housing was a public responsibility.',
      body1: 'On 22 July 1901, the Netherlands passed the <em>Woningwet</em>, the country\'s first housing act. Its passage was not sudden: it was the result of decades of pressure from social reformers, doctors, journalists and politicians who documented the horror of living conditions in cities.',
      body2: 'The act established two fundamental things. First, that the state had an obligation to guarantee minimum habitability standards: light, ventilation, safe structure, access to water. Second, that municipalities could — and should — actively intervene in housing construction through non-profit corporations.',
      body3: 'These corporations, called <em>woningcorporaties</em>, became the central instrument of Dutch housing policy throughout the twentieth century. Funded partly by municipal funds and partly by private capital, they could build at a scale the private sector would not.',
      body4: 'The Woningwet also introduced something conceptually revolutionary: the idea that working-class housing should not merely be habitable, but dignified. That idea had direct architectural consequences in Amsterdam.',
      c1t: 'Before 1901',
      c1: ['Housing built without regulation', 'Up to 4–5 people per room', 'No ventilation or light requirements', 'Cellars inhabited as dwellings', 'High infant mortality'],
      c2t: 'With the Woningwet',
      c2: ['Minimum habitability standards enforceable by law', 'Expropriation of unhealthy dwellings', 'Municipal funding for social housing', 'State oversight of construction', 'Legal basis for woningcorporaties'],
      hl: 'The Woningwet of 1901 is the root from which the entire Dutch tradition of social housing grows: one of the most developed and best preserved in the world.',
      ph1: 'document or photograph of the promulgation of the Woningwet 1901',
      ph1s: ['Nationaal Archief', 'Wikimedia Commons'],
      ph1c: 'The Woningwet of 1901 established the legal framework for Dutch social housing in the twentieth century.',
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
      <div class="content-grid content-grid-2" style="align-items:start;max-width:1100px">
        <div class="text-block">
          <p>${t.body1}</p>
          <p>${t.body2}</p>
          <p>${t.body3}</p>
          <p>${t.body4}</p>
          ${divider()}
          <div class="highlight-box"><p>${t.hl}</p></div>
        </div>
        <div style="display:flex;flex-direction:column;gap:20px">
          <div class="compare-grid" style="grid-template-columns:1fr 1fr;max-width:100%">
            <div class="compare-col">
              <h3>${t.c1t}</h3>
              <ul>${t.c1.map(i=>`<li>${i}</li>`).join('')}</ul>
            </div>
            <div class="compare-col">
              <h3>${t.c2t}</h3>
              <ul>${t.c2.map(i=>`<li>${i}</li>`).join('')}</ul>
            </div>
          </div>
          ${img('woningwet-1901', t.ph1c, '220px')}
        </div>
      </div>
    </div>`;
});

/* ───────────────────────────────────────────────────────────────
   SECCIÓN 5 — Jordaan vs Spaarndammerbuurt
─────────────────────────────────────────────────────────────── */
registerSection(4, (lang) => {
  const t = {
    es: {
      act: 'Contexto urbano', num: 'Sección 5',
      title: 'Jordaan vs Spaarndammerbuurt',
      subtitle: 'Dos formas de hacer ciudad: el crecimiento orgánico frente a la planificación social.',
      intro: 'Para entender la Zaanhof hay que entender el barrio en que se ubica. Y para entender ese barrio hay que contraponerlo con el que lo precede históricamente: el Jordaan.',
      jTitle: 'El Jordaan', sTitle: 'Spaarndammerbuurt',
      j: ['Siglo XVII — crecimiento orgánico', 'Alta densidad: calles estrechas, patios oscuros', 'Barrio obrero y artesanal durante tres siglos', 'Problemas sanitarios graves hasta el siglo XX', 'Hoy muy conocido y fuertemente gentrificado', 'Su historia de miseria, borrada del turismo'],
      s: ['Principios del siglo XX — planificación social', 'Ubicado junto al puerto occidental', 'Diseñado para obreros del puerto e industria', 'Bloques con patios, jardines y servicios comunes', 'Arquitectura de la Amsterdamse School', 'La Zaanhof es su edificio más emblemático'],
      body: 'La diferencia no es solo cronológica. El Jordaan creció sin plan director: como puede crecer cualquier ciudad cuando el capital privado dicta las condiciones. La Spaarndammerbuurt es el resultado de una política pública deliberada: la vivienda no como producto, sino como derecho.',
      capJ: 'Plano del Jordaan. La trama irregular del siglo XVII contrasta con la planificación de los barrios sociales del siglo XX.',
      capS: 'Mapa de la Spaarndammerbuurt. La disposición en manzanas con patio interior es visible en la trama urbana.',
      capJP: 'Una calle del Jordaan hacia 1900. El hacinamiento y la falta de infraestructura sanitaria eran la norma.',
    },
    it: {
      act: 'Contesto urbano', num: 'Sezione 5',
      title: 'Jordaan vs Spaarndammerbuurt',
      subtitle: 'Due modi di fare città: crescita organica contro pianificazione sociale.',
      intro: 'Per capire lo Zaanhof bisogna capire il quartiere in cui si trova. E per capire quel quartiere bisogna contrapporlo a quello che lo precede storicamente: il Jordaan.',
      jTitle: 'Il Jordaan', sTitle: 'Spaarndammerbuurt',
      j: ['XVII secolo — crescita organica', 'Alta densità: strade strette, cortili bui', 'Quartiere operaio e artigianale per tre secoli', 'Gravi problemi sanitari fino al XX secolo', 'Oggi molto noto e fortemente gentrificato', 'La sua storia di miseria, cancellata dal turismo'],
      s: ['Inizio XX secolo — pianificazione sociale', 'Situato accanto al porto occidentale', 'Progettato per operai del porto e dell\'industria', 'Blocchi con cortili, giardini e servizi comuni', 'Architettura della Amsterdamse School', 'Lo Zaanhof è il suo edificio più emblematico'],
      body: 'La differenza non è solo cronologica. Il Jordaan crebbe senza piano direttore: come può crescere qualsiasi città quando il capitale privato detta le condizioni. La Spaarndammerbuurt è il risultato di una politica pubblica deliberata: l\'abitazione non come prodotto, ma come diritto.',
      capJ: 'Planimetria del Jordaan. La trama irregolare del XVII secolo contrasta con la pianificazione dei quartieri sociali del XX secolo.',
      capS: 'Mappa della Spaarndammerbuurt. La disposizione a isolati con cortile interno è visibile nella trama urbana.',
      capJP: 'Una strada del Jordaan verso il 1900. Il sovraffollamento e la mancanza di infrastrutture sanitarie erano la norma.',
    },
    en: {
      act: 'Urban Context', num: 'Section 5',
      title: 'Jordaan vs Spaarndammerbuurt',
      subtitle: 'Two ways of making a city: organic growth versus social planning.',
      intro: 'To understand the Zaanhof you need to understand the neighbourhood it sits in. And to understand that neighbourhood you need to contrast it with the one that historically preceded it: the Jordaan.',
      jTitle: 'The Jordaan', sTitle: 'Spaarndammerbuurt',
      j: ['17th century — organic growth', 'High density: narrow streets, dark courtyards', 'Working-class and artisan neighbourhood for three centuries', 'Serious sanitary problems well into the 20th century', 'Today well-known and heavily gentrified', 'Its history of poverty erased from tourism'],
      s: ['Early 20th century — social planning', 'Located next to Amsterdam\'s western harbour', 'Designed for dock and industrial workers', 'Blocks with courtyards, gardens and communal amenities', 'Amsterdamse School architecture', 'The Zaanhof is its most emblematic building'],
      body: 'The difference is not only chronological. The Jordaan grew without a master plan: as any city can grow when private capital dictates the terms. The Spaarndammerbuurt is the result of a deliberate public policy: housing not as a commodity, but as a right.',
      capJ: 'Plan of the Jordaan. The irregular seventeenth-century fabric contrasts with the planning of the twentieth-century social neighbourhoods.',
      capS: 'Map of the Spaarndammerbuurt. The arrangement of blocks with inner courtyard is visible in the urban fabric.',
      capJP: 'A street in the Jordaan around 1900. Overcrowding and lack of sanitary infrastructure were the norm.',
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
      <div class="text-block mb-8" style="max-width:780px"><p>${t.intro}</p></div>

      <div class="compare-grid mt-6 mb-8">
        <div class="compare-col">
          <h3>${t.jTitle}</h3>
          <ul>${t.j.map(i=>`<li>${i}</li>`).join('')}</ul>
        </div>
        <div class="compare-col">
          <h3>${t.sTitle}</h3>
          <ul>${t.s.map(i=>`<li>${i}</li>`).join('')}</ul>
        </div>
      </div>

      <div class="text-block mb-8" style="max-width:780px"><p>${t.body}</p></div>

      <div class="content-grid content-grid-3" style="max-width:1100px;align-items:start">
        ${img('jordaan-map', t.capJ, '280px')}
        <figure class="img-figure">
          <div class="img-wrapper" style="max-height:280px;overflow:hidden">
            <img src="images/Spaarndammerbuurt map.png" alt="${t.capS}" loading="lazy" style="width:100%;height:280px;object-fit:cover;object-position:center 30%;cursor:zoom-in">
          </div>
          <figcaption>${t.capS}</figcaption>
        </figure>
        ${img('jordaan-1900', t.capJP, '280px')}
      </div>
    </div>`;
});

/* ───────────────────────────────────────────────────────────────
   SECCIÓN 6 — Las Ciudades Jardín
─────────────────────────────────────────────────────────────── */
registerSection(5, (lang) => {
  const t = {
    es: {
      act: 'Contexto ideológico', num: 'Sección 6',
      title: 'Las Ciudades Jardín',
      subtitle: 'Ebenezer Howard y la utopía de combinar lo mejor de la ciudad y del campo.',
      body1: 'En 1898, el taquígrafo y reformador social británico Ebenezer Howard publicó <em>To-morrow: A Peaceful Path to Real Reform</em>. En ese libro —reeditado en 1902 como <em>Garden Cities of To-Morrow</em>— Howard propuso una idea que iba a circular por todo el mundo: la Ciudad Jardín.',
      body2: 'La idea era sencilla en su formulación pero radical en sus implicaciones. Las ciudades industriales eran demasiado densas, ruidosas y malsanas. El campo era demasiado aislado y sin oportunidades. La Ciudad Jardín sería la síntesis: comunidades planificadas de tamaño moderado, con viviendas con jardín, zonas verdes comunes, industria controlada y gobierno cooperativo.',
      body3: 'Howard representó su idea con un diagrama de tres imanes: el campo, la ciudad y la ciudad-campo. Cada imán tenía sus atractivos y sus problemas. El tercer imán —la Ciudad Jardín— combinaba las ventajas de ambos sin sus inconvenientes.',
      body4: 'El concepto de Ciudad Jardín influyó directamente en el diseño de barrios obreros en toda Europa y más allá. La Zaanhof no es una Ciudad Jardín en el sentido estricto del término: es un <em>hof</em> urbano denso, no una comunidad dispersa. Pero su patio central, su escala humana y su concepto de comunidad dentro de la ciudad beben de la misma corriente de ideas.',
      hTitle: 'El diagrama de los tres imanes',
      hDesc: 'Howard propuso que la Ciudad Jardín combinara las ventajas del campo (aire, espacio, naturaleza) con las de la ciudad (trabajo, cultura, servicios). El resultado: una comunidad planificada, autosuficiente y de escala humana.',
      capTM: 'El diagrama de los tres imanes de Howard (1898). Campo, Ciudad y Ciudad-Campo como tres sistemas en competencia por atraer a la población.',
      ph2: 'plano de Letchworth Garden City, primera ciudad jardín del mundo',
      ph2s: ['Wikimedia Commons', 'Letchworth Garden City Heritage Foundation'],
      ph2c: 'Letchworth Garden City (1903, Hertfordshire). Primera ciudad jardín construida según los principios de Howard.',
    },
    it: {
      act: 'Contesto ideologico', num: 'Sezione 6',
      title: 'Le Città Giardino',
      subtitle: 'Ebenezer Howard e l\'utopia di combinare il meglio della città e della campagna.',
      body1: 'Nel 1898, lo stenografo e riformatore sociale britannico Ebenezer Howard pubblicò <em>To-morrow: A Peaceful Path to Real Reform</em>. In quel libro — riedito nel 1902 come <em>Garden Cities of To-Morrow</em> — Howard propose un\'idea destinata a circolare in tutto il mondo: la Città Giardino.',
      body2: 'L\'idea era semplice nella formulazione ma radicale nelle implicazioni. Le città industriali erano troppo dense, rumorose e malsane. La campagna era troppo isolata e priva di opportunità. La Città Giardino sarebbe stata la sintesi: comunità pianificate di dimensioni moderate, con case con giardino, aree verdi comuni, industria controllata e governo cooperativo.',
      body3: 'Howard rappresentò la sua idea con un diagramma dei tre magneti: la campagna, la città e la città-campagna. Ogni magnete aveva i suoi attrattori e i suoi problemi. Il terzo magnete — la Città Giardino — combinava i vantaggi di entrambi senza i loro svantaggi.',
      body4: 'Il concetto di Città Giardino influenzò direttamente la progettazione di quartieri operai in tutta Europa e oltre. Lo Zaanhof non è una Città Giardino in senso stretto: è un <em>hof</em> urbano denso, non una comunità dispersa. Ma il suo cortile centrale, la sua scala umana e il suo concetto di comunità nella città attingono alla stessa corrente di idee.',
      hTitle: 'Il diagramma dei tre magneti',
      hDesc: 'Howard propose che la Città Giardino combinasse i vantaggi della campagna (aria, spazio, natura) con quelli della città (lavoro, cultura, servizi). Il risultato: una comunità pianificata, autosufficiente e a scala umana.',
      capTM: 'Il diagramma dei tre magneti di Howard (1898). Campagna, Città e Città-Campagna come tre sistemi in competizione per attrarre la popolazione.',
      ph2: 'planimetria di Letchworth Garden City, prima città giardino del mondo',
      ph2s: ['Wikimedia Commons', 'Letchworth Garden City Heritage Foundation'],
      ph2c: 'Letchworth Garden City (1903, Hertfordshire). Prima città giardino costruita secondo i principi di Howard.',
    },
    en: {
      act: 'Ideological Context', num: 'Section 6',
      title: 'Garden Cities',
      subtitle: 'Ebenezer Howard and the utopia of combining the best of city and countryside.',
      body1: 'In 1898, British shorthand writer and social reformer Ebenezer Howard published <em>To-morrow: A Peaceful Path to Real Reform</em>. In that book — reissued in 1902 as <em>Garden Cities of To-Morrow</em> — Howard proposed an idea that would travel around the world: the Garden City.',
      body2: 'The idea was simple in its formulation but radical in its implications. Industrial cities were too dense, noisy and unhealthy. The countryside was too isolated and offered too few opportunities. The Garden City would be the synthesis: planned communities of moderate size, with houses with gardens, shared green spaces, controlled industry and cooperative governance.',
      body3: 'Howard represented his idea with a diagram of three magnets: the countryside, the city and the town-country. Each magnet had its attractions and its problems. The third magnet — the Garden City — combined the advantages of both without their drawbacks.',
      body4: 'The Garden City concept directly influenced the design of working-class neighbourhoods across Europe and beyond. The Zaanhof is not a Garden City in the strict sense: it is a dense urban <em>hof</em>, not a dispersed community. But its central courtyard, its human scale and its concept of community within the city draw from the same current of ideas.',
      hTitle: 'The Three Magnets diagram',
      hDesc: 'Howard proposed that the Garden City would combine the advantages of the countryside (air, space, nature) with those of the city (work, culture, services). The result: a planned, self-sufficient, human-scale community.',
      capTM: 'Howard\'s Three Magnets diagram (1898). Town, Country and Town-Country as three competing systems for attracting population.',
      ph2: 'plan of Letchworth Garden City, the world\'s first garden city',
      ph2s: ['Wikimedia Commons', 'Letchworth Garden City Heritage Foundation'],
      ph2c: 'Letchworth Garden City (1903, Hertfordshire). The first garden city built according to Howard\'s principles.',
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
      <div class="content-grid content-grid-2" style="align-items:start;max-width:1100px">
        <div class="text-block">
          <p>${t.body1}</p>
          <p>${t.body2}</p>
          <p>${t.body3}</p>
          <p>${t.body4}</p>
        </div>
        <div style="display:flex;flex-direction:column;gap:20px">
          <div class="card">
            <h4>${t.hTitle}</h4>
            <p>${t.hDesc}</p>
          </div>
          ${img('three-magnets', t.capTM, '340px')}
          ${img('letchworth-garden-city', t.ph2c, '180px')}
        </div>
      </div>
    </div>`;
});
