/* Niveau Intermédiaire 2 — Arte y emociones (A2+) */

/* Dessins au trait propres à ce niveau (écrits à la main en SVG) */
(function () {
  var D = window.DESSINS;
  var tete = '<circle cx="32" cy="32" r="22"/>';
  var yeux = '<circle cx="25" cy="29" r="1.6"/><circle cx="39" cy="29" r="1.6"/>';
  var grandsYeux = '<circle cx="25" cy="29" r="3.5"/><circle cx="39" cy="29" r="3.5"/>';
  /* émotions */
  D.contento = tete + '<path d="M21 29c2-3 6-3 8 0M35 29c2-3 6-3 8 0"/><path d="M21 38c5 8 17 8 22 0z"/>';
  D.triste = tete + yeux + '<path d="M20 24l7-3M44 24l-7-3"/><path d="M23 45c5-6 13-6 18 0"/><path d="M41 34c-2 3-2 5 0 6s2-3 0-6z"/>';
  D.enfadado = tete + yeux + '<path d="M19 21l9 4M45 21l-9 4"/><path d="M24 44c5-3 11-3 16 0"/>';
  D.nervioso = tete + grandsYeux + '<path d="M21 42l3-3 3 3 3-3 3 3 3-3 3 3 3-3 2 2"/><path d="M50 12c-2 3-2 5 0 6s2-3 0-6z"/>';
  D.cansado = tete + '<path d="M20 30h9M35 30h9M20 33c3 2 6 2 9 0M35 33c3 2 6 2 9 0"/><path d="M28 43h8"/><path d="M48 6h6l-6 7h6M56 0h4l-4 5h4"/>';
  D.sorprendido = tete + grandsYeux + '<path d="M20 20c3-3 7-3 10-1M44 20c-3-3-7-3-10-1"/><circle cx="32" cy="43" r="5"/>';
  D.miedo = tete + grandsYeux + '<path d="M21 22l7-3M43 22l-7-3"/><path d="M24 46c2-4 4-4 4 0s4 4 4 0 4-4 4 0 4 4 4 0"/><path d="M6 24l-3 4 3 4M58 24l3 4-3 4"/>';
  D.enamorado = tete + '<path d="M25 33l-5-5a3 3 0 0 1 5-3.5 3 3 0 0 1 5 3.5zM39 33l-5-5a3 3 0 0 1 5-3.5 3 3 0 0 1 5 3.5z"/><path d="M23 40c5 6 13 6 18 0"/>';
  /* positions dans un tableau */
  var cadre = '<rect x="5" y="9" width="54" height="46"/><rect x="9" y="13" width="46" height="38"/>';
  var pt = function (x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + (r || 4.5) + '" fill="currentColor"/>'; };
  var persp = '<path d="M9 27h46M12 51l17-24M52 51L35 27" stroke-width="1.4"/>';
  D.centro = cadre + pt(32, 32);
  D.izq = cadre + pt(17, 32);
  D.der = cadre + pt(47, 32);
  D.arriba = cadre + pt(32, 19);
  D.abajo = cadre + pt(32, 45);
  D.primerplano = cadre + persp + pt(32, 43, 6.5);
  D.fondo = cadre + persp + pt(32, 25, 2.6);
  /* vocabulaire de l'art */
  D.paisaje = cadre + '<path d="M9 45l12-14 8 8 7-7 19 19"/><circle cx="44" cy="22" r="4"/>';
  D.retrato = '<rect x="14" y="5" width="36" height="54"/><rect x="18" y="9" width="28" height="46"/><circle cx="32" cy="26" r="7"/><path d="M20 55c0-10 5-16 12-16s12 6 12 16"/>';
  D.autorretrato = '<ellipse cx="26" cy="30" rx="17" ry="23"/><circle cx="26" cy="25" r="7"/><path d="M13 45c2-7 7-10 13-10s11 3 13 10"/><path d="M45 58l11-26M54 28l4 2-2 4"/>';
  D.escultura = '<rect x="20" y="44" width="24" height="14"/><path d="M16 44h32"/><path d="M22 44c0-6 4-10 10-10s10 4 10 10"/><ellipse cx="32" cy="23" rx="7" ry="9"/>';
  D.mural = '<rect x="4" y="10" width="56" height="44"/><path d="M4 21h56M4 32h56M4 43h56M18 10v11M40 10v11M28 21v11M50 21v11M14 32v11M38 32v11M26 43v11M48 43v11" stroke-width="1.2"/><path d="M10 48c10-20 28-30 44-30" stroke-width="5"/>';
  D.bodegon = '<path d="M10 40h44c0 10-10 16-22 16s-22-6-22-16z"/><circle class="f" cx="24" cy="33" r="7"/><circle class="f" cx="38" cy="32" r="8"/><path d="M38 24c0-3 2-5 4-6"/><path d="M4 58h56"/>';
  D.boceto = '<path d="M8 10h36v44H8z"/><path d="M14 42c6-12 14-16 22-14M16 37c6-8 14-12 20-10M14 22h12M14 26h8"/><path d="M58 14L40 44l-3 7 6-5 18-30z"/>';
  /* artistes */
  D.frida = '<circle cx="19" cy="20" r="5"/><circle cx="45" cy="20" r="5"/><circle cx="32" cy="15" r="6"/><circle cx="32" cy="15" r="2"/><circle class="f" cx="32" cy="36" r="14"/><path d="M22 31c3-2 7-2 10 0 3-2 7-2 10 0"/><circle cx="27" cy="35" r="1"/><circle cx="37" cy="35" r="1"/><path d="M29 43c2 1 4 1 6 0"/>';
  D.picasso = '<path d="M18 8h22l8 16-6 30H20l-6-22z"/><path d="M32 8v46"/><path d="M21 24l9 2-9 4z"/><circle cx="40" cy="28" r="3"/><path d="M32 34l-8 8h8M25 48h11"/>';
  D.dali = '<path d="M6 18h52"/><path d="M12 18c0 9 3 15 9 15h8c6 0 7 6 7 12s2 11 5 11 3-5 3-11V18"/><path d="M25 23v5h5"/>';
  D.gaudi = '<path d="M8 42c0-17 10-30 24-30s24 13 24 30v14H8z"/><path d="M8 42l10-7 6 8 8-10 8 8 6-6 10 7M18 35l-3-13M32 33V12M40 41l8-19M24 43l-6 13M40 41l2 15M32 33l-8-14"/>';
})();

