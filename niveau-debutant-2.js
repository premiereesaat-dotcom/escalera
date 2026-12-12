/* Niveau Débutant 2 — Mi gente, mis días (A1) */

/* Dessins au trait propres à ce niveau (écrits à la main en SVG) */
(function () {
  var D = window.DESSINS;
  var epaules = '<path d="M12 60c0-12 9-18 20-18s20 6 20 18"/>';
  var epaulesP = '<path d="M17 60c0-9 7-14 15-14s15 5 15 14"/>';
  var lunettes = '<circle cx="27" cy="25" r="3.6"/><circle cx="37" cy="25" r="3.6"/><path d="M30.6 25h2.8"/>';
  D.padre = epaules + '<circle class="f" cx="32" cy="24" r="11"/><path d="M21 22c0-8 5-12 11-12s11 4 11 12c-4-3-8-4-11-4s-7 1-11 4z"/><path d="M27 30c2 1.5 3.5 1.5 5 0 1.5 1.5 3 1.5 5 0"/><circle cx="28" cy="24" r=".8"/><circle cx="36" cy="24" r=".8"/>';
  D.madre = '<path d="M21 24c0-9 5-14 11-14s11 5 11 14v14M21 24v14"/>' + epaules + '<circle class="f" cx="32" cy="25" r="10"/><path d="M22 23c3-6 9-8 16-6 2 1 4 3 4 6"/><circle cx="28" cy="25" r=".8"/><circle cx="36" cy="25" r=".8"/><path d="M29 30c2 1.5 4 1.5 6 0"/>';
  D.hermano = epaulesP + '<circle class="f" cx="32" cy="29" r="9"/><path d="M23 26l3-5 3 3 3-5 3 4 3-4 2 5"/><circle cx="28.5" cy="29" r=".8"/><circle cx="35.5" cy="29" r=".8"/><path d="M29 33c2 1.5 4 1.5 6 0"/>';
  D.hermana = epaulesP + '<circle cx="20" cy="27" r="3.5"/><circle cx="44" cy="27" r="3.5"/><circle class="f" cx="32" cy="29" r="9"/><path d="M23 27c3-6 15-6 18 0"/><circle cx="28.5" cy="30" r=".8"/><circle cx="35.5" cy="30" r=".8"/><path d="M29 34c2 1.5 4 1.5 6 0"/>';
  D.abuelo = epaules + '<circle class="f" cx="32" cy="24" r="11"/><path d="M21 25c-1-3-1-6 1-8M43 25c1-3 1-6-1-8"/>' + lunettes + '<path d="M27 31c2 1.5 3.5 1.5 5 0 1.5 1.5 3 1.5 5 0"/>';
  D.abuela = epaules + '<circle cx="32" cy="9" r="4"/><circle class="f" cx="32" cy="25" r="11"/><path d="M21 23c0-6 5-10 11-10s11 4 11 10"/>' + lunettes + '<path d="M29 31c2 1.5 4 1.5 6 0"/>';
  D.perro = '<path d="M14 36c-4-2-6-6-5-10"/><rect class="f" x="14" y="30" width="30" height="13" rx="6.5"/><path d="M18 43v11M25 43v11M34 43v11M40 43v11"/><circle class="f" cx="47" cy="26" r="8"/><path d="M43 19c-3 4-3 9 0 12"/><circle cx="49" cy="24" r=".8"/><circle cx="55" cy="27" r="1.2"/>';
  D.gato = '<path d="M42 54c9 0 11-9 6-13"/><path class="f" d="M21 56c-4-11 0-24 11-24s15 13 11 24z"/><path class="f" d="M24 20l-1-10 7 5h4l7-5-1 10"/><circle class="f" cx="32" cy="23" r="9"/><circle cx="28.5" cy="22" r=".8"/><circle cx="35.5" cy="22" r=".8"/><path d="M31 26h2M22 26h-7M22 29h-6M42 26h7M42 29h6"/>';
  D.alto = '<circle cx="24" cy="10" r="5"/><path d="M24 15v24M24 39l-6 19M24 39l6 19M24 22l-8 10M24 22l8 10"/><path d="M48 56V8M43 13l5-5 5 5"/>';
  D.bajo = '<circle cx="24" cy="36" r="5"/><path d="M24 41v8M24 49l-5 9M24 49l5 9M24 43l-6 5M24 43l6 5"/><path d="M48 8v48M43 51l5 5 5-5"/>';
  D.pelolargo = '<path d="M20 26c0-10 5-15 12-15s12 5 12 15v24M20 26v24"/><circle class="f" cx="32" cy="27" r="10"/><path d="M22 25c4-7 12-8 20-2"/><circle cx="28" cy="28" r=".8"/><circle cx="36" cy="28" r=".8"/><path d="M29 33c2 1.5 4 1.5 6 0"/>';
  D.pelocorto = '<circle class="f" cx="32" cy="30" r="12"/><path d="M20 28c0-9 5-13 12-13s12 4 12 13c-4-4-8-5-12-5s-8 1-12 5z"/><circle cx="28" cy="31" r=".8"/><circle cx="36" cy="31" r=".8"/><path d="M29 36c2 1.5 4 1.5 6 0"/>';
  D.rizado = '<circle class="f" cx="32" cy="32" r="12"/><circle cx="22" cy="22" r="4"/><circle cx="29" cy="17" r="4"/><circle cx="36" cy="17" r="4"/><circle cx="43" cy="22" r="4"/><circle cx="19" cy="30" r="3.5"/><circle cx="45" cy="30" r="3.5"/><circle cx="28" cy="33" r=".8"/><circle cx="36" cy="33" r=".8"/><path d="M29 38c2 1.5 4 1.5 6 0"/>';
  D.gafas = '<circle class="f" cx="32" cy="32" r="16"/><circle cx="25" cy="30" r="5.5"/><circle cx="39" cy="30" r="5.5"/><path d="M30.5 30h3M19.5 29l-3.5-2M44.5 29l3.5-2"/><path d="M28 40c2.5 2 5.5 2 8 0"/>';
  D.barba = '<circle class="f" cx="32" cy="28" r="13"/><path d="M19 29c0 13 6 21 13 21s13-8 13-21c-3 4-8 6-13 6s-10-2-13-6z"/><circle cx="27" cy="25" r=".8"/><circle cx="37" cy="25" r=".8"/><path d="M28 34c2.5 1 5.5 1 8 0"/>';
  /* horloges : reloj_8_20 = 8 h 20 */
  function reloj(h, m) {
    var a = function (deg, l) { var r = (deg - 90) * Math.PI / 180; return (32 + l * Math.cos(r)).toFixed(1) + ' ' + (32 + l * Math.sin(r)).toFixed(1); };
    return '<circle cx="32" cy="32" r="25"/><path d="M32 9v4M55 32h-4M32 55v-4M9 32h4"/><path d="M32 32L' + a((h % 12 + m / 60) * 30, 12) + '" stroke-width="3.2"/><path d="M32 32L' + a(m * 6, 19) + '"/><circle cx="32" cy="32" r="1.6"/>';
  }
  [[1, 0], [2, 0], [3, 30], [4, 15], [5, 45], [7, 10], [8, 20], [10, 50], [12, 0], [4, 30], [9, 0]].forEach(function (t) { D['reloj_' + t[0] + '_' + t[1]] = reloj(t[0], t[1]); });
})();

