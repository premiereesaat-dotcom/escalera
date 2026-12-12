/* Niveau Intermédiaire 1 — De viaje (A2) */

/* Dessins au trait propres à ce niveau (écrits à la main en SVG) */
(function () {
  var D = window.DESSINS;
  var vagues = '<path d="M4 58c4 0 4-2 8-2s4 2 8 2 4-2 8-2 4 2 8 2 4-2 8-2 4 2 8 2 4-2 8-2"/>';
  var nuage = '<path class="f" d="M18 38a10 10 0 0 1 1-20 14 14 0 0 1 27 2 9 9 0 0 1 0 18z"/>';
  var thermo = '<path d="M28 40V12a4 4 0 0 1 8 0v28a9 9 0 1 1-8 0z"/>';
  /* transports */
  D.avion = '<path d="M32 6c3 0 4 4 4 8v12l20 12v5l-20-6v10l6 5v4l-10-3-10 3v-4l6-5V37L8 43v-5l20-12V14c0-4 1-8 4-8z"/>';
  D.tren = '<rect x="16" y="8" width="32" height="40" rx="6"/><rect x="21" y="14" width="22" height="14" rx="2"/><circle cx="24" cy="38" r="2.5"/><circle cx="40" cy="38" r="2.5"/><path d="M22 48l-6 10M42 48l6 10M19 54h26"/>';
  D.autobus = '<rect x="8" y="12" width="48" height="36" rx="5"/><path d="M8 34h48M14 18h16v11H14zM34 18h16v11H34z"/><circle class="f" cx="18" cy="49" r="4.5"/><circle class="f" cx="46" cy="49" r="4.5"/>';
  D.coche = '<path d="M6 44v-9l7-2 8-10h22l10 10 5 2v9z"/><path d="M23 26l-4 7h27l-5-7z"/><circle class="f" cx="18" cy="45" r="5"/><circle class="f" cx="46" cy="45" r="5"/>';
  D.barco = '<path d="M6 42h52l-8 10H14z"/><path d="M30 42V8l18 28H30"/><path d="M27 14L13 36h14"/>' + vagues;
  D.bici = '<circle cx="15" cy="42" r="10"/><circle cx="49" cy="42" r="10"/><path d="M15 42l11-17h17l6 17M26 25l8 17H15M34 42l9-17M21 21h9M40 19h7"/>';
  D.pie = '<path d="M16 56c-4 0-6-4-6-10 0-8 3-14 8-14s7 5 6 12c-1 7-4 12-8 12zM44 34c-4 0-7-5-8-12-1-7 1-12 6-12s8 6 8 14c0 6-2 10-6 10z"/><circle cx="13" cy="27" r="1.5"/><circle cx="18" cy="26" r="1.5"/><circle cx="23" cy="28" r="1.5"/><circle cx="37" cy="7" r="1.5"/><circle cx="42" cy="5" r="1.5"/><circle cx="47" cy="7" r="1.5"/>';
  D.maleta = '<rect x="10" y="20" width="44" height="34" rx="4"/><path d="M24 20v-6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v6M22 20v34M42 20v34"/>';
  /* Mexique */
  D.piramide = '<path d="M4 56h56M9 56l4-10h38l4 10M13 46l4-10h30l4 10M17 36l4-10h22l4 10M21 26l4-10h14l4 10M25 16v-4h14v4"/><path d="M29 56V16M35 56V16"/>';
  D.calavera = '<path d="M14 30c0-12 8-20 18-20s18 8 18 20c0 7-3 11-7 13v8H21v-8c-4-2-7-6-7-13z"/><circle cx="25" cy="31" r="5"/><circle cx="39" cy="31" r="5"/><path d="M32 37l-2.5 5h5zM27 51v-5M32 51v-5M37 51v-5"/><circle cx="32" cy="19" r="2.5"/><path d="M32 14.5v2M32 21.5v2M27.5 19h2M34.5 19h2"/>';
  D.guitarra = '<circle class="f" cx="33" cy="30" r="8"/><circle class="f" cx="23" cy="43" r="12"/><circle cx="23" cy="43" r="3.5"/><path d="M37 26l17-17M51 5l7 7M47 9l6 6"/>';
  D.cactus = '<path d="M26 56V16a6 6 0 0 1 12 0v40"/><path d="M26 38h-6a4 4 0 0 1-4-4v-9a3 3 0 0 1 6 0v7h4M38 31h6v-10a3 3 0 0 1 6 0v12a4 4 0 0 1-4 4h-8"/><path d="M16 56h32"/>';
  D.maiz = '<path d="M32 6c7 0 10 10 10 22s-4 24-10 24-10-12-10-24S25 6 32 6z"/><path d="M24 20h16M23 28h18M24 36h16M32 8v42"/><path d="M32 58c-10-2-16-10-18-22 6 4 12 10 14 16M32 58c10-2 16-10 18-22-6 4-12 10-14 16"/>';
  D.mariposa = '<path d="M32 18v30M32 18l-4-7M32 18l4-7"/><path d="M32 26c-6-12-24-14-24-4s10 12 24 8M32 26c6-12 24-14 24-4s-10 12-24 8M32 32c-10 0-20 6-18 14s14 4 18-8M32 32c10 0 20 6 18 14s-14 4-18-8"/>';
  /* Andalousie */
  D.arcos = '<path d="M4 18h56M4 24h56M8 24v34M56 24v34M32 24v34"/><path d="M12 58V40c0-7 4-12 8-12s8 5 8 12v18M36 58V40c0-7 4-12 8-12s8 5 8 12v18"/><path d="M14 12l4-4 4 4-4 4zM28 12l4-4 4 4-4 4zM42 12l4-4 4 4-4 4z"/>';
  D.abanico = '<path d="M32 54L8 26a32 32 0 0 1 48 0z"/><path d="M32 54L17 17M32 54L26 13M32 54l6-41M32 54l15-37"/><circle cx="32" cy="54" r="2.5"/>';
  D.azulejos = '<rect x="8" y="8" width="48" height="48"/><path d="M32 8v48M8 32h48"/><path d="M20 12l8 8-8 8-8-8zM44 12l8 8-8 8-8-8zM20 36l8 8-8 8-8-8zM44 36l8 8-8 8-8-8z"/><circle cx="32" cy="32" r="4"/><circle cx="20" cy="20" r="1.5"/><circle cx="44" cy="20" r="1.5"/><circle cx="20" cy="44" r="1.5"/><circle cx="44" cy="44" r="1.5"/>';
  D.olivo = '<path d="M10 56C24 44 38 30 54 10"/><path d="M20 47c-6-2-10-8-8-12 6 2 9 7 8 12zM30 38c6 0 12 4 12 8-6 0-11-3-12-8zM31 35c-4-5-4-11 0-14 3 5 3 10 0 14zM42 25c6-1 11 1 12 5-6 1-10-1-12-5zM43 23c-3-5-2-10 2-12 2 4 1 9-2 12z"/><ellipse cx="26" cy="51" rx="3" ry="4"/>';
  D.playa = '<circle cx="48" cy="14" r="6"/><path d="M10 34a16 16 0 0 1 32 0z"/><path d="M26 34v18M18 34c0-8 3-14 8-16M34 34c0-8-3-14-8-16"/>' + vagues;
  /* météo */
  D.calor = thermo + '<path d="M32 44V18" stroke-width="4"/><path d="M44 12l3-3M47 20h5M44 28l3 3"/>';
  D.frio = thermo + '<path d="M32 44v-5" stroke-width="4"/><path d="M50 10v16M43 14l14 8M43 22l14-8"/>';
  D.llueve = nuage + '<path d="M22 44l-3 8M32 44l-3 8M42 44l-3 8"/>';
  D.nieva = nuage + '<path d="M21 44v8M17 48h8M33 46v8M29 50h8M45 44v8M41 48h8"/>';
  D.viento = '<path d="M6 24h34a6 6 0 1 0-6-6M6 34h44a6 6 0 1 1-6 6M6 44h22"/>';
  D.nublado = '<path d="M34 26a8 8 0 0 1 1-16 11 11 0 0 1 21 2 7 7 0 0 1 0 14z"/>' + nuage.replace('M18 38', 'M14 48').replace('a10 10 0 0 1 1-20', 'a10 10 0 0 1 1-20');
})();

