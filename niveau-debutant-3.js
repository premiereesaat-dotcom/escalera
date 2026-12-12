/* Niveau Débutant 3 — Mi barrio (A1+) */

/* Dessins au trait propres à ce niveau (écrits à la main en SVG) */
(function () {
  var D = window.DESSINS;
  var boule = function (x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="6" fill="currentColor"/>'; };
  var cube = '<path class="f" d="M20 31h22v22H20z"/><path class="f" d="M20 31l7-7h22l-7 7z"/><path class="f" d="M42 31l7-7v22l-7 7z"/>';
  var sol = '<path d="M4 56h56"/>';
  /* lieux */
  D.panaderia = '<path d="M8 22h48l-4-12H12z"/><path d="M8 22c0 4 4 6 8 6s8-2 8-6c0 4 4 6 8 6s8-2 8-6c0 4 4 6 8 6s8-2 8-6"/><path d="M12 28v28h40V28"/><path d="M20 50c0-6 5-9 12-9s12 3 12 9z"/><path d="M27 43l2 4M33 42l2 4"/>';
  D.museo = '<path d="M8 22L32 8l24 14z"/><path d="M10 22h44M10 52h44M6 57h52"/><path d="M16 26v22M26 26v22M38 26v22M48 26v22"/>';
  D.parque = '<circle cx="20" cy="22" r="12"/><path d="M20 34v22M4 56h56"/><path d="M34 40h24M36 46h20M37 46v10M55 46v10"/>';
  D.estacion = '<rect x="16" y="8" width="32" height="40" rx="6"/><rect x="21" y="14" width="22" height="14" rx="2"/><circle cx="24" cy="38" r="2.5"/><circle cx="40" cy="38" r="2.5"/><path d="M22 48l-6 10M42 48l6 10M19 54h26"/>';
  D.supermercado = '<path d="M6 12h8l6 28h30l6-20H17"/><path d="M20 30h33"/><circle cx="24" cy="50" r="4"/><circle cx="46" cy="50" r="4"/>';
  D.farmacia = '<path d="M24 8h16v16h16v16H40v16H24V40H8V24h16z"/>';
  D.cine = '<rect x="8" y="26" width="48" height="30" rx="2"/><path d="M8 18l46-10 2 9-46 10z"/><path d="M18 16l6 8M30 13l6 8M42 11l6 8"/>';
  D.biblioteca = '<path d="M6 56h52"/><rect x="10" y="20" width="8" height="36"/><rect x="18" y="12" width="8" height="44"/><rect x="26" y="22" width="8" height="34"/><path d="M38 24l7-2 9 33-7 2z"/>';
  D.cafeteria = '<path d="M12 24h32v14a12 12 0 0 1-12 12h-8a12 12 0 0 1-12-12z"/><path d="M44 28h4a6 6 0 0 1 0 12h-5"/><path d="M8 56h40"/><path d="M22 8c-3 4 3 6 0 10M32 8c-3 4 3 6 0 10"/>';
  /* où est la balle ? */
  D.encima = sol + cube + boule(34, 17);
  D.debajo = sol + '<path d="M10 26h44M14 26v30M50 26v30"/>' + boule(32, 49);
  D.allado = sol + cube + boule(56, 49);
  D.delante = sol + cube + boule(29, 49);
  D.detras = sol + cube + '<circle cx="31" cy="42" r="6" stroke-dasharray="2.5 2.5"/>';
  D.entre = sol + '<rect class="f" x="4" y="36" width="16" height="20"/><rect class="f" x="44" y="36" width="16" height="20"/>' + boule(32, 49);
  D.dentro = sol + '<path d="M12 24v32h40V24"/>' + boule(32, 47) + '<path d="M12 24l6-6M52 24l-6-6"/>';
  /* directions */
  D.recto = '<path d="M32 58V8M21 19L32 8l11 11"/>';
  D.derecha = '<path d="M20 58V30h32M41 19l11 11-11 11"/>';
  D.izquierda = '<path d="M44 58V30H12M23 19L12 30l11 11"/>';
  D.cruzar = '<path d="M6 14h52M6 50h52"/><path d="M12 22h7v20h-7zM28 22h7v20h-7zM44 22h7v20h-7z"/>';
  D.esquina = '<path d="M8 8v48h48"/><path d="M20 8v36h36"/><circle cx="20" cy="44" r="4" fill="currentColor"/>';
  D.primera = '<path d="M14 58V6M30 58V46h28M30 36V22h28M30 12V6M58 36H30"/><path d="M22 56V41h26" stroke-width="3.5"/><path d="M43 35l6 6-6 6" stroke-width="3.5"/>';
  /* nourriture */
  D.pan = '<path d="M6 42c0-12 11-20 26-20s26 8 26 20v4H6z"/><path d="M18 28l5 8M30 25l5 9M42 27l5 8"/>';
  D.manzana = '<path d="M32 20c-6-4-20-4-20 12 0 14 10 24 20 20 10 4 20-6 20-20 0-16-14-16-20-12z"/><path d="M32 20c0-6 2-10 6-12"/><path d="M34 15c6-4 12-2 14 2-6 2-10 2-14-2z"/>';
  D.agua = '<path d="M26 6h12v6l4 6v38a2 2 0 0 1-2 2H24a2 2 0 0 1-2-2V18l4-6z"/><path d="M22 28h20M22 44h20"/>';
  D.queso = '<path d="M8 40L44 22l12 18"/><path d="M8 40h48v14H8z"/><circle cx="20" cy="47" r="2.5"/><circle cx="34" cy="48" r="2"/><circle cx="46" cy="46" r="2.5"/>';
  D.bocadillo = '<path d="M6 30c0-6 6-8 26-8s26 2 26 8z"/><path d="M6 38c0 6 6 8 26 8s26-2 26-8z"/><path d="M6 31c4 4 8-2 12 2s8-2 12 2 8-2 12 2 8-2 14-1M6 38h52"/>';
  D.helado = '<path d="M21 30l11 28 11-28"/><path d="M19 30a13 13 0 0 1 26 0z"/><path d="M26 38l9-4M29 45l5-3"/>';
  D.tomate = '<circle cx="32" cy="37" r="18"/><path d="M32 19l-7-5M32 19l7-5M32 19V9M32 19l-9 2M32 19l9 2"/>';
})();

window.NIVEAUX = window.NIVEAUX || {};
window.NIVEAUX['debutant-3'] = {
  intro: 'Tu vas te déplacer dans un quartier espagnol : nommer les lieux, dire où ils sont, demander ton chemin, acheter à manger et payer. Tu apprendras aussi les verbes irréguliers les plus utiles et le futur proche.',
  activites: [
    {
      id: 'lugares', type: 'cartes', titre: 'Les lieux du quartier : el barrio',
      consigne: 'Touche chaque carte pour l\'écouter et répète à voix haute.',
      items: [
        { es: 'la panadería', fr: 'la boulangerie', svg: 'panaderia' },
        { es: 'el museo', fr: 'le musée', svg: 'museo' },
        { es: 'el parque', fr: 'le parc', svg: 'parque' },
        { es: 'la estación', fr: 'la gare', svg: 'estacion' },
        { es: 'el supermercado', fr: 'le supermarché', svg: 'supermercado' },
        { es: 'la farmacia', fr: 'la pharmacie', svg: 'farmacia' },
        { es: 'el cine', fr: 'le cinéma', svg: 'cine' },
        { es: 'la biblioteca', fr: 'la bibliothèque', svg: 'biblioteca' },
        { es: 'la cafetería', fr: 'le café', svg: 'cafeteria' }
      ]
    },
    {
      id: 'lugares-asociar', type: 'association', titre: 'Associer : les lieux',
      consigne: 'Touche un mot, puis le dessin qui va avec. Il y a deux manches.',
      source: 'lugares'
    },
    {
      id: 'hay-estar', type: 'lecon', titre: 'Hay ou está ?',
      consigne: 'Deux façons de parler d\'un lieu. Lis le mémo et écoute les exemples.',
      html: '<p class="memo"><b>Hay</b> = il y a. Il sert à dire qu\'une chose existe, avec un, una, des nombres ou rien : <i>En mi barrio hay un cine y dos parques.</i></p>' +
        '<p class="memo"><b>Está / están</b> = se trouve(nt). Il sert à situer une chose précise, avec el, la, los, las : <i>El cine está al lado del parque.</i></p>' +
        '<table class="conj"><thead><tr><th></th><th>estar</th></tr></thead><tbody>' +
        '<tr><td>yo</td><td>estoy</td></tr><tr><td>tú</td><td>estás</td></tr><tr><td>él, ella, usted</td><td>está</td></tr>' +
        '<tr><td>nosotros</td><td>estamos</td></tr><tr><td>vosotros</td><td>estáis</td></tr><tr><td>ellos, ellas, ustedes</td><td>están</td></tr></tbody></table>' +
        '<p class="memo">Attention : <b>de + el = del</b> et <b>a + el = al</b>. On dit <i>al lado del museo</i>, <i>voy al parque</i>.</p>',
      blocs: [
        { titre: 'Exemples', ex: ['En mi barrio hay una biblioteca.', 'No hay estación.', 'La farmacia está cerca de la plaza.', '¿Dónde está el museo?', 'Estoy en el parque.'] }
      ]
    },
    {
      id: 'donde', type: 'cartes', titre: 'Où est la balle ? Situer',
      consigne: 'Écoute chaque position. Regarde bien la balle. En pointillés, elle est cachée derrière la boîte.',
      items: [
        { es: 'encima de la caja', fr: 'sur la boîte', svg: 'encima' },
        { es: 'debajo de la mesa', fr: 'sous la table', svg: 'debajo' },
        { es: 'al lado de la caja', fr: 'à côté de la boîte', svg: 'allado' },
        { es: 'delante de la caja', fr: 'devant la boîte', svg: 'delante' },
        { es: 'detrás de la caja', fr: 'derrière la boîte', svg: 'detras' },
        { es: 'entre las cajas', fr: 'entre les boîtes', svg: 'entre' },
        { es: 'dentro de la caja', fr: 'dans la boîte', svg: 'dentro' }
      ]
    },
    {
      id: 'donde-oir', type: 'ecoute', titre: 'Écouter : où est la balle ?',
      consigne: 'Touche « Écouter », puis choisis le bon dessin.',
      source: 'donde', nombre: 7
    },
    {
      id: 'direcciones', type: 'cartes', titre: 'Demander son chemin : las direcciones',
      consigne: 'Ces phrases vouvoient la personne (usted). C\'est ce qu\'on entend dans la rue quand on demande son chemin.',
      items: [
        { es: 'Siga todo recto.', fr: 'Continuez tout droit.', svg: 'recto' },
        { es: 'Gire a la derecha.', fr: 'Tournez à droite.', svg: 'derecha' },
        { es: 'Gire a la izquierda.', fr: 'Tournez à gauche.', svg: 'izquierda' },
        { es: 'Cruce la calle.', fr: 'Traversez la rue.', svg: 'cruzar' },
        { es: 'Está en la esquina.', fr: 'C\'est au coin de la rue.', svg: 'esquina' },
        { es: 'Tome la primera calle a la derecha.', fr: 'Prenez la première rue à droite.', svg: 'primera' }
      ]
    },
    {
      id: 'dialogo-calle', type: 'dialogue', titre: 'Dialogue : ¿dónde está el museo?',
      consigne: 'Hugo cherche le musée des Beaux-Arts de Séville. Il demande son chemin à une dame. Écoute, puis réponds.',
      personnes: { 'Hugo': { ton: 0.8 }, 'Señora': { ton: 1.15 } },
      lignes: [
        { qui: 'Hugo', es: 'Perdone, señora. ¿Dónde está el Museo de Bellas Artes?', fr: 'Excusez-moi, madame. Où est le musée des Beaux-Arts ?' },
        { qui: 'Señora', es: 'Está en la plaza del Museo, cerca de aquí.', fr: 'Il est sur la place du Musée, près d\'ici.' },
        { qui: 'Hugo', es: '¿Está lejos?', fr: 'C\'est loin ?' },
        { qui: 'Señora', es: 'No, está a diez minutos a pie. Siga todo recto y tome la segunda calle a la izquierda.', fr: 'Non, c\'est à dix minutes à pied. Continuez tout droit et prenez la deuxième rue à gauche.' },
        { qui: 'Hugo', es: '¿Hay una parada de autobús?', fr: 'Il y a un arrêt de bus ?' },
        { qui: 'Señora', es: 'Sí, hay una enfrente de la farmacia, pero es mejor ir andando.', fr: 'Oui, il y en a un en face de la pharmacie, mais c\'est mieux d\'y aller à pied.' },
        { qui: 'Hugo', es: 'Muchas gracias.', fr: 'Merci beaucoup.' },
        { qui: 'Señora', es: 'De nada. ¡Que tenga un buen día!', fr: 'De rien. Bonne journée !' }
      ],
      questions: [
        { q: '¿Qué busca Hugo?', fr: 'Que cherche Hugo ?', choix: ['La estación', 'El Museo de Bellas Artes', 'Una farmacia'], ok: 1 },
        { q: '¿Está lejos?', fr: 'C\'est loin ?', choix: ['Sí, a una hora.', 'No, a diez minutos a pie.', 'No, a dos minutos en autobús.'], ok: 1 },
        { q: 'Le chemin, c\'est…', choix: ['tout droit, puis la 2e rue à gauche', 'tout droit, puis la 1re rue à droite', 'à droite, puis tout droit'], ok: 0 },
        { q: '¿Dónde está la parada de autobús?', fr: 'Où est l\'arrêt de bus ?', choix: ['Al lado del museo', 'Enfrente de la farmacia', 'Detrás de la estación'], ok: 1 },
        { q: 'Pourquoi Hugo dit « Perdone » et pas « Perdona » ?', choix: ['Il vouvoie une personne qu\'il ne connaît pas.', 'C\'est une faute.', 'La dame est âgée.'], ok: 0, expl: 'Perdone (usted) = excusez-moi. Perdona (tú) = excuse-moi.' }
      ]
    },
    {
      id: 'comida', type: 'cartes', titre: 'À manger : la comida',
      consigne: 'Écoute chaque mot avec son article. Curiosité : agua est féminin, mais on dit el agua pour éviter deux « a » qui se suivent.',
      items: [
        { es: 'el pan', fr: 'le pain', svg: 'pan' },
        { es: 'la manzana', fr: 'la pomme', svg: 'manzana' },
        { es: 'el agua', fr: 'l\'eau', svg: 'agua'},
        { es: 'el queso', fr: 'le fromage', svg: 'queso' },
        { es: 'el bocadillo', fr: 'le sandwich', svg: 'bocadillo' },
        { es: 'el helado', fr: 'la glace', svg: 'helado' },
        { es: 'el café', fr: 'le café', svg: 'cafeteria' },
        { es: 'el tomate', fr: 'la tomate', svg: 'tomate' }
      ]
    },
    {
      id: 'comida-oir', type: 'ecoute', titre: 'Écouter : qu\'est-ce que c\'est ?',
      consigne: 'Touche « Écouter », puis choisis le bon dessin.',
      source: 'comida', nombre: 8
    },
    {
      id: 'decenas', type: 'cartes', titre: 'Compter jusqu\'à 100',
      consigne: 'Après 30, on relie les dizaines et les unités avec « y » : treinta y cinco. De 21 à 29, on écrit en un seul mot : veintiuno, veintidós…',
      items: [
        { es: 'veinte', fr: '20', chiffre: '20' }, { es: 'veintidós', fr: '22', chiffre: '22' },
        { es: 'treinta', fr: '30', chiffre: '30' }, { es: 'treinta y cinco', fr: '35', chiffre: '35' },
        { es: 'cuarenta', fr: '40', chiffre: '40' }, { es: 'cincuenta', fr: '50', chiffre: '50' },
        { es: 'sesenta', fr: '60', chiffre: '60' }, { es: 'setenta', fr: '70', chiffre: '70' },
        { es: 'setenta y ocho', fr: '78', chiffre: '78' }, { es: 'ochenta', fr: '80', chiffre: '80' },
        { es: 'noventa', fr: '90', chiffre: '90' }, { es: 'cien', fr: '100', chiffre: '100' }
      ]
    },
    {
      id: 'decenas-oir', type: 'ecoute', titre: 'Écouter : quel nombre ?',
      consigne: 'Attention aux pièges : sesenta (60) et setenta (70) se ressemblent.',
      source: 'decenas', nombre: 10
    },
    {
      id: 'compras', type: 'lecon', titre: 'Faire des achats',
      consigne: 'Les phrases essentielles pour acheter quelque chose. Écoute et répète.',
      html: '<p class="memo">Pour demander poliment : <b>Quería…</b> ou <b>Quiero…, por favor</b>. Pour le prix : <b>¿Cuánto cuesta?</b> (un objet), <b>¿Cuánto cuestan?</b> (plusieurs), <b>¿Cuánto es?</b> (le total).</p>' +
        '<p class="memo">Les prix : <b>dos euros con cincuenta</b> = 2,50 €.</p>',
      blocs: [
        { titre: 'Le client', ex: ['Quería un bocadillo, por favor.', '¿Cuánto cuesta el helado?', '¿Cuánto es?', '¿Puedo pagar con tarjeta?', 'Nada más, gracias.'] },
        { titre: 'Le vendeur', ex: ['¿Qué desea?', '¿Algo más?', 'Son cuatro euros con veinte.', 'Aquí tiene.'] }
      ]
    },
    {
      id: 'dialogo-tienda', type: 'dialogue', titre: 'Dialogue : en la cafetería',
      consigne: 'Lucía achète son déjeuner avant d\'aller au musée. Écoute, puis réponds.',
      personnes: { 'Camarero': { ton: 0.75 }, 'Lucía': { ton: 1.2 } },
      lignes: [
        { qui: 'Camarero', es: 'Buenos días, ¿qué quieres?', fr: 'Bonjour, qu\'est-ce que tu veux ?' },
        { qui: 'Lucía', es: 'Hola. Quiero dos bocadillos de queso, por favor.', fr: 'Bonjour. Je voudrais deux sandwichs au fromage, s\'il vous plaît.' },
        { qui: 'Camarero', es: 'Aquí tienes. ¿Algo más?', fr: 'Voilà. Autre chose ?' },
        { qui: 'Lucía', es: 'Sí, una botella de agua. ¿Cuánto es?', fr: 'Oui, une bouteille d\'eau. C\'est combien ?' },
        { qui: 'Camarero', es: 'Son seis euros con cincuenta.', fr: 'Ça fait six euros cinquante.' },
        { qui: 'Lucía', es: '¿Puedo pagar con tarjeta?', fr: 'Je peux payer par carte ?' },
        { qui: 'Camarero', es: 'Claro que sí.', fr: 'Bien sûr.' },
        { qui: 'Lucía', es: 'Gracias. ¡Hasta luego!', fr: 'Merci. À plus tard !' }
      ],
      questions: [
        { q: '¿Qué compra Lucía?', fr: 'Qu\'est-ce que Lucía achète ?', choix: ['Dos bocadillos de queso y agua', 'Un helado y un café', 'Pan y tomates'], ok: 0 },
        { q: '¿Cuánto es?', fr: 'Combien ça coûte ?', choix: ['5,60 €', '6,50 €', '16,50 €'], ok: 1 },
        { q: '¿Cómo paga Lucía?', fr: 'Comment paie Lucía ?', choix: ['En efectivo', 'Con tarjeta', 'No paga'], ok: 1 },
        { q: '« ¿Algo más? » veut dire…', choix: ['C\'est tout ?', 'Autre chose ?', 'Combien ?'], ok: 1 }
      ]
    },
    {
      id: 'irregulares', type: 'lecon', titre: 'Les verbes irréguliers utiles et le futur proche',
      consigne: 'Ces verbes sont partout. Apprends-les par cœur en les récitant à voix haute.',
      html: '<table class="conj"><thead><tr><th></th><th>ir (aller)</th><th>hacer (faire)</th><th>poder (pouvoir)</th><th>querer (vouloir)</th></tr></thead><tbody>' +
        '<tr><td>yo</td><td>voy</td><td>hago</td><td>puedo</td><td>quiero</td></tr>' +
        '<tr><td>tú</td><td>vas</td><td>haces</td><td>puedes</td><td>quieres</td></tr>' +
        '<tr><td>él, ella</td><td>va</td><td>hace</td><td>puede</td><td>quiere</td></tr>' +
        '<tr><td>nosotros</td><td>vamos</td><td>hacemos</td><td>podemos</td><td>queremos</td></tr>' +
        '<tr><td>vosotros</td><td>vais</td><td>hacéis</td><td>podéis</td><td>queréis</td></tr>' +
        '<tr><td>ellos, ellas</td><td>van</td><td>hacen</td><td>pueden</td><td>quieren</td></tr></tbody></table>' +
        '<p class="memo">Poder : le <b>o</b> devient <b>ue</b>. Querer : le <b>e</b> devient <b>ie</b>. Mais jamais avec nosotros et vosotros : <b>podemos</b>, <b>queremos</b>.</p>' +
        '<p class="memo">Le futur proche : <b>ir a + infinitif</b>. <i>Voy a visitar el museo</i> = je vais visiter le musée. N\'oublie pas le <b>a</b>.</p>',
      blocs: [
        { titre: 'Exemples', ex: ['Voy al cine con mis amigos.', '¿Qué haces esta tarde?', '¿Puedo pasar?', 'Quiero un helado de chocolate.', 'Mañana vamos a dibujar en el parque.'] }
      ]
    },
    {
      id: 'irregulares-quiz', type: 'qcm', titre: 'Quiz : verbes irréguliers',
      consigne: 'Choisis la bonne forme du verbe.',
      questions: [
        { q: 'Yo ___ al cine el sábado. (ir)', choix: ['vo', 'voy', 'va'], ok: 1 },
        { q: '¿Qué ___ tú el domingo? (hacer)', choix: ['haces', 'hace', 'hago'], ok: 0 },
        { q: 'Nosotros no ___ salir esta noche. (poder)', choix: ['puedemos', 'podemos', 'pueden'], ok: 1, expl: 'Pas de ue avec nosotros : podemos.' },
        { q: 'Mi hermana ___ un helado. (querer)', choix: ['quere', 'quiero', 'quiere'], ok: 2 },
        { q: 'Yo ___ los deberes por la tarde. (hacer)', choix: ['hago', 'hazo', 'hace'], ok: 0 },
        { q: '¿___ ayudarme, por favor? (poder, tú)', choix: ['Podes', 'Puedes', 'Pueden'], ok: 1 },
        { q: 'Mañana ___ a visitar Granada. (nosotros, ir)', choix: ['vamos', 'van', 'vais'], ok: 0 },
        { q: '« Voy a dibujar » veut dire…', choix: ['Je dessine.', 'Je vais dessiner.', 'J\'ai dessiné.'], ok: 1 }
      ]
    },
    {
      id: 'ordenar', type: 'ordre', titre: 'Remettre les mots dans l\'ordre',
      consigne: 'Touche les mots dans le bon ordre. Touche un mot placé pour le retirer.',
      phrases: [
        { es: '¿Dónde está la estación?', fr: 'Où est la gare ?' },
        { es: 'En mi barrio hay un cine', fr: 'Dans mon quartier, il y a un cinéma' },
        { es: 'La farmacia está al lado del parque', fr: 'La pharmacie est à côté du parc' },
        { es: 'Siga todo recto', fr: 'Continuez tout droit' },
        { es: '¿Cuánto cuesta el helado?', fr: 'Combien coûte la glace ?' },
        { es: 'Mañana voy a visitar el museo', fr: 'Demain, je vais visiter le musée' }
      ]
    },
    {
      id: 'bilan', type: 'qcm', final: true, titre: 'Bilan du niveau',
      consigne: 'Douze questions pour valider le niveau. Il faut 70 % pour ouvrir le niveau suivant. Tu peux recommencer autant de fois que tu veux.',
      questions: [
        { q: 'Écoute. Où est la balle ?', audio: 'detrás de la caja', dessins: true, choix: ['delante', 'detras', 'encima'], ok: 1 },
        { q: 'Écoute. Quel nombre ?', audio: 'setenta y cinco', choix: ['65', '75', '57'], ok: 1 },
        { q: 'Écoute. Où faut-il aller ?', audio: 'Gire a la izquierda.', dessins: true, choix: ['derecha', 'recto', 'izquierda'], ok: 2 },
        { q: 'Quel dessin correspond à « la farmacia » ?', dessins: true, choix: ['museo', 'farmacia', 'biblioteca'], ok: 1 },
        { q: 'En mi ciudad ___ dos museos.', choix: ['está', 'hay', 'son'], ok: 1 },
        { q: 'El cine ___ al lado de la estación.', choix: ['hay', 'es', 'está'], ok: 2 },
        { q: 'Voy ___ parque con mi perro.', choix: ['a el', 'al', 'en el'], ok: 1, expl: 'a + el = al.' },
        { q: '¿Cuánto ___ los tomates?', choix: ['cuesta', 'cuestan', 'cuestas'], ok: 1 },
        { q: 'Mis amigos ___ ir al concierto. (querer)', choix: ['queren', 'quieren', 'quieran'], ok: 1 },
        { q: '¿Qué ___ (tú) esta tarde? (hacer)', choix: ['haces', 'hacas', 'hago'], ok: 0 },
        { q: 'Pour dire « Je vais acheter du pain »', choix: ['Voy comprar pan.', 'Voy a comprar pan.', 'Voy de comprar pan.'], ok: 1 },
        { q: '« Perdone, ¿la estación está lejos? » La personne demande…', choix: ['si la gare est loin', 'où est la gare', 'l\'heure du train'], ok: 0 }
      ]
    }
  ]
};
