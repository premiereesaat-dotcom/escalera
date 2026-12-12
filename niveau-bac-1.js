/* Niveau Vers le bac 1 — Arte y poder (B1, axes de première) */

/* Dessins au trait propres à ce niveau (écrits à la main en SVG) */
(function () {
  var D = window.DESSINS;
  var vagues = '<path d="M4 58c4 0 4-2 8-2s4 2 8 2 4-2 8-2 4 2 8 2 4-2 8-2 4 2 8 2 4-2 8-2"/>';
  D.andes = '<path d="M2 54l14-24 8 10 12-24 10 16 6-8 10 30z"/><path d="M31 25l5-9 5 9-2.5 2-2.5-3-2.5 3z"/>';
  D.llama = '<path d="M41 17v17M50 17v17"/><path d="M14 37c-3 0-4 2-4 4"/><rect class="f" x="14" y="31" width="38" height="15" rx="7.5"/><path d="M18 46v12M26 46v12M42 46v12M48 46v12"/><path d="M43 10l-1-6 4 4M49 10l1-6-4 4"/><ellipse class="f" cx="47" cy="15" rx="7" ry="5.5"/><circle cx="48" cy="14" r=".9"/>';
  D.machupicchu = '<path d="M28 40l13-30 8 14 11 16"/><path d="M4 40h56M8 46h48M12 52h40M16 58h32"/><path d="M8 40v-6h8v6M20 40v-6h7v6"/>';
  D.papa = '<path d="M12 34c0-12 10-18 22-18s20 6 20 16-8 18-22 18S12 44 12 34z"/><circle cx="24" cy="30" r="1.3"/><circle cx="36" cy="25" r="1.3"/><circle cx="43" cy="37" r="1.3"/><circle cx="28" cy="42" r="1.3"/>';
  D.textil = '<rect x="8" y="6" width="48" height="52"/><path d="M8 16l6-6 6 6 6-6 6 6 6-6 6 6 6-6 6 6M8 54l6-6 6 6 6-6 6 6 6-6 6 6 6-6 6 6"/><path d="M32 21l11 11-11 11-11-11z"/><path d="M32 27l5 5-5 5-5-5z"/><path d="M12 32h6M46 32h6"/>';
  D.titicaca = '<path d="M4 24l10-10 8 6 10-12 12 12 8-6 8 10"/><path d="M12 40c6 6 34 6 40 0l-4-4c-8 4-24 4-32 0z"/><path d="M32 38V22l9 9h-9"/>' + vagues;
})();