window.NIVEAUX = window.NIVEAUX || {};
window.NIVEAUX['intermediaire-1'] = {
  intro: 'Tu vas raconter un voyage au passé, comparer des lieux et parler de la météo. Tu découvriras aussi deux régions que le programme aime beaucoup : le Mexique et l\'Andalousie. À la fin de ce niveau, tu as le niveau A2 attendu en fin de collège.',
  activites: [
    {
      id: 'transportes', type: 'cartes', titre: 'Les transports : los transportes',
      consigne: 'Écoute chaque mot. On dit « en » avec un moyen de transport (en tren, en avión), mais « a pie » (à pied).',
      items: [
        { es: 'en avión', fr: 'en avion', svg: 'avion' },
        { es: 'en tren', fr: 'en train', svg: 'tren' },
        { es: 'en autobús', fr: 'en bus', svg: 'autobus' },
        { es: 'en coche', fr: 'en voiture', svg: 'coche' },
        { es: 'en barco', fr: 'en bateau', svg: 'barco' },
        { es: 'en bici', fr: 'à vélo', svg: 'bici' },
        { es: 'a pie', fr: 'à pied', svg: 'pie' },
        { es: 'la maleta', fr: 'la valise', svg: 'maleta' }
      ]
    },
    {
      id: 'transportes-asociar', type: 'association', titre: 'Associer : les transports',
      consigne: 'Touche un mot, puis le dessin qui va avec.',
      source: 'transportes'
    },
    {
      id: 'tiempo', type: 'cartes', titre: 'La météo : ¿qué tiempo hace?',
      consigne: 'Écoute chaque expression. Remarque : on dit « hace » (il fait) comme en français, sauf pour la pluie et la neige.',
      items: [
        { es: 'Hace sol.', fr: 'Il fait soleil.', svg: 'dia' },
        { es: 'Hace calor.', fr: 'Il fait chaud.', svg: 'calor' },
        { es: 'Hace frío.', fr: 'Il fait froid.', svg: 'frio' },
        { es: 'Llueve.', fr: 'Il pleut.', svg: 'llueve' },
        { es: 'Nieva.', fr: 'Il neige.', svg: 'nieva' },
        { es: 'Hace viento.', fr: 'Il y a du vent.', svg: 'viento' },
        { es: 'Está nublado.', fr: 'C\'est nuageux.', svg: 'nublado' }
      ]
    },
    {
      id: 'tiempo-oir', type: 'ecoute', titre: 'Écouter : quel temps fait-il ?',
      consigne: 'Touche « Écouter », puis choisis le bon dessin.',
      source: 'tiempo', nombre: 7
    },
    {
      id: 'preterito', type: 'lecon', titre: 'Raconter au passé : le passé simple espagnol',
      consigne: 'Pour raconter une action terminée (hier, l\'été dernier…), l\'espagnol utilise le « pretérito indefinido ». Il remplace très souvent notre passé composé.',
      html: '<table class="conj"><thead><tr><th></th><th>viajar</th><th>comer</th><th>vivir</th></tr></thead><tbody>' +
        '<tr><td>yo</td><td>viajé</td><td>comí</td><td>viví</td></tr>' +
        '<tr><td>tú</td><td>viajaste</td><td>comiste</td><td>viviste</td></tr>' +
        '<tr><td>él, ella</td><td>viajó</td><td>comió</td><td>vivió</td></tr>' +
        '<tr><td>nosotros</td><td>viajamos</td><td>comimos</td><td>vivimos</td></tr>' +
        '<tr><td>vosotros</td><td>viajasteis</td><td>comisteis</td><td>vivisteis</td></tr>' +
        '<tr><td>ellos, ellas</td><td>viajaron</td><td>comieron</td><td>vivieron</td></tr></tbody></table>' +
        '<p class="memo">L\'accent change tout : <b>hablo</b> = je parle, <b>habló</b> = il a parlé.</p>' +
        '<p class="memo">Les mots qui annoncent ce temps : <b>ayer</b> (hier), <b>anoche</b> (hier soir), <b>la semana pasada</b>, <b>el verano pasado</b>, <b>en 2024</b>, <b>hace dos años</b> (il y a deux ans).</p>',
      blocs: [
        { titre: 'Exemples', ex: ['Ayer visité el museo.', 'El verano pasado viajamos a Granada.', 'Mis padres comieron paella.', 'Hace dos años viví en Madrid.'] }
      ]
    },
    {
      id: 'preterito-quiz', type: 'qcm', titre: 'Quiz : le passé simple régulier',
      consigne: 'Choisis la bonne forme du verbe au passé.',
      questions: [
        { q: 'Ayer yo ___ con mi abuela. (hablar)', choix: ['hablo', 'hablé', 'habló'], ok: 1 },
        { q: 'El verano pasado, Lucía ___ a Italia. (viajar)', choix: ['viajó', 'viaja', 'viajé'], ok: 0 },
        { q: 'Anoche nosotros ___ en un restaurante. (comer)', choix: ['comemos', 'comimos', 'comieron'], ok: 1, expl: 'Avec nosotros, -er et -ir ont la même forme : comimos, vivimos.' },
        { q: 'Mis amigos ___ una película. (mirar)', choix: ['miraron', 'miraste', 'miramos'], ok: 0 },
        { q: '¿___ tú el museo? (visitar)', choix: ['Visitaste', 'Visitastes', 'Visitó'], ok: 0, expl: 'Pas de s final : visitaste.' },
        { q: '« Habló » veut dire…', choix: ['je parle', 'il a parlé', 'il parle'], ok: 1 }
      ]
    },
    {
      id: 'irregulares', type: 'lecon', titre: 'Les passés irréguliers à connaître',
      consigne: 'Ces verbes sont très fréquents. Bonne nouvelle : ir et ser ont exactement la même forme au passé.',
      html: '<table class="conj"><thead><tr><th></th><th>ir / ser</th><th>hacer</th><th>estar</th><th>tener</th></tr></thead><tbody>' +
        '<tr><td>yo</td><td>fui</td><td>hice</td><td>estuve</td><td>tuve</td></tr>' +
        '<tr><td>tú</td><td>fuiste</td><td>hiciste</td><td>estuviste</td><td>tuviste</td></tr>' +
        '<tr><td>él, ella</td><td>fue</td><td>hizo</td><td>estuvo</td><td>tuvo</td></tr>' +
        '<tr><td>nosotros</td><td>fuimos</td><td>hicimos</td><td>estuvimos</td><td>tuvimos</td></tr>' +
        '<tr><td>vosotros</td><td>fuisteis</td><td>hicisteis</td><td>estuvisteis</td><td>tuvisteis</td></tr>' +
        '<tr><td>ellos, ellas</td><td>fueron</td><td>hicieron</td><td>estuvieron</td><td>tuvieron</td></tr></tbody></table>' +
        '<p class="memo">Ces passés irréguliers n\'ont <b>pas d\'accent</b> : fui, hice, hizo, estuve. Et aussi : <b>ver → vi, viste, vio</b>.</p>' +
        '<p class="memo">Pour la météo au passé : <b>hizo calor</b>, <b>llovió</b>, <b>nevó</b>.</p>',
      blocs: [
        { titre: 'Exemples', ex: ['Fui a México en avión.', 'Fue un viaje increíble.', '¿Qué hiciste el fin de semana?', 'Estuvimos tres días en Córdoba.', 'Hizo mucho calor y no llovió.'] }
      ]
    },
    {
      id: 'irregulares-quiz', type: 'qcm', titre: 'Quiz : passés irréguliers',
      consigne: 'Choisis la bonne forme.',
      questions: [
        { q: 'El año pasado yo ___ a Sevilla. (ir)', choix: ['fui', 'fue', 'iba'], ok: 0 },
        { q: '¿Qué ___ tú ayer? (hacer)', choix: ['hiciste', 'haciste', 'hizo'], ok: 0 },
        { q: 'La fiesta ___ genial. (ser)', choix: ['fui', 'fue', 'fueron'], ok: 1 },
        { q: 'Nosotros ___ una semana en Granada. (estar)', choix: ['estamos', 'estuvimos', 'estuvieron'], ok: 1 },
        { q: 'Ayer ___ mucho calor.', choix: ['hace', 'hizo', 'hico'], ok: 1 },
        { q: 'Mis padres ___ un accidente de coche. (tener)', choix: ['tenieron', 'tuvieron', 'tuvimos'], ok: 1 }
      ]
    },
    {
      id: 'mexico', type: 'cartes', titre: 'Découvrir le Mexique',
      consigne: 'Le Mexique est le pays où vivent le plus d\'hispanophones au monde. Écoute chaque carte.',
      items: [
        { es: 'la pirámide del Sol', fr: 'la pyramide du Soleil, à Teotihuacán', svg: 'piramide' },
        { es: 'el Día de Muertos', fr: 'la fête des morts, les 1er et 2 novembre', svg: 'calavera' },
        { es: 'los mariachis', fr: 'les musiciens traditionnels', svg: 'guitarra' },
        { es: 'el nopal', fr: 'le cactus, symbole du drapeau', svg: 'cactus' },
        { es: 'el maíz', fr: 'le maïs, base des tortillas', svg: 'maiz' },
        { es: 'la mariposa monarca', fr: 'le papillon monarque, qui migre jusqu\'au Mexique', svg: 'mariposa' }
      ]
    },
    {
      id: 'blog', type: 'dialogue', titre: 'Lire et écouter : mi viaje a México',
      consigne: 'Inés raconte son voyage sur son blog. Écoute chaque phrase et repère les verbes au passé. Puis réponds aux questions.',
      personnes: { 'Inés': { ton: 1.1 } },
      lignes: [
        { qui: 'Inés', es: 'El verano pasado viajé a México con mi familia.', fr: 'L\'été dernier, j\'ai voyagé au Mexique avec ma famille.' },
        { qui: 'Inés', es: 'Llegamos a la Ciudad de México en avión, después de once horas de vuelo.', fr: 'Nous sommes arrivés à Mexico en avion, après onze heures de vol.' },
        { qui: 'Inés', es: 'El primer día visitamos la Casa Azul, el museo de Frida Kahlo. ¡Me encantó!', fr: 'Le premier jour, nous avons visité la Maison bleue, le musée de Frida Kahlo. J\'ai adoré !' },
        { qui: 'Inés', es: 'Luego fuimos a Teotihuacán y subimos a la pirámide del Sol.', fr: 'Ensuite, nous sommes allés à Teotihuacán et nous sommes montés sur la pyramide du Soleil.' },
        { qui: 'Inés', es: 'Comí tacos con tortillas de maíz todos los días.', fr: 'J\'ai mangé des tacos avec des tortillas de maïs tous les jours.' },
        { qui: 'Inés', es: 'No vi el Día de Muertos, porque se celebra en noviembre, pero compré una calavera de colores.', fr: 'Je n\'ai pas vu la fête des morts, car elle a lieu en novembre, mais j\'ai acheté une tête de mort colorée.' },
        { qui: 'Inés', es: 'Fue un viaje increíble. ¡Quiero volver!', fr: 'Ce fut un voyage incroyable. Je veux y retourner !' }
      ],
      questions: [
        { q: '¿Cuándo viajó Inés a México?', fr: 'Quand Inés est-elle allée au Mexique ?', choix: ['El invierno pasado', 'El verano pasado', 'En noviembre'], ok: 1 },
        { q: '¿Cómo llegaron a México?', fr: 'Comment sont-ils arrivés au Mexique ?', choix: ['En barco', 'En avión', 'En autobús'], ok: 1 },
        { q: '¿Qué es la Casa Azul?', fr: 'Qu\'est-ce que la Maison bleue ?', choix: ['Un hotel', 'El museo de Frida Kahlo', 'Una pirámide'], ok: 1 },
        { q: '¿Por qué Inés no vio el Día de Muertos?', fr: 'Pourquoi Inés n\'a-t-elle pas vu la fête des morts ?', choix: ['Porque se celebra en noviembre.', 'Porque no le gusta.', 'Porque llovió.'], ok: 0 },
        { q: 'Dans « subimos a la pirámide », subimos est…', choix: ['au présent', 'au passé', 'au futur'], ok: 1, expl: 'Subimos a la même forme au présent et au passé. Ici, c\'est « el verano pasado » qui montre que c\'est du passé.' }
      ]
    },
    {
      id: 'andalucia', type: 'cartes', titre: 'Découvrir l\'Andalousie',
      consigne: 'L\'Andalousie, au sud de l\'Espagne, garde la trace de huit siècles de présence arabe. Écoute chaque carte.',
      items: [
        { es: 'los arcos de la Alhambra', fr: 'les arcs de l\'Alhambra, à Grenade', svg: 'arcos' },
        { es: 'los azulejos', fr: 'les carreaux de faïence décorés', svg: 'azulejos' },
        { es: 'el flamenco', fr: 'le flamenco, chant et danse', svg: 'abanico' },
        { es: 'el olivo', fr: 'l\'olivier, partout dans la région', svg: 'olivo' },
        { es: 'la playa', fr: 'la plage, sur la côte', svg: 'playa' }
      ]
    },
    {
      id: 'comparar', type: 'lecon', titre: 'Comparer',
      consigne: 'Pour comparer deux lieux, deux personnes ou deux œuvres. Écoute les exemples.',
      html: '<p class="memo"><b>más … que</b> = plus … que. <b>menos … que</b> = moins … que. <b>tan … como</b> = aussi … que.</p>' +
        '<p class="memo">Irréguliers : <b>mejor</b> (meilleur, mieux), <b>peor</b> (pire), <b>mayor</b> (plus âgé), <b>menor</b> (plus jeune).</p>' +
        '<p class="memo">Le superlatif : <b>el más … de</b>. <i>México es el país hispanohablante más grande del mundo.</i></p>',
      blocs: [
        { titre: 'Exemples', ex: ['Madrid es más grande que Sevilla.', 'En Galicia hace menos calor que en Andalucía.', 'El tren es tan rápido como el avión.', 'Mi hermano es mayor que yo.', 'Es el mejor museo de la ciudad.'] }
      ]
    },
    {
      id: 'comparar-quiz', type: 'qcm', titre: 'Quiz : comparer',
      consigne: 'Choisis la bonne réponse.',
      questions: [
        { q: 'El avión es ___ rápido ___ el tren.', choix: ['más… que', 'más… de', 'tan… que'], ok: 0 },
        { q: 'Mi hermana tiene 14 años y yo 16. Ella es ___ que yo.', choix: ['mayor', 'menor', 'mejor'], ok: 1 },
        { q: 'Granada es ___ bonita ___ Córdoba. (aussi… que)', choix: ['tan… que', 'tan… como', 'más… como'], ok: 1 },
        { q: 'Este cuadro es ___ que el otro. (meilleur)', choix: ['más bueno', 'mejor', 'mayor'], ok: 1 },
        { q: 'Es la ciudad más bonita ___ España.', choix: ['que', 'de', 'en'], ok: 1, expl: 'Superlatif : el / la más … de.' }
      ]
    },
    {
      id: 'dialogo', type: 'dialogue', titre: 'Dialogue : ¿qué hiciste el verano pasado?',
      consigne: 'Lucía et Hugo racontent leurs vacances. Écoute et repère les verbes au passé.',
      personnes: { 'Lucía': { ton: 1.2 }, 'Hugo': { ton: 0.8 } },
      lignes: [
        { qui: 'Lucía', es: 'Hugo, ¿qué hiciste el verano pasado?', fr: 'Hugo, qu\'est-ce que tu as fait l\'été dernier ?' },
        { qui: 'Hugo', es: 'Fui a Andalucía con mis padres. Visitamos Granada y Córdoba.', fr: 'Je suis allé en Andalousie avec mes parents. Nous avons visité Grenade et Cordoue.' },
        { qui: 'Lucía', es: '¡Qué bien! ¿Te gustó la Alhambra?', fr: 'Génial ! Tu as aimé l\'Alhambra ?' },
        { qui: 'Hugo', es: 'Sí, mucho. Hice muchos dibujos de los azulejos. Y tú, ¿adónde fuiste?', fr: 'Oui, beaucoup. J\'ai fait plein de dessins des azulejos. Et toi, où es-tu allée ?' },
        { qui: 'Lucía', es: 'Estuve en Galicia, en el norte. Hizo menos calor que en Sevilla, pero llovió mucho.', fr: 'J\'étais en Galice, dans le nord. Il a fait moins chaud qu\'à Séville, mais il a beaucoup plu.' },
        { qui: 'Hugo', es: '¿Y qué tal?', fr: 'Et alors, c\'était bien ?' },
        { qui: 'Lucía', es: 'Muy bien. Galicia es más verde que Andalucía y la comida es buenísima.', fr: 'Très bien. La Galice est plus verte que l\'Andalousie et la nourriture est excellente.' },
        { qui: 'Hugo', es: 'El próximo verano voy a ir a México.', fr: 'L\'été prochain, je vais aller au Mexique.' },
        { qui: 'Lucía', es: '¡Qué suerte tienes!', fr: 'Tu as de la chance !' }
      ],
      questions: [
        { q: '¿Adónde fue Hugo?', fr: 'Où est allé Hugo ?', choix: ['A Galicia', 'A Andalucía', 'A México'], ok: 1 },
        { q: '¿Qué hizo Hugo en la Alhambra?', fr: 'Qu\'a fait Hugo à l\'Alhambra ?', choix: ['Hizo fotos.', 'Hizo dibujos de los azulejos.', 'Comió tapas.'], ok: 1 },
        { q: '¿Qué tiempo hizo en Galicia?', fr: 'Quel temps a-t-il fait en Galice ?', choix: ['Hizo mucho calor.', 'Llovió mucho.', 'Nevó.'], ok: 1 },
        { q: 'Según Lucía, Galicia es…', fr: 'D\'après Lucía, la Galice est…', choix: ['más verde que Andalucía', 'más grande que Andalucía', 'tan calurosa como Sevilla'], ok: 0 },
        { q: '« Voy a ir a México » parle…', choix: ['du passé', 'du présent', 'du futur'], ok: 2 }
      ]
    },
    {
      id: 'ordenar', type: 'ordre', titre: 'Remettre les mots dans l\'ordre',
      consigne: 'Touche les mots dans le bon ordre. Touche un mot placé pour le retirer.',
      phrases: [
        { es: 'El verano pasado fui a México', fr: 'L\'été dernier, je suis allé au Mexique' },
        { es: 'Viajamos en tren hasta Granada', fr: 'Nous avons voyagé en train jusqu\'à Grenade' },
        { es: 'Ayer hizo mucho calor', fr: 'Hier, il a fait très chaud' },
        { es: 'Madrid es más grande que Sevilla', fr: 'Madrid est plus grande que Séville' },
        { es: '¿Qué hiciste el fin de semana?', fr: 'Qu\'as-tu fait ce week-end ?' },
        { es: 'Fue un viaje increíble', fr: 'Ce fut un voyage incroyable' }
      ]
    },
    {
      id: 'bilan', type: 'qcm', final: true, titre: 'Bilan du niveau',
      consigne: 'Douze questions pour valider le niveau. Il faut 70 % pour ouvrir le niveau suivant. Tu peux recommencer autant de fois que tu veux.',
      questions: [
        { q: 'Écoute. Quel temps fait-il ?', audio: 'Llueve mucho.', dessins: true, choix: ['nieva', 'llueve', 'viento'], ok: 1 },
        { q: 'Écoute. Comment voyage-t-il ?', audio: 'Viajó en barco.', dessins: true, choix: ['avion', 'barco', 'tren'], ok: 1 },
        { q: 'Écoute. Quand est-ce ?', audio: 'Hace dos años fui a Granada.', choix: ['dans deux ans', 'il y a deux ans', 'depuis deux ans'], ok: 1 },
        { q: 'Ayer nosotros ___ al cine. (ir)', choix: ['vamos', 'fuimos', 'fueron'], ok: 1 },
        { q: 'El sábado pasado, Hugo ___ paella. (comer)', choix: ['comió', 'come', 'comí'], ok: 0 },
        { q: '¿Qué ___ (tú) en las vacaciones? (hacer)', choix: ['hiciste', 'haciste', 'hizo'], ok: 0 },
        { q: 'El concierto ___ fantástico. (ser, passé)', choix: ['fue', 'fui', 'era'], ok: 0 },
        { q: 'En invierno, en Madrid ___ frío.', choix: ['está', 'hace', 'es'], ok: 1 },
        { q: 'Sevilla es ___ calurosa ___ Bilbao.', choix: ['más… que', 'más… de', 'tan… que'], ok: 0 },
        { q: 'Le Día de Muertos se fête…', choix: ['en été', 'début novembre', 'à Noël'], ok: 1 },
        { q: 'L\'Alhambra se trouve à…', choix: ['Madrid', 'Mexico', 'Grenade'], ok: 2 },
        { q: '« Estuvimos tres días en Córdoba » veut dire…', choix: ['Nous sommes restés trois jours à Cordoue.', 'Nous allons passer trois jours à Cordoue.', 'Nous sommes à Cordoue depuis trois jours.'], ok: 0 }
      ]
    }
  ]
};