window.NIVEAUX = window.NIVEAUX || {};
window.NIVEAUX['intermediaire-2'] = {
  intro: 'Tu vas exprimer des émotions, raconter des souvenirs avec l\'imparfait, décrire un tableau et donner ton avis sur une œuvre. C\'est le niveau qui fait le lien avec le programme de seconde (« Représentation de soi », « Créer et recréer »).',
  activites: [
    {
      id: 'emociones', type: 'cartes', titre: 'Les émotions : las emociones',
      consigne: 'Pour un état passager, on utilise estar : estoy contento (contenta pour une fille). Écoute chaque carte.',
      items: [
        { es: 'Estoy contento.', fr: 'Je suis content.', svg: 'contento', note: 'contenta' },
        { es: 'Estoy triste.', fr: 'Je suis triste.', svg: 'triste' },
        { es: 'Estoy enfadado.', fr: 'Je suis en colère.', svg: 'enfadado', note: 'enfadada' },
        { es: 'Estoy nervioso.', fr: 'Je suis stressé.', svg: 'nervioso', note: 'nerviosa' },
        { es: 'Estoy cansado.', fr: 'Je suis fatigué.', svg: 'cansado', note: 'cansada' },
        { es: 'Estoy sorprendido.', fr: 'Je suis surpris.', svg: 'sorprendido', note: 'sorprendida' },
        { es: 'Tengo miedo.', fr: 'J\'ai peur.', svg: 'miedo' },
        { es: 'Estoy enamorado.', fr: 'Je suis amoureux.', svg: 'enamorado', note: 'enamorada' }
      ]
    },
    {
      id: 'emociones-oir', type: 'ecoute', titre: 'Écouter : quelle émotion ?',
      consigne: 'Touche « Écouter », puis choisis le visage qui correspond.',
      source: 'emociones', nombre: 8
    },
    {
      id: 'ser-estar', type: 'lecon', titre: 'Ser ou estar ?',
      consigne: 'Les deux veulent dire « être ». C\'est la difficulté la plus connue de l\'espagnol. Voici le principe.',
      html: '<table class="conj"><thead><tr><th>ser</th><th>estar</th></tr></thead><tbody>' +
        '<tr><td>ce qu\'on est : identité, origine, métier, caractère</td><td>comment on est en ce moment : émotion, état, lieu</td></tr>' +
        '<tr><td>Frida es mexicana.</td><td>Frida está triste.</td></tr>' +
        '<tr><td>Es pintora.</td><td>Está en su casa.</td></tr>' +
        '<tr><td>Es un cuadro moderno.</td><td>El cuadro está en el museo.</td></tr></tbody></table>' +
        '<p class="memo">Certains adjectifs changent de sens : <b>es aburrido</b> = il est ennuyeux, <b>está aburrido</b> = il s\'ennuie. <b>Es listo</b> = il est intelligent, <b>está listo</b> = il est prêt.</p>' +
        '<p class="memo">Pour une émotion provoquée par quelque chose : <b>me pone triste</b> (ça me rend triste), <b>me da miedo</b> (ça me fait peur).</p>',
      blocs: [
        { titre: 'Exemples', ex: ['Mi profesora es muy simpática.', 'Hoy está cansada.', 'Esta película me da miedo.', 'La música triste me pone nostálgico.'] }
      ]
    },
    {
      id: 'ser-estar-quiz', type: 'qcm', titre: 'Quiz : ser ou estar ?',
      consigne: 'Choisis le bon verbe.',
      questions: [
        { q: 'Picasso ___ español.', choix: ['es', 'está'], ok: 0, expl: 'Origine : ser.' },
        { q: 'Hoy Lucía ___ muy nerviosa por el examen.', choix: ['es', 'está'], ok: 1, expl: 'Émotion du moment : estar.' },
        { q: '«Las Meninas» ___ en el Museo del Prado.', choix: ['es', 'está'], ok: 1, expl: 'Lieu : estar.' },
        { q: 'Mi hermano ___ diseñador gráfico.', choix: ['es', 'está'], ok: 0, expl: 'Métier : ser.' },
        { q: 'Esta clase ___ aburrida. (ennuyeuse)', choix: ['es', 'está'], ok: 0 },
        { q: '¿___ listo? ¡Nos vamos! (prêt)', choix: ['Eres', 'Estás'], ok: 1 },
        { q: 'Las películas de terror me ___ miedo.', choix: ['ponen', 'dan', 'hacen'], ok: 1 }
      ]
    },
    {
      id: 'imperfecto', type: 'lecon', titre: 'Les souvenirs : l\'imparfait',
      consigne: 'L\'imparfait espagnol s\'emploie presque comme en français : pour décrire le passé et pour les habitudes.',
      html: '<table class="conj"><thead><tr><th></th><th>jugar</th><th>tener / vivir</th><th>ser</th><th>ir</th></tr></thead><tbody>' +
        '<tr><td>yo</td><td>jugaba</td><td>tenía</td><td>era</td><td>iba</td></tr>' +
        '<tr><td>tú</td><td>jugabas</td><td>tenías</td><td>eras</td><td>ibas</td></tr>' +
        '<tr><td>él, ella</td><td>jugaba</td><td>tenía</td><td>era</td><td>iba</td></tr>' +
        '<tr><td>nosotros</td><td>jugábamos</td><td>teníamos</td><td>éramos</td><td>íbamos</td></tr>' +
        '<tr><td>vosotros</td><td>jugabais</td><td>teníais</td><td>erais</td><td>ibais</td></tr>' +
        '<tr><td>ellos, ellas</td><td>jugaban</td><td>tenían</td><td>eran</td><td>iban</td></tr></tbody></table>' +
        '<p class="memo">Seulement trois irréguliers : <b>ser</b> (era), <b>ir</b> (iba), <b>ver</b> (veía).</p>' +
        '<p class="memo"><b>Imparfait</b> = le décor, les habitudes : <i>Llovía. Todos los días iba al parque.</i><br><b>Passé simple</b> (niveau précédent) = l\'action qui arrive : <i>Un día, llegó un pintor.</i></p>',
      blocs: [
        { titre: 'Exemples', ex: ['Cuando era pequeño, vivía en Lyon.', 'Todos los veranos íbamos a la playa.', 'Mi abuela tenía un gato negro.', 'Dormía cuando sonó el teléfono.'] }
      ]
    },
    {
      id: 'recuerdos', type: 'dialogue', titre: 'Écouter : los recuerdos de la abuela',
      consigne: 'La grand-mère de Lucía raconte son enfance. Repère les verbes à l\'imparfait (habitudes, décor) et au passé simple (ce qui arrive un jour).',
      personnes: { 'Abuela': { ton: 0.95 } },
      lignes: [
        { qui: 'Abuela', es: 'Cuando era pequeña, vivía en un pueblo de Andalucía.', fr: 'Quand j\'étais petite, je vivais dans un village d\'Andalousie.' },
        { qui: 'Abuela', es: 'No teníamos televisión ni móvil.', fr: 'Nous n\'avions ni télévision ni portable.' },
        { qui: 'Abuela', es: 'Todos los días iba a la escuela a pie con mis hermanos.', fr: 'Tous les jours, j\'allais à l\'école à pied avec mes frères et sœurs.' },
        { qui: 'Abuela', es: 'Por la tarde, jugábamos en la plaza y mi madre cosía en la puerta de casa.', fr: 'L\'après-midi, nous jouions sur la place et ma mère cousait devant la maison.' },
        { qui: 'Abuela', es: 'Un día, llegó un pintor al pueblo y pintó la iglesia.', fr: 'Un jour, un peintre est arrivé au village et a peint l\'église.' },
        { qui: 'Abuela', es: 'Yo lo miraba durante horas. ¡Era fascinante!', fr: 'Je le regardais pendant des heures. C\'était fascinant !' },
        { qui: 'Abuela', es: 'Por eso hoy me gusta tanto el arte.', fr: 'C\'est pour ça qu\'aujourd\'hui j\'aime tant l\'art.' }
      ],
      questions: [
        { q: '¿Dónde vivía la abuela?', fr: 'Où vivait la grand-mère ?', choix: ['En Madrid', 'En un pueblo de Andalucía', 'En México'], ok: 1 },
        { q: '¿Cómo iba a la escuela?', fr: 'Comment allait-elle à l\'école ?', choix: ['En autobús', 'A pie', 'En bici'], ok: 1 },
        { q: '¿Qué hacía su madre por la tarde?', fr: 'Que faisait sa mère l\'après-midi ?', choix: ['Cosía.', 'Pintaba.', 'Cocinaba.'], ok: 0 },
        { q: '« Un día, llegó un pintor » : pourquoi le passé simple ?', choix: ['C\'est une habitude.', 'C\'est une action qui arrive un jour précis.', 'C\'est une description.'], ok: 1 },
        { q: 'Dans « Yo lo miraba durante horas », miraba est…', choix: ['à l\'imparfait', 'au présent', 'au passé simple'], ok: 0 }
      ]
    },
    {
      id: 'imperfecto-quiz', type: 'qcm', titre: 'Quiz : imparfait ou passé simple ?',
      consigne: 'Choisis le temps qui convient : décor et habitude (imparfait), ou action ponctuelle (passé simple).',
      questions: [
        { q: 'Cuando ___ niño, me gustaba dibujar. (ser)', choix: ['fui', 'era', 'soy'], ok: 1 },
        { q: 'Todos los domingos ___ al museo con mi padre. (ir)', choix: ['fui', 'iba', 'voy'], ok: 1, expl: 'Todos los domingos = une habitude : imparfait.' },
        { q: 'Ayer ___ una exposición increíble. (ver)', choix: ['vi', 'veía', 'veo'], ok: 0, expl: 'Ayer = action précise, terminée : passé simple.' },
        { q: '___ mucho cuando salimos del cine. (llover)', choix: ['Llovió', 'Llovía', 'Llueve'], ok: 1, expl: 'La pluie est le décor de l\'action : imparfait.' },
        { q: 'Mis abuelos ___ en el campo. (vivir, habitude)', choix: ['vivieron', 'vivían', 'viven'], ok: 1 },
        { q: 'De repente, ___ el teléfono. (sonar)', choix: ['sonó', 'sonaba', 'suena'], ok: 0, expl: 'De repente (soudain) annonce une action : passé simple.' }
      ]
    },
    {
      id: 'arte', type: 'cartes', titre: 'Le vocabulaire de l\'art',
      consigne: 'Les mots pour parler d\'une œuvre. Tu les connais déjà en arts appliqués, voici leur nom en espagnol.',
      items: [
        { es: 'el paisaje', fr: 'le paysage', svg: 'paisaje' },
        { es: 'el retrato', fr: 'le portrait', svg: 'retrato' },
        { es: 'el autorretrato', fr: 'l\'autoportrait', svg: 'autorretrato' },
        { es: 'la escultura', fr: 'la sculpture', svg: 'escultura' },
        { es: 'el mural', fr: 'la peinture murale', svg: 'mural' },
        { es: 'el bodegón', fr: 'la nature morte', svg: 'bodegon' },
        { es: 'el boceto', fr: 'l\'esquisse, le croquis', svg: 'boceto' }
      ]
    },
    {
      id: 'arte-asociar', type: 'association', titre: 'Associer : l\'art',
      consigne: 'Touche un mot, puis le dessin qui va avec.',
      source: 'arte'
    },
    {
      id: 'cuadro', type: 'cartes', titre: 'Décrire un tableau : où ?',
      consigne: 'Ces expressions servent à situer chaque élément d\'une image. Indispensable pour présenter une œuvre à l\'oral.',
      items: [
        { es: 'en el centro', fr: 'au centre', svg: 'centro' },
        { es: 'a la izquierda', fr: 'à gauche', svg: 'izq' },
        { es: 'a la derecha', fr: 'à droite', svg: 'der' },
        { es: 'arriba', fr: 'en haut', svg: 'arriba' },
        { es: 'abajo', fr: 'en bas', svg: 'abajo' },
        { es: 'en primer plano', fr: 'au premier plan', svg: 'primerplano' },
        { es: 'al fondo', fr: 'à l\'arrière-plan', svg: 'fondo' }
      ]
    },
    {
      id: 'cuadro-oir', type: 'ecoute', titre: 'Écouter : où est le point ?',
      consigne: 'Touche « Écouter », puis choisis le tableau où le point est au bon endroit.',
      source: 'cuadro', nombre: 7
    },
    {
      id: 'opinion', type: 'lecon', titre: 'Donner son avis',
      consigne: 'Pour réagir à une œuvre, varie les expressions. Écoute et répète.',
      html: '<p class="memo"><b>Creo que… / Pienso que… / Me parece que…</b> = je crois que, je pense que.<br><b>En mi opinión… / Para mí…</b> = à mon avis.<br><b>Lo que más me gusta es…</b> = ce que je préfère, c\'est…<br><b>Me llama la atención…</b> = ce qui attire mon regard…</p>' +
        '<p class="memo">Pour nuancer : <b>un poco</b>, <b>bastante</b> (assez), <b>muy</b>, <b>demasiado</b> (trop).</p>',
      blocs: [
        { titre: 'Des phrases toutes prêtes', ex: ['Me parece un cuadro muy original.', 'Lo que más me gusta son los colores.', 'Me llama la atención la mirada de la mujer.', 'Creo que el artista quiere expresar su dolor.', 'Para mí, es un poco triste.'] }
      ]
    },
    {
      id: 'artistas', type: 'cartes', titre: 'Quatre artistes à connaître',
      consigne: 'Écoute la phrase de chaque carte. Ces artistes reviennent souvent dans les documents du lycée.',
      items: [
        { es: 'Frida Kahlo pintó muchos autorretratos.', fr: 'Frida Kahlo (Mexique, 1907-1954) a peint beaucoup d\'autoportraits.', svg: 'frida' },
        { es: 'Picasso fue uno de los creadores del cubismo.', fr: 'Picasso (né à Málaga, 1881-1973) fut l\'un des créateurs du cubisme.', svg: 'picasso' },
        { es: 'Dalí pintaba sueños: es el surrealismo.', fr: 'Dalí (Catalogne, 1904-1989) peignait des rêves : c\'est le surréalisme.', svg: 'dali' },
        { es: 'Gaudí decoraba sus edificios con trencadís.', fr: 'Gaudí (Barcelone, 1852-1926) décorait ses bâtiments de mosaïques de céramique brisée.', svg: 'gaudi' }
      ]
    },
    {
      id: 'fridas', type: 'dialogue', titre: 'Dialogue : Las dos Fridas',
      consigne: 'Au musée d\'Art moderne de Mexico, une guide présente « Las dos Fridas » (1939) à Hugo. Écoute la description, puis réponds.',
      personnes: { 'Guía': { ton: 1.15 }, 'Hugo': { ton: 0.8 } },
      lignes: [
        { qui: 'Guía', es: 'Este cuadro se llama «Las dos Fridas». Frida Kahlo lo pintó en 1939.', fr: 'Ce tableau s\'appelle « Les deux Frida ». Frida Kahlo l\'a peint en 1939.' },
        { qui: 'Hugo', es: '¿Por qué hay dos mujeres?', fr: 'Pourquoi y a-t-il deux femmes ?' },
        { qui: 'Guía', es: 'Son dos autorretratos. A la izquierda, Frida lleva un vestido blanco europeo. A la derecha, lleva un traje tradicional mexicano.', fr: 'Ce sont deux autoportraits. À gauche, Frida porte une robe blanche européenne. À droite, elle porte une tenue traditionnelle mexicaine.' },
        { qui: 'Hugo', es: 'Y en el centro, se dan la mano.', fr: 'Et au centre, elles se tiennent la main.' },
        { qui: 'Guía', es: 'Exacto. Y mira: sus corazones se ven y están unidos por una vena.', fr: 'Exactement. Et regarde : on voit leurs cœurs, reliés par une veine.' },
        { qui: 'Hugo', es: 'Al fondo, el cielo está gris, con nubes. Parece una tormenta.', fr: 'Au fond, le ciel est gris, avec des nuages. On dirait un orage.' },
        { qui: 'Guía', es: 'Sí. Frida pintó este cuadro cuando se separó de Diego Rivera. Estaba muy triste.', fr: 'Oui. Frida a peint ce tableau quand elle s\'est séparée de Diego Rivera. Elle était très triste.' },
        { qui: 'Hugo', es: 'A mí me parece un cuadro muy fuerte. Creo que habla de su identidad: es europea y mexicana a la vez.', fr: 'Moi, je trouve ce tableau très fort. Je crois qu\'il parle de son identité : elle est européenne et mexicaine à la fois.' },
        { qui: 'Guía', es: '¡Muy buena interpretación!', fr: 'Très bonne interprétation !' }
      ],
      questions: [
        { q: '¿Cuándo pintó Frida este cuadro?', fr: 'Quand Frida a-t-elle peint ce tableau ?', choix: ['En 1919', 'En 1939', 'En 1959'], ok: 1 },
        { q: '¿Qué lleva la Frida de la izquierda?', fr: 'Que porte la Frida de gauche ?', choix: ['Un traje mexicano', 'Un vestido blanco europeo', 'Un vestido negro'], ok: 1 },
        { q: '¿Qué hay en el centro?', fr: 'Qu\'y a-t-il au centre ?', choix: ['Las dos Fridas se dan la mano.', 'Un perro.', 'Diego Rivera.'], ok: 0 },
        { q: '¿Cómo está el cielo al fondo?', fr: 'Comment est le ciel au fond ?', choix: ['Azul y con sol', 'Gris, con nubes', 'Negro, con estrellas'], ok: 1 },
        { q: 'Pour Hugo, le tableau parle…', choix: ['de l\'identité double de Frida', 'de la guerre', 'de la nature'], ok: 0 },
        { q: '« Estaba muy triste » : pourquoi estar ?', choix: ['C\'est son caractère.', 'C\'est un état, une émotion.', 'C\'est un lieu.'], ok: 1 }
      ]
    },
    {
      id: 'ordenar', type: 'ordre', titre: 'Remettre les mots dans l\'ordre',
      consigne: 'Touche les mots dans le bon ordre. Ce sont des phrases utiles pour présenter une œuvre.',
      phrases: [
        { es: 'En primer plano hay dos mujeres', fr: 'Au premier plan, il y a deux femmes' },
        { es: 'Al fondo el cielo está gris', fr: 'Au fond, le ciel est gris' },
        { es: 'Me parece un cuadro muy original', fr: 'Je trouve ce tableau très original' },
        { es: 'Lo que más me gusta son los colores', fr: 'Ce que je préfère, ce sont les couleurs' },
        { es: 'Cuando era pequeña vivía en un pueblo', fr: 'Quand j\'étais petite, je vivais dans un village' },
        { es: 'Esta película me da miedo', fr: 'Ce film me fait peur' }
      ]
    },
    {
      id: 'bilan', type: 'qcm', final: true, titre: 'Bilan du niveau',
      consigne: 'Douze questions pour valider le niveau. Il faut 70 % pour ouvrir le niveau suivant. Tu peux recommencer autant de fois que tu veux.',
      questions: [
        { q: 'Écoute. Comment se sent-elle ?', audio: 'Estoy muy cansada.', dessins: true, choix: ['triste', 'cansado', 'enfadado'], ok: 1 },
        { q: 'Écoute. Où est l\'élément ?', audio: 'Está en primer plano.', dessins: true, choix: ['fondo', 'arriba', 'primerplano'], ok: 2 },
        { q: 'Écoute. Qu\'est-ce que c\'est ?', audio: 'Es un autorretrato.', choix: ['un paysage', 'un autoportrait', 'une sculpture'], ok: 1 },
        { q: 'Frida Kahlo ___ mexicana.', choix: ['es', 'está'], ok: 0 },
        { q: 'Hoy Hugo ___ enfadado con su hermano.', choix: ['es', 'está'], ok: 1 },
        { q: 'Cuando ___ pequeña, vivía en Sevilla. (ser)', choix: ['fui', 'era', 'estaba'], ok: 1 },
        { q: 'Todos los veranos ___ a la playa. (nosotros, ir)', choix: ['fuimos', 'íbamos', 'vamos'], ok: 1 },
        { q: 'Un día, ___ un pintor al pueblo. (llegar)', choix: ['llegó', 'llegaba', 'llega'], ok: 0 },
        { q: 'Comment dit-on « au premier plan » ?', choix: ['al fondo', 'en primer plano', 'en el centro'], ok: 1 },
        { q: '« Me llama la atención la mirada » veut dire…', choix: ['Le regard m\'appelle.', 'Le regard attire mon attention.', 'Je n\'aime pas le regard.'], ok: 1 },
        { q: 'Le cubisme est associé à…', choix: ['Dalí', 'Picasso', 'Gaudí'], ok: 1 },
        { q: 'Un « bodegón », c\'est…', choix: ['une nature morte', 'une bodega', 'un paysage'], ok: 0 }
      ]
    }
  ]
};
