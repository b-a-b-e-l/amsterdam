/* ═══════════════════════════════════════════════════════════════
   ZAANHOF — sections_7-12.js
   Secciones 7–12: Lenguaje arquitectónico y el barrio
═══════════════════════════════════════════════════════════════ */

/* ───────────────────────────────────────────────────────────────
   SECCIÓN 7 — Ciudades Jardín del mundo
─────────────────────────────────────────────────────────────── */
registerSection(6, (lang) => {
  const t = {
    es: {
      act: 'Contexto ideológico', num: 'Sección 7',
      title: 'Ciudades Jardín del mundo',
      subtitle: 'Una idea que viajó de Inglaterra a Japón, pasando por Berlín, Rotterdam y São Paulo.',
      intro: 'Las ideas de Howard no se quedaron en el papel. Entre 1900 y 1940, el movimiento de las Ciudades Jardín inspiró proyectos en casi todos los continentes. Cada uno adaptó los principios originales a su propio contexto cultural, político y climático.',
      cities: [
        { tag: 'Reino Unido · 1903', name: 'Letchworth Garden City', desc: 'La primera Ciudad Jardín construida. Diseñada por Raymond Unwin y Barry Parker, con calles sinuosas, viviendas con jardín y una escala que deliberadamente rechazaba la ciudad industrial.' },
        { tag: 'Reino Unido · 1920', name: 'Welwyn Garden City', desc: 'Segunda Ciudad Jardín inglesa, fundada por el propio Howard. Hoy es una ciudad de 45.000 habitantes que conserva gran parte de su trama verde original.' },
        { tag: 'Berlín · 1925–33', name: 'Hufeisensiedlung', desc: 'La "Siedlung de la herradura", diseñada por Bruno Taut para la Berlín de Weimar. Expresionismo en ladrillo rojo y verde, con un arco central de viviendas que rodea un estanque. Patrimonio UNESCO desde 2008.' },
        { tag: 'Rotterdam · 1916', name: 'Vreewijk', desc: 'El primer barrio jardín de los Países Bajos. Construido por la asociación de vivienda social "Volkswoningbouw", con casas bajas, jardines y una escala deliberadamente antitética a la ciudad densa.' },
        { tag: 'Tokio · 1923', name: 'Den-en-Chōfu', desc: 'Traducción japonesa de la idea de Howard, diseñada por Shibusawa Eiichi tras un viaje a Letchworth. Trama radial, casas con jardín y un diseño pensado para la burguesía japonesa emergente.' },
        { tag: 'São Paulo · 1919', name: 'Jardim América', desc: 'Primer barrio jardín de América del Sur, diseñado por Barry Parker (el mismo arquitecto de Letchworth) para la ciudad de São Paulo. Calles curvilíneas, lotes generosos y el primer ensayo de suburbio planificado en Brasil.' },
      ],
      note: 'La Zaanhof no es una Ciudad Jardín en ninguno de estos sentidos. Es un <em>hof</em> urbano compacto, concebido para la densidad y la vida en comunidad dentro de la ciudad. Pero comparte con todas estas iniciativas el mismo impulso fundador: que las clases trabajadoras tienen derecho a vivir con dignidad, en entornos diseñados con intención.',
      ph1: 'Hufeisensiedlung Berlin — vista aérea del arco de viviendas',
      ph1s: ['Wikimedia Commons', 'Bundesarchiv'],
      ph1c: 'Hufeisensiedlung, Berlín (1925–33). Bruno Taut diseñó este complejo como un ejemplo de vivienda social expresionista. Patrimonio de la Humanidad UNESCO.',
    },
    it: {
      act: 'Contesto ideologico', num: 'Sezione 7',
      title: 'Città Giardino nel mondo',
      subtitle: 'Un\'idea che viaggiò dall\'Inghilterra al Giappone, passando per Berlino, Rotterdam e São Paulo.',
      intro: 'Le idee di Howard non restarono sulla carta. Tra il 1900 e il 1940, il movimento delle Città Giardino ispirò progetti in quasi tutti i continenti. Ognuno adattò i principi originali al proprio contesto culturale, politico e climatico.',
      cities: [
        { tag: 'Regno Unito · 1903', name: 'Letchworth Garden City', desc: 'La prima Città Giardino costruita. Progettata da Raymond Unwin e Barry Parker, con strade sinuose, case con giardino e una scala che rifiutava deliberatamente la città industriale.' },
        { tag: 'Regno Unito · 1920', name: 'Welwyn Garden City', desc: 'Seconda Città Giardino inglese, fondata dallo stesso Howard. Oggi è una città di 45.000 abitanti che conserva gran parte della sua trama verde originale.' },
        { tag: 'Berlino · 1925–33', name: 'Hufeisensiedlung', desc: 'Il "quartiere a ferro di cavallo", progettato da Bruno Taut per la Berlino di Weimar. Espressionismo in mattoni rossi e verdi, con un arco centrale di abitazioni che circonda un laghetto. Patrimonio UNESCO dal 2008.' },
        { tag: 'Rotterdam · 1916', name: 'Vreewijk', desc: 'Il primo quartiere giardino dei Paesi Bassi. Costruito dall\'associazione di edilizia sociale "Volkswoningbouw", con case basse, giardini e una scala deliberatamente antitetica alla città densa.' },
        { tag: 'Tokyo · 1923', name: 'Den-en-Chōfu', desc: 'Traduzione giapponese dell\'idea di Howard, progettata da Shibusawa Eiichi dopo un viaggio a Letchworth. Trama radiale, case con giardino e un design pensato per la borghesia giapponese emergente.' },
        { tag: 'São Paulo · 1919', name: 'Jardim América', desc: 'Primo quartiere giardino del Sud America, progettato da Barry Parker (lo stesso architetto di Letchworth) per São Paulo. Strade curvilinee, lotti generosi e il primo esperimento di sobborgo pianificato in Brasile.' },
      ],
      note: 'Lo Zaanhof non è una Città Giardino in nessuno di questi sensi. È un <em>hof</em> urbano compatto, concepito per la densità e la vita in comunità nella città. Ma condivide con tutte queste iniziative lo stesso impulso fondatore: che le classi lavoratrici hanno il diritto di vivere con dignità, in ambienti progettati con intenzione.',
      ph1: 'Hufeisensiedlung Berlino — vista aerea dell\'arco abitativo',
      ph1s: ['Wikimedia Commons', 'Bundesarchiv'],
      ph1c: 'Hufeisensiedlung, Berlino (1925–33). Bruno Taut progettò questo complesso come esempio di edilizia sociale espressionista. Patrimonio dell\'Umanità UNESCO.',
    },
    en: {
      act: 'Ideological Context', num: 'Section 7',
      title: 'Garden Cities of the World',
      subtitle: 'An idea that travelled from England to Japan, via Berlin, Rotterdam and São Paulo.',
      intro: 'Howard\'s ideas did not stay on paper. Between 1900 and 1940, the Garden City movement inspired projects on almost every continent. Each one adapted the original principles to its own cultural, political and climatic context.',
      cities: [
        { tag: 'United Kingdom · 1903', name: 'Letchworth Garden City', desc: 'The first Garden City ever built. Designed by Raymond Unwin and Barry Parker, with winding streets, houses with gardens and a scale that deliberately rejected the industrial city.' },
        { tag: 'United Kingdom · 1920', name: 'Welwyn Garden City', desc: 'The second English Garden City, founded by Howard himself. Today it is a town of 45,000 inhabitants that retains much of its original green fabric.' },
        { tag: 'Berlin · 1925–33', name: 'Hufeisensiedlung', desc: 'The "horseshoe estate", designed by Bruno Taut for Weimar Berlin. Expressionism in red and green brick, with a central arc of dwellings surrounding a pond. UNESCO World Heritage since 2008.' },
        { tag: 'Rotterdam · 1916', name: 'Vreewijk', desc: 'The first garden neighbourhood in the Netherlands. Built by the social housing association "Volkswoningbouw", with low-rise houses, gardens and a scale deliberately antithetical to the dense city.' },
        { tag: 'Tokyo · 1923', name: 'Den-en-Chōfu', desc: 'A Japanese translation of Howard\'s idea, designed by Shibusawa Eiichi after a visit to Letchworth. Radial street plan, houses with gardens and a design intended for Japan\'s emerging bourgeoisie.' },
        { tag: 'São Paulo · 1919', name: 'Jardim América', desc: 'The first garden neighbourhood in South America, designed by Barry Parker (the same architect as Letchworth) for São Paulo. Curvilinear streets, generous plots and the first planned suburb in Brazil.' },
      ],
      note: 'The Zaanhof is not a Garden City in any of these senses. It is a compact urban <em>hof</em>, conceived for density and communal living within the city. But it shares with all these initiatives the same founding impulse: that working-class people have the right to live with dignity, in environments designed with intention.',
      ph1: 'Hufeisensiedlung Berlin — aerial view of the horseshoe arc',
      ph1s: ['Wikimedia Commons', 'Bundesarchiv'],
      ph1c: 'Hufeisensiedlung, Berlin (1925–33). Bruno Taut designed this complex as an example of expressionist social housing. UNESCO World Heritage.',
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
      <div class="content-grid content-grid-auto mt-6 mb-8" style="max-width:1100px">
        ${t.cities.map(c => `
          <div class="garden-city-card">
            <div class="gc-header">${c.name}</div>
            <div class="gc-body">
              <span class="gc-tag">${c.tag}</span>
              <p>${c.desc}</p>
            </div>
          </div>`).join('')}
      </div>
      ${divider()}
      <div class="content-grid content-grid-2" style="align-items:start;max-width:1100px">
        <div class="source-note"><p>${t.note}</p></div>
        ${img('hufeisensiedlung-berlin', t.ph1c, '240px')}
      </div>
    </div>`;
});

/* ───────────────────────────────────────────────────────────────
   SECCIÓN 8 — La Amsterdamse School
─────────────────────────────────────────────────────────────── */
registerSection(7, (lang) => {
  const t = {
    es: {
      act: 'Lenguaje arquitectónico', num: 'Sección 8',
      title: 'La Amsterdamse School',
      subtitle: 'El movimiento que convirtió la vivienda social en obra de arte.',
      body1: 'La Amsterdamse School no fue un movimiento programático con un manifiesto y una academia. Fue más bien una constelación de arquitectos, artistas y artesanos que compartían una sensibilidad y trabajaban en el mismo contexto: el Ámsterdam de la vivienda social de principios del siglo XX.',
      body2: 'Sus figuras centrales fueron Michel de Klerk, Piet Kramer y Johan van der Mey. Los tres trabajaron para las woningcorporaties y para el municipio de Ámsterdam, a menudo en estrecha colaboración con escultores, cerrajeros, vidrieros y alfareros.',
      body3: 'Lo que los unía era la convicción de que la arquitectura debía ser algo más que construcción: debía ser expresión. El ladrillo no era solo un material estructural, sino un medio artístico. Las fachadas no eran solo superficies, sino superficies cargadas de significado.',
      body4: 'La Amsterdamse School tuvo su período de mayor actividad entre 1910 y 1930, coincidiendo con el gran impulso de construcción de vivienda social que siguió a la Woningwet de 1901. Cuando el movimiento moderno racionalista (De Stijl, Nieuwe Bouwen) ganó terreno, la Amsterdamse School quedó eclipsada durante décadas, tachada de excesiva, costosa y sentimental.',
      body5: 'Su rehabilitación comenzó en los años 1970 y se consolidó con la apertura del Museum Het Schip en 1994, dedicado al edificio más emblemático del movimiento y al conjunto que mejor ilustra sus principios.',
      feat: [
        ['Ladrillo expresivo', 'El ladrillo se moldea, curva, apila y combina con piedra y cerámica para crear superficies escultóricas.'],
        ['Artesanía integrada', 'Herrería, vidriería, cerámica y escultura forman parte del diseño desde el principio, no como añadido decorativo.'],
        ['Simbolismo obrero', 'Las formas y los ornamentos tienen significados: el trabajo, la comunidad, la naturaleza, la fortaleza.'],
        ['Escala humana', 'A pesar de la monumentalidad, los edificios están pensados para quien los habita, no para quien los contempla desde lejos.'],
        ['Color y textura', 'La variación del ladrillo, los remates de zinc o cobre y los azulejos crean una riqueza visual sin necesidad de ornamento añadido.'],
      ],
      ph1: 'Het Schip de Michel de Klerk — vista exterior desde la esquina',
      ph1s: ['Museum Het Schip', 'Beeldbank Amsterdam', 'Wikimedia Commons'],
      ph1c: 'Het Schip (1919–21), Michel de Klerk. El edificio más emblemático de la Amsterdamse School, hoy sede del museo dedicado al movimiento.',
    },
    it: {
      act: 'Linguaggio architettonico', num: 'Sezione 8',
      title: 'La Amsterdamse School',
      subtitle: 'Il movimento che trasformò l\'edilizia sociale in opera d\'arte.',
      body1: 'La Amsterdamse School non fu un movimento programmatico con un manifesto e un\'accademia. Fu piuttosto una costellazione di architetti, artisti e artigiani che condividevano una sensibilità e lavoravano nello stesso contesto: l\'Amsterdam dell\'edilizia sociale dei primi del Novecento.',
      body2: 'Le sue figure centrali furono Michel de Klerk, Piet Kramer e Johan van der Mey. I tre lavorarono per le woningcorporaties e per il comune di Amsterdam, spesso in stretta collaborazione con scultori, fabbri, vetrai e ceramisti.',
      body3: 'Ciò che li univa era la convinzione che l\'architettura dovesse essere qualcosa di più della semplice costruzione: doveva essere espressione. Il mattone non era solo un materiale strutturale, ma un mezzo artistico. Le facciate non erano solo superfici, ma superfici cariche di significato.',
      body4: 'La Amsterdamse School ebbe il suo periodo di maggiore attività tra il 1910 e il 1930, in coincidenza con il grande impulso costruttivo dell\'edilizia sociale che seguì la Woningwet del 1901. Quando il movimento moderno razionalista (De Stijl, Nieuwe Bouwen) guadagnò terreno, la Amsterdamse School fu eclissata per decenni, tacciata di essere eccessiva, costosa e sentimentale.',
      body5: 'La sua riabilitazione iniziò negli anni Settanta e si consolidò con l\'apertura del Museum Het Schip nel 1994, dedicato all\'edificio più emblematico del movimento.',
      feat: [
        ['Mattone espressivo', 'Il mattone viene modellato, curvato, impilato e combinato con pietra e ceramica per creare superfici scultoree.'],
        ['Artigianato integrato', 'Ferri battuti, vetrate, ceramiche e sculture fanno parte del progetto fin dall\'inizio, non come aggiunta decorativa.'],
        ['Simbolismo operaio', 'Le forme e gli ornamenti hanno significati: il lavoro, la comunità, la natura, la forza.'],
        ['Scala umana', 'Nonostante la monumentalità, gli edifici sono pensati per chi li abita, non per chi li osserva da lontano.'],
        ['Colore e texture', 'La variazione del mattone, i coronamenti in zinco o rame e le piastrelle creano una ricchezza visiva senza ornamento aggiunto.'],
      ],
      ph1: 'Het Schip di Michel de Klerk — vista esterna dall\'angolo',
      ph1s: ['Museum Het Schip', 'Beeldbank Amsterdam', 'Wikimedia Commons'],
      ph1c: 'Het Schip (1919–21), Michel de Klerk. L\'edificio più emblematico della Amsterdamse School, oggi sede del museo dedicato al movimento.',
    },
    en: {
      act: 'Architectural Language', num: 'Section 8',
      title: 'The Amsterdamse School',
      subtitle: 'The movement that turned social housing into a work of art.',
      body1: 'The Amsterdamse School was not a programmatic movement with a manifesto and an academy. It was more a constellation of architects, artists and craftspeople who shared a sensibility and worked in the same context: the Amsterdam of early-twentieth-century social housing.',
      body2: 'Its central figures were Michel de Klerk, Piet Kramer and Johan van der Mey. All three worked for the woningcorporaties and the municipality of Amsterdam, often in close collaboration with sculptors, blacksmiths, glaziers and potters.',
      body3: 'What united them was the conviction that architecture should be more than construction: it should be expression. Brick was not merely a structural material, but an artistic medium. Facades were not just surfaces, but surfaces charged with meaning.',
      body4: 'The Amsterdamse School had its most active period between 1910 and 1930, coinciding with the great social housing construction drive that followed the Woningwet of 1901. When the rationalist modern movement (De Stijl, Nieuwe Bouwen) gained ground, the Amsterdamse School was eclipsed for decades, dismissed as excessive, expensive and sentimental.',
      body5: 'Its rehabilitation began in the 1970s and was consolidated with the opening of Museum Het Schip in 1994, dedicated to the movement\'s most emblematic building.',
      feat: [
        ['Expressive brick', 'Brick is moulded, curved, stacked and combined with stone and ceramics to create sculptural surfaces.'],
        ['Integrated craftsmanship', 'Ironwork, stained glass, ceramics and sculpture are part of the design from the outset, not decorative additions.'],
        ['Workers\' symbolism', 'Forms and ornaments carry meaning: labour, community, nature, strength.'],
        ['Human scale', 'Despite their monumentality, the buildings are designed for those who inhabit them, not for those who admire them from a distance.'],
        ['Colour and texture', 'Variation in brickwork, zinc or copper crestings, and tiles create visual richness without added ornament.'],
      ],
      ph1: 'Het Schip by Michel de Klerk — exterior view from the corner',
      ph1s: ['Museum Het Schip', 'Beeldbank Amsterdam', 'Wikimedia Commons'],
      ph1c: 'Het Schip (1919–21), Michel de Klerk. The most emblematic building of the Amsterdamse School, now home to the museum dedicated to the movement.',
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
        <div>
          ${img('het-schip-foto', t.ph1c, '280px')}
          ${img('het-schip-acuarela', lang === 'es' ? 'Acuarela del proyecto Eigen Haard, 1917. Michel de Klerk dibujó este alzado como visión total del conjunto.' : lang === 'it' ? 'Acquerello del progetto Eigen Haard, 1917. De Klerk disegnò questo prospetto come visione totale del complesso.' : 'Watercolour of the Eigen Haard project, 1917. De Klerk drew this elevation as a total vision of the complex.', '200px')}
          <div class="card mt-6">
            <ul>
              ${t.feat.map(([k,v]) => `<li><strong>${k}:</strong> ${v}</li>`).join('')}
            </ul>
          </div>
        </div>
      </div>
    </div>`;
});

/* ───────────────────────────────────────────────────────────────
   SECCIÓN 9 — Art Nouveau, Art Déco y Amsterdamse School
─────────────────────────────────────────────────────────────── */
registerSection(8, (lang) => {
  const t = {
    es: {
      act: 'Lenguaje arquitectónico', num: 'Sección 9',
      title: 'Art Nouveau, Art Déco y Amsterdamse School',
      subtitle: 'Tres respuestas diferentes al mismo problema: cómo hacer que la arquitectura sea algo más que construcción.',
      intro: 'Los tres movimientos comparten una época y un impulso: la reacción contra la arquitectura historicista del siglo XIX y la búsqueda de un lenguaje nuevo. Pero sus respuestas fueron muy diferentes.',
      n: { tag: 'Art Nouveau · c. 1890–1910',
        items: ['Líneas orgánicas inspiradas en la naturaleza', 'Ornamentación fluida: flores, plantas, insectos', 'Uso de nuevos materiales: hierro, vidrio, cerámica', 'Burguesía urbana como cliente principal', 'Viena, París, Barcelona como centros', 'Arquitectura de interiores y objetos cotidianos'] },
      d: { tag: 'Art Déco · c. 1910–1940',
        items: ['Geometría, simetría y verticalidad', 'Lujo, modernidad y elegancia', 'Materiales industriales: acero, cromo, vidrio', 'Expresión de prosperidad y velocidad', 'Nueva York, París, Miami como centros', 'Rascacielos, cines, hoteles de lujo'] },
      a: { tag: 'Amsterdamse School · c. 1910–1930',
        items: ['Ladrillo expresivo y artesanía integrada', 'Vivienda social como programa central', 'Simbolismo obrero y comunitario', 'Escala de barrio, no de monumento aislado', 'Solo en Ámsterdam como tradición coherente', 'El trabajo como valor central del diseño'] },
      body: 'La diferencia más importante no es estética, sino social. El Art Nouveau y el Art Déco fueron movimientos de y para las élites, aunque sus formas se popularizaran después. La Amsterdamse School nació para quienes vivían en los peores edificios de la ciudad y necesitaban algo mejor. Su radicalismo no estaba en las formas, sino en el destinatario.',
      ph1: 'comparación de fachadas: Art Nouveau vs Amsterdamse School',
      ph1s: ['Wikimedia Commons', 'Beeldbank Amsterdam'],
      ph1c: 'La diferencia entre el Art Nouveau y la Amsterdamse School es visible en la fachada: uno busca la curva orgánica; el otro, la expresividad del ladrillo.',
    },
    it: {
      act: 'Linguaggio architettonico', num: 'Sezione 9',
      title: 'Art Nouveau, Art Déco e Amsterdamse School',
      subtitle: 'Tre risposte diverse allo stesso problema: come fare dell\'architettura qualcosa di più della semplice costruzione.',
      intro: 'I tre movimenti condividono un\'epoca e un impulso: la reazione contro l\'architettura storicista del XIX secolo e la ricerca di un linguaggio nuovo. Ma le loro risposte furono molto diverse.',
      n: { tag: 'Art Nouveau · c. 1890–1910',
        items: ['Linee organiche ispirate alla natura', 'Ornamentazione fluida: fiori, piante, insetti', 'Uso di nuovi materiali: ferro, vetro, ceramica', 'Borghesia urbana come cliente principale', 'Vienna, Parigi, Barcellona come centri', 'Architettura d\'interni e oggetti quotidiani'] },
      d: { tag: 'Art Déco · c. 1910–1940',
        items: ['Geometria, simmetria e verticalità', 'Lusso, modernità ed eleganza', 'Materiali industriali: acciaio, cromo, vetro', 'Espressione di prosperità e velocità', 'New York, Parigi, Miami come centri', 'Grattacieli, cinema, hotel di lusso'] },
      a: { tag: 'Amsterdamse School · c. 1910–1930',
        items: ['Mattone espressivo e artigianato integrato', 'Edilizia sociale come programma centrale', 'Simbolismo operaio e comunitario', 'Scala di quartiere, non di monumento isolato', 'Solo ad Amsterdam come tradizione coerente', 'Il lavoro come valore centrale del design'] },
      body: 'La differenza più importante non è estetica, ma sociale. L\'Art Nouveau e l\'Art Déco furono movimenti delle élite e per le élite, anche se le loro forme si popolarizzarono in seguito. La Amsterdamse School nacque per chi viveva negli edifici peggiori della città e aveva bisogno di qualcosa di meglio. Il suo radicalismo non stava nelle forme, ma nel destinatario.',
      ph1: 'confronto di facciate: Art Nouveau vs Amsterdamse School',
      ph1s: ['Wikimedia Commons', 'Beeldbank Amsterdam'],
      ph1c: 'La differenza tra Art Nouveau e Amsterdamse School è visibile in facciata: uno cerca la curva organica; l\'altro, l\'espressività del mattone.',
    },
    en: {
      act: 'Architectural Language', num: 'Section 9',
      title: 'Art Nouveau, Art Déco and the Amsterdamse School',
      subtitle: 'Three different answers to the same question: how to make architecture something more than construction.',
      intro: 'The three movements share an era and an impulse: the reaction against nineteenth-century historicist architecture and the search for a new language. But their answers were very different.',
      n: { tag: 'Art Nouveau · c. 1890–1910',
        items: ['Organic lines inspired by nature', 'Flowing ornamentation: flowers, plants, insects', 'New materials: iron, glass, ceramics', 'Urban bourgeoisie as primary client', 'Vienna, Paris, Barcelona as centres', 'Interior architecture and everyday objects'] },
      d: { tag: 'Art Déco · c. 1910–1940',
        items: ['Geometry, symmetry and verticality', 'Luxury, modernity and elegance', 'Industrial materials: steel, chrome, glass', 'Expression of prosperity and speed', 'New York, Paris, Miami as centres', 'Skyscrapers, cinemas, luxury hotels'] },
      a: { tag: 'Amsterdamse School · c. 1910–1930',
        items: ['Expressive brick and integrated craftsmanship', 'Social housing as the central programme', 'Workers\' and community symbolism', 'Neighbourhood scale, not isolated monument', 'Only in Amsterdam as a coherent tradition', 'Labour as the central design value'] },
      body: 'The most important difference is not aesthetic, but social. Art Nouveau and Art Déco were movements of and for elites, even if their forms later spread to wider audiences. The Amsterdamse School was born for those who lived in the worst buildings in the city and needed something better. Its radicalism lay not in its forms, but in its intended inhabitant.',
      ph1: 'facade comparison: Art Nouveau vs Amsterdamse School',
      ph1s: ['Wikimedia Commons', 'Beeldbank Amsterdam'],
      ph1c: 'The difference between Art Nouveau and the Amsterdamse School is visible in the facade: one seeks the organic curve; the other, the expressiveness of brick.',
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
      <div class="text-block mb-8"><p>${t.intro}</p></div>
      <div class="style-grid mb-8">
        <div class="style-card art-nouveau">
          <h4>Art Nouveau</h4>
          <span class="gc-tag" style="background:rgba(77,90,74,.15);color:var(--olive)">${t.n.tag}</span>
          <ul class="mt-4">${t.n.items.map(i=>`<li>${i}</li>`).join('')}</ul>
        </div>
        <div class="style-card art-deco">
          <h4>Art Déco</h4>
          <span class="gc-tag" style="background:rgba(138,106,74,.15);color:var(--copper)">${t.d.tag}</span>
          <ul class="mt-4">${t.d.items.map(i=>`<li>${i}</li>`).join('')}</ul>
        </div>
        <div class="style-card ams-school">
          <h4>Amsterdamse School</h4>
          <span class="gc-tag" style="background:rgba(166,90,58,.22);color:var(--terracotta)">${t.a.tag}</span>
          <ul class="mt-4">${t.a.items.map(i=>`<li>${i}</li>`).join('')}</ul>
        </div>
      </div>
      <div class="content-grid content-grid-2" style="align-items:start;max-width:1100px">
        <div class="text-block"><p>${t.body}</p></div>
        ${img('baksteen-detail', t.ph1c, '280px')}
      </div>
    </div>`;
});

/* ───────────────────────────────────────────────────────────────
   SECCIÓN 10 — El Palacio del Trabajador
─────────────────────────────────────────────────────────────── */
registerSection(9, (lang) => {
  const t = {
    es: {
      act: 'Lenguaje arquitectónico', num: 'Sección 10',
      title: 'El Palacio del Trabajador',
      subtitle: 'Por qué la vivienda social podía ser monumental sin ser arrogante.',
      body1: 'El concepto de <em>arbeiderspaleis</em> —Palacio del Trabajador— es quizás la idea más radical que produjo la Amsterdamse School. No se trataba de construir edificios más grandes, sino de construir edificios con la misma ambición formal que los palacios, pero para quienes nunca habían vivido en nada que se le pareciera.',
      body2: 'La idea no era nueva en abstracto. Las Casas del Pueblo del movimiento obrero europeo —el Maison du Peuple de Bruselas, las Casas del Pueblo en Italia— ya habían explorado la monumentalidad al servicio de la clase trabajadora. Pero eran edificios de uso público: sedes sindicales, bibliotecas, salas de reunión.',
      body3: 'Lo que hizo la Amsterdamse School fue extender esa ambición a la vivienda cotidiana. El Palacio del Trabajador no era un lugar de reunión, sino el lugar donde se vivía. Cada portal, cada ventana, cada esquina podía ser objeto de atención formal. El ornamento no era un lujo: era un acto político.',
      body4: 'Michel de Klerk lo formuló con claridad: si los ricos vivían en casas decoradas con esculturas y molduras, ¿por qué los obreros no podían vivir en edificios que les recordaran cada día que su trabajo tenía valor y que ellos tenían dignidad?',
      q: 'El obrero merece vivir en un palacio. No porque lo necesite, sino porque lo merece.',
      qc: 'Principio atribuido a la Amsterdamse School',
      body5: 'La Zaanhof es el ejemplo más directo de este principio en el barrio de Spaarndammerbuurt. Walenkamp diseñó no solo viviendas, sino un entorno completo: portales monumentales, un patio interior como espacio comunitario, una escuela (que nunca se construyó), ornamentos que aludían al trabajo del mar y del puerto.',
      ph1: 'detalle de portal monumental de Het Schip o Zaanhof',
      ph1s: ['Museum Het Schip', 'Beeldbank Amsterdam'],
      ph1c: 'Portal de entrada monumental. En la Amsterdamse School, los portales son declaraciones de intención: quien entra aquí vive en un lugar que importa.',
    },
    it: {
      act: 'Linguaggio architettonico', num: 'Sezione 10',
      title: 'Il Palazzo del Lavoratore',
      subtitle: 'Perché l\'edilizia sociale poteva essere monumentale senza essere arrogante.',
      body1: 'Il concetto di <em>arbeiderspaleis</em> — Palazzo del Lavoratore — è forse l\'idea più radicale prodotta dalla Amsterdamse School. Non si trattava di costruire edifici più grandi, ma di costruire edifici con la stessa ambizione formale dei palazzi, ma per chi non aveva mai vissuto in nulla che vi assomigliasse.',
      body2: 'L\'idea non era nuova in astratto. Le Case del Popolo del movimento operaio europeo — il Maison du Peuple di Bruxelles, le Case del Popolo in Italia — avevano già esplorato la monumentalità al servizio della classe lavoratrice. Ma erano edifici di uso pubblico: sedi sindacali, biblioteche, sale riunioni.',
      body3: 'Ciò che fece la Amsterdamse School fu estendere quell\'ambizione all\'abitazione quotidiana. Il Palazzo del Lavoratore non era un luogo di riunione, ma il luogo dove si viveva. Ogni portale, ogni finestra, ogni angolo poteva essere oggetto di attenzione formale. L\'ornamento non era un lusso: era un atto politico.',
      body4: 'Michel de Klerk lo formulò chiaramente: se i ricchi vivevano in case decorate con sculture e modanature, perché gli operai non potevano vivere in edifici che ricordassero loro ogni giorno che il loro lavoro aveva valore e che essi avevano dignità?',
      q: 'Il lavoratore merita di vivere in un palazzo. Non perché ne abbia bisogno, ma perché se lo merita.',
      qc: 'Principio attribuito alla Amsterdamse School',
      body5: 'Lo Zaanhof è l\'esempio più diretto di questo principio nel quartiere Spaarndammerbuurt. Walenkamp progettò non solo abitazioni, ma un ambiente completo: portali monumentali, un cortile interno come spazio comunitario, una scuola (mai costruita), ornamenti che alludevano al lavoro del mare e del porto.',
      ph1: 'dettaglio di portale monumentale di Het Schip o Zaanhof',
      ph1s: ['Museum Het Schip', 'Beeldbank Amsterdam'],
      ph1c: 'Portale di ingresso monumentale. Nella Amsterdamse School, i portali sono dichiarazioni di intenti: chi entra qui vive in un luogo che conta.',
    },
    en: {
      act: 'Architectural Language', num: 'Section 10',
      title: 'The Workers\' Palace',
      subtitle: 'Why social housing could be monumental without being arrogant.',
      body1: 'The concept of the <em>arbeiderspaleis</em> — Workers\' Palace — is perhaps the most radical idea produced by the Amsterdamse School. It was not about building larger buildings, but about building buildings with the same formal ambition as palaces, yet for people who had never lived in anything resembling one.',
      body2: 'The idea was not new in the abstract. The People\'s Houses of the European labour movement — the Maison du Peuple in Brussels, the Case del Popolo in Italy — had already explored monumentality in the service of the working class. But they were public buildings: trade union halls, libraries, meeting rooms.',
      body3: 'What the Amsterdamse School did was extend that ambition to everyday housing. The Workers\' Palace was not a meeting place, but the place where people lived. Every portal, every window, every corner could be an object of formal attention. Ornament was not a luxury: it was a political act.',
      body4: 'Michel de Klerk put it plainly: if the wealthy lived in houses decorated with sculptures and mouldings, why could workers not live in buildings that reminded them every day that their labour had value and that they had dignity?',
      q: 'The worker deserves to live in a palace. Not because he needs it, but because he deserves it.',
      qc: 'Principle attributed to the Amsterdamse School',
      body5: 'The Zaanhof is the most direct example of this principle in the Spaarndammerbuurt. Walenkamp designed not just dwellings, but a complete environment: monumental portals, an inner courtyard as communal space, a school (never built), ornaments that alluded to the work of the sea and the harbour.',
      ph1: 'detail of monumental portal at Het Schip or Zaanhof',
      ph1s: ['Museum Het Schip', 'Beeldbank Amsterdam'],
      ph1c: 'Monumental entrance portal. In the Amsterdamse School, portals are declarations of intent: those who enter here live in a place that matters.',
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
          <p>${t.body5}</p>
        </div>
        ${img('zaanhof-ingang', t.ph1c, '400px')}
      </div>
    </div>`;
});

/* ───────────────────────────────────────────────────────────────
   SECCIÓN 11 — Los arquitectos y sus orígenes
─────────────────────────────────────────────────────────────── */
registerSection(10, (lang) => {
  const t = {
    es: {
      act: 'Lenguaje arquitectónico', num: 'Sección 11',
      title: 'Los arquitectos y sus orígenes',
      subtitle: 'Quiénes diseñaron la Zaanhof y de dónde venía su visión.',
      walTitle: 'Herman Walenkamp (1871–1933)',
      wal1: 'Herman Walenkamp fue el arquitecto principal de la Zaanhof. Es una figura menos conocida que De Klerk o Kramer, pero su contribución al barrio de Spaarndammerbuurt es de primera magnitud.',
      wal2: 'Walenkamp nació en Ámsterdam y estudió en la Academia de Artes Aplicadas. Formó parte de un círculo de arquitectos que veían en la vivienda social una oportunidad para hacer arquitectura que importara. Su trabajo se caracteriza por una sensibilidad espacial notable: sabía cómo hacer que los espacios exteriores —calles, patios, portales— tuvieran la misma importancia que los interiores.',
      wal3: 'La Zaanhof fue su proyecto más ambicioso. El encargo vino de la woningcorporatie "Rochdale", fundada en 1902 y una de las corporaciones de vivienda social más activas de Ámsterdam en el período de entreguerras.',
      wal4: 'Walenkamp murió en 1933 sin haber visto su obra completamente terminada en todos sus detalles originales. La escuela que había previsto para el interior del patio nunca fue construida.',
      ctx1: 'El contexto de los arquitectos de la Amsterdamse School es relevante. Muchos de ellos eran hijos de artesanos o de la pequeña burguesía, no de familias aristocráticas. Michel de Klerk era hijo de un ferretero judío de Ámsterdam. Esta cercanía al mundo del trabajo influyó en cómo concebían su arquitectura.',
      ctx2: 'También compartían formación: la Academia de Artes Aplicadas de Ámsterdam, donde aprendieron a integrar las artes aplicadas —cerámica, vidrio, herrería— en la arquitectura. No concebían el ornamento como añadido, sino como parte constitutiva del edificio.',
      others: [
        ['Michel de Klerk (1884–1923)', 'La figura más célebre de la Amsterdamse School. Diseñó Het Schip, el edificio más emblemático del movimiento. Murió a los 39 años, dejando una producción relativamente pequeña pero extraordinariamente influyente.'],
        ['Piet Kramer (1881–1961)', 'Uno de los más prolíficos. Diseñó cientos de puentes, edificios residenciales y equipamientos públicos en Ámsterdam. Colaboró estrechamente con De Klerk.'],
        ['Johan van der Mey (1878–1949)', 'Responsable del Scheepvaarthuis (1916), el primer edificio de la Amsterdamse School. Arquitecto municipal de Ámsterdam durante años.'],
      ],
      ph1: 'retrato fotográfico de Herman Walenkamp',
      ph1s: ['Stadsarchief Amsterdam', 'Beeldbank Amsterdam'],
      ph1c: 'Herman Walenkamp, arquitecto de la Zaanhof.',
    },
    it: {
      act: 'Linguaggio architettonico', num: 'Sezione 11',
      title: 'Gli architetti e le loro origini',
      subtitle: 'Chi progettò lo Zaanhof e da dove veniva la loro visione.',
      walTitle: 'Herman Walenkamp (1871–1933)',
      wal1: 'Herman Walenkamp fu l\'architetto principale dello Zaanhof. È una figura meno nota di De Klerk o Kramer, ma il suo contributo al quartiere Spaarndammerbuurt è di prima grandezza.',
      wal2: 'Walenkamp nacque ad Amsterdam e studiò all\'Accademia di Arti Applicate. Faceva parte di un gruppo di architetti che vedevano nell\'edilizia sociale un\'opportunità per fare un\'architettura che contasse. Il suo lavoro si caratterizza per una notevole sensibilità spaziale: sapeva come rendere gli spazi esterni — strade, cortili, portali — altrettanto importanti di quelli interni.',
      wal3: 'Lo Zaanhof fu il suo progetto più ambizioso. L\'incarico venne dalla woningcorporatie "Rochdale", fondata nel 1902 e una delle corporazioni di edilizia sociale più attive di Amsterdam nel periodo tra le due guerre.',
      wal4: 'Walenkamp morì nel 1933 senza aver visto la sua opera completamente realizzata in tutti i dettagli originali. La scuola che aveva previsto all\'interno del cortile non fu mai costruita.',
      ctx1: 'Il contesto degli architetti della Amsterdamse School è rilevante. Molti di loro erano figli di artigiani o della piccola borghesia, non di famiglie aristocratiche. Michel de Klerk era figlio di un ferramenta ebreo di Amsterdam. Questa vicinanza al mondo del lavoro influenzò il modo in cui concepivano la loro architettura.',
      ctx2: 'Condividevano anche la formazione: l\'Accademia di Arti Applicate di Amsterdam, dove impararono a integrare le arti applicate — ceramica, vetro, ferro battuto — nell\'architettura. Non concepivano l\'ornamento come aggiunta, ma come parte costitutiva dell\'edificio.',
      others: [
        ['Michel de Klerk (1884–1923)', 'La figura più celebre della Amsterdamse School. Progettò Het Schip, l\'edificio più emblematico del movimento. Morì a 39 anni, lasciando una produzione relativamente piccola ma straordinariamente influente.'],
        ['Piet Kramer (1881–1961)', 'Uno dei più prolifici. Progettò centinaia di ponti, edifici residenziali e attrezzature pubbliche ad Amsterdam. Collaborò strettamente con De Klerk.'],
        ['Johan van der Mey (1878–1949)', 'Responsabile dello Scheepvaarthuis (1916), il primo edificio della Amsterdamse School. Architetto municipale di Amsterdam per anni.'],
      ],
      ph1: 'ritratto fotografico di Herman Walenkamp',
      ph1s: ['Stadsarchief Amsterdam', 'Beeldbank Amsterdam'],
      ph1c: 'Herman Walenkamp, architetto dello Zaanhof.',
    },
    en: {
      act: 'Architectural Language', num: 'Section 11',
      title: 'The Architects and Their Origins',
      subtitle: 'Who designed the Zaanhof and where their vision came from.',
      walTitle: 'Herman Walenkamp (1871–1933)',
      wal1: 'Herman Walenkamp was the principal architect of the Zaanhof. He is a less well-known figure than De Klerk or Kramer, but his contribution to the Spaarndammerbuurt is of the first order.',
      wal2: 'Walenkamp was born in Amsterdam and studied at the Academy of Applied Arts. He was part of a circle of architects who saw social housing as an opportunity to make architecture that mattered. His work is characterised by remarkable spatial sensitivity: he knew how to give exterior spaces — streets, courtyards, portals — the same importance as interiors.',
      wal3: 'The Zaanhof was his most ambitious project. The commission came from the woningcorporatie "Rochdale", founded in 1902 and one of Amsterdam\'s most active social housing corporations in the interwar period.',
      wal4: 'Walenkamp died in 1933 without having seen his work completed in all its original details. The school he had planned for the interior of the courtyard was never built.',
      ctx1: 'The background of the Amsterdamse School architects is relevant. Many were the children of craftspeople or the lower middle class, not of aristocratic families. Michel de Klerk was the son of a Jewish ironmonger from Amsterdam. This closeness to the world of labour influenced how they conceived their architecture.',
      ctx2: 'They also shared their training: the Amsterdam Academy of Applied Arts, where they learned to integrate the applied arts — ceramics, glass, ironwork — into architecture. They did not conceive of ornament as an addition, but as a constitutive part of the building.',
      others: [
        ['Michel de Klerk (1884–1923)', 'The most celebrated figure of the Amsterdamse School. He designed Het Schip, the movement\'s most emblematic building. He died at 39, leaving a relatively small but extraordinarily influential body of work.'],
        ['Piet Kramer (1881–1961)', 'One of the most prolific. He designed hundreds of bridges, residential buildings and public facilities in Amsterdam. He collaborated closely with De Klerk.'],
        ['Johan van der Mey (1878–1949)', 'Responsible for the Scheepvaarthuis (1916), the first building of the Amsterdamse School. Municipal architect of Amsterdam for many years.'],
      ],
      ph1: 'photographic portrait of Herman Walenkamp',
      ph1s: ['Stadsarchief Amsterdam', 'Beeldbank Amsterdam'],
      ph1c: 'Herman Walenkamp, architect of the Zaanhof.',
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
            <h3>${t.walTitle}</h3>
            <p>${t.wal1}</p>
            <p>${t.wal2}</p>
            <p>${t.wal3}</p>
            <p>${t.wal4}</p>
          </div>
          ${divider()}
          <div class="text-block">
            <p>${t.ctx1}</p>
            <p>${t.ctx2}</p>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:20px">
          ${img('walenkamp-retrato', t.ph1c, '240px')}
          <div class="card">
            <ul>
              ${t.others.map(([n,d]) => `<li><strong>${n}</strong> — ${d}</li>`).join('')}
            </ul>
          </div>
        </div>
      </div>
    </div>`;
});

/* ───────────────────────────────────────────────────────────────
   SECCIÓN 12 — La Spaarndammerbuurt
─────────────────────────────────────────────────────────────── */
registerSection(11, (lang) => {
  const t = {
    es: {
      act: 'La Zaanhof en detalle', num: 'Sección 12',
      title: 'La Spaarndammerbuurt',
      subtitle: 'El barrio donde la Amsterdamse School dejó su huella más concentrada.',
      body1: 'La Spaarndammerbuurt es un barrio en el extremo noroccidental del centro de Ámsterdam, bordeando el puerto occidental y el canal Westerkanaal. Su nombre proviene del Spaarndammerdijk, el dique que históricamente protegía la ciudad de las inundaciones del río Spaarne.',
      body2: 'A principios del siglo XX, la zona era casi rural: pequeños astilleros, almacenes, y la barriada más periférica de la ciudad. A medida que el puerto creció y la demanda de vivienda obrera aumentó, el municipio de Ámsterdam decidió que la Spaarndammerbuurt sería uno de los primeros laboratorios del nuevo modelo de vivienda social.',
      body3: 'Entre 1910 y 1930, la Spaarndammerbuurt fue transformada por una serie de proyectos extraordinarios. El más famoso es Het Schip (1919–21), de Michel de Klerk, hoy museo. Pero el conjunto incluye también varios bloques de Piet Kramer y, sobre todo, la Zaanhof de Herman Walenkamp.',
      body4: 'Caminar hoy por la Spaarndammerbuurt es como caminar por un museo de arquitectura al aire libre, pero habitado. Los edificios no son monumentos: son casas donde la gente vive, donde los niños juegan, donde se cuelga la ropa. Esa continuidad es parte esencial de lo que los hace únicos.',
      facts: [
        ['Ubicación', 'Extremo noroccidental del centro de Ámsterdam, junto al puerto occidental'],
        ['Período de construcción principal', '1910–1935'],
        ['Arquitectos principales', 'Michel de Klerk, Piet Kramer, Herman Walenkamp'],
        ['Corporación de vivienda', 'Rochdale, Eigen Haard, Patrimonium'],
        ['Estado actual', 'Barrio residencial activo, con protección patrimonial'],
      ],
      ph1: 'mapa del barrio Spaarndammerbuurt con localización de los edificios principales',
      ph1s: ['Stadsarchief Amsterdam', 'ARCAM Amsterdam'],
      ph1c: 'Plano del barrio Spaarndammerbuurt con los principales conjuntos de vivienda social de la Amsterdamse School. La Zaanhof se ubica en la manzana central.',
      ph2: 'vista de calle en la Spaarndammerbuurt — perspectiva de ladrillo',
      ph2s: ['Beeldbank Amsterdam', 'Wikimedia Commons'],
      ph2c: 'Una calle de la Spaarndammerbuurt. La concentración de arquitectura de la Amsterdamse School es excepcional en este barrio.',
    },
    it: {
      act: 'Lo Zaanhof in dettaglio', num: 'Sezione 12',
      title: 'La Spaarndammerbuurt',
      subtitle: 'Il quartiere dove la Amsterdamse School ha lasciato la sua impronta più concentrata.',
      body1: 'La Spaarndammerbuurt è un quartiere nell\'estremo nord-ovest del centro di Amsterdam, ai margini del porto occidentale e del canale Westerkanaal. Il nome deriva dallo Spaarndammerdijk, la diga che storicamente proteggeva la città dalle inondazioni del fiume Spaarne.',
      body2: 'All\'inizio del XX secolo, la zona era quasi rurale: piccoli cantieri navali, magazzini e la borgata più periferica della città. Con la crescita del porto e l\'aumento della domanda di alloggi operai, il comune di Amsterdam decise che la Spaarndammerbuurt sarebbe stato uno dei primi laboratori del nuovo modello di edilizia sociale.',
      body3: 'Tra il 1910 e il 1930, la Spaarndammerbuurt fu trasformata da una serie di progetti straordinari. Il più famoso è Het Schip (1919–21), di Michel de Klerk, oggi museo. Ma il complesso include anche diversi blocchi di Piet Kramer e, soprattutto, lo Zaanhof di Herman Walenkamp.',
      body4: 'Camminare oggi per la Spaarndammerbuurt è come camminare in un museo di architettura a cielo aperto, ma abitato. Gli edifici non sono monumenti: sono case dove la gente vive, dove i bambini giocano, dove si stende il bucato. Questa continuità è parte essenziale di ciò che li rende unici.',
      facts: [
        ['Ubicazione', 'Estremo nord-ovest del centro di Amsterdam, accanto al porto occidentale'],
        ['Periodo di costruzione principale', '1910–1935'],
        ['Architetti principali', 'Michel de Klerk, Piet Kramer, Herman Walenkamp'],
        ['Corporazione abitativa', 'Rochdale, Eigen Haard, Patrimonium'],
        ['Stato attuale', 'Quartiere residenziale attivo, con tutela patrimoniale'],
      ],
      ph1: 'mappa del quartiere Spaarndammerbuurt con la localizzazione degli edifici principali',
      ph1s: ['Stadsarchief Amsterdam', 'ARCAM Amsterdam'],
      ph1c: 'Planimetria del quartiere Spaarndammerbuurt con i principali complessi di edilizia sociale della Amsterdamse School. Lo Zaanhof si trova nell\'isolato centrale.',
      ph2: 'vista di una strada nella Spaarndammerbuurt — prospettiva in mattoni',
      ph2s: ['Beeldbank Amsterdam', 'Wikimedia Commons'],
      ph2c: 'Una strada della Spaarndammerbuurt. La concentrazione di architettura della Amsterdamse School è eccezionale in questo quartiere.',
    },
    en: {
      act: 'The Zaanhof in Detail', num: 'Section 12',
      title: 'The Spaarndammerbuurt',
      subtitle: 'The neighbourhood where the Amsterdamse School left its most concentrated mark.',
      body1: 'The Spaarndammerbuurt is a neighbourhood at the far north-western edge of Amsterdam\'s city centre, bordering the western harbour and the Westerkanaal. Its name comes from the Spaarndammerdijk, the dyke that historically protected the city from flooding by the river Spaarne.',
      body2: 'In the early twentieth century, the area was almost rural: small shipyards, warehouses and the city\'s most peripheral settlement. As the harbour grew and demand for working-class housing increased, the municipality of Amsterdam decided that the Spaarndammerbuurt would be one of the first laboratories for the new social housing model.',
      body3: 'Between 1910 and 1930, the Spaarndammerbuurt was transformed by a series of extraordinary projects. The most famous is Het Schip (1919–21) by Michel de Klerk, today a museum. But the ensemble also includes several blocks by Piet Kramer and, above all, Walenkamp\'s Zaanhof.',
      body4: 'Walking through the Spaarndammerbuurt today is like walking through an open-air architecture museum, but one that is lived in. The buildings are not monuments: they are houses where people live, where children play, where washing hangs out to dry. That continuity is an essential part of what makes them unique.',
      facts: [
        ['Location', 'Far north-western edge of Amsterdam city centre, next to the western harbour'],
        ['Main construction period', '1910–1935'],
        ['Principal architects', 'Michel de Klerk, Piet Kramer, Herman Walenkamp'],
        ['Housing corporation', 'Rochdale, Eigen Haard, Patrimonium'],
        ['Current status', 'Active residential neighbourhood with heritage protection'],
      ],
      ph1: 'map of Spaarndammerbuurt neighbourhood with location of main buildings',
      ph1s: ['Stadsarchief Amsterdam', 'ARCAM Amsterdam'],
      ph1c: 'Plan of the Spaarndammerbuurt neighbourhood with the main social housing complexes of the Amsterdamse School. The Zaanhof is located in the central block.',
      ph2: 'street view in Spaarndammerbuurt — brick perspective',
      ph2s: ['Beeldbank Amsterdam', 'Wikimedia Commons'],
      ph2c: 'A street in the Spaarndammerbuurt. The concentration of Amsterdamse School architecture is exceptional in this neighbourhood.',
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
          <div class="card">
            <ul>
              ${t.facts.map(([k,v]) => `<li><strong>${k}:</strong> ${v}</li>`).join('')}
            </ul>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:20px">
          <div class="map-feature">
            <div class="map-feature-header">Spaarndammerbuurt</div>
            ${IMAGES['spaarndammerbuurt-map'] ? `<img src="${IMAGES['spaarndammerbuurt-map']}" alt="${t.ph1c}" style="width:100%;height:280px;object-fit:cover;object-position:center 30%;cursor:zoom-in">` : placeholder(t.ph1, t.ph1s, t.ph1c, '280px')}
          </div>
          ${img('zaanhof-old-facade', t.ph2c, '220px')}
        </div>
      </div>
    </div>`;
});
