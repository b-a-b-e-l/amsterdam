/* ═══════════════════════════════════════════════════════════════
   ZAANHOF — sections_13-18.js
   Secciones 13–18: La Zaanhof en detalle
═══════════════════════════════════════════════════════════════ */

/* ───────────────────────────────────────────────────────────────
   SECCIÓN 13 — Presentando la Zaanhof
─────────────────────────────────────────────────────────────── */
registerSection(12, (lang) => {
  const t = {
    es: {
      act: 'La Zaanhof en detalle', num: 'Sección 13',
      title: 'Presentando la Zaanhof',
      subtitle: 'Un conjunto de vivienda social que funciona como una pequeña ciudad dentro de la ciudad.',
      body1: 'La Zaanhof es un complejo de vivienda social construido entre 1917 y 1928 en el barrio de Spaarndammerbuurt de Ámsterdam. Fue diseñado por el arquitecto Herman Walenkamp para la woningcorporatie Rochdale, una de las asociaciones de vivienda sin ánimo de lucro más activas de la ciudad en ese período.',
      body2: 'El nombre proviene de la calle principal que bordea el conjunto: la Zaanstraat, que a su vez toma el nombre del río Zaan, en la región de Zaan al norte de Ámsterdam. El sufijo <em>hof</em> en neerlandés significa patio o corte: un espacio cerrado y comunitario. El Zaanhof es literalmente "el patio de la Zaan".',
      body3: 'El complejo tiene una estructura de doble capa: un anillo exterior de cinco pisos que da a las calles, y un anillo interior de tres pisos que da al patio. Entre ambas capas hay jardines privados de los residentes. El patio central es accesible para todos, a través de seis entradas distribuidas por los cuatro lados del conjunto.',
      body4: 'Lo que más llama la atención al entrar por primera vez son los marcos de las ventanas en amarillo ocre, que contrastan con el ladrillo oscuro. Una paleta que da calidez e identidad visual al conjunto. El patio no es un jardín ornamental: es un espacio de vida, con árboles, caminos, y durante décadas, también con un mercadillo semanal.',
      facts: [
        { k: '1917–1928', l: lang === 'es' ? 'Período de construcción' : lang === 'it' ? 'Periodo di costruzione' : 'Construction period' },
        { k: '~223', l: lang === 'es' ? 'Viviendas originales' : lang === 'it' ? 'Abitazioni originali' : 'Original dwellings' },
        { k: 'Rochdale', l: lang === 'es' ? 'Corporación de vivienda' : lang === 'it' ? 'Corporazione abitativa' : 'Housing corporation' },
        { k: 'H. Walenkamp', l: lang === 'es' ? 'Arquitecto' : lang === 'it' ? 'Architetto' : 'Architect' },
      ],
      ph1: 'fotografía histórica de la Zaanhof — período 1920s',
      ph1s: ['Stadsarchief Amsterdam', 'Beeldbank Amsterdam'],
      ph1c: 'La Zaanhof hacia 1920. El conjunto recién terminado, con el patio interior aún sin la vegetación actual.',
      ph2: 'fotografía aérea o plano del perímetro de la manzana Zaanhof',
      ph2s: ['Beeldbank Amsterdam', 'Wikimedia Commons'],
      ph2c: 'Vista de la manzana completa del Zaanhof. El patio interior longitudinal es el corazón del conjunto.',
    },
    it: {
      act: 'Lo Zaanhof in dettaglio', num: 'Sezione 13',
      title: 'Presentazione dello Zaanhof',
      subtitle: 'Un complesso di edilizia sociale che funziona come una piccola città nella città.',
      body1: 'Lo Zaanhof è un complesso di edilizia sociale costruito tra il 1917 e il 1928 nel quartiere Spaarndammerbuurt di Amsterdam. Fu progettato dall\'architetto Herman Walenkamp per la woningcorporatie Rochdale, una delle associazioni abitative senza scopo di lucro più attive della città in quel periodo.',
      body2: 'Il nome deriva dalla strada principale che costeggia il complesso: la Zaanstraat, che a sua volta prende il nome dal fiume Zaan, nella regione dello Zaan a nord di Amsterdam. Il suffisso <em>hof</em> in olandese significa cortile o corte: uno spazio chiuso e comunitario. Lo Zaanhof è letteralmente "il cortile dello Zaan".',
      body3: 'Il complesso ha una struttura a doppio strato: un anello esterno di cinque piani che dà sulle strade e un anello interno di tre piani che dà sul cortile. Tra i due strati ci sono giardini privati dei residenti. Il cortile centrale è accessibile a tutti, attraverso sei ingressi distribuiti sui quattro lati del complesso.',
      body4: 'La cosa che colpisce di più al primo ingresso sono le cornici delle finestre in giallo ocra, che contrastano con il mattone scuro. Una palette che dà calore e identità visiva al complesso. Il cortile non è un giardino ornamentale: è uno spazio di vita, con alberi, percorsi e, per decenni, anche con un mercatino settimanale.',
      facts: [
        { k: '1917–1928', l: 'Periodo di costruzione' },
        { k: '~223', l: 'Abitazioni originali' },
        { k: 'Rochdale', l: 'Corporazione abitativa' },
        { k: 'H. Walenkamp', l: 'Architetto' },
      ],
      ph1: 'fotografia storica dello Zaanhof — periodo anni \'20',
      ph1s: ['Stadsarchief Amsterdam', 'Beeldbank Amsterdam'],
      ph1c: 'Lo Zaanhof verso il 1920. Il complesso appena terminato, con il cortile interno ancora privo della vegetazione attuale.',
      ph2: 'fotografia aerea o planimetria del perimetro dell\'isolato Zaanhof',
      ph2s: ['Beeldbank Amsterdam', 'Wikimedia Commons'],
      ph2c: 'Vista dell\'intero isolato dello Zaanhof. Il cortile interno longitudinale è il cuore del complesso.',
    },
    en: {
      act: 'The Zaanhof in Detail', num: 'Section 13',
      title: 'Introducing the Zaanhof',
      subtitle: 'A social housing complex that functions as a small city within the city.',
      body1: 'The Zaanhof is a social housing complex built between 1917 and 1928 in Amsterdam\'s Spaarndammerbuurt. It was designed by architect Herman Walenkamp for the woningcorporatie Rochdale, one of the city\'s most active non-profit housing associations of that period.',
      body2: 'The name comes from the main street bordering the complex: Zaanstraat, which in turn takes its name from the river Zaan, in the Zaan region north of Amsterdam. The suffix <em>hof</em> in Dutch means courtyard or court: a closed and communal space. The Zaanhof is literally "the courtyard of the Zaan".',
      body3: 'The complex has a double-layer structure: an outer ring of five storeys facing the streets, and an inner ring of three storeys facing the courtyard. Between the two layers are the private gardens of residents. The central courtyard is accessible to everyone, through six entrances distributed around all four sides of the complex.',
      body4: 'The most striking thing on first entering are the ochre-yellow window frames, contrasting with the dark brick — a palette that gives warmth and visual identity to the whole. The courtyard is not an ornamental garden: it is a living space, with trees, paths and, for decades, a weekly market.',
      facts: [
        { k: '1917–1928', l: 'Construction period' },
        { k: '~223', l: 'Original dwellings' },
        { k: 'Rochdale', l: 'Housing corporation' },
        { k: 'H. Walenkamp', l: 'Architect' },
      ],
      ph1: 'historical photograph of the Zaanhof — 1920s period',
      ph1s: ['Stadsarchief Amsterdam', 'Beeldbank Amsterdam'],
      ph1c: 'The Zaanhof around 1920. The newly completed complex, with the inner courtyard not yet having its current vegetation.',
      ph2: 'aerial photograph or plan of the Zaanhof block perimeter',
      ph2s: ['Beeldbank Amsterdam', 'Wikimedia Commons'],
      ph2c: 'View of the complete Zaanhof block. The longitudinal inner courtyard is the heart of the complex.',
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
          <div class="key-facts">
            ${t.facts.map(f => keyFact(f.k, f.l)).join('')}
          </div>
          ${img('zaanhof-antique', t.ph1c, '240px')}
          ${img('zaanhof-old-facade', t.ph2c, '200px')}
        </div>
      </div>
    </div>`;
});

/* ───────────────────────────────────────────────────────────────
   SECCIÓN 14 — El plano maestro
─────────────────────────────────────────────────────────────── */
registerSection(13, (lang) => {
  const t = {
    es: {
      act: 'La Zaanhof en detalle', num: 'Sección 14',
      title: 'El plano maestro',
      subtitle: 'Cómo Walenkamp organizó el espacio para crear comunidad.',
      body1: 'El plano de la Zaanhof es una de sus contribuciones más notables. Walenkamp no diseñó un bloque de viviendas, sino un sistema de espacios: la relación entre el espacio público de la calle, el espacio semipúblico del patio y el espacio privado de cada vivienda.',
      body2: 'La manzana tiene una forma aproximadamente rectangular, con el eje principal orientado norte-sur. Los bloques de viviendas se disponen en torno a este eje, creando un patio interior longitudinal de cerca de 200 metros de largo y unos 30 metros de ancho.',
      body3: 'Los accesos al patio son controlados: se entra a través de portales monumentales en las fachadas exteriores, que actúan como filtros entre el espacio público de la calle y el espacio comunitario del patio. Esta transición no es funcional solamente: es también simbólica. Cruzar el portal es cruzar un umbral.',
      body4: 'Dentro del patio, la escala cambia. Las fachadas interiores son más bajas, más domésticas. Hay balcones y galerías. Hay árboles. La vida del patio es diferente de la vida de la calle: más lenta, más íntima, más comunitaria.',
      body5: 'En el plano original de Walenkamp, el patio estaba pensado para incluir una escuela en uno de sus extremos. Esa escuela nunca se construyó, pero el espacio que habría ocupado sigue siendo reconocible en la morfología del conjunto.',
      labels: lang === 'es'
        ? ['Portal norte (entrada principal)', 'Patio interior longitudinal (~200 m)', 'Portal sur', 'Bloques residenciales perimetrales', 'Espacio escolar previsto (no construido)', 'Fachada exterior hacia Zaanstraat']
        : lang === 'it'
        ? ['Portale nord (ingresso principale)', 'Cortile interno longitudinale (~200 m)', 'Portale sud', 'Blocchi residenziali perimetrali', 'Spazio scolastico previsto (non costruito)', 'Facciata esterna verso Zaanstraat']
        : ['North portal (main entrance)', 'Longitudinal inner courtyard (~200 m)', 'South portal', 'Perimeter residential blocks', 'Planned school space (not built)', 'Exterior facade facing Zaanstraat'],
      ph1: 'plano arquitectónico original de la Zaanhof — planta baja',
      ph1s: ['Stadsarchief Amsterdam', 'Beeldbank Amsterdam'],
      ph1c: 'Plano original de la Zaanhof (c. 1917). La disposición en torno al patio longitudinal es el elemento organizador central.',
      ph2: 'fotografía del patio interior desde el portal norte',
      ph2s: ['Beeldbank Amsterdam', 'Wikimedia Commons'],
      ph2c: 'El patio interior del Zaanhof visto desde el portal norte. La perspectiva longitudinal revela la escala del espacio comunitario.',
    },
    it: {
      act: 'Lo Zaanhof in dettaglio', num: 'Sezione 14',
      title: 'Il piano generale',
      subtitle: 'Come Walenkamp ha organizzato lo spazio per creare comunità.',
      body1: 'Il piano dello Zaanhof è uno dei suoi contributi più notevoli. Walenkamp non progettò un blocco di abitazioni, ma un sistema di spazi: la relazione tra lo spazio pubblico della strada, lo spazio semipubblico del cortile e lo spazio privato di ogni abitazione.',
      body2: 'L\'isolato ha una forma approssimativamente rettangolare, con l\'asse principale orientato nord-sud. I blocchi abitativi si dispongono attorno a questo asse, creando un cortile interno longitudinale di circa 200 metri di lunghezza e una trentina di larghezza.',
      body3: 'Gli accessi al cortile sono controllati: si entra attraverso portali monumentali nelle facciate esterne, che fungono da filtri tra lo spazio pubblico della strada e lo spazio comunitario del cortile. Questa transizione non è solo funzionale: è anche simbolica. Attraversare il portale significa varcare una soglia.',
      body4: 'All\'interno del cortile, la scala cambia. Le facciate interne sono più basse, più domestiche. Ci sono balconi e gallerie. Ci sono alberi. La vita del cortile è diversa da quella della strada: più lenta, più intima, più comunitaria.',
      body5: 'Nel piano originale di Walenkamp, il cortile era pensato per includere una scuola a una delle sue estremità. Quella scuola non fu mai costruita, ma lo spazio che avrebbe occupato è ancora riconoscibile nella morfologia del complesso.',
      labels: ['Portale nord (ingresso principale)', 'Cortile interno longitudinale (~200 m)', 'Portale sud', 'Blocchi residenziali perimetrali', 'Spazio scolastico previsto (non costruito)', 'Facciata esterna verso Zaanstraat'],
      ph1: 'piano architettonico originale dello Zaanhof — pianta piano terra',
      ph1s: ['Stadsarchief Amsterdam', 'Beeldbank Amsterdam'],
      ph1c: 'Piano originale dello Zaanhof (c. 1917). La disposizione attorno al cortile longitudinale è l\'elemento organizzatore centrale.',
      ph2: 'fotografia del cortile interno dal portale nord',
      ph2s: ['Beeldbank Amsterdam', 'Wikimedia Commons'],
      ph2c: 'Il cortile interno dello Zaanhof visto dal portale nord. La prospettiva longitudinale rivela la scala dello spazio comunitario.',
    },
    en: {
      act: 'The Zaanhof in Detail', num: 'Section 14',
      title: 'The Master Plan',
      subtitle: 'How Walenkamp organised space to create community.',
      body1: 'The plan of the Zaanhof is one of its most notable contributions. Walenkamp did not design a housing block, but a system of spaces: the relationship between the public space of the street, the semi-public space of the courtyard, and the private space of each dwelling.',
      body2: 'The block has an approximately rectangular form, with the main axis oriented north-south. The residential blocks are arranged around this axis, creating a longitudinal inner courtyard approximately 200 metres long and some 30 metres wide.',
      body3: 'Access to the courtyard is controlled: one enters through monumental portals in the exterior facades, which act as filters between the public space of the street and the communal space of the courtyard. This transition is not only functional: it is also symbolic. To cross the portal is to cross a threshold.',
      body4: 'Inside the courtyard, the scale changes. The interior facades are lower, more domestic. There are balconies and galleries. There are trees. Life in the courtyard is different from life on the street: slower, more intimate, more communal.',
      body5: 'In Walenkamp\'s original plan, the courtyard was intended to include a school at one end. That school was never built, but the space it would have occupied remains recognisable in the morphology of the complex.',
      labels: ['North portal (main entrance)', 'Longitudinal inner courtyard (~200 m)', 'South portal', 'Perimeter residential blocks', 'Planned school space (not built)', 'Exterior facade facing Zaanstraat'],
      ph1: 'original architectural plan of the Zaanhof — ground floor plan',
      ph1s: ['Stadsarchief Amsterdam', 'Beeldbank Amsterdam'],
      ph1c: 'Original plan of the Zaanhof (c. 1917). The arrangement around the longitudinal courtyard is the central organising element.',
      ph2: 'photograph of the inner courtyard from the north portal',
      ph2s: ['Beeldbank Amsterdam', 'Wikimedia Commons'],
      ph2c: 'The inner courtyard of the Zaanhof seen from the north portal. The longitudinal perspective reveals the scale of the communal space.',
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
          <p>${t.body5}</p>
        </div>
        <div style="display:flex;flex-direction:column;gap:20px">
          <div class="map-feature">
            <div class="map-feature-header">Zaanhof — ${lang === 'es' ? 'Plano maestro' : lang === 'it' ? 'Piano generale' : 'Master Plan'}</div>
            <img src="${IMAGES['zaanhof-planos']}" alt="${t.ph1c}" style="width:100%;height:300px;object-fit:cover;object-position:center top;cursor:zoom-in">
          </div>
          <div class="card">
            <ul>${t.labels.map((l,i) => `<li><strong>${i+1}.</strong> ${l}</li>`).join('')}</ul>
          </div>
          ${img('zaanhof-antique', t.ph2c, '200px')}
        </div>
      </div>
    </div>`;
});

/* ───────────────────────────────────────────────────────────────
   SECCIÓN 15 — La experiencia de entrar
─────────────────────────────────────────────────────────────── */
registerSection(14, (lang) => {
  const t = {
    es: {
      act: 'La Zaanhof en detalle', num: 'Sección 15',
      title: 'La experiencia de entrar',
      subtitle: 'Seis entradas, dos capas, un patio: cómo la arquitectura organiza la sorpresa.',
      body1: 'El Zaanhof tiene seis entradas. No es un detalle menor: es una declaración sobre cómo quería funcionar el conjunto. No hay una sola puerta monumental que concentre toda la entrada y salida. Hay seis accesos repartidos por los cuatro lados, cada uno con su propio carácter.',
      body2: 'Las entradas norte y sur son solo peatonales. La del sur pasa junto a una pequeña fuente y bajo un edificio de inspiración románica —casi un castillo en miniatura— antes de desembocar en el patio. La del norte tiene un recorrido similar, pero al final hay una escalera que sube a la Spaarndammerdijk. Esa diferencia de altura es un recordatorio de que el suelo bajo el Zaanhof fue un dique.',
      body3: 'En el lado oeste hay tres entradas. Dos de ellas tienen un edificio alto e imponente que cruza por encima del callejón, creando un efecto de túnel. La tercera es más abierta: solo pilares de piedra y un carril bici. Pero sobre esa puerta hay dos paneles de azulejos que merecen pausa.',
      body4: 'A la izquierda: un gallo rojo sobre un sol naciente. Una referencia explícita al socialismo y al movimiento obrero de la época. A la derecha: un pájaro blanco sobre una puesta de sol. Una referencia a la Primera Guerra Mundial. Si miras con atención, hay un segundo pájaro volando frente al sol.',
      body5: 'Lo más llamativo al entrar por primera vez son los marcos de las ventanas en amarillo ocre, que contrastan con el ladrillo oscuro. Una paleta que da calidez e identidad visual al conjunto desde la primera mirada.',
      woezel: 'Desde 1979 hay en el patio una escultura llamada <em>De Woezel</em>, inspirada en los cuentos de Winnie the Pooh. La hizo la artista Marijke Ouwendag-van Lis, que creía que los parques infantiles neerlandeses eran demasiado uniformes. Hizo esculturas similares para unos 30 parques en los Países Bajos.',
      woezelLabel: 'De Woezel (1979)',
      q: 'El portal de la Zaanhof no es una entrada: es una promesa.',
      ph1c: 'El portal norte del Zaanhof. La inscripción "Woningbouw Vereeniging — Het Westen — Anno 1919" data la construcción y nombra a la corporación de vivienda responsable.',
      ph2c: 'El patio interior del Zaanhof hoy. Los marcos amarillo ocre de las ventanas, los árboles maduros y los caminos definen un espacio de vida comunitaria activa.',
    },
    it: {
      act: 'Lo Zaanhof in dettaglio', num: 'Sezione 15',
      title: 'L\'esperienza di entrare',
      subtitle: 'Sei ingressi, due strati, un cortile: come l\'architettura organizza la sorpresa.',
      body1: 'Lo Zaanhof ha sei ingressi. Non è un dettaglio secondario: è una dichiarazione su come il complesso voleva funzionare. Non c\'è un\'unica porta monumentale. Ci sono sei accessi distribuiti sui quattro lati, ognuno con il proprio carattere.',
      body2: 'Gli ingressi nord e sud sono solo pedonali. Quello sud passa accanto a una piccola fontana e sotto un edificio di ispirazione romanica — quasi un castello in miniatura — prima di sfociare nel cortile. Quello nord ha un percorso simile, ma alla fine c\'è una scala che sale allo Spaarndammerdijk. Quella differenza di quota è un promemoria che il suolo sotto lo Zaanhof fu un argine.',
      body3: 'Sul lato ovest ci sono tre ingressi. Due hanno un edificio alto e imponente che attraversa il vicolo, creando un effetto tunnel. Il terzo è più aperto: solo pilastri in pietra e una pista ciclabile. Ma sopra quel portale ci sono due pannelli di piastrelle che meritano attenzione.',
      body4: 'A sinistra: un gallo rosso su un sole nascente. Un riferimento esplicito al socialismo e al movimento operaio dell\'epoca. A destra: un uccello bianco su un tramonto. Un riferimento alla Prima Guerra Mondiale. Se si guarda con attenzione, c\'è un secondo uccello che vola davanti al sole.',
      body5: 'La cosa più sorprendente al primo ingresso sono le cornici delle finestre in giallo ocra, che contrastano con il mattone scuro. Una palette che dà calore e identità visiva al complesso al primo sguardo.',
      woezel: 'Dal 1979 nel cortile c\'è una scultura chiamata <em>De Woezel</em>, ispirata alle storie di Winnie the Pooh. L\'ha realizzata l\'artista Marijke Ouwendag-van Lis, che riteneva i parchi giochi olandesi troppo uniformi. Ha creato sculture simili per circa 30 parchi nei Paesi Bassi.',
      woezelLabel: 'De Woezel (1979)',
      q: 'Il portale dello Zaanhof non è un ingresso: è una promessa.',
      ph1c: 'Il portale nord dello Zaanhof. L\'iscrizione "Woningbouw Vereeniging — Het Westen — Anno 1919" data la costruzione e nomina la corporazione abitativa responsabile.',
      ph2c: 'Il cortile interno dello Zaanhof oggi. Le cornici giallo ocra delle finestre, gli alberi maturi e i percorsi definiscono uno spazio di vita comunitaria attiva.',
    },
    en: {
      act: 'The Zaanhof in Detail', num: 'Section 15',
      title: 'The Experience of Entering',
      subtitle: 'Six entrances, two layers, one courtyard: how architecture organises surprise.',
      body1: 'The Zaanhof has six entrances. That is not a minor detail: it is a declaration about how the complex was meant to work. There is no single monumental gate concentrating all movement. There are six accesses distributed around all four sides, each with its own character.',
      body2: 'The north and south entrances are pedestrian only. The south one passes a small fountain and under a Romanesque-inspired building — almost a miniature castle — before opening into the courtyard. The north one follows a similar route, but ends with a staircase that climbs up to the Spaarndammerdijk. That difference in height is a reminder that the ground beneath the Zaanhof was once a dyke.',
      body3: 'On the west side there are three entrances. Two have a tall, imposing building crossing over the narrow lane, creating a tunnel effect. The third is more open: just stone pillars and a cycle path. But above that gate are two tile panels worth stopping for.',
      body4: 'On the left: a red cockerel on a rising sun. An explicit reference to socialism and the workers\' movement of the time. On the right: a white bird on a sunset. A reference to the First World War. If you look carefully, there is a second bird flying before the sun.',
      body5: 'The most striking thing on first entering are the ochre-yellow window frames, contrasting with the dark brick. A palette that gives warmth and visual identity to the complex from the very first glance.',
      woezel: 'Since 1979 the courtyard has a sculpture called <em>De Woezel</em>, inspired by the Winnie the Pooh stories. It was made by artist Marijke Ouwendag-van Lis, who felt Dutch playgrounds looked too similar to each other. She made comparable sculptures for some 30 playgrounds across the Netherlands.',
      woezelLabel: 'De Woezel (1979)',
      q: 'The portal of the Zaanhof is not an entrance: it is a promise.',
      ph1c: 'The north portal of the Zaanhof. The inscription "Woningbouw Vereeniging — Het Westen — Anno 1919" dates the construction and names the responsible housing corporation.',
      ph2c: 'The inner courtyard of the Zaanhof today. The ochre-yellow window frames, mature trees and paths define an active communal living space.',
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
          <p>${t.body5}</p>
          ${pullQuote(t.q)}
          ${divider()}
          <div class="card">
            <h4>${t.woezelLabel}</h4>
            <p>${t.woezel}</p>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:16px">
          ${img('zaanhof-ingang', t.ph1c, '320px')}
          ${img('zaanhof-binnentuin', t.ph2c, '280px')}
        </div>
      </div>
    </div>`;
});

/* ───────────────────────────────────────────────────────────────
   SECCIÓN 16 — La escuela que nunca se construyó
─────────────────────────────────────────────────────────────── */
registerSection(15, (lang) => {
  const t = {
    es: {
      act: 'La Zaanhof en detalle', num: 'Sección 16',
      title: 'La escuela que nunca se construyó',
      subtitle: 'Una ausencia que dice mucho sobre las tensiones entre la ambición y la realidad.',
      body1: 'En el plano original de Walenkamp para la Zaanhof, el extremo sur del patio interior estaba reservado para una escuela. Era una parte integral del concepto: el Zaanhof no solo sería un lugar para dormir, sino una comunidad completa con servicios educativos para los hijos de los trabajadores.',
      body2: 'La escuela nunca se construyó. Las razones exactas no están del todo claras, pero probablemente se debieron a una combinación de factores: costes, negociaciones con el municipio sobre la provisión de servicios educativos, y los cambios de prioridades que trajo la primera posguerra.',
      body3: 'La ausencia de la escuela no es solo un dato histórico menor. Es un síntoma de las limitaciones reales que tuvo el proyecto de vivienda social holandés: incluso cuando la ambición era grande, la realidad de los presupuestos y las negociaciones institucionales podía imponer sus propios límites.',
      body4: 'El espacio que habría ocupado la escuela se integró de otras maneras al conjunto. Hoy esa parte del patio tiene un carácter diferente: más abierto, menos definido, como si el espacio todavía estuviera esperando que se decidiera qué hacer con él.',
      note: 'Esta información sobre la escuela no construida proviene de fuentes del Stadsarchief Amsterdam y estudios sobre la Amsterdamse School. Los detalles específicos sobre las razones de su cancelación deben verificarse con fuentes primarias.',
      ph1: 'plano de la Zaanhof mostrando el espacio previsto para la escuela',
      ph1s: ['Stadsarchief Amsterdam', 'Beeldbank Amsterdam'],
      ph1c: 'Detalle del plano original de la Zaanhof. El espacio previsto para la escuela en el extremo sur del patio es visible en el plano original.',
      ph2: 'fotografía actual del extremo sur del patio interior',
      ph2s: ['Beeldbank Amsterdam', 'Wikimedia Commons'],
      ph2c: 'El extremo sur del patio interior del Zaanhof hoy. El espacio donde debería estar la escuela conserva una apertura que lo distingue del resto del patio.',
    },
    it: {
      act: 'Lo Zaanhof in dettaglio', num: 'Sezione 16',
      title: 'La scuola mai costruita',
      subtitle: 'Un\'assenza che dice molto sulle tensioni tra ambizione e realtà.',
      body1: 'Nel piano originale di Walenkamp per lo Zaanhof, l\'estremità sud del cortile interno era riservata a una scuola. Era parte integrante del concetto: lo Zaanhof non sarebbe stato solo un luogo per dormire, ma una comunità completa con servizi educativi per i figli dei lavoratori.',
      body2: 'La scuola non fu mai costruita. Le ragioni esatte non sono del tutto chiare, ma probabilmente si dovettero a una combinazione di fattori: costi, trattative con il comune riguardo alla fornitura di servizi educativi e i cambiamenti di priorità portati dal primo dopoguerra.',
      body3: 'L\'assenza della scuola non è solo un dato storico minore. È un sintomo dei limiti reali del progetto di edilizia sociale olandese: anche quando l\'ambizione era grande, la realtà dei bilanci e delle negoziazioni istituzionali poteva imporre i propri limiti.',
      body4: 'Lo spazio che avrebbe occupato la scuola fu integrato in altri modi nel complesso. Oggi quella parte del cortile ha un carattere diverso: più aperta, meno definita, come se lo spazio stesse ancora aspettando che si decidesse cosa farne.',
      note: 'Queste informazioni sulla scuola non costruita provengono da fonti dello Stadsarchief Amsterdam e da studi sulla Amsterdamse School. I dettagli specifici sulle ragioni della sua cancellazione devono essere verificati con fonti primarie.',
      ph1: 'planimetria dello Zaanhof con lo spazio previsto per la scuola',
      ph1s: ['Stadsarchief Amsterdam', 'Beeldbank Amsterdam'],
      ph1c: 'Dettaglio del piano originale dello Zaanhof. Lo spazio previsto per la scuola all\'estremità sud del cortile è visibile nel piano originale.',
      ph2: 'fotografia attuale dell\'estremità sud del cortile interno',
      ph2s: ['Beeldbank Amsterdam', 'Wikimedia Commons'],
      ph2c: 'L\'estremità sud del cortile interno dello Zaanhof oggi. Lo spazio dove dovrebbe esserci la scuola conserva un\'apertura che lo distingue dal resto del cortile.',
    },
    en: {
      act: 'The Zaanhof in Detail', num: 'Section 16',
      title: 'The School That Was Never Built',
      subtitle: 'An absence that says much about the tensions between ambition and reality.',
      body1: 'In Walenkamp\'s original plan for the Zaanhof, the southern end of the inner courtyard was reserved for a school. It was an integral part of the concept: the Zaanhof would not merely be a place to sleep, but a complete community with educational facilities for the workers\' children.',
      body2: 'The school was never built. The precise reasons are not entirely clear, but they probably involved a combination of factors: costs, negotiations with the municipality over the provision of educational services, and the shift in priorities brought by the first post-war period.',
      body3: 'The absence of the school is not merely a minor historical footnote. It is a symptom of the real limitations of the Dutch social housing project: even when ambition was great, the reality of budgets and institutional negotiations could impose its own limits.',
      body4: 'The space the school would have occupied was incorporated into the complex in other ways. Today that part of the courtyard has a different character: more open, less defined, as if the space were still waiting for a decision about what to do with it.',
      note: 'This information about the unbuilt school comes from sources at the Stadsarchief Amsterdam and studies on the Amsterdamse School. Specific details about the reasons for its cancellation should be verified against primary sources.',
      ph1: 'plan of the Zaanhof showing the space intended for the school',
      ph1s: ['Stadsarchief Amsterdam', 'Beeldbank Amsterdam'],
      ph1c: 'Detail of the original Zaanhof plan. The space intended for the school at the southern end of the courtyard is visible in the original plan.',
      ph2: 'current photograph of the southern end of the inner courtyard',
      ph2s: ['Beeldbank Amsterdam', 'Wikimedia Commons'],
      ph2c: 'The southern end of the Zaanhof\'s inner courtyard today. The space where the school should stand retains an openness that distinguishes it from the rest of the courtyard.',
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
          ${sourceNote(t.note)}
        </div>
        <div style="display:flex;flex-direction:column;gap:16px">
          ${img('zaanhof-planos', t.ph1c, '260px')}
          ${img('zaanhof-antique', t.ph2c, '220px')}
        </div>
      </div>
    </div>`;
});

/* ───────────────────────────────────────────────────────────────
   SECCIÓN 17 — Vida cotidiana
─────────────────────────────────────────────────────────────── */
registerSection(16, (lang) => {
  const t = {
    es: {
      act: 'La Zaanhof en detalle', num: 'Sección 17',
      title: 'Vida cotidiana',
      subtitle: 'Cómo se vivía en la Zaanhof: entre la comunidad del patio y el trabajo del puerto.',
      body1: 'La Zaanhof fue construida para familias de trabajadores del puerto y de la industria que se concentraba en el extremo occidental de Ámsterdam. Las viviendas eran modestas en tamaño, pero no en calidad: calefacción central, agua corriente, ventilación cruzada, acceso a luz natural.',
      body2: 'La vida del patio era central en el modelo de convivencia. El patio no era solo un espacio de paso: era el espacio donde se encontraba la comunidad. Los niños jugaban allí. Las mujeres tendían la ropa y hablaban desde los balcones. Los hombres descansaban a la sombra de los árboles después de los turnos en el puerto.',
      body3: 'Hubo durante décadas un mercadillo semanal en el patio. Era un punto de encuentro comercial y social que convertía el espacio interior en algo parecido a una pequeña plaza de barrio.',
      body4: 'Las familias que vivían en la Zaanhof eran predominantemente de clase trabajadora neerlandesa. En las décadas siguientes a la construcción, el barrio fue absorbiendo también inmigrantes de otras partes de los Países Bajos y, más tarde, de otros países. Esa estratificación social y cultural forma parte de la historia viva del conjunto.',
      body5: 'Algo que los testimonios históricos destacan es el orgullo de los residentes por vivir en la Zaanhof. En un tiempo en que la vivienda obrera era sinónimo de fealdad e incomodidad, vivir en un edificio bello era algo significativo. Era una afirmación de dignidad.',
      ph1: 'fotografía histórica del patio interior de la Zaanhof con residentes',
      ph1s: ['Stadsarchief Amsterdam', 'Beeldbank Amsterdam'],
      ph1c: 'Vida en el patio interior de la Zaanhof, probablemente años 1930–1950. El patio como espacio comunitario activo.',
      ph2: 'fotografía de portal con residentes — años 1920–1940',
      ph2s: ['Stadsarchief Amsterdam'],
      ph2c: 'Residentes en los portales de la Zaanhof. El portal como punto de encuentro entre la vida pública y la privada.',
    },
    it: {
      act: 'Lo Zaanhof in dettaglio', num: 'Sezione 17',
      title: 'Vita quotidiana',
      subtitle: 'Come si viveva nello Zaanhof: tra la comunità del cortile e il lavoro del porto.',
      body1: 'Lo Zaanhof fu costruito per famiglie di lavoratori del porto e dell\'industria concentrata nell\'estremità occidentale di Amsterdam. Le abitazioni erano modeste nelle dimensioni, ma non nella qualità: riscaldamento centralizzato, acqua corrente, ventilazione incrociata, accesso alla luce naturale.',
      body2: 'La vita nel cortile era centrale nel modello di convivenza. Il cortile non era solo uno spazio di passaggio: era lo spazio dove si incontrava la comunità. I bambini vi giocavano. Le donne stendevano il bucato e chiacchieravano dai balconi. Gli uomini riposavano all\'ombra degli alberi dopo i turni al porto.',
      body3: 'Per decenni vi fu un mercatino settimanale nel cortile. Era un punto di incontro commerciale e sociale che trasformava lo spazio interno in qualcosa di simile a una piccola piazza di quartiere.',
      body4: 'Le famiglie che vivevano nello Zaanhof erano prevalentemente della classe operaia olandese. Nei decenni successivi alla costruzione, il quartiere accolse anche immigrati da altre parti dei Paesi Bassi e, più tardi, da altri paesi. Questa stratificazione sociale e culturale fa parte della storia viva del complesso.',
      body5: 'Una cosa che le testimonianze storiche mettono in evidenza è l\'orgoglio dei residenti nel vivere nello Zaanhof. In un\'epoca in cui l\'edilizia operaia era sinonimo di bruttezza e disagio, abitare in un edificio bello era qualcosa di significativo. Era un\'affermazione di dignità.',
      ph1: 'fotografia storica del cortile interno dello Zaanhof con residenti',
      ph1s: ['Stadsarchief Amsterdam', 'Beeldbank Amsterdam'],
      ph1c: 'Vita nel cortile interno dello Zaanhof, probabilmente anni 1930–1950. Il cortile come spazio comunitario attivo.',
      ph2: 'fotografia di portale con residenti — anni 1920–1940',
      ph2s: ['Stadsarchief Amsterdam'],
      ph2c: 'Residenti nei portali dello Zaanhof. Il portale come punto di incontro tra vita pubblica e privata.',
    },
    en: {
      act: 'The Zaanhof in Detail', num: 'Section 17',
      title: 'Daily Life',
      subtitle: 'How life was lived in the Zaanhof: between the community of the courtyard and work at the harbour.',
      body1: 'The Zaanhof was built for families of dock workers and industrial labourers concentrated at the western end of Amsterdam. The dwellings were modest in size, but not in quality: central heating, running water, cross-ventilation, access to natural light.',
      body2: 'Life in the courtyard was central to the model of communal living. The courtyard was not merely a thoroughfare: it was the space where the community came together. Children played there. Women hung out washing and talked from their balconies. Men rested in the shade of the trees after shifts at the harbour.',
      body3: 'For decades there was a weekly market in the courtyard. It was a commercial and social meeting point that turned the interior space into something resembling a small neighbourhood square.',
      body4: 'The families who lived in the Zaanhof were predominantly Dutch working class. In the decades following construction, the neighbourhood also absorbed immigrants from other parts of the Netherlands and, later, from other countries. That social and cultural layering is part of the living history of the complex.',
      body5: 'Something that historical accounts consistently note is the pride residents felt in living in the Zaanhof. At a time when working-class housing was synonymous with ugliness and discomfort, living in a beautiful building was meaningful. It was an assertion of dignity.',
      ph1: 'historical photograph of the Zaanhof inner courtyard with residents',
      ph1s: ['Stadsarchief Amsterdam', 'Beeldbank Amsterdam'],
      ph1c: 'Life in the Zaanhof\'s inner courtyard, probably 1930s–1950s. The courtyard as an active communal space.',
      ph2: 'photograph of portal with residents — 1920s–1940s',
      ph2s: ['Stadsarchief Amsterdam'],
      ph2c: 'Residents at the Zaanhof portals. The portal as a meeting point between public and private life.',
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
          <p>${t.body5}</p>
        </div>
        <div style="display:flex;flex-direction:column;gap:16px">
          ${img('zaanhof-binnentuin', t.ph1c, '280px')}
          ${img('zaanhof-antique', t.ph2c, '220px')}
        </div>
      </div>
    </div>`;
});

/* ───────────────────────────────────────────────────────────────
   SECCIÓN 18 — La guerra y el monumento de 1945
─────────────────────────────────────────────────────────────── */
registerSection(17, (lang) => {
  const t = {
    es: {
      act: 'La Zaanhof en detalle', num: 'Sección 18',
      title: 'La guerra y el monumento de 1945',
      subtitle: 'Cómo la ocupación alemana dejó su huella en el barrio y en el conjunto.',
      body1: 'La Segunda Guerra Mundial afectó gravemente a Ámsterdam y de manera especialmente brutal a sus barrios obreros. La Spaarndammerbuurt y la Zaanhof no fueron excepción.',
      body2: 'Durante la ocupación alemana (1940–1945), el barrio sufrió la persecución de sus residentes judíos, las requisas de materiales y alimentos, y la devastación del llamado "Invierno del Hambre" de 1944–1945, cuando miles de personas murieron de inanición y frío en Ámsterdam.',
      body3: 'La comunidad de la Zaanhof perdió vecinos. Algunos fueron deportados. Otros participaron en la resistencia. El tejido social del barrio quedó profundamente dañado, aunque el edificio en sí sobrevivió en relativamente buen estado.',
      body4: 'En 1945, tras la liberación, se colocó en el barrio —y en el patio de la Zaanhof— un monumento en memoria de las víctimas de la guerra. Ese monumento es hoy un elemento del espacio del patio y un punto de referencia para la memoria colectiva del barrio.',
      note: 'Los detalles específicos sobre el monumento de la Zaanhof (año exacto, autor, inscripciones) deben verificarse con fuentes del Stadsarchief Amsterdam o del Comité 4 y 5 de Mayo (4en5mei.nl).',
      ph1: 'monumento en el patio de la Zaanhof — fotografía actual',
      ph1s: ['Beeldbank Amsterdam', 'Wikimedia Commons'],
      ph1c: 'El monumento conmemorativo en el patio de la Zaanhof. Un punto de memoria colectiva en el espacio comunitario del conjunto.',
      ph2: 'fotografía histórica de Ámsterdam durante la ocupación o la liberación 1944–1945',
      ph2s: ['Stadsarchief Amsterdam', 'NIOD', 'Wikimedia Commons'],
      ph2c: 'Ámsterdam durante la liberación, mayo de 1945. La ciudad y sus barrios obreros pagaron un coste humano enorme durante la ocupación.',
    },
    it: {
      act: 'Lo Zaanhof in dettaglio', num: 'Sezione 18',
      title: 'La guerra e il monumento del 1945',
      subtitle: 'Come l\'occupazione tedesca lasciò il segno nel quartiere e nel complesso.',
      body1: 'La Seconda Guerra Mondiale colpì gravemente Amsterdam e in modo particolarmente brutale i suoi quartieri operai. La Spaarndammerbuurt e lo Zaanhof non fecero eccezione.',
      body2: 'Durante l\'occupazione tedesca (1940–1945), il quartiere soffrì la persecuzione dei suoi residenti ebrei, le requisizioni di materiali e alimenti e la devastazione del cosiddetto "Inverno della Fame" del 1944–1945, quando migliaia di persone morirono di fame e freddo ad Amsterdam.',
      body3: 'La comunità dello Zaanhof perse vicini di casa. Alcuni furono deportati. Altri parteciparono alla resistenza. Il tessuto sociale del quartiere rimase profondamente danneggiato, sebbene l\'edificio stesso sopravvivesse in condizioni relativamente buone.',
      body4: 'Nel 1945, dopo la liberazione, nel quartiere — e nel cortile dello Zaanhof — fu collocato un monumento in memoria delle vittime della guerra. Quel monumento è oggi un elemento dello spazio del cortile e un punto di riferimento per la memoria collettiva del quartiere.',
      note: 'I dettagli specifici sul monumento dello Zaanhof (anno esatto, autore, iscrizioni) devono essere verificati con fonti dello Stadsarchief Amsterdam o del Comitato 4 e 5 Maggio (4en5mei.nl).',
      ph1: 'monumento nel cortile dello Zaanhof — fotografia attuale',
      ph1s: ['Beeldbank Amsterdam', 'Wikimedia Commons'],
      ph1c: 'Il monumento commemorativo nel cortile dello Zaanhof. Un punto di memoria collettiva nello spazio comunitario del complesso.',
      ph2: 'fotografia storica di Amsterdam durante l\'occupazione o la liberazione 1944–1945',
      ph2s: ['Stadsarchief Amsterdam', 'NIOD', 'Wikimedia Commons'],
      ph2c: 'Amsterdam durante la liberazione, maggio 1945. La città e i suoi quartieri operai pagarono un enorme costo umano durante l\'occupazione.',
    },
    en: {
      act: 'The Zaanhof in Detail', num: 'Section 18',
      title: 'The War and the 1945 Monument',
      subtitle: 'How the German occupation left its mark on the neighbourhood and the complex.',
      body1: 'The Second World War affected Amsterdam severely, and the working-class neighbourhoods most brutally of all. The Spaarndammerbuurt and the Zaanhof were no exception.',
      body2: 'During the German occupation (1940–1945), the neighbourhood suffered the persecution of its Jewish residents, the requisitioning of materials and food, and the devastation of the so-called "Hunger Winter" of 1944–1945, when thousands of people died of starvation and cold in Amsterdam.',
      body3: 'The Zaanhof community lost neighbours. Some were deported. Others participated in the resistance. The social fabric of the neighbourhood was profoundly damaged, although the building itself survived in relatively good condition.',
      body4: 'In 1945, after the liberation, a monument was placed in the neighbourhood — and in the Zaanhof courtyard — in memory of the war\'s victims. That monument is today an element of the courtyard space and a point of reference for the neighbourhood\'s collective memory.',
      note: 'Specific details about the Zaanhof monument (exact year, author, inscriptions) should be verified against sources at the Stadsarchief Amsterdam or the 4 and 5 May Committee (4en5mei.nl).',
      ph1: 'monument in the Zaanhof courtyard — current photograph',
      ph1s: ['Beeldbank Amsterdam', 'Wikimedia Commons'],
      ph1c: 'The commemorative monument in the Zaanhof courtyard. A point of collective memory in the complex\'s communal space.',
      ph2: 'historical photograph of Amsterdam during the occupation or liberation 1944–1945',
      ph2s: ['Stadsarchief Amsterdam', 'NIOD', 'Wikimedia Commons'],
      ph2c: 'Amsterdam at the liberation, May 1945. The city and its working-class neighbourhoods paid an enormous human cost during the occupation.',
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
          ${sourceNote(t.note)}
        </div>
        <div style="display:flex;flex-direction:column;gap:16px">
          ${img('zaanhof-monument', t.ph1c, '300px')}
          ${img('amsterdam-hongerwinter', t.ph2c, '240px')}
        </div>
      </div>
    </div>`;
});
