/* ═══════════════════════════════════════════════════════════════
   CRISIS DE VIVIENDA — Secciones 4–8: La Crisis Actual
═══════════════════════════════════════════════════════════════ */

/* ── SECCIÓN 4 — La Retirada del Estado ─────────────────────── */
registerSection(4, (lang) => {
  const t = {
    es: {
      act: 'La Crisis Actual', num: 'Sección 5',
      title: 'La Retirada del Estado',
      subtitle: '1989–2000. El neoliberalismo llega a la política de vivienda holandesa. Las corporaties quedan solas. Y el Estado promueve activamente la compra como inversión.',
      p1: 'En 1989, el ministro de vivienda Enneüs Heerma publicó su nota política: "Volkshuisvesting in de jaren \'90". El mensaje era claro: el Estado iba a retirarse. Las woningcorporaties debían ser financieramente independientes. El gobierno central dejaría de subvencionar nuevas construcciones. La vivienda social tendría que competir con el mercado.',
      p2: 'En 1995, el Bruteringsakkoord cerró el ciclo: el gobierno canceló las deudas que había prestado a las corporaties a cambio de que éstas renunciaran a todas las subvenciones futuras. Un solo asiento contable. Las corporaties quedaron nominalmente ricas en activos inmobiliarios, pero completamente solas para financiar cualquier nuevo proyecto.',
      p3: 'Simultáneamente, el gobierno empujó activamente hacia la propiedad. La hipoteekrente­aftrek —deducción fiscal de los intereses hipotecarios— no era nueva, pero se amplió y convirtió en el subsidio habitacional más grande del país, invisible en los presupuestos porque era una deducción, no un gasto. Si la hipoteca era fiscalmente ventajosa, comprar era racional. Si comprar era racional, los precios subían. Si los precios subían, comprar seguía siendo racional. El círculo se cerraba solo.',
      q: 'Thatcher vendió el stock público. Heerma simplemente dejó de construir más. El resultado, veinte años después, es el mismo.',
      tl: [
        ['1989', 'Nota Heerma', 'El Estado anuncia su retirada de la financiación de vivienda social. Las corporaties deben ser autosuficientes. Fin de las subvenciones directas a nueva construcción.'],
        ['1995', 'Bruteringsakkoord', 'Deudas y subvenciones canceladas mutuamente. Las corporaties quedan capitalizadas pero sin financiación pública futura. Independencia total —y total exposición al mercado.'],
        ['1990s', 'Boom hipotecario', 'La deducción fiscal de intereses hipotecarios convierte la compra en la opción racional. Los precios empiezan a subir. El mercado privado de alquiler desaparece por falta de demanda.'],
      ],
    },
    it: {
      act: 'La Crisi Attuale', num: 'Sezione 5',
      title: 'Il Ritiro dello Stato',
      subtitle: "1989–2000. Il neoliberismo arriva alla politica abitativa olandese. Le corporaties rimangono sole. E lo Stato promuove attivamente l'acquisto come investimento.",
      p1: "Nel 1989, il ministro dell'edilizia Enneüs Heerma pubblicò la sua nota politica: le woningcorporaties dovevano essere finanziariamente indipendenti. Il governo centrale avrebbe smesso di sovvenzionare le nuove costruzioni.",
      p2: "Nel 1995, il Bruteringsakkoord chiuse il ciclo: il governo annullò i debiti prestati alle corporaties in cambio della rinuncia a tutti i sussidi futuri. Le corporaties rimasero nominalmente ricche di asset immobiliari, ma completamente sole per finanziare qualsiasi nuovo progetto.",
      p3: "Contemporaneamente, il governo spinse attivamente verso la proprietà. La hypotheekrenteaftrek — deduzione fiscale degli interessi ipotecari — divenne il sussidio abitativo più grande del paese, invisibile nei bilanci. Se il mutuo era fiscalmente conveniente, comprare era razionale. Se comprare era razionale, i prezzi salivano.",
      q: "Thatcher vendette il patrimonio pubblico. Heerma semplicemente smise di costruirne di nuovo. Il risultato, vent'anni dopo, è lo stesso.",
      tl: [
        ['1989', 'Nota Heerma', 'Lo Stato annuncia il ritiro dal finanziamento dell\'edilizia sociale. Fine dei sussidi diretti alle nuove costruzioni.'],
        ['1995', 'Bruteringsakkoord', 'Debiti e sussidi cancellati reciprocamente. Le corporaties capitalizzate ma senza finanziamento pubblico futuro.'],
        ['Anni \'90', 'Boom ipotecario', 'La deduzione fiscale degli interessi ipotecari rende l\'acquisto l\'opzione razionale. I prezzi iniziano a salire.'],
      ],
    },
    en: {
      act: 'The Current Crisis', num: 'Section 5',
      title: "The State's Retreat",
      subtitle: '1989–2000. Neoliberalism arrives in Dutch housing policy. The corporaties are left alone. And the state actively promotes homeownership as investment.',
      p1: "In 1989, housing minister Enneüs Heerma published his policy note: 'Volkshuisvesting in de jaren 90'. The message was clear: the state was withdrawing. The woningcorporaties must be financially independent. The central government would stop subsidising new construction. Social housing would have to compete with the market.",
      p2: "In 1995, the Bruteringsakkoord closed the cycle: the government cancelled the debts it had lent to the corporaties in exchange for the corporaties renouncing all future subsidies. A single accounting entry. The corporaties were left nominally asset-rich in property, but completely alone to finance any new project.",
      p3: "Simultaneously, the government actively pushed homeownership. The hypotheekrenteaftrek — mortgage interest tax deduction — wasn't new, but was expanded into the country's largest housing subsidy, invisible in budgets because it was a deduction, not a spending line. If the mortgage was tax-efficient, buying was rational. If buying was rational, prices rose. If prices rose, buying remained rational. The circle closed itself.",
      q: "Thatcher sold the public stock. Heerma simply stopped building more. The result, twenty years later, is the same.",
      tl: [
        ['1989', 'Heerma Note', "The state announces its withdrawal from social housing finance. Corporaties must be self-sufficient. End of direct subsidies for new construction."],
        ['1995', 'Bruteringsakkoord', "Debts and subsidies mutually cancelled. Corporaties capitalised but with no future public funding. Total independence — and total market exposure."],
        ['1990s', 'Mortgage boom', "The mortgage interest tax deduction makes buying the rational choice. Prices start rising. The private rental market disappears for lack of demand."],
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
          ${pullQuote(t.q)}
        </div>
        <div class="timeline">
          ${t.tl.map(([d,ti,de]) => timelineItem(d,ti,de)).join('')}
        </div>
      </div>
    </div>`;
});

/* ── SECCIÓN 5 — La Trampa de la Deuda ──────────────────────── */
registerSection(5, (lang) => {
  const t = {
    es: {
      act: 'La Crisis Actual', num: 'Sección 6',
      title: 'La Trampa de la Deuda',
      subtitle: '2000–2015. Las hipotecas sin amortización convierten la vivienda en un activo especulativo. La crisis de 2008 atrapa a 700.000 hogares bajo el agua.',
      p1: 'En los años 2000, los bancos neerlandeses popularizaron las hipotecas aflossingsvrij: hipotecas sin amortización. Pagas solo los intereses. El capital no se reduce nunca. Al vencimiento, la deuda original sigue intacta. La ventaja: las cuotas son bajas. El problema: no estás construyendo patrimonio. Estás apostando a que el precio del piso suba.',
      p2: 'Cuando llegó la crisis de 2008, los precios bajaron. Más de 700.000 hogares neerlandeses se encontraron con deudas hipotecarias superiores al valor de mercado de su vivienda —"bajo el agua". Vender implicaba una pérdida que no podían asumir. El gobierno, atrapado, no podía dejar que los precios siguiesen cayendo: demasiados votantes estaban endeudados. Las políticas se orientaron a sostener los precios, no a bajarlos.',
      p3: 'Este es el núcleo del problema político de la vivienda en los Países Bajos. Los propietarios de vivienda son mayoría en el electorado. Sus intereses son directamente opuestos a los de los no-propietarios: quieren precios altos. Cualquier partido que proponga medidas que bajen los precios pierde votos. El sistema se perpetúa a sí mismo.',
      f1: '700.000+', f1l: 'hogares bajo el agua (2009)',
      f2: '110%', f2l: 'deuda hipotecaria máx / PIB NL',
      f3: '50%', f3l: 'hipotecas sin amortización',
      f4: '2013', f4l: 'nueva regla: amortización obligatoria',
    },
    it: {
      act: 'La Crisi Attuale', num: 'Sezione 6',
      title: 'La Trappola del Debito',
      subtitle: "2000–2015. I mutui senza ammortamento trasformano l'abitazione in un asset speculativo. La crisi del 2008 intrappola 700.000 famiglie sott'acqua.",
      p1: "Negli anni 2000, le banche olandesi diffusero i mutui aflossingsvrij: mutui senza ammortamento. Si pagano solo gli interessi. Il capitale non si riduce mai. Il vantaggio: le rate sono basse. Il problema: non stai costruendo patrimonio. Stai scommettendo che il prezzo dell'appartamento salga.",
      p2: "Quando arrivò la crisi del 2008, i prezzi calarono. Oltre 700.000 famiglie olandesi si trovarono con debiti ipotecari superiori al valore di mercato della loro abitazione. Il governo, intrappolato, non poteva lasciare che i prezzi continuassero a scendere: troppi elettori erano indebitati.",
      p3: "Questo è il nucleo del problema politico dell'abitazione nei Paesi Bassi. I proprietari di casa sono maggioranza nell'elettorato. I loro interessi sono direttamente opposti a quelli dei non-proprietari: vogliono prezzi alti. Il sistema si perpetua da solo.",
      f1: '700.000+', f1l: "famiglie sott'acqua (2009)",
      f2: '110%', f2l: 'debito ipotecario max / PIL NL',
      f3: '50%', f3l: 'mutui senza ammortamento',
      f4: '2013', f4l: 'nuova regola: ammortamento obbligatorio',
    },
    en: {
      act: 'The Current Crisis', num: 'Section 6',
      title: 'The Debt Trap',
      subtitle: '2000–2015. Interest-only mortgages turn housing into a speculative asset. The 2008 crisis leaves 700,000 households underwater.',
      p1: "In the 2000s, Dutch banks popularised aflossingsvrij mortgages: interest-only loans. You pay only the interest. The capital never reduces. At maturity, the original debt remains intact. Advantage: low monthly payments. Problem: you're not building equity. You're betting the flat's price will rise.",
      p2: "When the 2008 crisis hit, prices fell. Over 700,000 Dutch households found themselves with mortgage debts higher than their home's market value — underwater. Selling meant a loss they couldn't absorb. The government, trapped, couldn't let prices keep falling: too many voters were in debt. Policies were oriented towards supporting prices, not lowering them.",
      p3: "This is the core of the housing political problem in the Netherlands. Homeowners are a majority of the electorate. Their interests are directly opposed to non-owners: they want high prices. Any party proposing measures that lower prices loses votes. The system perpetuates itself.",
      f1: '700,000+', f1l: 'households underwater (2009)',
      f2: '110%', f2l: 'max mortgage debt / NL GDP',
      f3: '50%', f3l: 'interest-only mortgages at peak',
      f4: '2013', f4l: 'new rule: amortisation required',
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
        <div>
          <div class="key-facts" style="grid-template-columns:1fr 1fr">
            ${keyFact(t.f1, t.f1l)}${keyFact(t.f2, t.f2l)}
            ${keyFact(t.f3, t.f3l)}${keyFact(t.f4, t.f4l)}
          </div>
        </div>
      </div>
    </div>`;
});

/* ── SECCIÓN 6 — El Mercado de Alquiler Roto ─────────────────── */
registerSection(6, (lang) => {
  const t = {
    es: {
      act: 'La Crisis Actual', num: 'Sección 7',
      title: 'El Mercado de Alquiler Roto',
      subtitle: '2013–2025. La verhuurdersheffing destruye las corporaties. La ley de alquiler asequible de 2024 echa a los pequeños propietarios. El mercado intermedio desaparece.',
      p1: 'En 2013, el ministro Stef Blok (VVD) introdujo la verhuurdersheffing: un impuesto sobre el patrimonio de las woningcorporaties proporcional al tamaño de su cartera. Una corporatie con 10.000 viviendas pagaba decenas de millones al año en puro impuesto sobre activos. Para pagarlo, las corporaties tenían que vender viviendas. Los compradores eran, mayoritariamente, inversores privados. El stock social se privatizó sin que nadie lo decidiera explícitamente.',
      p2: 'En 2023, la verhuurdersheffing fue abolida —tarde, demasiado tarde. El stock ya había cambiado de manos. Las corporaties llevaban una década sin construir vivienda nueva de manera significativa porque no podían permitírselo.',
      p3: 'En 2024, el ministro Hugo de Jonge (CDA) introdujo la Wet Betaalbare Huur: una extensión del sistema de puntos a casi todo el mercado de alquiler. Intención: proteger a los inquilinos del segmento medio de alquileres abusivos. Resultado no esperado: los propietarios privados —propietarios particulares con uno o dos pisos— vendieron en masa en lugar de alquilar por debajo del precio de mercado. Quienes compraron eran hogares con el doble de ingresos que quienes alquilaban antes. Los más pobres, desplazados.',
      q: lang === 'en'
        ? 'There are only two ways to allocate scarce housing: prices or waiting lists. Amsterdam has both. For different groups.'
        : lang === 'it'
        ? "Ci sono solo due modi per allocare abitazioni scarse: prezzi o liste d'attesa. Amsterdam le ha entrambe. Per gruppi diversi."
        : 'Solo hay dos formas de distribuir vivienda escasa: precios o listas de espera. Ámsterdam tiene las dos. Para grupos distintos.',
    },
    it: {
      act: 'La Crisi Attuale', num: 'Sezione 7',
      title: 'Il Mercato degli Affitti Rotto',
      subtitle: "2013–2025. La verhuurdersheffing distrugge le corporaties. La legge sull'affitto accessibile del 2024 caccia i piccoli proprietari. Il mercato intermedio scompare.",
      p1: "Nel 2013, il ministro Stef Blok (VVD) introdusse la verhuurdersheffing: un'imposta sul patrimonio delle woningcorporaties proporzionale alle dimensioni del portafoglio. Per pagarla, le corporaties dovevano vendere abitazioni. Gli acquirenti erano prevalentemente investitori privati.",
      p2: "Nel 2023, la verhuurdersheffing fu abolita — tardi, troppo tardi. Il patrimonio aveva già cambiato mano. Le corporaties avevano trascorso un decennio senza costruire nuove abitazioni in modo significativo.",
      p3: "Nel 2024, il ministro Hugo de Jonge (CDA) introdusse la Wet Betaalbare Huur: un'estensione del sistema a punti a quasi tutto il mercato degli affitti. Intenzione: proteggere gli inquilini del segmento medio. Risultato inatteso: i proprietari privati vendettero in massa invece di affittare sotto il prezzo di mercato.",
      q: "Ci sono solo due modi per allocare abitazioni scarse: prezzi o liste d'attesa. Amsterdam le ha entrambe. Per gruppi diversi.",
    },
    en: {
      act: 'The Current Crisis', num: 'Section 7',
      title: 'The Broken Rental Market',
      subtitle: '2013–2025. The verhuurdersheffing destroys the corporaties. The 2024 affordable rent law drives out small landlords. The mid-market disappears.',
      p1: "In 2013, Minister Stef Blok (VVD) introduced the verhuurdersheffing: a wealth tax on woningcorporaties proportional to their portfolio size. To pay it, the corporaties had to sell homes. Buyers were, mostly, private investors. The social stock was privatised without anyone explicitly deciding to do so.",
      p2: "In 2023, the verhuurdersheffing was abolished — late, far too late. The stock had already changed hands. The corporaties had spent a decade barely building any new social housing because they couldn't afford to.",
      p3: "In 2024, Minister Hugo de Jonge (CDA) introduced the Wet Betaalbare Huur: an extension of the points system to almost the entire rental market. Intention: protect mid-market renters from exploitative rents. Unintended result: private landlords — individuals with one or two flats — sold in bulk rather than rent below market price. The buyers had twice the income of the previous tenants. The poorest, displaced.",
      q: 'There are only two ways to allocate scarce housing: prices or waiting lists. Amsterdam has both. For different groups.',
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
      <div class="text-block" style="max-width:820px">
        <p>${t.p1}</p><p>${t.p2}</p><p>${t.p3}</p>
        ${pullQuote(t.q)}
      </div>
    </div>`;
});

/* ── SECCIÓN 7 — El Problema de la Oferta ───────────────────── */
registerSection(7, (lang) => {
  const t = {
    es: {
      act: 'La Crisis Actual', num: 'Sección 8',
      title: 'El Problema de la Oferta',
      subtitle: 'La solución obvia —construir más— choca con la regla 40-40-20, los costes de construcción, la crisis del nitrógeno, la burocracia y el NIMBYismo.',
      p1: 'En 2017, el Ayuntamiento de Ámsterdam estableció la regla 40-40-20: toda nueva promoción residencial debía incluir un 40% de vivienda social, un 40% de alquiler de precio medio y solo un 20% de libre mercado. La intención era impedir la gentrificación y mantener mezcla social. El problema: los alquileres regulados son demasiado bajos para cubrir los costes de construcción actuales, y el gobierno central ya no paga la diferencia.',
      p2: 'Entre 2018 y 2023, los costes de construcción se dispararon más de un 50%. La escasez de materiales post-COVID, la inflación energética y la falta de mano de obra cualificada encarecieron cada metro cuadrado. La crisis del nitrógeno de 2019 —cuando el Tribunal Supremo neerlandés dictaminó que los niveles de emisión de nitrógeno en la construcción eran ilegales— paralizó cientos de proyectos de obra nueva durante años.',
      p3: 'A esto se suma la lista de requisitos que el ayuntamiento añade a cada proyecto: cubierta verde, aparcamiento para bicis en sótano, eficiencia energética A+++, accesibilidad universal. Cada uno razonable por separado. En conjunto, paralizante. Cualquier vecino puede impugnar una licencia y bloquear el proyecto durante años. El resultado: muchos promotores cancelan los proyectos antes de empezar.',
      f1: '40-40-20', f1l: 'regla municipal de mezcla',
      f2: '+50%', f2l: 'coste construcción 2018–2023',
      f3: '2019', f3l: 'crisis del nitrógeno: obras paralizadas',
      f4: '900.000', f4l: 'viviendas prometidas 2022–2030',
    },
    it: {
      act: 'La Crisi Attuale', num: 'Sezione 8',
      title: "Il Problema dell'Offerta",
      subtitle: "La soluzione ovvia — costruire di più — si scontra con la regola 40-40-20, i costi di costruzione, la crisi dell'azoto, la burocrazia e il NIMBYismo.",
      p1: "Nel 2017, il Comune di Amsterdam stabilì la regola 40-40-20: ogni nuova promozione residenziale doveva includere il 40% di edilizia sociale, il 40% di affitto a prezzo medio e solo il 20% di libero mercato. Il problema: gli affitti regolamentati sono troppo bassi per coprire i costi di costruzione attuali.",
      p2: "Tra il 2018 e il 2023, i costi di costruzione aumentarono di oltre il 50%. La crisi dell'azoto del 2019 — quando la Corte Suprema olandese dichiarò illegali i livelli di emissione di azoto nell'edilizia — paralizzò centinaia di progetti per anni.",
      p3: "A questo si aggiunge la lista di requisiti che il comune aggiunge ad ogni progetto: tetto verde, parcheggio per bici interrato, efficienza energetica A+++, accessibilità universale. Ogni requisito è ragionevole singolarmente. Nell'insieme, è paralizzante.",
      f1: '40-40-20', f1l: 'regola municipale di mix',
      f2: '+50%', f2l: 'costi costruzione 2018–2023',
      f3: '2019', f3l: 'crisi azoto: cantieri paralizzati',
      f4: '900.000', f4l: 'abitazioni promesse 2022–2030',
    },
    en: {
      act: 'The Current Crisis', num: 'Section 8',
      title: 'The Supply Problem',
      subtitle: 'The obvious solution — build more — runs into the 40-40-20 rule, construction costs, the nitrogen crisis, bureaucracy and NIMBYism.',
      p1: "In 2017, Amsterdam's city council established the 40-40-20 rule: every new residential development must include 40% social housing, 40% mid-market rental and only 20% free market. The intention was to prevent gentrification and maintain social mix. The problem: regulated rents are too low to cover current construction costs, and the central government no longer pays the difference.",
      p2: "Between 2018 and 2023, construction costs rose more than 50%. Post-COVID material shortages, energy inflation and a skilled labour shortage pushed up every square metre. The nitrogen crisis of 2019 — when the Dutch Supreme Court ruled that nitrogen emission levels from construction were illegal — paralysed hundreds of new-build projects for years.",
      p3: "On top of this comes the list of requirements the city council adds to every project: green roof, underground bike parking, A+++ energy efficiency, universal accessibility. Each individually reasonable. Together, paralysing. Any neighbour can challenge a permit and block the project for years. The result: many developers cancel projects before they start.",
      f1: '40-40-20', f1l: 'municipal mix rule',
      f2: '+50%', f2l: 'construction costs 2018–2023',
      f3: '2019', f3l: 'nitrogen crisis: projects frozen',
      f4: '900,000', f4l: 'homes promised 2022–2030',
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
        <div>
          <div class="key-facts" style="grid-template-columns:1fr 1fr">
            ${keyFact(t.f1, t.f1l)}${keyFact(t.f2, t.f2l)}
            ${keyFact(t.f3, t.f3l)}${keyFact(t.f4, t.f4l)}
          </div>
        </div>
      </div>
    </div>`;
});

/* ── SECCIÓN 8 — El Vereveningsfonds ────────────────────────── */
registerSection(8, (lang) => {
  const t = {
    es: {
      act: 'La Crisis Actual', num: 'Sección 9',
      title: 'El Vereveningsfonds',
      subtitle: 'El ingenioso mecanismo que financió la vivienda asequible en Ámsterdam durante décadas. Y por qué ya no funciona.',
      p1: 'Ámsterdam es propietaria de la mayor parte de su suelo urbano. No lo vende: lo cede en arriendo enfitéutico. Cada empresa, edificio de oficinas o promotor privado paga un canon anual al Ayuntamiento. Esta renta del suelo entra en el vereveningsfonds —el fondo de igualación— y se redistribuye para financiar proyectos deficitarios, como la vivienda social nueva.',
      p2: 'El truco era elegante. El gran desarrollo de oficinas en la Zuidas —el Wall Street de Ámsterdam— generaba plusvalías enormes. Esas plusvalías subvencionaban los barrios de vivienda asequible en Noord y Nieuw-West. La ciudad se construía a sí misma de manera redistributiva.',
      p3: 'El problema: la Zuidas está prácticamente terminada. Los grandes solares ya están ocupados. No hay nuevas parcelas de desarrollo premium que generen las plusvalías de antes. Además, durante años, los políticos municipales sacaron dinero del fondo para cubrir déficits presupuestarios generales. El fondo está ahora vacío o casi. Las previsiones indican que en los próximos 10-15 años no habrá dinero para aprobar proyectos de vivienda social con pérdidas previstas. Sin subvención, sin nueva construcción.',
      q: lang === 'en'
        ? "The city's elegant cross-subsidy machine ran out of road. There's no Zuidas 2.0 on the map."
        : lang === 'it'
        ? "L'elegante meccanismo di cross-sussidio della città ha esaurito il percorso. Non c'è una Zuidas 2.0 sulla mappa."
        : 'La elegante máquina de subsidio cruzado de la ciudad se quedó sin recorrido. No hay ninguna Zuidas 2.0 en el mapa.',
      f1: '~80%', f1l: 'suelo urbano de propiedad municipal',
      f2: '0', f2l: 'fondos disponibles para nuevas pérdidas',
      f3: '10–15 años', f3l: 'horizonte sin nueva vivienda social',
      f4: 'Zuidas', f4l: 'motor agotado del sistema',
    },
    it: {
      act: 'La Crisi Attuale', num: 'Sezione 9',
      title: 'Il Vereveningsfonds',
      subtitle: "L'ingegnoso meccanismo che ha finanziato l'edilizia popolare ad Amsterdam per decenni. E perché non funziona più.",
      p1: "Amsterdam possiede la maggior parte del suolo urbano. Non lo vende: lo cede in enfiteusi. Ogni azienda, edificio per uffici o promotore privato paga un canone annuale al Comune. Questo reddito fondiario entra nel vereveningsfonds e viene ridistribuito per finanziare progetti in perdita, come la nuova edilizia sociale.",
      p2: "L'espediente era elegante. Il grande sviluppo della Zuidas — la Wall Street di Amsterdam — generava enormi plusvalenze. Quelle plusvalenze sovvenzionavano i quartieri di edilizia popolare a Noord e Nieuw-West.",
      p3: "Il problema: la Zuidas è praticamente completata. Non ci sono nuovi lotti premium che generino le plusvalenze di prima. Inoltre, per anni i politici municipali hanno prelevato soldi dal fondo per coprire deficit di bilancio generali. Il fondo è ora vuoto.",
      q: "L'elegante meccanismo di cross-sussidio della città ha esaurito il percorso. Non c'è una Zuidas 2.0 sulla mappa.",
      f1: '~80%', f1l: 'suolo urbano di proprietà comunale',
      f2: '0', f2l: 'fondi disponibili per nuove perdite',
      f3: '10–15 anni', f3l: 'orizzonte senza nuova edilizia sociale',
      f4: 'Zuidas', f4l: 'motore esaurito del sistema',
    },
    en: {
      act: 'The Current Crisis', num: 'Section 9',
      title: 'The Vereveningsfonds',
      subtitle: "The ingenious mechanism that funded affordable housing in Amsterdam for decades. And why it no longer works.",
      p1: "Amsterdam owns most of its urban land. It doesn't sell it: it leases it on long-term ground leases. Every company, office building or private developer pays an annual canon to the city. This land rent flows into the vereveningsfonds — the equalisation fund — and is redistributed to finance loss-making projects, such as new social housing.",
      p2: "The trick was elegant. The massive office development on the Zuidas — Amsterdam's Wall Street — generated enormous profits. Those profits subsidised affordable housing neighbourhoods in Noord and Nieuw-West. The city built itself in a redistributive way.",
      p3: "The problem: the Zuidas is essentially finished. The large plots are occupied. There are no new premium development parcels generating the old profits. Furthermore, for years municipal politicians drew money from the fund to cover general budget deficits. The fund is now empty or nearly so. Forecasts indicate that for the next 10-15 years there will be no money to approve social housing projects with projected losses. No subsidy, no new construction.",
      q: "The city's elegant cross-subsidy machine ran out of road. There's no Zuidas 2.0 on the map.",
      f1: '~80%', f1l: 'urban land municipally owned',
      f2: '0', f2l: 'funds for new loss-making projects',
      f3: '10–15 yrs', f3l: 'horizon without new social housing',
      f4: 'Zuidas', f4l: 'the exhausted engine',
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
        </div>
      </div>
    </div>`;
});