window.NIVEAUX = window.NIVEAUX || {};
window.NIVEAUX['bac-1'] = {
  intro: 'Ce niveau correspond à la première. Tu vas maîtriser le subjonctif présent, comprendre des documents sur l\'art et le pouvoir (Guernica, le muralisme mexicain), découvrir l\'espace andin et apprendre à présenter un document à l\'oral. Les textes sont plus longs : écoute-les plusieurs fois.',
  activites: [
    {
      id: 'subj-forma', type: 'lecon', titre: 'Le subjonctif présent : la formation',
      consigne: 'Le subjonctif est partout au niveau B1. Bonne nouvelle : il se forme facilement à partir du présent.',
      html: '<p class="memo">On part de la forme <b>yo</b> du présent, on enlève le <b>-o</b> et on « échange » la voyelle : les verbes en <b>-ar</b> prennent un <b>e</b>, les verbes en <b>-er / -ir</b> prennent un <b>a</b>.</p>' +
        '<table class="conj"><thead><tr><th></th><th>hablar</th><th>comer</th><th>tener (tengo)</th></tr></thead><tbody>' +
        '<tr><td>yo</td><td>hable</td><td>coma</td><td>tenga</td></tr>' +
        '<tr><td>tú</td><td>hables</td><td>comas</td><td>tengas</td></tr>' +
        '<tr><td>él, ella</td><td>hable</td><td>coma</td><td>tenga</td></tr>' +
        '<tr><td>nosotros</td><td>hablemos</td><td>comamos</td><td>tengamos</td></tr>' +
        '<tr><td>vosotros</td><td>habléis</td><td>comáis</td><td>tengáis</td></tr>' +
        '<tr><td>ellos, ellas</td><td>hablen</td><td>coman</td><td>tengan</td></tr></tbody></table>' +
        '<p class="memo">Même méthode : hacer → hago → <b>haga</b>, decir → digo → <b>diga</b>, salir → <b>salga</b>, poder → <b>pueda</b>, querer → <b>quiera</b>.</p>' +
        '<p class="memo">Six vrais irréguliers : <b>ser → sea</b>, <b>ir → vaya</b>, <b>estar → esté</b>, <b>haber → haya</b>, <b>saber → sepa</b>, <b>dar → dé</b>.</p>',
      blocs: [
        { titre: 'Écoute', ex: ['que hable', 'que tenga', 'que haga', 'que sea', 'que vaya', 'que esté'] }
      ]
    },
    {
      id: 'subj-uso', type: 'lecon', titre: 'Quand utiliser le subjonctif ?',
      consigne: 'Le subjonctif exprime ce qui n\'est pas un fait certain : un souhait, un conseil, une émotion, un doute, un futur.',
      html: '<p class="memo"><b>Volonté, conseil, obligation</b> : quiero que, te aconsejo que, es importante que, es necesario que. <i>Es importante que los jóvenes voten.</i></p>' +
        '<p class="memo"><b>Émotion</b> : me alegra que, me molesta que, me da miedo que. <i>Me molesta que no respeten los murales.</i></p>' +
        '<p class="memo"><b>Souhait</b> : <b>ojalá</b> (pourvu que). <i>Ojalá haga buen tiempo.</i></p>' +
        '<p class="memo"><b>Doute</b> : no creo que, no pienso que. <i>No creo que sea vandalismo.</i> Mais : <i>creo que <b>es</b> arte</i> (indicatif, car on affirme).</p>' +
        '<p class="memo"><b>Futur après cuando, et but après para que</b> : <i>Cuando sea mayor, seré diseñadora.</i> <i>El artista pinta para que la gente reflexione.</i> En français, on dit « quand je serai » : en espagnol, c\'est le subjonctif.</p>',
      blocs: [
        { titre: 'Exemples', ex: ['Quiero que vengas al museo conmigo.', 'Ojalá podamos ver el Guernica.', 'No creo que el arte sea inútil.', 'Cuando tenga dinero, viajaré a Perú.', 'Rivera pintaba murales para que el pueblo conociera su historia.'] }
      ]
    },
    {
      id: 'subj-quiz', type: 'qcm', titre: 'Quiz : le subjonctif',
      consigne: 'Choisis la bonne forme. Une explication s\'affiche après chaque question.',
      questions: [
        { q: 'Es necesario que los ciudadanos ___ . (votar)', choix: ['votan', 'voten', 'votar'], ok: 1 },
        { q: 'Mis padres quieren que yo ___ medicina. (estudiar)', choix: ['estudio', 'estudie', 'estudiar'], ok: 1, expl: 'Deux sujets différents (mes parents / moi) : que + subjonctif.' },
        { q: 'Ojalá ___ sol mañana. (hacer)', choix: ['hace', 'haga', 'hará'], ok: 1 },
        { q: 'No creo que este cuadro ___ de Picasso. (ser)', choix: ['es', 'sea', 'está'], ok: 1 },
        { q: 'Creo que este cuadro ___ de Picasso. (ser)', choix: ['es', 'sea'], ok: 0, expl: 'Creo que affirme : indicatif. No creo que doute : subjonctif.' },
        { q: 'Cuando ___ mayor, quiero ser diseñadora. (ser)', choix: ['seré', 'soy', 'sea'], ok: 2 },
        { q: 'Te aconsejo que ___ al Museo Reina Sofía. (ir)', choix: ['vayas', 'vas', 'irás'], ok: 0 },
        { q: 'Me molesta que la gente no ___ el arte urbano. (respetar)', choix: ['respeta', 'respete', 'respetar'], ok: 1 }
      ]
    },
    {
      id: 'lexico', type: 'cartes', titre: 'Le vocabulaire : arte y poder',
      consigne: 'Ces mots reviennent dans tous les documents sur l\'axe « Art et pouvoir ». Écoute et répète.',
      items: [
        { es: 'el poder', fr: 'le pouvoir' },
        { es: 'la dictadura', fr: 'la dictature' },
        { es: 'la guerra civil', fr: 'la guerre civile' },
        { es: 'el bombardeo', fr: 'le bombardement' },
        { es: 'la censura', fr: 'la censure' },
        { es: 'la propaganda', fr: 'la propagande' },
        { es: 'denunciar', fr: 'dénoncer' },
        { es: 'el encargo', fr: 'la commande (d\'une œuvre)' },
        { es: 'el pueblo', fr: 'le peuple' },
        { es: 'la libertad', fr: 'la liberté' },
        { es: 'la memoria', fr: 'la mémoire' },
        { es: 'comprometido', fr: 'engagé', note: 'comprometida' }
      ]
    },
    {
      id: 'guernica', type: 'dialogue', titre: 'Comprendre : el Guernica',
      consigne: 'Un document type sur l\'axe « Art et pouvoir ». Écoute le texte phrase par phrase, sans la traduction d\'abord. Puis réponds aux questions.',
      personnes: { 'Narrador': { ton: 0.9 } },
      lignes: [
        { qui: 'Narrador', es: 'El 26 de abril de 1937, en plena Guerra Civil española, la aviación alemana e italiana, aliada de Franco, bombardeó la pequeña ciudad vasca de Guernica.', fr: 'Le 26 avril 1937, en pleine guerre civile espagnole, l\'aviation allemande et italienne, alliée de Franco, bombarda la petite ville basque de Guernica.' },
        { qui: 'Narrador', es: 'Murieron muchos civiles: era día de mercado.', fr: 'De nombreux civils moururent : c\'était jour de marché.' },
        { qui: 'Narrador', es: 'Pablo Picasso, que vivía en París, recibió un encargo del gobierno de la República para la Exposición Internacional de ese año.', fr: 'Pablo Picasso, qui vivait à Paris, reçut une commande du gouvernement de la République pour l\'Exposition internationale de cette année-là.' },
        { qui: 'Narrador', es: 'Indignado por el bombardeo, pintó en pocas semanas un cuadro inmenso, de casi ocho metros de largo, en blanco, negro y gris.', fr: 'Indigné par le bombardement, il peignit en quelques semaines un tableau immense, de presque huit mètres de long, en blanc, noir et gris.' },
        { qui: 'Narrador', es: 'En él vemos un toro, un caballo herido, una madre que grita con su hijo muerto en los brazos y una lámpara que ilumina la escena.', fr: 'On y voit un taureau, un cheval blessé, une mère qui crie avec son enfant mort dans les bras et une lampe qui éclaire la scène.' },
        { qui: 'Narrador', es: 'Picasso no quiso que el cuadro entrara en España mientras no hubiera democracia.', fr: 'Picasso ne voulut pas que le tableau entre en Espagne tant qu\'il n\'y aurait pas de démocratie.' },
        { qui: 'Narrador', es: 'Llegó a Madrid en 1981, después de la muerte del dictador. Hoy está en el Museo Reina Sofía.', fr: 'Il arriva à Madrid en 1981, après la mort du dictateur. Aujourd\'hui, il est au musée Reina Sofía.' },
        { qui: 'Narrador', es: 'Se ha convertido en un símbolo universal contra la guerra.', fr: 'Il est devenu un symbole universel contre la guerre.' }
      ],
      questions: [
        { q: '¿Qué pasó el 26 de abril de 1937?', fr: 'Que s\'est-il passé le 26 avril 1937 ?', choix: ['Picasso nació.', 'Bombardearon Guernica.', 'Terminó la guerra.'], ok: 1 },
        { q: '¿Quién pidió el cuadro a Picasso?', fr: 'Qui a commandé le tableau ?', choix: ['Franco', 'El gobierno de la República', 'Un museo de París'], ok: 1 },
        { q: '¿Por qué el cuadro no tiene colores vivos?', fr: 'Pourquoi le tableau n\'a pas de couleurs vives ?', choix: ['Picasso no tenía pintura.', 'Expresa el horror y el luto (deuil).', 'Es un boceto.'], ok: 1, expl: 'Le noir, le blanc et le gris rappellent les photos de presse et le deuil.' },
        { q: 'Picasso ne voulait pas que le tableau aille en Espagne…', choix: ['avant la démocratie', 'avant sa mort', 'avant 1937'], ok: 0 },
        { q: 'Dans « no quiso que el cuadro entrara », entrara est…', choix: ['un subjonctif imparfait', 'un futur', 'un passé simple'], ok: 0, expl: 'Après un verbe de volonté au passé, on met le subjonctif imparfait. Tu l\'étudieras au niveau suivant.' },
        { q: 'Avec quel axe du programme peux-tu relier ce document ?', choix: ['Art et pouvoir', 'L\'être humain et la nature', 'Innovations scientifiques'], ok: 0 }
      ]
    },
    {
      id: 'muralismo', type: 'dialogue', titre: 'Comprendre : el muralismo mexicano',
      consigne: 'Un deuxième document : quand le pouvoir commande l\'art. Écoute, puis réponds.',
      personnes: { 'Narradora': { ton: 1.1 } },
      lignes: [
        { qui: 'Narradora', es: 'Después de la Revolución mexicana, que terminó en 1920, el nuevo gobierno quería construir una identidad nacional.', fr: 'Après la Révolution mexicaine, qui se termina en 1920, le nouveau gouvernement voulait construire une identité nationale.' },
        { qui: 'Narradora', es: 'Muchos mexicanos no sabían leer. Por eso, el ministro de Educación, José Vasconcelos, encargó grandes murales en los edificios públicos.', fr: 'Beaucoup de Mexicains ne savaient pas lire. C\'est pourquoi le ministre de l\'Éducation, José Vasconcelos, commanda de grandes peintures murales dans les bâtiments publics.' },
        { qui: 'Narradora', es: 'Así nació el muralismo, con tres grandes artistas: Diego Rivera, José Clemente Orozco y David Alfaro Siqueiros.', fr: 'Ainsi naquit le muralisme, avec trois grands artistes : Diego Rivera, José Clemente Orozco et David Alfaro Siqueiros.' },
        { qui: 'Narradora', es: 'Sus murales cuentan la historia de México y muestran a los indígenas, a los campesinos y a los obreros como protagonistas.', fr: 'Leurs peintures murales racontent l\'histoire du Mexique et montrent les indigènes, les paysans et les ouvriers comme personnages principaux.' },
        { qui: 'Narradora', es: 'El arte estaba al servicio del Estado, pero también podía criticar el poder.', fr: 'L\'art était au service de l\'État, mais il pouvait aussi critiquer le pouvoir.' },
        { qui: 'Narradora', es: 'En 1934, en Nueva York, un mural de Rivera fue destruido porque aparecía el retrato de Lenin.', fr: 'En 1934, à New York, une peinture murale de Rivera fut détruite parce que le portrait de Lénine y figurait.' }
      ],
      questions: [
        { q: '¿Por qué el gobierno encargó murales?', fr: 'Pourquoi le gouvernement a-t-il commandé des peintures murales ?', choix: ['Para decorar los museos.', 'Para que el pueblo, que a menudo no sabía leer, conociera su historia.', 'Para vender cuadros.'], ok: 1 },
        { q: '¿Quiénes son los tres grandes muralistas?', fr: 'Qui sont les trois grands muralistes ?', choix: ['Picasso, Dalí y Miró', 'Rivera, Orozco y Siqueiros', 'Kahlo, Rivera y Gaudí'], ok: 1 },
        { q: '¿Quiénes son los protagonistas de los murales?', fr: 'Qui sont les personnages principaux des peintures murales ?', choix: ['Los reyes de España', 'Los indígenas, los campesinos y los obreros', 'Los turistas'], ok: 1 },
        { q: '¿Por qué destruyeron el mural de Rivera en Nueva York?', fr: 'Pourquoi a-t-on détruit la peinture murale de Rivera à New York ?', choix: ['Porque era feo.', 'Porque aparecía Lenin.', 'Porque llovía.'], ok: 1 },
        { q: 'La phrase clé pour l\'axe « Art et pouvoir » est…', choix: ['El arte estaba al servicio del Estado, pero también podía criticar el poder.', 'Muchos mexicanos no sabían leer.', 'La Revolución terminó en 1920.'], ok: 0 }
      ]
    },
    {
      id: 'andino', type: 'cartes', titre: 'L\'espace andin',
      consigne: 'Le nouvel axe culturel de première : les Andes, « colonne vertébrale de l\'Amérique du Sud ». Écoute chaque carte.',
      items: [
        { es: 'la cordillera de los Andes', fr: 'la cordillère des Andes, 7 000 km du Venezuela au Chili', svg: 'andes' },
        { es: 'Machu Picchu', fr: 'la cité inca du Pérou', svg: 'machupicchu' },
        { es: 'la llama', fr: 'le lama, animal des Andes', svg: 'llama' },
        { es: 'la papa', fr: 'la pomme de terre, née dans les Andes', svg: 'papa' },
        { es: 'el lago Titicaca', fr: 'le lac Titicaca, entre le Pérou et la Bolivie', svg: 'titicaca' },
        { es: 'los tejidos andinos', fr: 'les textiles tissés andins', svg: 'textil' }
      ]
    },
    {
      id: 'tejidos', type: 'dialogue', titre: 'Comprendre : los tejidos andinos',
      consigne: 'Un sujet entre identité, design et respect des cultures. Hugo interroge Rosa, une tisserande de Cuzco. Écoute, puis réponds.',
      personnes: { 'Hugo': { ton: 0.8 }, 'Rosa': { ton: 1.1 } },
      lignes: [
        { qui: 'Hugo', es: 'Rosa, ¿desde cuándo tejes?', fr: 'Rosa, depuis quand tisses-tu ?' },
        { qui: 'Rosa', es: 'Desde los ocho años. Mi abuela me enseñó, como su madre le enseñó a ella.', fr: 'Depuis l\'âge de huit ans. Ma grand-mère m\'a appris, comme sa mère le lui avait appris.' },
        { qui: 'Hugo', es: '¿Qué significan los dibujos de tus tejidos?', fr: 'Que signifient les motifs de tes tissages ?' },
        { qui: 'Rosa', es: 'Cada comunidad tiene sus motivos: ríos, montañas, animales. Son nuestra manera de escribir nuestra historia.', fr: 'Chaque communauté a ses motifs : rivières, montagnes, animaux. C\'est notre manière d\'écrire notre histoire.' },
        { qui: 'Hugo', es: '¿Y los colores?', fr: 'Et les couleurs ?' },
        { qui: 'Rosa', es: 'Son naturales. El rojo, por ejemplo, viene de la cochinilla, un pequeño insecto.', fr: 'Elles sont naturelles. Le rouge, par exemple, vient de la cochenille, un petit insecte.' },
        { qui: 'Hugo', es: 'Algunas marcas de moda copian estos motivos. ¿Qué piensas?', fr: 'Certaines marques de mode copient ces motifs. Qu\'en penses-tu ?' },
        { qui: 'Rosa', es: 'No me parece justo que copien sin pedir permiso. Es importante que las marcas trabajen con nosotras y que paguen un precio justo.', fr: 'Je ne trouve pas juste qu\'ils copient sans demander la permission. Il est important que les marques travaillent avec nous et paient un prix juste.' }
      ],
      questions: [
        { q: '¿Quién enseñó a tejer a Rosa?', fr: 'Qui a appris à Rosa à tisser ?', choix: ['Su madre', 'Su abuela', 'Una escuela'], ok: 1 },
        { q: '¿Qué representan los motivos?', fr: 'Que représentent les motifs ?', choix: ['Letras del alfabeto', 'La historia de la comunidad: ríos, montañas, animales', 'Marcas de moda'], ok: 1 },
        { q: '¿De dónde viene el color rojo?', fr: 'D\'où vient la couleur rouge ?', choix: ['De una flor', 'De un insecto, la cochinilla', 'De una piedra'], ok: 1 },
        { q: '¿Qué critica Rosa?', fr: 'Que critique Rosa ?', choix: ['Que las marcas copien sin permiso', 'Que los jóvenes no tejan', 'Que los turistas no compren'], ok: 0 },
        { q: 'Dans « es importante que las marcas trabajen », trabajen est…', choix: ['à l\'indicatif', 'au subjonctif', 'à l\'infinitif'], ok: 1 },
        { q: 'Quel axe du programme ce document illustre-t-il le mieux ?', choix: ['Identités et échanges', 'Citoyenneté et mondes virtuels', 'Art et pouvoir'], ok: 0, expl: 'Il parle d\'identité culturelle et d\'échanges, parfois inégaux, entre cultures. On peut aussi le relier à « Diversité et inclusion ».' }
      ]
    },
    {
      id: 'conectores', type: 'lecon', titre: 'Les connecteurs pour argumenter',
      consigne: 'Ce sont eux qui font la différence entre A2 et B1 à l\'oral et à l\'écrit. Apprends-en au moins cinq.',
      html: '<table class="conj"><thead><tr><th>pour…</th><th>espagnol</th></tr></thead><tbody>' +
        '<tr><td>ajouter</td><td>además, también</td></tr>' +
        '<tr><td>opposer</td><td>pero, sin embargo, mientras que</td></tr>' +
        '<tr><td>concéder</td><td>aunque (bien que)</td></tr>' +
        '<tr><td>expliquer la cause</td><td>porque, ya que, como</td></tr>' +
        '<tr><td>donner la conséquence</td><td>por eso, por lo tanto, así que</td></tr>' +
        '<tr><td>organiser</td><td>en primer lugar, por un lado… por otro lado, por último</td></tr>' +
        '<tr><td>reformuler</td><td>es decir, o sea</td></tr>' +
        '<tr><td>conclure</td><td>en conclusión, para terminar</td></tr></tbody></table>',
      blocs: [
        { titre: 'Exemples', ex: ['Por un lado, el arte puede servir al poder; por otro lado, puede criticarlo.', 'El Guernica es en blanco y negro, es decir, sin colores vivos.', 'Muchos no sabían leer; por eso, Vasconcelos encargó murales.', 'Aunque es un cuadro antiguo, sigue siendo actual.'] }
      ]
    },
    {
      id: 'conectores-quiz', type: 'qcm', titre: 'Quiz : les connecteurs',
      consigne: 'Choisis le connecteur qui convient.',
      questions: [
        { q: 'El cuadro es muy grande; ___, es difícil verlo entero.', choix: ['sin embargo', 'por eso', 'aunque'], ok: 1 },
        { q: 'Me gusta el muralismo; ___, prefiero el arte abstracto.', choix: ['sin embargo', 'además', 'es decir'], ok: 0 },
        { q: '___ no habla español, entiende el mensaje del cuadro.', choix: ['Porque', 'Aunque', 'Por eso'], ok: 1 },
        { q: 'Picasso pintó el Guernica, ___, una obra contra la guerra.', choix: ['es decir', 'pero', 'aunque'], ok: 0 },
        { q: 'El grafiti es arte; ___, embellece la ciudad.', choix: ['además', 'sin embargo', 'aunque'], ok: 0 }
      ]
    },
    {
      id: 'oral', type: 'lecon', titre: 'Présenter un document à l\'oral',
      consigne: 'Une trame que tu peux réutiliser pour toutes les évaluations orales (et en ETLV). Écoute chaque phrase et répète-la jusqu\'à la dire sans lire.',
      html: '<p class="memo">1. Présenter : nature, auteur, date. 2. Décrire ou résumer. 3. Analyser : ce que le document veut montrer. 4. Relier à un axe du programme. 5. Donner ton avis et conclure.</p>',
      blocs: [
        { titre: '1. Présenter', ex: ['Se trata de un cuadro de Pablo Picasso, pintado en 1937.', 'El documento es un artículo de prensa publicado en 2024.'] },
        { titre: '2. Décrire', ex: ['En primer plano vemos…', 'El documento trata de…'] },
        { titre: '3. Analyser', ex: ['El artista quiere denunciar la violencia de la guerra.', 'Los colores oscuros expresan el dolor.'] },
        { titre: '4. Relier au programme', ex: ['Podemos relacionar este documento con el eje «Arte y poder», porque…'] },
        { titre: '5. Donner son avis', ex: ['En mi opinión, es una obra muy actual.', 'Para terminar, diría que…'] }
      ]
    },
    {
      id: 'debate', type: 'dialogue', titre: 'Débat : el arte urbano, ¿arte o vandalismo?',
      consigne: 'Lucía et Hugo ne sont pas d\'accord sur le street art. Repère les connecteurs et les subjonctifs.',
      personnes: { 'Lucía': { ton: 1.2 }, 'Hugo': { ton: 0.8 } },
      lignes: [
        { qui: 'Hugo', es: 'Para mí, pintar en las paredes sin permiso es vandalismo.', fr: 'Pour moi, peindre sur les murs sans autorisation, c\'est du vandalisme.' },
        { qui: 'Lucía', es: 'No creo que sea tan simple. Muchos grafitis son verdaderas obras de arte.', fr: 'Je ne crois pas que ce soit si simple. Beaucoup de graffitis sont de vraies œuvres d\'art.' },
        { qui: 'Hugo', es: 'Puede ser, pero el dueño de la pared no ha elegido esa obra.', fr: 'Peut-être, mais le propriétaire du mur n\'a pas choisi cette œuvre.' },
        { qui: 'Lucía', es: 'Es verdad. Sin embargo, el arte urbano da voz a personas que no exponen en los museos.', fr: 'C\'est vrai. Cependant, l\'art urbain donne la parole à des gens qui n\'exposent pas dans les musées.' },
        { qui: 'Hugo', es: 'Entonces, es necesario que los ayuntamientos ofrezcan muros libres.', fr: 'Alors, il faut que les mairies proposent des murs libres.' },
        { qui: 'Lucía', es: '¡Exacto! Así, todos ganamos: los artistas, los vecinos y la ciudad.', fr: 'Exactement ! Comme ça, tout le monde y gagne : les artistes, les habitants et la ville.' }
      ],
      questions: [
        { q: '¿Qué piensa Hugo al principio?', fr: 'Que pense Hugo au début ?', choix: ['Que el grafiti es arte.', 'Que pintar sin permiso es vandalismo.', 'Que los museos son aburridos.'], ok: 1 },
        { q: 'Según Lucía, el arte urbano…', fr: 'D\'après Lucía, l\'art urbain…', choix: ['da voz a personas que no exponen en museos', 'es siempre ilegal', 'es caro'], ok: 0 },
        { q: '¿Qué solución proponen?', fr: 'Quelle solution proposent-ils ?', choix: ['Prohibir los grafitis', 'Que los ayuntamientos ofrezcan muros libres', 'Pintar en los museos'], ok: 1 },
        { q: '« No creo que sea tan simple » : pourquoi sea ?', choix: ['Parce que c\'est un doute (no creo que).', 'Parce que c\'est du passé.', 'Parce que c\'est une question.'], ok: 0 }
      ]
    },
    {
      id: 'ordenar', type: 'ordre', titre: 'Remettre les mots dans l\'ordre',
      consigne: 'Des phrases utiles à l\'oral. Touche les mots dans le bon ordre.',
      phrases: [
        { es: 'Se trata de un cuadro de Picasso', fr: 'Il s\'agit d\'un tableau de Picasso' },
        { es: 'Es importante que el pueblo conozca su historia', fr: 'Il est important que le peuple connaisse son histoire' },
        { es: 'No creo que sea vandalismo', fr: 'Je ne crois pas que ce soit du vandalisme' },
        { es: 'Ojalá podamos ver el Guernica', fr: 'Pourvu que nous puissions voir Guernica' },
        { es: 'Cuando sea mayor seré diseñadora', fr: 'Quand je serai grande, je serai designer' }
      ]
    },
    {
      id: 'bilan', type: 'qcm', final: true, titre: 'Bilan du niveau',
      consigne: 'Douze questions pour valider le niveau. Il faut 70 % pour ouvrir le niveau suivant. Tu peux recommencer autant de fois que tu veux.',
      questions: [
        { q: 'Écoute. Que veut la personne ?', audio: 'Quiero que me acompañes al museo.', choix: ['Elle veut aller seule au musée.', 'Elle veut que tu l\'accompagnes au musée.', 'Elle est allée au musée.'], ok: 1 },
        { q: 'Écoute. Quel est l\'avis ?', audio: 'No creo que el arte urbano sea vandalismo.', choix: ['Le street art est du vandalisme.', 'Le street art n\'est pas du vandalisme, selon elle.', 'Elle ne connaît pas le street art.'], ok: 1 },
        { q: 'Es importante que tú ___ a votar. (ir)', choix: ['vas', 'vayas', 'irás'], ok: 1 },
        { q: 'Ojalá mis padres me ___ viajar a Perú. (dejar)', choix: ['dejan', 'dejen', 'dejarán'], ok: 1 },
        { q: 'Cuando ___ el bac, haré un viaje. (tener)', choix: ['tendré', 'tengo', 'tenga'], ok: 2 },
        { q: 'Creo que el Guernica ___ una obra universal. (ser)', choix: ['es', 'sea'], ok: 0 },
        { q: 'El Guernica denuncia…', choix: ['el bombardeo de una ciudad vasca', 'la conquista de América', 'la revolución mexicana'], ok: 0 },
        { q: 'Los muralistas mexicanos pintaban…', choix: ['para los museos de Europa', 'en edificios públicos, para el pueblo', 'retratos de reyes'], ok: 1 },
        { q: 'Le lac Titicaca se trouve entre…', choix: ['le Mexique et Cuba', 'le Pérou et la Bolivie', 'l\'Espagne et le Portugal'], ok: 1 },
        { q: '« Sin embargo » veut dire…', choix: ['donc', 'cependant', 'sans'], ok: 1 },
        { q: 'Pour présenter un document, on commence par…', choix: ['Se trata de…', 'Ojalá…', 'Por último…'], ok: 0 },
        { q: '« Un encargo », dans le domaine de l\'art, c\'est…', choix: ['une charge', 'une commande', 'un cadre'], ok: 1 }
      ]
    }
  ]
};