window.NIVEAUX = window.NIVEAUX || {};
window.NIVEAUX['debutant-2'] = {
  intro: 'Tu vas présenter ta famille, décrire quelqu\'un, dire les jours, les mois et l\'heure, conjuguer les verbes au présent et dire ce que tu aimes avec « me gusta ».',
  activites: [
    {
      id: 'familia', type: 'cartes', titre: 'La famille : la familia',
      consigne: 'Touche chaque carte pour l\'écouter et répète à voix haute.',
      items: [
        { es: 'el padre', fr: 'le père', svg: 'padre' },
        { es: 'la madre', fr: 'la mère', svg: 'madre' },
        { es: 'el hermano', fr: 'le frère', svg: 'hermano' },
        { es: 'la hermana', fr: 'la sœur', svg: 'hermana' },
        { es: 'el abuelo', fr: 'le grand-père', svg: 'abuelo' },
        { es: 'la abuela', fr: 'la grand-mère', svg: 'abuela' },
        { es: 'el perro', fr: 'le chien', svg: 'perro' },
        { es: 'el gato', fr: 'le chat', svg: 'gato' }
      ]
    },
    {
      id: 'familia-asociar', type: 'association', titre: 'Associer : la famille',
      consigne: 'Touche un mot, puis le dessin qui va avec.',
      source: 'familia'
    },
    {
      id: 'posesivos', type: 'lecon', titre: 'Mon, ton, son : les possessifs',
      consigne: 'Lis le mémo et écoute les exemples. Ils t\'apprennent aussi le reste de la famille.',
      html: '<table class="conj"><thead><tr><th></th><th>un seul</th><th>plusieurs</th></tr></thead><tbody>' +
        '<tr><td>mon, ma</td><td>mi</td><td>mis</td></tr>' +
        '<tr><td>ton, ta</td><td>tu</td><td>tus</td></tr>' +
        '<tr><td>son, sa</td><td>su</td><td>sus</td></tr></tbody></table>' +
        '<p class="memo"><b>Mi</b> sert pour le masculin et le féminin : mi padre, mi madre. Au pluriel : <b>mis</b> padres (mes parents), <b>mis</b> abuelos (mes grands-parents).</p>' +
        '<p class="memo">Attention : <b>tu</b> sans accent = ton, ta. <b>tú</b> avec accent = toi, tu.</p>',
      blocs: [
        { titre: 'Le reste de la famille', ex: ['El hermano de mi padre es mi tío.', 'La hija de mi tía es mi prima.', 'Mis padres tienen dos hijos.', 'Tengo un hermano y una hermana.'] }
      ]
    },
    {
      id: 'describir', type: 'cartes', titre: 'Décrire quelqu\'un : el físico',
      consigne: 'Écoute chaque description. Note les trois verbes : es (il est), tiene (il a), lleva (il porte).',
      items: [
        { es: 'Es alto.', fr: 'Il est grand.', svg: 'alto', note: 'Es alta.' },
        { es: 'Es bajo.', fr: 'Il est petit.', svg: 'bajo', note: 'Es baja.' },
        { es: 'Tiene el pelo largo.', fr: 'Elle a les cheveux longs.', svg: 'pelolargo' },
        { es: 'Tiene el pelo corto.', fr: 'Il a les cheveux courts.', svg: 'pelocorto' },
        { es: 'Tiene el pelo rizado.', fr: 'Il a les cheveux bouclés.', svg: 'rizado' },
        { es: 'Lleva gafas.', fr: 'Il porte des lunettes.', svg: 'gafas' },
        { es: 'Tiene barba.', fr: 'Il a une barbe.', svg: 'barba' }
      ]
    },
    {
      id: 'caracter', type: 'lecon', titre: 'Le caractère : ¿cómo es?',
      consigne: 'Pour décrire le caractère, on utilise ser. L\'adjectif s\'accorde : -o au masculin, -a au féminin.',
      html: '<p class="memo">Mi hermano <b>es</b> simpático. Mi hermana <b>es</b> simpática. Mis primos <b>son</b> simpáticos.</p>' +
        '<p class="memo">Les adjectifs en <b>-e</b> ou en consonne ne changent pas au féminin : <b>amable</b>, <b>alegre</b>, <b>joven</b>. Sauf <b>trabajador → trabajadora</b>.</p>',
      blocs: [
        { titre: 'Des adjectifs utiles', ex: ['simpático', 'antipático', 'tímido', 'divertido', 'serio', 'amable', 'trabajador', 'perezoso', 'creativo'] },
        { titre: 'Des phrases', ex: ['Mi madre es muy creativa.', 'Mi abuelo es serio pero amable.', '¿Cómo es tu mejor amigo?'] }
      ]
    },
    {
      id: 'describir-quiz', type: 'qcm', titre: 'Quiz : décrire',
      consigne: 'Choisis la bonne réponse.',
      questions: [
        { q: 'Mi abuela ___ gafas.', choix: ['es', 'lleva', 'está'], ok: 1, expl: 'Pour les lunettes, on dit llevar : lleva gafas.' },
        { q: 'Mi hermano ___ muy divertido.', choix: ['es', 'tiene', 'lleva'], ok: 0, expl: 'Le caractère se dit avec ser.' },
        { q: 'Mi madre tiene el pelo ___.', choix: ['rizada', 'rizado', 'rizados'], ok: 1, expl: 'Pelo est masculin : el pelo rizado.' },
        { q: 'Mis primas son muy ___.', choix: ['tímidos', 'tímida', 'tímidas'], ok: 2, expl: 'Féminin pluriel : tímidas.' },
        { q: 'Quel dessin correspond à « Tiene barba » ?', dessins: true, choix: ['gafas', 'barba', 'pelocorto'], ok: 1 },
        { q: '« Mis padres » veut dire…', choix: ['mes parents', 'mes pères', 'mon père'], ok: 0 }
      ]
    },
    {
      id: 'dias', type: 'cartes', titre: 'Les jours : los días de la semana',
      consigne: 'Écoute les jours. Sur les calendriers espagnols, mercredi s\'écrit X pour ne pas le confondre avec martes (M). Les jours s\'écrivent sans majuscule.',
      items: [
        { es: 'lunes', fr: 'lundi', chiffre: 'L' }, { es: 'martes', fr: 'mardi', chiffre: 'M' },
        { es: 'miércoles', fr: 'mercredi', chiffre: 'X' }, { es: 'jueves', fr: 'jeudi', chiffre: 'J' },
        { es: 'viernes', fr: 'vendredi', chiffre: 'V' }, { es: 'sábado', fr: 'samedi', chiffre: 'S' },
        { es: 'domingo', fr: 'dimanche', chiffre: 'D' }
      ]
    },
    {
      id: 'dias-oir', type: 'ecoute', titre: 'Écouter : quel jour ?',
      consigne: 'Touche « Écouter », puis choisis la lettre du calendrier espagnol.',
      source: 'dias', nombre: 7
    },
    {
      id: 'meses', type: 'cartes', titre: 'Les mois : los meses',
      consigne: 'Écoute les mois. Pour une date, on dit « el 25 de diciembre ».',
      items: [
        { es: 'enero', fr: 'janvier', chiffre: '1' }, { es: 'febrero', fr: 'février', chiffre: '2' },
        { es: 'marzo', fr: 'mars', chiffre: '3' }, { es: 'abril', fr: 'avril', chiffre: '4' },
        { es: 'mayo', fr: 'mai', chiffre: '5' }, { es: 'junio', fr: 'juin', chiffre: '6' },
        { es: 'julio', fr: 'juillet', chiffre: '7' }, { es: 'agosto', fr: 'août', chiffre: '8' },
        { es: 'septiembre', fr: 'septembre', chiffre: '9' }, { es: 'octubre', fr: 'octobre', chiffre: '10' },
        { es: 'noviembre', fr: 'novembre', chiffre: '11' }, { es: 'diciembre', fr: 'décembre', chiffre: '12' }
      ]
    },
    {
      id: 'meses-oir', type: 'ecoute', titre: 'Écouter : quel mois ?',
      consigne: 'Touche « Écouter », puis choisis le numéro du mois.',
      source: 'meses', nombre: 8
    },
    {
      id: 'hora', type: 'cartes', titre: 'L\'heure : ¿qué hora es?',
      consigne: 'Écoute chaque heure. On dit « es la una » pour 1 h, puis « son las… ». Après la demie, on enlève les minutes à l\'heure suivante : menos cuarto, menos diez.',
      items: [
        { es: 'Es la una.', fr: '1 h', svg: 'reloj_1_0' },
        { es: 'Son las dos.', fr: '2 h', svg: 'reloj_2_0' },
        { es: 'Son las tres y media.', fr: '3 h 30', svg: 'reloj_3_30' },
        { es: 'Son las cuatro y cuarto.', fr: '4 h 15', svg: 'reloj_4_15' },
        { es: 'Son las seis menos cuarto.', fr: '5 h 45', svg: 'reloj_5_45' },
        { es: 'Son las siete y diez.', fr: '7 h 10', svg: 'reloj_7_10' },
        { es: 'Son las ocho y veinte.', fr: '8 h 20', svg: 'reloj_8_20' },
        { es: 'Son las once menos diez.', fr: '10 h 50', svg: 'reloj_10_50' },
        { es: 'Son las doce.', fr: '12 h', svg: 'reloj_12_0' }
      ]
    },
    {
      id: 'hora-oir', type: 'ecoute', titre: 'Écouter : quelle heure ?',
      consigne: 'Touche « Écouter », puis choisis la bonne horloge.',
      source: 'hora', nombre: 8
    },
    {
      id: 'presente', type: 'lecon', titre: 'Le présent : -ar, -er, -ir',
      consigne: 'Presque tous les verbes suivent ces trois modèles. Écoute, puis entraîne-toi à réciter.',
      html: '<table class="conj"><thead><tr><th></th><th>hablar</th><th>comer</th><th>vivir</th></tr></thead><tbody>' +
        '<tr><td>yo</td><td>hablo</td><td>como</td><td>vivo</td></tr>' +
        '<tr><td>tú</td><td>hablas</td><td>comes</td><td>vives</td></tr>' +
        '<tr><td>él, ella, usted</td><td>habla</td><td>come</td><td>vive</td></tr>' +
        '<tr><td>nosotros</td><td>hablamos</td><td>comemos</td><td>vivimos</td></tr>' +
        '<tr><td>vosotros</td><td>habláis</td><td>coméis</td><td>vivís</td></tr>' +
        '<tr><td>ellos, ellas, ustedes</td><td>hablan</td><td>comen</td><td>viven</td></tr></tbody></table>' +
        '<p class="memo"><b>Usted</b> est le vouvoiement : il se conjugue comme él. On l\'utilise avec un professeur ou une personne inconnue.</p>',
      blocs: [
        { titre: 'Une semaine de Lucía', ex: ['Los lunes estudio historia del arte.', 'Como en el instituto con mis amigos.', 'Mis padres trabajan en Sevilla.', 'Vivimos en un piso pequeño.', 'Los sábados dibujo en el parque.'] }
      ]
    },
    {
      id: 'gustar', type: 'lecon', titre: 'Dire ce qu\'on aime : me gusta',
      consigne: 'Gustar fonctionne à l\'envers du français : c\'est la chose aimée qui commande le verbe.',
      html: '<p class="memo"><b>Me gusta</b> + un nom au singulier ou un verbe : me gusta el cine, me gusta dibujar.<br><b>Me gustan</b> + un nom au pluriel : me gustan los gatos.</p>' +
        '<table class="conj"><thead><tr><th>à qui ?</th><th>singulier</th><th>pluriel</th></tr></thead><tbody>' +
        '<tr><td>à moi</td><td>me gusta</td><td>me gustan</td></tr><tr><td>à toi</td><td>te gusta</td><td>te gustan</td></tr>' +
        '<tr><td>à lui, à elle</td><td>le gusta</td><td>le gustan</td></tr><tr><td>à nous</td><td>nos gusta</td><td>nos gustan</td></tr>' +
        '<tr><td>à vous</td><td>os gusta</td><td>os gustan</td></tr><tr><td>à eux, à elles</td><td>les gusta</td><td>les gustan</td></tr></tbody></table>' +
        '<p class="memo">Pour adorer : <b>me encanta(n)</b>. Pour ne pas aimer : <b>no me gusta(n)</b>. Pour répondre : <b>a mí también</b> (moi aussi), <b>a mí tampoco</b> (moi non plus).</p>',
      blocs: [
        { titre: 'Exemples', ex: ['Me gusta mucho dibujar.', 'No me gustan los lunes.', 'A mi hermano le encanta el fútbol.', '¿Te gustan los museos?', 'A mí también.'] }
      ]
    },
    {
      id: 'presente-quiz', type: 'qcm', titre: 'Quiz : présent et gustar',
      consigne: 'Choisis la bonne forme du verbe.',
      questions: [
        { q: 'Yo ___ español en clase. (hablar)', choix: ['habla', 'hablo', 'hablas'], ok: 1 },
        { q: 'Tú ___ en la cantina. (comer)', choix: ['comes', 'come', 'comas'], ok: 0 },
        { q: 'Nosotros ___ en Lyon. (vivir)', choix: ['vivemos', 'viven', 'vivimos'], ok: 2, expl: 'Les verbes en -ir font -imos.' },
        { q: 'Mis amigas ___ muy bien. (dibujar)', choix: ['dibujan', 'dibujamos', 'dibuja'], ok: 0 },
        { q: 'Mi padre ___ en un museo. (trabajar)', choix: ['trabajo', 'trabajas', 'trabaja'], ok: 2 },
        { q: 'Me ___ los gatos.', choix: ['gusta', 'gustan'], ok: 1, expl: 'Los gatos est pluriel : gustan.' },
        { q: '¿Te ___ pintar?', choix: ['gusta', 'gustan'], ok: 0, expl: 'Devant un verbe, toujours gusta.' },
        { q: 'A mi madre ___ gusta el cine.', choix: ['me', 'le', 'se'], ok: 1, expl: 'À elle : le gusta.' }
      ]
    },
    {
      id: 'dialogo', type: 'dialogue', titre: 'Dialogue : la foto de familia',
      consigne: 'Hugo est chez Lucía. Ils regardent une photo de famille. Écoute, puis réponds aux questions.',
      personnes: { 'Hugo': { ton: 0.8 }, 'Lucía': { ton: 1.2 } },
      lignes: [
        { qui: 'Hugo', es: '¿Quién es este chico de la foto?', fr: 'Qui est ce garçon sur la photo ?' },
        { qui: 'Lucía', es: 'Es mi hermano, Pablo. Tiene doce años. Es muy divertido.', fr: 'C\'est mon frère, Pablo. Il a douze ans. Il est très drôle.' },
        { qui: 'Hugo', es: '¿Y la mujer del pelo rizado?', fr: 'Et la femme aux cheveux bouclés ?' },
        { qui: 'Lucía', es: 'Es mi madre. Es profesora de dibujo. Lleva gafas en la foto.', fr: 'C\'est ma mère. Elle est professeure de dessin. Elle porte des lunettes sur la photo.' },
        { qui: 'Hugo', es: '¿Tienes más hermanos?', fr: 'Tu as d\'autres frères et sœurs ?' },
        { qui: 'Lucía', es: 'No, solo tengo un hermano. Y tenemos un gato, se llama Picasso.', fr: 'Non, j\'ai seulement un frère. Et nous avons un chat, il s\'appelle Picasso.' },
        { qui: 'Hugo', es: '¡Qué gracioso! ¿Qué haces los fines de semana?', fr: 'Trop drôle ! Qu\'est-ce que tu fais le week-end ?' },
        { qui: 'Lucía', es: 'Los sábados dibujo en el parque y los domingos como con mis abuelos.', fr: 'Le samedi je dessine au parc et le dimanche je mange avec mes grands-parents.' },
        { qui: 'Hugo', es: '¿Te gustan los museos?', fr: 'Tu aimes les musées ?' },
        { qui: 'Lucía', es: '¡Me encantan! ¿Quieres ir al museo el sábado a las once?', fr: 'J\'adore ! Tu veux aller au musée samedi à onze heures ?' },
        { qui: 'Hugo', es: '¡Vale! Hasta el sábado.', fr: 'D\'accord ! À samedi.' }
      ],
      questions: [
        { q: '¿Cuántos años tiene Pablo?', fr: 'Quel âge a Pablo ?', choix: ['2', '12', '20'], ok: 1 },
        { q: '¿Cómo es la madre de Lucía?', fr: 'Comment est la mère de Lucía ?', choix: ['Tiene el pelo rizado y lleva gafas.', 'Es alta y tiene barba.', 'Tiene el pelo corto.'], ok: 0 },
        { q: '¿Cuál es la profesión de la madre?', fr: 'Quel est le métier de la mère ?', choix: ['Médica', 'Profesora de dibujo', 'Pintora'], ok: 1 },
        { q: '¿Cómo se llama el gato?', fr: 'Comment s\'appelle le chat ?', choix: ['Pablo', 'Dalí', 'Picasso'], ok: 2 },
        { q: '¿Qué hace Lucía los domingos?', fr: 'Que fait Lucía le dimanche ?', choix: ['Dibuja en el parque.', 'Come con sus abuelos.', 'Va al museo.'], ok: 1 },
        { q: 'Le rendez-vous au musée, c\'est…', choix: ['samedi à 11 h', 'dimanche à 11 h', 'samedi à 12 h'], ok: 0 }
      ]
    },
    {
      id: 'ordenar', type: 'ordre', titre: 'Remettre les mots dans l\'ordre',
      consigne: 'Touche les mots dans le bon ordre. Touche un mot placé pour le retirer.',
      phrases: [
        { es: 'Mi hermano es alto y divertido', fr: 'Mon frère est grand et drôle' },
        { es: 'Tengo el pelo corto', fr: 'J\'ai les cheveux courts' },
        { es: 'Me gustan mucho los perros', fr: 'J\'aime beaucoup les chiens' },
        { es: 'Los sábados dibujo en el parque', fr: 'Le samedi, je dessine au parc' },
        { es: 'Son las tres y media', fr: 'Il est trois heures et demie' },
        { es: '¿Qué hora es?', fr: 'Quelle heure est-il ?' }
      ]
    },
    {
      id: 'bilan', type: 'qcm', final: true, titre: 'Bilan du niveau',
      consigne: 'Douze questions pour valider le niveau. Il faut 70 % pour ouvrir le niveau suivant. Tu peux recommencer autant de fois que tu veux.',
      questions: [
        { q: 'Écoute. Quel jour ?', audio: 'miércoles', choix: ['mardi', 'mercredi', 'samedi'], ok: 1 },
        { q: 'Écoute. Quelle horloge ?', audio: 'Son las cuatro y media.', dessins: true, choix: ['reloj_4_15', 'reloj_4_30', 'reloj_5_45'], ok: 1 },
        { q: 'Écoute. Quel mois ?', audio: 'julio', choix: ['juin', 'juillet', 'janvier'], ok: 1 },
        { q: 'La madre de mi madre es mi…', choix: ['tía', 'abuela', 'prima'], ok: 1 },
        { q: 'Quel dessin correspond à « el abuelo » ?', dessins: true, choix: ['padre', 'hermano', 'abuelo'], ok: 2 },
        { q: '« Tiene el pelo rizado » veut dire…', choix: ['Il a les cheveux bouclés.', 'Il a les cheveux roux.', 'Il a les cheveux courts.'], ok: 0 },
        { q: 'Mi prima ___ muy simpática.', choix: ['tiene', 'es', 'lleva'], ok: 1 },
        { q: 'Ellos ___ en Madrid. (vivir)', choix: ['viven', 'vivimos', 'vive'], ok: 0 },
        { q: '¿Te ___ las películas de terror?', choix: ['gusta', 'gustan', 'gustas'], ok: 1 },
        { q: 'A mi hermano ___ encanta el fútbol.', choix: ['le', 'me', 'te'], ok: 0 },
        { q: 'Comment dit-on « mes grands-parents » ?', choix: ['mi abuelos', 'mis abuelos', 'mis abuelas'], ok: 1, expl: 'Au pluriel masculin, abuelos désigne le grand-père et la grand-mère.' },
        { q: '« Son las nueve menos cuarto » = ', choix: ['9 h 15', '8 h 45', '9 h 45'], ok: 1, expl: 'Neuf heures moins le quart = 8 h 45.' }
      ]
    }
  ]
};
